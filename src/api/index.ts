/**
 * API Index - Ponto de entrada principal da API
 * Exporta todas as funcionalidades e permite inicialização standalone
 */

// Exportar servidor e utilitários principais
export { ApiServer, createApiServer, startServer } from './server'

// Exportar controllers
export * from './controllers'

// Exportar services
export * from './services'

// Exportar middlewares
export * from './middleware'

// Exportar rotas
export { default as apiRoutes } from './routes'
export { default as authRoutes } from './routes/authRoutes'
export { default as solicitationRoutes } from './routes/solicitationRoutes'
export { default as approvalRoutes } from './routes/approvalRoutes'

// Exportar tipos e interfaces úteis
export type { Request, Response, NextFunction } from 'express'

/**
 * Configuração padrão da API
 */
export const API_CONFIG = {
  VERSION: '1.0.0',
  PREFIX: '/api/v1',
  DEFAULT_PORT: 3001,
  DEFAULT_HOST: '0.0.0.0',
  TIMEOUT: 30000,
  
  // Limites de requisição
  RATE_LIMITS: {
    GENERAL: { windowMs: 15 * 60 * 1000, max: 1000 },
    AUTH: { windowMs: 15 * 60 * 1000, max: 5 },
    UPLOAD: { windowMs: 60 * 60 * 1000, max: 50 }
  },
  
  // Configurações de segurança
  SECURITY: {
    JWT_EXPIRY: '15m',
    REFRESH_TOKEN_EXPIRY: '7d',
    BCRYPT_ROUNDS: 12,
    CORS_MAX_AGE: 86400
  },
  
  // Configurações de paginação
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    MAX_PAGE_SIZE: 100,
    DEFAULT_PAGE: 1
  }
} as const

/**
 * Status da API
 */
export enum ApiStatus {
  STARTING = 'starting',
  RUNNING = 'running',
  STOPPING = 'stopping',
  STOPPED = 'stopped',
  ERROR = 'error'
}

/**
 * Informações da API para documentação
 */
export const API_INFO = {
  title: 'Sistema de Suprimentos API',
  description: 'API RESTful para gerenciamento de solicitações de compra e aprovações',
  version: API_CONFIG.VERSION,
  contact: {
    name: 'Equipe de Desenvolvimento',
    email: 'dev@suprimentos.com'
  },
  license: {
    name: 'Proprietary',
    url: 'https://empresa.com/license'
  },
  servers: [
    {
      url: 'http://localhost:3001/api/v1',
      description: 'Servidor de Desenvolvimento'
    },
    {
      url: 'https://api.suprimentos.empresa.com/v1',
      description: 'Servidor de Produção'
    }
  ]
} as const

/**
 * Endpoints principais da API
 */
export const API_ENDPOINTS = {
  // Health & Info
  HEALTH: '/health',
  INFO: '/api/v1/info',
  DOCS: '/api/v1/docs',
  
  // Authentication
  LOGIN: '/api/v1/auth/login',
  LOGOUT: '/api/v1/auth/logout',
  REFRESH: '/api/v1/auth/refresh',
  PROFILE: '/api/v1/auth/profile',
  
  // Solicitations
  SOLICITATIONS: '/api/v1/solicitations',
  SOLICITATION_BY_ID: '/api/v1/solicitations/:id',
  SOLICITATION_STATS: '/api/v1/solicitations/stats',
  
  // Approvals
  APPROVALS_PENDING: '/api/v1/approvals/pending',
  APPROVALS_HISTORY: '/api/v1/approvals/history',
  APPROVE: '/api/v1/approvals/:solicitationId/approve',
  REJECT: '/api/v1/approvals/:solicitationId/reject'
} as const

/**
 * Códigos de erro padronizados
 */
