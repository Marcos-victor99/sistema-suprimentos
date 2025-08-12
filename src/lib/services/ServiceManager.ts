/**
 * ServiceManager - Gerenciador inteligente de serviços
 * Detecta automaticamente disponibilidade da API e alterna entre serviços
 */

import { apiClient } from '@/lib/api/ApiClient'
import { APP_CONFIG } from '@/config/api.config'

// ===== TIPOS =====

export type ServiceMode = 'api' | 'demo' | 'hybrid'

export interface ServiceStatus {
  mode: ServiceMode
  apiAvailable: boolean
  lastCheck: Date
  errors: string[]
  uptime: number
  features: {
    auth: boolean
    realTimeData: boolean
    fileUpload: boolean
    notifications: boolean
  }
}

export interface ServiceDetectionConfig {
  checkInterval: number // ms
  maxRetries: number
  retryDelay: number // ms
  healthCheckTimeout: number // ms
  fallbackToDemo: boolean
  autoRecovery: boolean
}

type ServiceStatusListener = (status: ServiceStatus) => void

// ===== CONFIGURAÇÃO =====

const DEFAULT_CONFIG: ServiceDetectionConfig = {
  checkInterval: 30000, // 30 segundos
  maxRetries: 3,
  retryDelay: 2000, // 2 segundos
  healthCheckTimeout: 5000, // 5 segundos
  fallbackToDemo: true,
  autoRecovery: true
}

// ===== SERVICE MANAGER =====

export class ServiceManager {
  private static instance: ServiceManager | null = null
  
  private config: ServiceDetectionConfig
  private status: ServiceStatus
  private listeners: ServiceStatusListener[] = []
  private healthCheckInterval: number | null = null
  private consecutiveFailures = 0
  private lastSuccessfulCheck: Date | null = null

  // Singleton pattern
  static getInstance(config?: Partial<ServiceDetectionConfig>): ServiceManager {
    if (!this.instance) {
      this.instance = new ServiceManager(config)
    }
    return this.instance
  }

  private constructor(config?: Partial<ServiceDetectionConfig>) {
    this.config = { ...DEFAULT_CONFIG, ...config }
    
    // Status inicial
    this.status = {
      mode: APP_CONFIG.enableMockMode ? 'demo' : 'api',
      apiAvailable: false,
      lastCheck: new Date(),
      errors: [],
      uptime: 0,
      features: {
        auth: false,
        realTimeData: false,
        fileUpload: false,
        notifications: false
      }
    }

    this.setupDebug()
    this.initialize()
  }

  // ===== INICIALIZAÇÃO =====

  private setupDebug(): void {
    if (import.meta.env.DEV) {
      (window as any).ServiceManager = this
      console.log('🔧 ServiceManager initialized', {
        config: this.config,
        initialStatus: this.status
      })
    }
  }

  private async initialize(): Promise<void> {
    console.log('🚀 ServiceManager: Inicializando...')
    
    // Primeira verificação
    await this.checkApiHealth()
    
    // Configurar verificação periódica se habilitado
    if (this.config.autoRecovery) {
      this.startHealthCheckInterval()
    }

    // Notificar status inicial
    this.notifyListeners()
  }

  // ===== HEALTH CHECK =====

  private async checkApiHealth(): Promise<boolean> {
    const startTime = Date.now()
    
    try {
      console.log('🔍 ServiceManager: Verificando saúde da API...')
      
      // Health check básico
      const isHealthy = await apiClient.healthCheck()
      
      if (isHealthy) {
        // Verificar recursos específicos
        const features = await this.checkApiFeatures()
        
        this.handleHealthCheckSuccess(features, Date.now() - startTime)
        return true
      } else {
        this.handleHealthCheckFailure('API health check failed')
        return false
      }
      
    } catch (error) {
      this.handleHealthCheckFailure(
        error instanceof Error ? error.message : 'Unknown error'
      )
      return false
    }
  }

  private async checkApiFeatures(): Promise<ServiceStatus['features']> {
    const features: ServiceStatus['features'] = {
      auth: false,
      realTimeData: false,
      fileUpload: false,
      notifications: false
    }

    try {
      // Testar auth endpoint
      try {
        await apiClient.get('/api/v1/auth/permissions', { 
          skipAuth: true, 
          timeout: 3000 
        })
        features.auth = true
      } catch (error) {
        console.log('Auth endpoint not available:', error.message)
      }

      // Testar outros endpoints conforme necessário
      // TODO: Adicionar verificações para outros recursos

      features.realTimeData = features.auth // Por enquanto, dependente de auth
      features.fileUpload = features.auth
      features.notifications = features.auth

    } catch (error) {
      console.warn('Erro ao verificar recursos da API:', error)
    }

    return features
  }

  private handleHealthCheckSuccess(features: ServiceStatus['features'], responseTime: number): void {
    this.consecutiveFailures = 0
    this.lastSuccessfulCheck = new Date()
    
    const wasApiAvailable = this.status.apiAvailable
    
    this.status = {
      ...this.status,
      mode: 'api',
      apiAvailable: true,
      lastCheck: new Date(),
      errors: [], // Limpar erros em caso de sucesso
      uptime: this.status.uptime + (wasApiAvailable ? this.config.checkInterval : 0),
      features
    }

    if (!wasApiAvailable) {
      console.log('✅ ServiceManager: API recuperada, mudando para modo API')
      this.notifyListeners()
    }
  }

