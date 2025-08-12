/**
 * ApiClient - Cliente HTTP robusto com retry, interceptors e cache
 * Centraliza toda comunicação com a API
 */

import { 
  API_CONFIG, 
  DEFAULT_HEADERS, 
  RETRY_CONFIG,
  type ApiConfig 
} from '@/config/api.config'
import type { ApiResponse } from '@/lib/auth/types'

// ===== TIPOS =====

interface RequestConfig extends RequestInit {
  timeout?: number
  retries?: number
  skipAuth?: boolean
  cache?: boolean
  cacheTTL?: number
}

interface RequestInterceptor {
  id: string
  handler: (config: RequestConfig) => RequestConfig | Promise<RequestConfig>
}

interface ResponseInterceptor {
  id: string
  handler: (response: Response) => Response | Promise<Response>
}

interface ErrorInterceptor {
  id: string
  handler: (error: any) => any | Promise<any>
}

// ===== CACHE SIMPLES =====

class SimpleCache {
  private cache = new Map<string, { data: any; timestamp: number; ttl: number }>()

  set(key: string, data: any, ttl: number = 300000): void { // 5 min default
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl
    })
  }

  get(key: string): any | null {
    const entry = this.cache.get(key)
    if (!entry) return null

    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key)
      return null
    }

    return entry.data
  }

  delete(key: string): void {
    this.cache.delete(key)
  }

  clear(): void {
    this.cache.clear()
  }

  has(key: string): boolean {
    const entry = this.cache.get(key)
    if (!entry) return false
    
    if (Date.now() - entry.timestamp > entry.ttl) {
      this.cache.delete(key)
      return false
    }
    
    return true
  }
}

// ===== API CLIENT =====

export class ApiClient {
  private baseURL: string
  private defaultTimeout: number
  private requestInterceptors: RequestInterceptor[] = []
  private responseInterceptors: ResponseInterceptor[] = []
  private errorInterceptors: ErrorInterceptor[] = []
  private cache = new SimpleCache()

  constructor(config: ApiConfig = API_CONFIG) {
    this.baseURL = config.baseURL
    this.defaultTimeout = config.timeout
    
    // Setup interceptors padrão
    this.setupDefaultInterceptors()
  }

  // ===== SETUP INICIAL =====

  private setupDefaultInterceptors(): void {
    // Interceptor de autenticação
    this.addRequestInterceptor('auth', (config) => {
      if (!config.skipAuth) {
        const token = localStorage.getItem('access_token')
        if (token) {
          config.headers = {
            ...config.headers,
            'Authorization': `Bearer ${token}`
          }
        }
      }
      return config
    })

    // Interceptor de erro 401 (token expirado)
    this.addErrorInterceptor('auth-refresh', async (error) => {
      if (error.status === 401 && !error.config?.skipAuth) {
        // Tentar refresh token
        const refreshToken = localStorage.getItem('refresh_token')
        if (refreshToken) {
          try {
            const refreshResponse = await this.post('/api/v1/auth/refresh', {
              refresh_token: refreshToken
            }, { skipAuth: true })

            if (refreshResponse.success && refreshResponse.data?.tokens) {
              const { tokens } = refreshResponse.data
              localStorage.setItem('access_token', tokens.access_token)
              localStorage.setItem('refresh_token', tokens.refresh_token)
              
              // Retry request original
              return this.request(error.config.url.replace(this.baseURL, ''), error.config)
            }
          } catch (refreshError) {
            console.warn('[ApiClient] Refresh token failed:', refreshError)
          }
        }
        
        // Se chegou aqui, limpar tokens e redirecionar para login
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        localStorage.removeItem('token_expires_at')
        localStorage.removeItem('user_data')
        
        // Dispatch evento customizado para outros componentes
        window.dispatchEvent(new CustomEvent('auth:token-expired'))
      }
      
      throw error
    })
  }

  // ===== INTERCEPTORS =====

  addRequestInterceptor(id: string, handler: RequestInterceptor['handler']): void {
    this.requestInterceptors.push({ id, handler })
  }

  addResponseInterceptor(id: string, handler: ResponseInterceptor['handler']): void {
    this.responseInterceptors.push({ id, handler })
  }

  addErrorInterceptor(id: string, handler: ErrorInterceptor['handler']): void {
    this.errorInterceptors.push({ id, handler })
  }

  removeInterceptor(type: 'request' | 'response' | 'error', id: string): void {
    switch (type) {
      case 'request':
        this.requestInterceptors = this.requestInterceptors.filter(i => i.id !== id)
        break
      case 'response':
        this.responseInterceptors = this.responseInterceptors.filter(i => i.id !== id)
        break
      case 'error':
        this.errorInterceptors = this.errorInterceptors.filter(i => i.id !== id)
        break
    }
  }

  // ===== MÉTODOS PRINCIPAIS =====

