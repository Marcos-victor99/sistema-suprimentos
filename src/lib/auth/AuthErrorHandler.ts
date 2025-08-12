/**
 * AuthErrorHandler - Sistema centralizado de tratamento de erros de autenticação
 * Padroniza o handling, logging e recovery de erros
 */

// AuthConfigManager removido - usando configuração direta
import type { 
  AuthError, 
  DatabaseError, 
  SessionError, 
  PermissionError 
} from '@/features/auth/types'

// Enum para tipos de erro mais específicos
export enum AuthErrorType {
  // Erros de credenciais
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
  ACCOUNT_DISABLED = 'ACCOUNT_DISABLED',
  ACCOUNT_LOCKED = 'ACCOUNT_LOCKED',
  EMAIL_NOT_VERIFIED = 'EMAIL_NOT_VERIFIED',
  
  // Erros de sessão
  SESSION_EXPIRED = 'SESSION_EXPIRED',
  SESSION_INVALID = 'SESSION_INVALID',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  REFRESH_FAILED = 'REFRESH_FAILED',
  
  // Erros de rede/conexão
  NETWORK_ERROR = 'NETWORK_ERROR',
  CONNECTION_TIMEOUT = 'CONNECTION_TIMEOUT',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
  
  // Erros de validação
  INVALID_EMAIL = 'INVALID_EMAIL',
  WEAK_PASSWORD = 'WEAK_PASSWORD',
  PASSWORDS_DONT_MATCH = 'PASSWORDS_DONT_MATCH',
  
  // Erros de permissão
  INSUFFICIENT_PERMISSIONS = 'INSUFFICIENT_PERMISSIONS',
  ROLE_REQUIRED = 'ROLE_REQUIRED',
  RESOURCE_FORBIDDEN = 'RESOURCE_FORBIDDEN',
  
  // Erros de banco de dados
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  DUPLICATE_EMAIL = 'DUPLICATE_EMAIL',
  DATABASE_CONNECTION = 'DATABASE_CONNECTION',
  CONSTRAINT_VIOLATION = 'CONSTRAINT_VIOLATION',
  
  // Erros de configuração
  SERVICE_MISCONFIGURED = 'SERVICE_MISCONFIGURED',
  ENVIRONMENT_ERROR = 'ENVIRONMENT_ERROR',
  
  // Erros genéricos
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
  OPERATION_FAILED = 'OPERATION_FAILED',
}

// Interface para erro padronizado
export interface StandardAuthError {
  type: AuthErrorType
  message: string
  userMessage: string // Mensagem amigável para o usuário
  code?: string
  statusCode?: number
  retryable: boolean
  shouldLogout: boolean
  metadata?: Record<string, any>
  originalError?: any
}

// Interface para contexto do erro
export interface ErrorContext {
  operation: string // 'login', 'logout', 'refresh', etc.
  userId?: string
  email?: string
  timestamp: Date
  userAgent?: string
  environment: 'demo' | 'supabase' | 'hybrid'
  additionalData?: Record<string, any>
}

// Interface para recovery action
export interface ErrorRecoveryAction {
  type: 'retry' | 'logout' | 'redirect' | 'refresh' | 'ignore'
  delay?: number // Para retry
  redirectTo?: string // Para redirect
  maxRetries?: number // Para retry
  onSuccess?: () => void
  onFailure?: () => void
}

// Mapeamento de erros Supabase para nossos tipos
const SUPABASE_ERROR_MAP: Record<string, AuthErrorType> = {
  'Invalid login credentials': AuthErrorType.INVALID_CREDENTIALS,
  'Email not confirmed': AuthErrorType.EMAIL_NOT_VERIFIED,
  'Too many requests': AuthErrorType.ACCOUNT_LOCKED,
  'Invalid refresh token': AuthErrorType.REFRESH_FAILED,
  'JWT expired': AuthErrorType.TOKEN_EXPIRED,
  'User not found': AuthErrorType.USER_NOT_FOUND,
  'Email already registered': AuthErrorType.DUPLICATE_EMAIL,
  'Password should be at least 6 characters': AuthErrorType.WEAK_PASSWORD,
}