export const API_ERROR_CODES = {
  // Autenticação
  AUTH_TOKEN_MISSING: 'AUTH_TOKEN_MISSING',
  AUTH_TOKEN_INVALID: 'AUTH_TOKEN_INVALID',
  AUTH_TOKEN_EXPIRED: 'AUTH_TOKEN_EXPIRED',
  AUTH_USER_INVALID: 'AUTH_USER_INVALID',
  AUTH_INSUFFICIENT_PERMISSIONS: 'AUTH_INSUFFICIENT_PERMISSIONS',
  
  // Validação
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  INVALID_INPUT: 'INVALID_INPUT',
  INVALID_JSON: 'INVALID_JSON',
  
  // Recursos
  RESOURCE_NOT_FOUND: 'RESOURCE_NOT_FOUND',
  RESOURCE_ACCESS_DENIED: 'RESOURCE_ACCESS_DENIED',
  RESOURCE_CONFLICT: 'RESOURCE_CONFLICT',
  
  // Rate Limiting
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  
  // Sistema
  INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  DATABASE_ERROR: 'DATABASE_ERROR'
} as const

/**
 * Helper para criar URL completa do endpoint
 */
export function createApiUrl(endpoint: string, baseUrl?: string): string {
  const base = baseUrl || `http://localhost:${API_CONFIG.DEFAULT_PORT}`
  return `${base}${endpoint}`
}

/**
 * Helper para validar versão da API
 */
export function validateApiVersion(version: string): boolean {
  return version === API_CONFIG.VERSION
}

/**
 * Helper para criar resposta padronizada de sucesso
 */
export function createApiResponse<T>(
  data?: T,
  message?: string,
  pagination?: any
) {
  const response: any = { success: true }
  
  if (message) response.message = message
  if (data !== undefined) response.data = data
  if (pagination) response.pagination = pagination
  
  return response
}

/**
 * Helper para criar resposta padronizada de erro
 */
export function createApiError(
  error: string,
  code: string,
  statusCode: number = 500,
  details?: any
) {
  return {
    success: false,
    error,
    code,
    statusCode,
    details,
    timestamp: new Date().toISOString()
  }
}

/**
 * Interface para configuração de inicialização
 */
export interface ApiInitConfig {
  port?: number
  host?: string
  cors?: {
    origins?: string[]
    credentials?: boolean
  }
  database?: {
    url?: string
    ssl?: boolean
  }
  auth?: {
    jwtSecret?: string
    bcryptRounds?: number
  }
  logging?: {
    level?: string
    file?: boolean
  }
}

/**
 * Função utilitária para inicializar API com configuração customizada
 */
export async function initializeApi(config?: ApiInitConfig) {
  const { ApiServer } = await import('./server')
  
  // Aplicar configurações customizadas via environment variables
  if (config?.port) process.env.API_PORT = config.port.toString()
  if (config?.host) process.env.API_HOST = config.host
  if (config?.cors?.origins) {
    process.env.CORS_ORIGINS = config.cors.origins.join(',')
  }
  if (config?.auth?.jwtSecret) process.env.JWT_SECRET = config.auth.jwtSecret
  if (config?.database?.url) process.env.DATABASE_URL = config.database.url
  
  const server = new ApiServer()
  await server.start()
  
  return server
}

/**
 * Função utilitária para validar saúde da API
 */
export async function checkApiHealth(baseUrl?: string): Promise<boolean> {
  try {
    const url = createApiUrl('/health', baseUrl)
    const response = await fetch(url)
    const data = await response.json()
    return data.success === true
  } catch (error) {
    return false
  }
}

/**
 * Middleware utilitário para adicionar informações da API
 */
export function addApiInfoHeaders() {
  return (req: any, res: any, next: any) => {
    res.setHeader('X-API-Version', API_CONFIG.VERSION)
    res.setHeader('X-API-Name', API_INFO.title)
    res.setHeader('X-API-Docs', API_ENDPOINTS.DOCS)
    next()
  }
}

// Default export
export default {
  ApiServer,
  createApiServer,
  startServer,
  API_CONFIG,
  API_INFO,
  API_ENDPOINTS,
  API_ERROR_CODES,
  createApiUrl,
  validateApiVersion,
  createApiResponse,
  createApiError,
  initializeApi,
  checkApiHealth,
  addApiInfoHeaders
}