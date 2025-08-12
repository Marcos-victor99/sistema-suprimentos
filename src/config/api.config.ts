/**
 * Configurações da API - Centralizadas
 * Configurações para comunicação com o backend
 */

export interface ApiConfig {
  baseURL: string
  timeout: number
  retries: number
  healthCheckInterval: number
  enableMockMode: boolean
}

export interface AppConfig extends ApiConfig {
  environment: 'development' | 'staging' | 'production'
  version: string
  debugMode: boolean
  features: {
    useHttpAuth: boolean
    enableAnalytics: boolean
    enableErrorReporting: boolean
  }
}

// Configurações da API por ambiente
const API_CONFIGS: Record<string, ApiConfig> = {
  development: {
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
    timeout: 10000, // 10 segundos
    retries: 3,
    healthCheckInterval: 30000, // 30 segundos
    enableMockMode: import.meta.env.VITE_DEMO_MODE === 'true'
  },
  staging: {
    baseURL: import.meta.env.VITE_API_URL || 'https://api-staging.suprimentos.com',
    timeout: 15000, // 15 segundos
    retries: 2,
    healthCheckInterval: 60000, // 1 minuto
    enableMockMode: false
  },
  production: {
    baseURL: import.meta.env.VITE_API_URL || 'https://api.suprimentos.com',
    timeout: 20000, // 20 segundos
    retries: 2,
    healthCheckInterval: 120000, // 2 minutos
    enableMockMode: false
  }
}

// Detectar ambiente atual
const getCurrentEnvironment = (): keyof typeof API_CONFIGS => {
  const env = import.meta.env.MODE
  if (env === 'production') return 'production'
  if (env === 'staging') return 'staging'
  return 'development'
}

// Configuração atual baseada no ambiente
export const API_CONFIG: ApiConfig = API_CONFIGS[getCurrentEnvironment()]

// Configuração completa da aplicação
export const APP_CONFIG: AppConfig = {
  ...API_CONFIG,
  environment: getCurrentEnvironment(),
  version: import.meta.env.VITE_APP_VERSION || '1.0.0',
  debugMode: import.meta.env.DEV || false,
  features: {
    useHttpAuth: !API_CONFIG.enableMockMode,
    enableAnalytics: getCurrentEnvironment() === 'production',
    enableErrorReporting: getCurrentEnvironment() !== 'development'
  }
}

// Endpoints da API
export const API_ENDPOINTS = {
  // Health check
  HEALTH: '/health',
  
  // Autenticação
  AUTH: {
    LOGIN: '/api/v1/auth/login',
    LOGOUT: '/api/v1/auth/logout',
    REFRESH: '/api/v1/auth/refresh',
    REGISTER: '/api/v1/auth/register',
    PROFILE: '/api/v1/auth/profile',
    UPDATE_PROFILE: '/api/v1/auth/profile',
    CHANGE_PASSWORD: '/api/v1/auth/password',
    PERMISSIONS: '/api/v1/auth/permissions',
    VERIFY_TOKEN: '/api/v1/auth/verify'
  },
  
  // Solicitações
  SOLICITATIONS: {
    LIST: '/api/v1/solicitations',
    CREATE: '/api/v1/solicitations',
    GET: (id: string) => `/api/v1/solicitations/${id}`,
    UPDATE: (id: string) => `/api/v1/solicitations/${id}`,
    DELETE: (id: string) => `/api/v1/solicitations/${id}`,
    BULK_ACTIONS: '/api/v1/solicitations/bulk',
    SEARCH: '/api/v1/solicitations/search',
    EXPORT: '/api/v1/solicitations/export'
  },
  
  // Aprovações
  APPROVALS: {
    QUEUE: '/api/v1/approvals/queue',
    HISTORY: '/api/v1/approvals/history',
    APPROVE: (id: string) => `/api/v1/approvals/${id}/approve`,
    REJECT: (id: string) => `/api/v1/approvals/${id}/reject`,
    METRICS: '/api/v1/approvals/metrics'
  },
  
  // Pedidos
  ORDERS: {
    LIST: '/api/v1/orders',
    CREATE: '/api/v1/orders',
    GET: (id: string) => `/api/v1/orders/${id}`,
    UPDATE: (id: string) => `/api/v1/orders/${id}`,
    DELETE: (id: string) => `/api/v1/orders/${id}`
  },
  
  // Fornecedores
  SUPPLIERS: {
    LIST: '/api/v1/suppliers',
    CREATE: '/api/v1/suppliers',
    GET: (id: string) => `/api/v1/suppliers/${id}`,
    UPDATE: (id: string) => `/api/v1/suppliers/${id}`,
    DELETE: (id: string) => `/api/v1/suppliers/${id}`
  },
  
  // Relatórios
  REPORTS: {
    DASHBOARD: '/api/v1/reports/dashboard',
    SOLICITATIONS: '/api/v1/reports/solicitations',
    SUPPLIERS: '/api/v1/reports/suppliers',
    PERFORMANCE: '/api/v1/reports/performance'
  }
} as const

// Configurações de cache
export const CACHE_CONFIG = {
  // Tempo de vida do cache em segundos
  ttl: {
    short: 300,    // 5 minutos
    medium: 900,   // 15 minutos
    long: 3600,    // 1 hora
    extended: 86400 // 24 horas
  },
  
  // Chaves de cache
  keys: {
    user: 'auth:user',
    permissions: 'auth:permissions',
    solicitations: 'data:solicitations',
    suppliers: 'data:suppliers',
    dashboard: 'data:dashboard'
  }
}

// Headers padrão
export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  'X-Client-Version': APP_CONFIG.version,
  'X-Client-Platform': 'web'
}

// Configurações de retry
export const RETRY_CONFIG = {
  maxRetries: API_CONFIG.retries,
  baseDelay: 1000, // 1 segundo
  maxDelay: 10000, // 10 segundos
  backoffFactor: 2,
  retryCondition: (error: any) => {
    // Retry em caso de erro de rede ou timeout
    return !error.response || 
           error.response.status >= 500 || 
           error.response.status === 429 || // Rate limiting
           error.code === 'NETWORK_ERROR' ||
           error.code === 'TIMEOUT'
  }
}

// Log das configurações no modo desenvolvimento
if (APP_CONFIG.debugMode) {
  console.group('🔧 Configurações da API')
  console.log('Environment:', APP_CONFIG.environment)
  console.log('Base URL:', API_CONFIG.baseURL)
  console.log('Timeout:', API_CONFIG.timeout + 'ms')
  console.log('Mock Mode:', API_CONFIG.enableMockMode)
  console.log('Features:', APP_CONFIG.features)
  console.groupEnd()
}

export default {
  API_CONFIG,
  APP_CONFIG,
  API_ENDPOINTS,
  CACHE_CONFIG,
  DEFAULT_HEADERS,
  RETRY_CONFIG
}