// Mensagens amigáveis para o usuário
const USER_FRIENDLY_MESSAGES: Record<AuthErrorType, string> = {
  [AuthErrorType.INVALID_CREDENTIALS]: 'Email ou senha incorretos. Verifique suas credenciais.',
  [AuthErrorType.ACCOUNT_DISABLED]: 'Sua conta foi desabilitada. Entre em contato com o suporte.',
  [AuthErrorType.ACCOUNT_LOCKED]: 'Conta temporariamente bloqueada. Tente novamente em alguns minutos.',
  [AuthErrorType.EMAIL_NOT_VERIFIED]: 'Verifique seu email antes de fazer login.',
  
  [AuthErrorType.SESSION_EXPIRED]: 'Sua sessão expirou. Faça login novamente.',
  [AuthErrorType.SESSION_INVALID]: 'Sessão inválida. Você será redirecionado para o login.',
  [AuthErrorType.TOKEN_EXPIRED]: 'Sessão expirou. Renovando automaticamente...',
  [AuthErrorType.REFRESH_FAILED]: 'Não foi possível renovar sua sessão. Faça login novamente.',
  
  [AuthErrorType.NETWORK_ERROR]: 'Erro de conexão. Verifique sua internet.',
  [AuthErrorType.CONNECTION_TIMEOUT]: 'Conexão muito lenta. Tente novamente.',
  [AuthErrorType.SERVICE_UNAVAILABLE]: 'Serviço temporariamente indisponível. Tente mais tarde.',
  
  [AuthErrorType.INVALID_EMAIL]: 'Formato de email inválido.',
  [AuthErrorType.WEAK_PASSWORD]: 'Senha deve ter pelo menos 6 caracteres.',
  [AuthErrorType.PASSWORDS_DONT_MATCH]: 'As senhas não coincidem.',
  
  [AuthErrorType.INSUFFICIENT_PERMISSIONS]: 'Você não tem permissão para essa ação.',
  [AuthErrorType.ROLE_REQUIRED]: 'Acesso restrito. Role necessária não encontrada.',
  [AuthErrorType.RESOURCE_FORBIDDEN]: 'Acesso negado a este recurso.',
  
  [AuthErrorType.USER_NOT_FOUND]: 'Usuário não encontrado.',
  [AuthErrorType.DUPLICATE_EMAIL]: 'Este email já está em uso.',
  [AuthErrorType.DATABASE_CONNECTION]: 'Erro interno. Tente novamente.',
  [AuthErrorType.CONSTRAINT_VIOLATION]: 'Dados inválidos fornecidos.',
  
  [AuthErrorType.SERVICE_MISCONFIGURED]: 'Erro de configuração do sistema.',
  [AuthErrorType.ENVIRONMENT_ERROR]: 'Erro do ambiente. Contate o suporte.',
  
  [AuthErrorType.UNKNOWN_ERROR]: 'Erro inesperado. Tente novamente.',
  [AuthErrorType.OPERATION_FAILED]: 'Operação falhou. Tente novamente.',
}