  async request<T = any>(
    endpoint: string, 
    config: RequestConfig = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`
    
    // Cache check
    if (config.cache && config.method === 'GET') {
      const cacheKey = `${url}${JSON.stringify(config.body || {})}`
      const cached = this.cache.get(cacheKey)
      if (cached) {
        console.log(`[ApiClient] Cache hit: ${endpoint}`)
        return cached
      }
    }

    // Configuração padrão
    let requestConfig: RequestConfig = {
      method: 'GET',
      headers: { ...DEFAULT_HEADERS },
      timeout: this.defaultTimeout,
      retries: RETRY_CONFIG.maxRetries,
      ...config
    }

    // Aplicar interceptors de request
    for (const interceptor of this.requestInterceptors) {
      requestConfig = await interceptor.handler(requestConfig)
    }

    // Setup timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), requestConfig.timeout)
    requestConfig.signal = controller.signal

    try {
      console.log(`[ApiClient] ${requestConfig.method} ${url}`)
      
      let response = await fetch(url, requestConfig)
      clearTimeout(timeoutId)

      // Aplicar interceptors de response
      for (const interceptor of this.responseInterceptors) {
        response = await interceptor.handler(response)
      }

      // Parse da resposta
      const data = await response.json() as ApiResponse<T>

      // Log do resultado
      console.log(`[ApiClient] Response ${response.status}:`, data)

      // Verificar se resposta foi bem-sucedida
      if (!response.ok) {
        const error = new Error(data.error || `HTTP ${response.status}`)
        ;(error as any).status = response.status
        ;(error as any).config = requestConfig
        ;(error as any).response = data
        throw error
      }

      // Salvar no cache se solicitado
      if (config.cache && config.method === 'GET') {
        const cacheKey = `${url}${JSON.stringify(config.body || {})}`
        const ttl = config.cacheTTL || 300000 // 5 min default
        this.cache.set(cacheKey, data, ttl)
      }

      return data

    } catch (error: any) {
      clearTimeout(timeoutId)
      
      // Tratamento de timeout
      if (error.name === 'AbortError') {
        error.message = 'Request timeout'
        error.code = 'TIMEOUT'
      }

      // Aplicar interceptors de erro
      for (const interceptor of this.errorInterceptors) {
        try {
          return await interceptor.handler(error)
        } catch (interceptorError) {
          // Se interceptor não conseguiu resolver, continua com erro original
          continue
        }
      }

      // Retry lógica
      if (this.shouldRetry(error, requestConfig)) {
        const retryCount = (requestConfig as any)._retryCount || 0
        const maxRetries = requestConfig.retries || RETRY_CONFIG.maxRetries
        
        if (retryCount < maxRetries) {
          const delay = this.calculateRetryDelay(retryCount)
          console.log(`[ApiClient] Retrying ${endpoint} in ${delay}ms (attempt ${retryCount + 1}/${maxRetries})`)
          
          await new Promise(resolve => setTimeout(resolve, delay))
          
          return this.request(endpoint, {
            ...config,
            _retryCount: retryCount + 1
          } as any)
        }
      }

      console.error(`[ApiClient] Error ${requestConfig.method} ${url}:`, error)
      throw error
    }
  }

  // ===== MÉTODOS DE CONVENIÊNCIA =====

  async get<T = any>(endpoint: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...config, method: 'GET' })
  }

  async post<T = any>(endpoint: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined
    })
  }

  async put<T = any>(endpoint: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined
    })
  }

  async patch<T = any>(endpoint: string, data?: any, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined
    })
  }

  async delete<T = any>(endpoint: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...config, method: 'DELETE' })
  }

  // ===== MÉTODOS UTILITÁRIOS =====

  private shouldRetry(error: any, config: RequestConfig): boolean {
    return RETRY_CONFIG.retryCondition(error) && 
           !config.skipAuth && // Não retry em requests de auth
           config.method !== 'POST' && // Não retry em POSTs por segurança
           config.method !== 'PUT' &&
           config.method !== 'PATCH'
  }

  private calculateRetryDelay(retryCount: number): number {
    const delay = Math.min(
      RETRY_CONFIG.baseDelay * Math.pow(RETRY_CONFIG.backoffFactor, retryCount),
      RETRY_CONFIG.maxDelay
    )
    
    // Adicionar jitter para evitar thundering herd
    return delay + Math.random() * 1000
  }

  // ===== HEALTH CHECK =====

  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.get('/health', { 
        skipAuth: true, 
        timeout: 5000,
        retries: 1
      })
      return response.success || false
    } catch (error) {
      console.warn('[ApiClient] Health check failed:', error)
      return false
    }
  }

  // ===== CACHE MANAGEMENT =====

  clearCache(): void {
    this.cache.clear()
  }

  deleteCacheKey(key: string): void {
    this.cache.delete(key)
  }

  // ===== CONFIG =====

  updateConfig(newConfig: Partial<ApiConfig>): void {
    if (newConfig.baseURL) this.baseURL = newConfig.baseURL
    if (newConfig.timeout) this.defaultTimeout = newConfig.timeout
  }

  getConfig(): { baseURL: string; timeout: number } {
    return {
      baseURL: this.baseURL,
      timeout: this.defaultTimeout
    }
  }
}

// Instância singleton
export const apiClient = new ApiClient()

// Fazer disponível globalmente para debug
if (import.meta.env.DEV) {
  (window as any).apiClient = apiClient
}

export default apiClient