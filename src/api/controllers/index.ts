/**
 * Index - Exportações centralizadas dos controllers da API
 * Facilita importação e organização dos controllers
 */

// Controllers principais
export { default as AuthController } from './AuthController'
export { default as SolicitationController } from './SolicitationController'
export { default as ApprovalController } from './ApprovalController'

// Re-export de tipos úteis
export type { Request, Response } from 'express'

/**
 * Mapeamento de controllers por recurso
 * Útil para roteamento dinâmico e documentação
 */
export const CONTROLLERS = {
  auth: 'AuthController',
  solicitations: 'SolicitationController',
  approvals: 'ApprovalController'
} as const

/**
 * Endpoints disponíveis por controller
 * Documentação dos endpoints implementados
 */
export const CONTROLLER_ENDPOINTS = {
  AuthController: [
    'POST /api/v1/auth/login',
    'POST /api/v1/auth/logout',
    'POST /api/v1/auth/refresh',
    'POST /api/v1/auth/register',
    'GET /api/v1/auth/profile',
    'PUT /api/v1/auth/profile',
    'PUT /api/v1/auth/password',
    'POST /api/v1/auth/forgot-password',
    'GET /api/v1/auth/verify',
    'GET /api/v1/auth/permissions'
  ],
  
  SolicitationController: [
    'GET /api/v1/solicitations',
    'GET /api/v1/solicitations/:id',
    'POST /api/v1/solicitations',
    'PUT /api/v1/solicitations/:id',
    'PATCH /api/v1/solicitations/:id/status',
    'DELETE /api/v1/solicitations/:id',
    'GET /api/v1/solicitations/stats'
  ],
  
  ApprovalController: [
    'GET /api/v1/approvals/pending',
    'GET /api/v1/approvals/history',
    'POST /api/v1/approvals/:solicitationId/approve',
    'POST /api/v1/approvals/:solicitationId/reject',
    'GET /api/v1/approvals/:solicitationId/details',
    'GET /api/v1/approvals/stats'
  ]
} as const

/**
 * Permissões necessárias por endpoint
 * Mapeamento de endpoints para permissões RBAC
 */
export const ENDPOINT_PERMISSIONS = {
  // Auth endpoints (públicos ou auto-gerenciados)
  'POST /api/v1/auth/login': [],
  'POST /api/v1/auth/refresh': [],
  'GET /api/v1/auth/profile': ['authenticated'],
  'PUT /api/v1/auth/profile': ['authenticated'],
  'PUT /api/v1/auth/password': ['authenticated'],
  'POST /api/v1/auth/register': ['admin'],
  
  // Solicitation endpoints
  'GET /api/v1/solicitations': ['solicitations.read'],
  'GET /api/v1/solicitations/:id': ['solicitations.read'],
  'POST /api/v1/solicitations': ['solicitations.create'],
  'PUT /api/v1/solicitations/:id': ['solicitations.update'],
  'DELETE /api/v1/solicitations/:id': ['solicitations.delete'],
  'PATCH /api/v1/solicitations/:id/status': ['solicitations.update', 'approvals.create'],
  
  // Approval endpoints
  'GET /api/v1/approvals/pending': ['approvals.read'],
  'GET /api/v1/approvals/history': ['approvals.read'],
  'POST /api/v1/approvals/:solicitationId/approve': ['approvals.create'],
  'POST /api/v1/approvals/:solicitationId/reject': ['approvals.create'],
  'GET /api/v1/approvals/:solicitationId/details': ['approvals.read']
} as const

/**
 * Validações necessárias por endpoint
 * Mapeamento de schemas de validação
 */