// Configuração de recovery por tipo de erro
const ERROR_RECOVERY_CONFIG: Record<AuthErrorType, ErrorRecoveryAction> = {
  [AuthErrorType.INVALID_CREDENTIALS]: { type: 'ignore' },
  [AuthErrorType.ACCOUNT_DISABLED]: { type: 'logout' },
  [AuthErrorType.ACCOUNT_LOCKED]: { type: 'ignore' },
  [AuthErrorType.EMAIL_NOT_VERIFIED]: { type: 'ignore' },
  
  [AuthErrorType.SESSION_EXPIRED]: { type: 'logout' },
  [AuthErrorType.SESSION_INVALID]: { type: 'logout' },
  [AuthErrorType.TOKEN_EXPIRED]: { type: 'refresh' },
  [AuthErrorType.REFRESH_FAILED]: { type: 'logout' },
  
  [AuthErrorType.NETWORK_ERROR]: { type: 'retry', delay: 2000, maxRetries: 3 },
  [AuthErrorType.CONNECTION_TIMEOUT]: { type: 'retry', delay: 3000, maxRetries: 2 },
  [AuthErrorType.SERVICE_UNAVAILABLE]: { type: 'retry', delay: 5000, maxRetries: 1 },
  
  [AuthErrorType.INVALID_EMAIL]: { type: 'ignore' },
  [AuthErrorType.WEAK_PASSWORD]: { type: 'ignore' },
  [AuthErrorType.PASSWORDS_DONT_MATCH]: { type: 'ignore' },
  
  [AuthErrorType.INSUFFICIENT_PERMISSIONS]: { type: 'ignore' },
  [AuthErrorType.ROLE_REQUIRED]: { type: 'redirect', redirectTo: '/unauthorized' },
  [AuthErrorType.RESOURCE_FORBIDDEN]: { type: 'redirect', redirectTo: '/forbidden' },
  
  [AuthErrorType.USER_NOT_FOUND]: { type: 'ignore' },
  [AuthErrorType.DUPLICATE_EMAIL]: { type: 'ignore' },
  [AuthErrorType.DATABASE_CONNECTION]: { type: 'retry', delay: 1000, maxRetries: 2 },
  [AuthErrorType.CONSTRAINT_VIOLATION]: { type: 'ignore' },
  
  [AuthErrorType.SERVICE_MISCONFIGURED]: { type: 'ignore' },
  [AuthErrorType.ENVIRONMENT_ERROR]: { type: 'ignore' },
  
  [AuthErrorType.UNKNOWN_ERROR]: { type: 'retry', delay: 1000, maxRetries: 1 },
  [AuthErrorType.OPERATION_FAILED]: { type: 'retry', delay: 1000, maxRetries: 1 },
}

// Classe principal para tratamento de erros
export class AuthErrorHandler {
  private static errorCount: Map<string, number> = new Map()
  private static lastErrors: Map<string, Date> = new Map()
  
  /**
   * Normalizar erro para formato padrão
   */
  static normalize(error: any, context: ErrorContext): StandardAuthError {
    // Se já é um erro padronizado, retornar
    if (error && typeof error === 'object' && 'type' in error && 'userMessage' in error) {
      return error as StandardAuthError
    }
    
    let authErrorType = AuthErrorType.UNKNOWN_ERROR
    let code = undefined
    let statusCode = undefined
    let originalMessage = 'Erro desconhecido'
    
    // Determinar tipo do erro
    if (error instanceof AuthError || error instanceof DatabaseError || 
        error instanceof SessionError || error instanceof PermissionError) {
      
      originalMessage = error.message
      code = error.code
      statusCode = error.statusCode
      
      // Mapear mensagem para tipo
      authErrorType = this.mapErrorMessageToType(error.message)
      
    } else if (error && typeof error === 'object') {
      // Erro do Supabase ou similar
      if (error.message && typeof error.message === 'string') {
        originalMessage = error.message
        authErrorType = SUPABASE_ERROR_MAP[error.message] || AuthErrorType.UNKNOWN_ERROR
      }
      
      if (error.code) code = error.code
      if (error.status) statusCode = error.status
      if (error.statusCode) statusCode = error.statusCode
      
    } else if (typeof error === 'string') {
      originalMessage = error
      authErrorType = this.mapErrorMessageToType(error)
      
    } else if (error instanceof Error) {
      originalMessage = error.message
      authErrorType = this.mapErrorMessageToType(error.message)
    }
    
    // Verificar se é erro de rede
    if (this.isNetworkError(error)) {
      authErrorType = AuthErrorType.NETWORK_ERROR
    }
    
    const standardError: StandardAuthError = {
      type: authErrorType,
      message: originalMessage,
      userMessage: USER_FRIENDLY_MESSAGES[authErrorType] || originalMessage,
      code,
      statusCode,
      retryable: this.isRetryable(authErrorType),
      shouldLogout: this.shouldLogout(authErrorType),
      metadata: {
        context,
        timestamp: context.timestamp,
        environment: context.environment,
      },
      originalError: error,
    }
    
    return standardError
  }
  
