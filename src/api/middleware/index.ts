/**
 * Index - Exportações centralizadas dos middlewares da API
 * Facilita importação e organização dos middlewares
 */

// Middleware de autenticação
export { default as AuthMiddleware } from './AuthMiddleware'

// Middleware de validação
export { 
  default as ValidationMiddleware,
  CommonSchemas,
  createUpdateSchema,
  asyncRefine,
  type ValidationSchemas
} from './ValidationMiddleware'

// Middleware de segurança
export { default as SecurityMiddleware } from './SecurityMiddleware'

// Middleware de logging
export { default as LoggingMiddleware } from './LoggingMiddleware'

// Middleware de tratamento de erros
export { 
  default as ErrorMiddleware,
  ApiError,
  ValidationError,
  AuthenticationError,
  AuthorizationError,
  NotFoundError,
  ConflictError,
  DatabaseError,
  ExternalServiceError,
  RateLimitError
} from './ErrorMiddleware'

// Re-export de tipos úteis
export type { Request, Response, NextFunction } from 'express'

/**
 * Stack completo de middlewares para aplicação Express
 * Ordem recomendada de uso:
 * 
 * 1. SecurityMiddleware (CORS, Helmet, Rate Limiting)
 * 2. LoggingMiddleware (Request/Response logging)
 * 3. ValidationMiddleware (Validação de entrada)
 * 4. AuthMiddleware (Autenticação/Autorização)
 * 5. Business Logic (Controllers e Routes)
 * 6. ErrorMiddleware (Tratamento de erros - deve ser o último)
 */

import express from 'express'

/**
 * Configuração padrão do middleware stack
 * Use esta função para aplicar todos os middlewares de uma vez
 */
export function setupMiddlewareStack(app: express.Application) {
  // 1. Middleware de segurança básica
  app.use(SecurityMiddleware.getHelmetConfig())
  app.use(SecurityMiddleware.getCorsConfig())
  app.use(SecurityMiddleware.getGeneralRateLimit())
  app.use(SecurityMiddleware.sanitizeInput)
  app.use(SecurityMiddleware.detectSQLInjection)
  app.use(SecurityMiddleware.securityLogger)

  // 2. Middleware de logging
  app.use(LoggingMiddleware.requestLogger)
  app.use(LoggingMiddleware.authLogger)

  // 3. Middleware de request validation
  app.use(ErrorMiddleware.validateRequest)
  app.use(ErrorMiddleware.timeout(30000)) // 30 segundos

  // 4. Parse JSON com limite de tamanho
  app.use(express.json({ 
    limit: '10mb',
    strict: true
  }))
  
  // 5. Parse URL encoded
  app.use(express.urlencoded({ 
    extended: true, 
    limit: '10mb' 
  }))

  console.log('✅ Middleware stack configurado com sucesso')
}

/**
 * Configuração de middlewares de finalização
 * Deve ser chamada APÓS as rotas
 */
export function setupFinalMiddlewares(app: express.Application) {
  // Middleware para rotas não encontradas
  app.use(ErrorMiddleware.notFound)
  
  // Middleware de tratamento de erros (deve ser o último)
  app.use(ErrorMiddleware.handle)

  // Configurar handlers globais
  ErrorMiddleware.setupGlobalHandlers()

  console.log('✅ Middlewares de finalização configurados')
}

/**
 * Configuração específica para rotas de autenticação
 * Rate limiting mais restritivo
 */
export function setupAuthMiddlewares(router: express.Router) {
  router.use(SecurityMiddleware.getAuthRateLimit())
  router.use(SecurityMiddleware.createBruteForceProtection({
    windowMs: 15 * 60 * 1000, // 15 minutos
    maxAttempts: 5,
    blockDuration: 30 * 60 * 1000 // 30 minutos de bloqueio
  }))
  
  console.log('✅ Middlewares de autenticação configurados')
}

/**
 * Configuração específica para rotas de upload
 */
export function setupUploadMiddlewares(router: express.Router) {
  router.use(SecurityMiddleware.getUploadRateLimit())
  
  console.log('✅ Middlewares de upload configurados')
}

/**
 * Helper para aplicar validação em rotas específicas
 */
export function withValidation(schemas: ValidationSchemas) {
  return ValidationMiddleware.validate(schemas)
}

/**
 * Helper para aplicar autenticação obrigatória
 */
export function withAuth() {
  return AuthMiddleware.requireAuth
}

/**
 * Helper para aplicar autorização por papel
 */
export function withRole(...roles: string[]) {
  return [
    AuthMiddleware.requireAuth,
    AuthMiddleware.requireRole(...roles)
  ]
}

/**
 * Helper para aplicar verificação de propriedade
 */
export function withOwnership(resourceField?: string) {
  return [
    AuthMiddleware.requireAuth,
    AuthMiddleware.requireOwnership(resourceField)
  ]
}

/**
 * Helper para wrapper de async handlers
 */
export function asyncHandler(fn: Function) {
  return ErrorMiddleware.asyncHandler(fn)
}

/**
 * Helper para logging de operações de negócio
 */
export function withBusinessLog(operation: string, resourceType: string) {
  return LoggingMiddleware.businessLogger(operation, resourceType)
}

export default {
  AuthMiddleware,
  ValidationMiddleware,
  SecurityMiddleware,
  LoggingMiddleware,
  ErrorMiddleware,
  CommonSchemas,
  setupMiddlewareStack,
  setupFinalMiddlewares,
  setupAuthMiddlewares,
  setupUploadMiddlewares,
  withValidation,
  withAuth,
  withRole,
  withOwnership,
  asyncHandler,
  withBusinessLog
}