export const ENDPOINT_VALIDATIONS = {
  'POST /api/v1/auth/login': ['LoginSchema'],
  'POST /api/v1/auth/register': ['RegisterSchema'],
  'PUT /api/v1/auth/profile': ['UpdateProfileSchema'],
  'PUT /api/v1/auth/password': ['ChangePasswordSchema'],
  'POST /api/v1/auth/forgot-password': ['ForgotPasswordSchema'],
  'POST /api/v1/auth/refresh': ['RefreshTokenSchema'],
  
  'POST /api/v1/solicitations': ['CreateSolicitacaoSchema'],
  'PUT /api/v1/solicitations/:id': ['UpdateSolicitacaoSchema'],
  'PATCH /api/v1/solicitations/:id/status': ['ChangeStatusSchema'],
  'GET /api/v1/solicitations': ['SolicitationFiltersSchema'],
  
  'POST /api/v1/approvals/:solicitationId/approve': ['ApprovalDecisionSchema'],
  'POST /api/v1/approvals/:solicitationId/reject': ['ApprovalDecisionSchema'],
  'GET /api/v1/approvals/pending': ['ApprovalFiltersSchema'],
  'GET /api/v1/approvals/history': ['ApprovalFiltersSchema']
} as const

/**
 * Helper para verificar se endpoint requer autenticação
 */
export function requiresAuth(endpoint: string): boolean {
  return !['POST /api/v1/auth/login', 'POST /api/v1/auth/refresh'].includes(endpoint)
}

/**
 * Helper para obter permissões necessárias para um endpoint
 */
export function getEndpointPermissions(endpoint: string): string[] {
  return ENDPOINT_PERMISSIONS[endpoint as keyof typeof ENDPOINT_PERMISSIONS] || []
}

/**
 * Helper para verificar se endpoint requer papel específico
 */
export function getRequiredRole(endpoint: string): string | null {
  const permissions = getEndpointPermissions(endpoint)
  
  if (permissions.includes('admin')) return 'admin'
  if (permissions.some(p => p.includes('approvals'))) return 'aprovador'
  if (permissions.some(p => p.includes('orders'))) return 'comprador'
  
  return null
}

/**
 * Status codes padrão por operação
 */
export const HTTP_STATUS = {
  // Success
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  
  // Client Errors
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  
  // Server Errors
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503
} as const

/**
 * Resposta padrão de sucesso
 */
export interface ApiSuccessResponse<T = any> {
  success: true
  message?: string
  data?: T
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

/**
 * Resposta padrão de erro
 */
export interface ApiErrorResponse {
  success: false
  error: string
  code: string
  statusCode: number
  details?: any
  timestamp: string
  requestId?: string
}

/**
 * Helper para criar resposta de sucesso padronizada
 */
export function createSuccessResponse<T>(
  data?: T, 
  message?: string, 
  pagination?: any
): ApiSuccessResponse<T> {
  const response: ApiSuccessResponse<T> = { success: true }
  
  if (message) response.message = message
  if (data !== undefined) response.data = data
  if (pagination) response.pagination = pagination
  
  return response
}

/**
 * Helper para validar ID de recurso
 */
export function validateResourceId(id: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  return uuidRegex.test(id)
}

/**
 * Helper para sanitizar dados de resposta (remover campos sensíveis)
 */
export function sanitizeResponse<T extends Record<string, any>>(
  data: T, 
  fieldsToRemove: string[] = ['password', 'password_hash', 'secret', 'token']
): Partial<T> {
  const sanitized = { ...data }
  
  fieldsToRemove.forEach(field => {
    delete sanitized[field]
  })
  
  return sanitized
}

/**
 * Controllers futuros planejados
 * TODO: Implementar na próxima fase
 */
export const PLANNED_CONTROLLERS = [
  'OrderController',      // Gestão de pedidos de compra
  'SupplierController',   // Gestão de fornecedores
  'ReportController',     // Relatórios e dashboard
  'UserController',       // Gestão de usuários (admin)
  'SettingsController',   // Configurações do sistema
  'NotificationController', // Notificações
  'AuditController',      // Logs de auditoria
  'FileController',       // Upload/download de arquivos
  'DashboardController'   // Métricas e KPIs
] as const

export default {
  AuthController,
  SolicitationController,
  ApprovalController,
  CONTROLLERS,
  CONTROLLER_ENDPOINTS,
  ENDPOINT_PERMISSIONS,
  ENDPOINT_VALIDATIONS,
  HTTP_STATUS,
  createSuccessResponse,
  validateResourceId,
  sanitizeResponse,
  requiresAuth,
  getEndpointPermissions,
  getRequiredRole
}