  /**
   * Lidar com erro de forma inteligente
   */
  static async handle(
    error: any, 
    context: ErrorContext,
    customRecovery?: Partial<ErrorRecoveryAction>
  ): Promise<{ handled: boolean; recovery?: ErrorRecoveryAction; shouldThrow: boolean }> {
    
    const normalizedError = this.normalize(error, context)
    
    // Log do erro
    this.logError(normalizedError, context)
    
    // Incrementar contador de erro
    this.incrementErrorCount(context.operation, normalizedError.type)
    
    // Obter estratégia de recovery
    const defaultRecovery = ERROR_RECOVERY_CONFIG[normalizedError.type]
    const recovery = customRecovery ? { ...defaultRecovery, ...customRecovery } : defaultRecovery
    
    // Verificar se deve executar recovery
    const shouldExecuteRecovery = this.shouldExecuteRecovery(
      context.operation, 
      normalizedError.type, 
      recovery
    )
    
    if (!shouldExecuteRecovery) {
      return { handled: false, shouldThrow: true }
    }
    
    // Executar recovery action
    const recoveryExecuted = await this.executeRecovery(recovery, normalizedError, context)
    
    return {
      handled: recoveryExecuted,
      recovery,
      shouldThrow: !recoveryExecuted
    }
  }
  
  /**
   * Mapear mensagem de erro para tipo
   */
  private static mapErrorMessageToType(message: string): AuthErrorType {
    const lowerMessage = message.toLowerCase()
    
    if (lowerMessage.includes('credential') || lowerMessage.includes('password') || lowerMessage.includes('login')) {
      return AuthErrorType.INVALID_CREDENTIALS
    }
    
    if (lowerMessage.includes('expired') || lowerMessage.includes('session')) {
      return AuthErrorType.SESSION_EXPIRED
    }
    
    if (lowerMessage.includes('network') || lowerMessage.includes('connection')) {
      return AuthErrorType.NETWORK_ERROR
    }
    
    if (lowerMessage.includes('permission') || lowerMessage.includes('forbidden')) {
      return AuthErrorType.INSUFFICIENT_PERMISSIONS
    }
    
    if (lowerMessage.includes('user') && lowerMessage.includes('not found')) {
      return AuthErrorType.USER_NOT_FOUND
    }
    
    if (lowerMessage.includes('email') && lowerMessage.includes('already')) {
      return AuthErrorType.DUPLICATE_EMAIL
    }
    
    return AuthErrorType.UNKNOWN_ERROR
  }
  
  /**
   * Verificar se é erro de rede
   */
  private static isNetworkError(error: any): boolean {
    return (
      error instanceof TypeError ||
      (error && error.name === 'NetworkError') ||
      (error && error.code === 'NETWORK_ERROR') ||
      (error && typeof error.message === 'string' && 
       (error.message.includes('fetch') || error.message.includes('network')))
    )
  }
  
  /**
   * Verificar se erro é recuperável
   */
  private static isRetryable(type: AuthErrorType): boolean {
    return [
      AuthErrorType.NETWORK_ERROR,
      AuthErrorType.CONNECTION_TIMEOUT,
      AuthErrorType.SERVICE_UNAVAILABLE,
      AuthErrorType.DATABASE_CONNECTION,
      AuthErrorType.TOKEN_EXPIRED,
      AuthErrorType.UNKNOWN_ERROR,
    ].includes(type)
  }
  
  /**
   * Verificar se deve fazer logout
   */
  private static shouldLogout(type: AuthErrorType): boolean {
    return [
      AuthErrorType.SESSION_EXPIRED,
      AuthErrorType.SESSION_INVALID,
      AuthErrorType.REFRESH_FAILED,
      AuthErrorType.ACCOUNT_DISABLED,
    ].includes(type)
  }
  