  private handleHealthCheckFailure(error: string): void {
    this.consecutiveFailures++
    
    const shouldFallbackToDemo = 
      this.config.fallbackToDemo && 
      this.consecutiveFailures >= this.config.maxRetries

    const newMode: ServiceMode = shouldFallbackToDemo ? 'demo' : this.status.mode

    this.status = {
      ...this.status,
      mode: newMode,
      apiAvailable: false,
      lastCheck: new Date(),
      errors: [...this.status.errors.slice(-4), error], // Manter últimos 5 erros
      features: {
        auth: newMode === 'demo',
        realTimeData: false,
        fileUpload: false,
        notifications: false
      }
    }

    if (shouldFallbackToDemo && this.status.mode !== 'demo') {
      console.warn(`⚠️ ServiceManager: API indisponível após ${this.config.maxRetries} tentativas, alternando para modo demo`)
      this.notifyListeners()
    }
  }

  // ===== HEALTH CHECK INTERVAL =====

  private startHealthCheckInterval(): void {
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval)
    }

    this.healthCheckInterval = window.setInterval(
      () => this.checkApiHealth(),
      this.config.checkInterval
    )

    console.log(`🔄 ServiceManager: Health check iniciado (${this.config.checkInterval}ms)`)
  }

  private stopHealthCheckInterval(): void {
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval)
      this.healthCheckInterval = null
      console.log('⏹️ ServiceManager: Health check parado')
    }
  }

  // ===== MÉTODOS PÚBLICOS =====

  /**
   * Forçar verificação manual da API
   */
  async forceHealthCheck(): Promise<boolean> {
    console.log('🔄 ServiceManager: Verificação manual da API...')
    return this.checkApiHealth()
  }

  /**
   * Forçar modo específico
   */
  setMode(mode: ServiceMode): void {
    console.log(`🔧 ServiceManager: Forçando modo: ${mode}`)
    
    this.status = {
      ...this.status,
      mode,
      apiAvailable: mode === 'api' ? this.status.apiAvailable : false
    }

    this.notifyListeners()
  }

  /**
   * Obter status atual
   */
  getStatus(): ServiceStatus {
    return { ...this.status }
  }

  /**
   * Verificar se API está disponível
   */
  isApiAvailable(): boolean {
    return this.status.apiAvailable
  }

  /**
   * Verificar modo atual
   */
  getCurrentMode(): ServiceMode {
    return this.status.mode
  }

  /**
   * Verificar se recurso está disponível
   */
  isFeatureAvailable(feature: keyof ServiceStatus['features']): boolean {
    return this.status.features[feature]
  }

  /**
   * Obter tempo de atividade da API (approximado)
   */
  getUptime(): number {
    return this.status.uptime
  }

  /**
   * Obter última verificação bem-sucedida
   */
  getLastSuccessfulCheck(): Date | null {
    return this.lastSuccessfulCheck
  }

  // ===== LISTENERS =====

  /**
   * Adicionar listener para mudanças de status
   */
  addStatusListener(callback: ServiceStatusListener): () => void {
    this.listeners.push(callback)
    
    // Chamar imediatamente com status atual
    callback(this.getStatus())
    
    // Retornar função para remover listener
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback)
    }
  }

  private notifyListeners(): void {
    const status = this.getStatus()
    this.listeners.forEach(listener => {
      try {
        listener(status)
      } catch (error) {
        console.error('Erro em listener de ServiceManager:', error)
      }
    })
  }

  // ===== CONFIGURAÇÃO =====

  /**
   * Atualizar configuração
   */
  updateConfig(newConfig: Partial<ServiceDetectionConfig>): void {
    this.config = { ...this.config, ...newConfig }
    
    // Reiniciar health check se intervalo mudou
    if (newConfig.checkInterval && this.config.autoRecovery) {
      this.startHealthCheckInterval()
    }
    
    console.log('🔧 ServiceManager: Configuração atualizada', this.config)
  }

  /**
   * Habilitar/desabilitar verificação automática
   */
  setAutoRecovery(enabled: boolean): void {
    this.config.autoRecovery = enabled
    
    if (enabled) {
      this.startHealthCheckInterval()
    } else {
      this.stopHealthCheckInterval()
    }
  }

  // ===== CLEANUP =====

  /**
   * Limpar recursos
   */
  destroy(): void {
    this.stopHealthCheckInterval()
    this.listeners = []
    ServiceManager.instance = null
    console.log('🗑️ ServiceManager: Recursos limpos')
  }

  // ===== MÉTODOS DE DEBUG =====

  /**
   * Obter informações de debug
   */
  getDebugInfo() {
    return {
      config: this.config,
      status: this.status,
      consecutiveFailures: this.consecutiveFailures,
      lastSuccessfulCheck: this.lastSuccessfulCheck,
      listenersCount: this.listeners.length,
      healthCheckActive: !!this.healthCheckInterval
    }
  }

  /**
   * Simular falha da API (apenas em desenvolvimento)
   */
  simulateApiFailure(): void {
    if (import.meta.env.DEV) {
      console.warn('🧪 ServiceManager: Simulando falha da API')
      this.handleHealthCheckFailure('Simulated API failure')
      this.notifyListeners()
    }
  }

  /**
   * Simular recuperação da API (apenas em desenvolvimento)
   */
  simulateApiRecovery(): void {
    if (import.meta.env.DEV) {
      console.log('🧪 ServiceManager: Simulando recuperação da API')
      this.handleHealthCheckSuccess({
        auth: true,
        realTimeData: true,
        fileUpload: true,
        notifications: true
      }, 100)
      this.notifyListeners()
    }
  }
}

// ===== INSTÂNCIA SINGLETON =====

export const serviceManager = ServiceManager.getInstance()

// ===== HOOKS PARA REACT (OPCIONAL) =====

// Note: Estes hooks requerem React, implementar quando necessário
// export function useServiceStatus() { ... }
// export function useApiAvailability() { ... }
// export function useCurrentMode() { ... }

export default serviceManager