  /**
   * Log do erro
   */
  private static logError(error: StandardAuthError, context: ErrorContext): void {
    // Configuração simplificada para debug
    const enableDebugLog = process.env.NODE_ENV === 'development'
    
    if (!enableDebugLog) return
    
    const logLevel = 'detailed'
    
    const logData = {
      type: error.type,
      message: error.message,
      operation: context.operation,
      userId: context.userId,
      environment: context.environment,
      timestamp: context.timestamp.toISOString(),
      metadata: error.metadata,
    }
    
    if (logLevel === 'minimal') {
      console.error(`[AuthError] ${error.type}: ${error.userMessage}`)
    } else if (logLevel === 'normal') {
      console.error(`[AuthError] ${context.operation}:`, error.userMessage, logData)
    } else if (logLevel === 'verbose') {
      console.group(`🚨 Auth Error: ${error.type}`)
      console.error('User Message:', error.userMessage)
      console.error('Original Message:', error.message)
      console.error('Context:', context)
      console.error('Full Error Data:', logData)
      console.error('Original Error:', error.originalError)
      console.groupEnd()
    }
  }
  
  /**
   * Incrementar contador de erro
   */
  private static incrementErrorCount(operation: string, type: AuthErrorType): void {
    const key = `${operation}:${type}`
    const current = this.errorCount.get(key) || 0
    this.errorCount.set(key, current + 1)
    this.lastErrors.set(key, new Date())
  }
  
  /**
   * Verificar se deve executar recovery
   */
  private static shouldExecuteRecovery(
    operation: string, 
    type: AuthErrorType, 
    recovery: ErrorRecoveryAction
  ): boolean {
    if (recovery.type === 'ignore') return false
    
    // Verificar max retries
    if (recovery.type === 'retry' && recovery.maxRetries) {
      const key = `${operation}:${type}`
      const currentCount = this.errorCount.get(key) || 0
      
      if (currentCount > recovery.maxRetries) {
        return false
      }
    }
    
    return true
  }
  
  /**
   * Executar recovery action
   */
  private static async executeRecovery(
    recovery: ErrorRecoveryAction,
    error: StandardAuthError,
    context: ErrorContext
  ): Promise<boolean> {
    try {
      switch (recovery.type) {
        case 'retry':
          if (recovery.delay) {
            await new Promise(resolve => setTimeout(resolve, recovery.delay))
          }
          return false // Permitir que a operação original seja tentada novamente
          
        case 'logout':
          // Trigger logout via evento
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('auth:force-logout', { 
              detail: { reason: error.type } 
            }))
          }
          return true
          
        case 'redirect':
          if (recovery.redirectTo && typeof window !== 'undefined') {
            window.location.href = recovery.redirectTo
          }
          return true
          
        case 'refresh':
          // Trigger refresh via evento
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('auth:force-refresh'))
          }
          return true
          
        case 'ignore':
        default:
          return false
      }
      
    } catch (recoveryError) {
      console.error('Erro ao executar recovery:', recoveryError)
      return false
    }
  }
  
  /**
   * Criar contexto de erro
   */
  static createContext(
    operation: string, 
    additionalData?: Record<string, any>
  ): ErrorContext {
    return {
      operation,
      timestamp: new Date(),
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'Unknown',
      environment: 'development',
      additionalData,
    }
  }
  
  /**
   * Limpar contadores de erro
   */
  static clearErrorCounts(): void {
    this.errorCount.clear()
    this.lastErrors.clear()
  }
  
  /**
   * Obter estatísticas de erro
   */
  static getErrorStats(): { operation: string; type: string; count: number; lastSeen: Date }[] {
    const stats: { operation: string; type: string; count: number; lastSeen: Date }[] = []
    
    for (const [key, count] of this.errorCount.entries()) {
      const [operation, type] = key.split(':')
      const lastSeen = this.lastErrors.get(key) || new Date()
      
      stats.push({
        operation,
        type,
        count,
        lastSeen,
      })
    }
    
    return stats
  }
}