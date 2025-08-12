/**
 * Index - Exportações centralizadas dos serviços da API
 * Facilita importação e organização dos serviços de negócio
 */

// Serviços principais
export { default as AuthService } from './AuthService'
export { default as SolicitationService } from './SolicitationService'
export { default as ApprovalService } from './ApprovalService'
export { default as NotificationService } from './NotificationService'

// Re-export de tipos e interfaces dos serviços
export type {
  LoginDTO,
  RegisterDTO,
  UpdateProfileDTO,
  AuthTokens,
  AuthResult,
  TokenPayload
} from './AuthService'

export type {
  CreateSolicitacaoDTO,
  CreateItemSolicitacaoDTO,
  UpdateSolicitacaoDTO,
  SolicitationFiltersDTO,
  ChangeStatusDTO,
  SolicitationStats
} from './SolicitationService'

export type {
  ApprovalDecisionDTO,
  ApprovalFiltersDTO,
  SetApproversDTO,
  ApprovalWorkflowRule
} from './ApprovalService'

export type {
  NotificationData,
  EmailNotificationData,
  PushNotificationData,
  NotificationType,
  NotificationPriority,
  NotificationChannel
} from './NotificationService'

/**
 * Mapeamento de serviços por domínio
 * Útil para injeção de dependência e testes
 */
export const SERVICES = {
  auth: 'AuthService',
  solicitation: 'SolicitationService',
  approval: 'ApprovalService',
  notification: 'NotificationService'
} as const

/**
 * Métodos disponíveis por serviço
 * Documentação dos métodos implementados
 */
export const SERVICE_METHODS = {
  AuthService: [
    'authenticate',
    'register',
    'refreshToken',
    'verifyToken',
    'getProfile',
    'updateProfile',
    'changePassword',
    'initPasswordReset',
    'getUserPermissions',
    'hasPermission',
    'hasRole',
    'validatePasswordStrength',
    'sanitizeUserData',
    'isUserActive',
    'deactivateUser',
    'reactivateUser'
  ],
  
  SolicitationService: [
    'list',
    'getById',
    'create',
    'update',
    'changeStatus',
    'delete',
    'getStats'
  ],
  
  ApprovalService: [
    'listPending',
    'getHistory',
    'approve',
    'reject',
    'getApprovalDetails',
    'getStats'
  ],
  
  NotificationService: [
    'send',
    'notifyNewSolicitation',
    'notifyStatusChange',
    'notifyApproval',
    'notifyRejection',
    'notifyDeadlineReminder',
    'getUserNotifications',
    'markAsRead',
    'markAllAsRead'
  ]
} as const

/**
 * Configurações padrão dos serviços
 */
export const SERVICE_CONFIGS = {
  auth: {
    JWT_SECRET: process.env.JWT_SECRET || 'jwt_secret_dev',
    ACCESS_TOKEN_EXPIRY: '15m',
    REFRESH_TOKEN_EXPIRY: '7d',
    SALT_ROUNDS: 12
  },
  
  notification: {
    DEFAULT_CHANNELS: ['in_app'] as NotificationChannel[],
    EMAIL_ENABLED: process.env.EMAIL_ENABLED === 'true',
    PUSH_ENABLED: process.env.PUSH_ENABLED === 'true',
    SMS_ENABLED: process.env.SMS_ENABLED === 'true'
  },
  
  solicitation: {
    MAX_ITEMS_PER_REQUEST: 50,
    DEFAULT_PAGE_SIZE: 10,
    MAX_PAGE_SIZE: 100,
    EDITABLE_STATUSES: ['fila_solicitacao', 'validacao'],
    DELETABLE_STATUSES: ['fila_solicitacao', 'validacao']
  },
  
  approval: {
    AUTO_APPROVAL_THRESHOLD: 1000, // Valor em reais para aprovação automática
    URGENT_APPROVAL_DAYS: 3,
    HIGH_VALUE_THRESHOLD: 50000,
    CRITICAL_VALUE_THRESHOLD: 100000
  }
} as const

/**
 * Regras de negócio centralizadas
 */
export const BUSINESS_RULES = {
  // Regras de aprovação por valor
  APPROVAL_RULES: [
    {
      min_value: 0,
      max_value: 10000,
      required_approvers: ['solicitante'],
      auto_approve: false
    },
    {
      min_value: 10001,
      max_value: 50000,
      required_approvers: ['solicitante', 'aprovador'],
      auto_approve: false
    },
    {
      min_value: 50001,
      max_value: 100000,
      required_approvers: ['solicitante', 'aprovador', 'admin'],
      auto_approve: false
    },
    {
      min_value: 100001,
      max_value: Number.MAX_SAFE_INTEGER,
      required_approvers: ['solicitante', 'aprovador', 'admin'],
      auto_approve: false,
      requires_board_approval: true
    }
  ],
  
  // Status de transição válidos
  STATUS_TRANSITIONS: {
    'fila_solicitacao': ['validacao', 'arquivado_reprovado'],
    'validacao': ['cotacao', 'pedido_reprovado'],
    'cotacao': ['cotacao_ganhadora', 'pedido_reprovado'],
    'cotacao_ganhadora': ['homologacao_tecnica', 'pedido_reprovado'],
    'homologacao_tecnica': ['aprovacao_solicitante', 'homologacao_reprovada'],
    'homologacao_reprovada': ['cotacao', 'arquivado_reprovado'],
    'aprovacao_solicitante': ['aprovacao_diretoria', 'pedido_reprovado'],
    'aprovacao_diretoria': ['pedido_aprovado', 'segunda_aprovacao', 'pedido_reprovado'],
    'segunda_aprovacao': ['pedido_aprovado', 'pedido_reprovado'],
    'pedido_aprovado': ['contrato_oc'],
    'contrato_oc': ['pagamento'],
    'pagamento': ['recebimento'],
    'recebimento': ['concluido'],
    'concluido': ['arquivado_concluido'],
    'pedido_reprovado': ['arquivado_reprovado']
  },
  
  // Prazos por status (em dias)
  STATUS_DEADLINES: {
    'fila_solicitacao': 2,
    'validacao': 3,
    'cotacao': 7,
    'cotacao_ganhadora': 2,
    'homologacao_tecnica': 5,
    'aprovacao_solicitante': 3,
    'aprovacao_diretoria': 5,
    'segunda_aprovacao': 3,
    'contrato_oc': 7,
    'pagamento': 15,
    'recebimento': 10
  }
} as const

/**
 * Tipos de erro comuns nos serviços
 */
export const SERVICE_ERRORS = {
  AUTH: {
    INVALID_CREDENTIALS: 'Email ou senha incorretos',
    USER_INACTIVE: 'Usuário inativo',
    TOKEN_EXPIRED: 'Token expirado',
    TOKEN_INVALID: 'Token inválido',
    INSUFFICIENT_PERMISSIONS: 'Permissões insuficientes'
  },
  
  SOLICITATION: {
    NOT_FOUND: 'Solicitação não encontrada',
    ACCESS_DENIED: 'Acesso negado à solicitação',
    INVALID_STATUS_TRANSITION: 'Transição de status inválida',
    CANNOT_EDIT: 'Solicitação não pode ser editada',
    CANNOT_DELETE: 'Solicitação não pode ser excluída'
  },
  
  APPROVAL: {
    CANNOT_APPROVE: 'Usuário não pode aprovar esta solicitação',
    ALREADY_APPROVED: 'Solicitação já foi aprovada',
    REJECTION_REASON_REQUIRED: 'Motivo da rejeição é obrigatório'
  },
  
  NOTIFICATION: {
    SEND_FAILED: 'Falha ao enviar notificação',
    INVALID_CHANNEL: 'Canal de notificação inválido',
    USER_NOT_FOUND: 'Usuário não encontrado para notificação'
  }
} as const

/**
 * Helper para validar transição de status
 */
export function isValidStatusTransition(
  currentStatus: string, 
  newStatus: string
): boolean {
  const validTransitions = BUSINESS_RULES.STATUS_TRANSITIONS[currentStatus as keyof typeof BUSINESS_RULES.STATUS_TRANSITIONS] || []
  return validTransitions.includes(newStatus)
}

/**
 * Helper para obter regra de aprovação por valor
 */
export function getApprovalRuleByValue(valor: number) {
  return BUSINESS_RULES.APPROVAL_RULES.find(
    rule => valor >= rule.min_value && valor <= rule.max_value
  )
}

/**
 * Helper para calcular prazo de vencimento
 */
export function calculateDeadline(
  status: string, 
  createdAt: Date = new Date()
): Date {
  const deadlineDays = BUSINESS_RULES.STATUS_DEADLINES[status as keyof typeof BUSINESS_RULES.STATUS_DEADLINES] || 7
  const deadline = new Date(createdAt)
  deadline.setDate(deadline.getDate() + deadlineDays)
  return deadline
}

/**
 * Helper para verificar se status requer aprovação
 */
export function requiresApproval(status: string): boolean {
  return ['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao'].includes(status)
}

/**
 * Helper para obter próximo status após aprovação
 */
export function getNextStatusAfterApproval(
  currentStatus: string, 
  approved: boolean, 
  valor: number = 0
): string {
  if (!approved) {
    return 'pedido_reprovado'
  }

  switch (currentStatus) {
    case 'aprovacao_solicitante':
      return 'aprovacao_diretoria'
    case 'aprovacao_diretoria':
      return valor > SERVICE_CONFIGS.approval.CRITICAL_VALUE_THRESHOLD 
        ? 'segunda_aprovacao' 
        : 'pedido_aprovado'
    case 'segunda_aprovacao':
      return 'pedido_aprovado'
    default:
      return currentStatus
  }
}

/**
 * Helper para sanitizar dados sensíveis
 */
export function sanitizeServiceData<T extends Record<string, any>>(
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
 * Helper para logging estruturado de serviços
 */
export function logServiceOperation(
  service: string, 
  method: string, 
  userId?: string, 
  metadata?: any
): void {
  console.log(`[${service}] ${method}`, {
    timestamp: new Date().toISOString(),
    userId,
    metadata
  })
}

/**
 * Serviços futuros planejados
 */
export const PLANNED_SERVICES = [
  'OrderService',         // Gestão de pedidos de compra
  'SupplierService',      // Gestão de fornecedores
  'ReportService',        // Relatórios e analytics
  'UserService',          // Gestão avançada de usuários
  'FileService',          // Upload/download de arquivos
  'AuditService',         // Logs e trilhas de auditoria
  'IntegrationService',   // Integrações externas
  'SettingsService',      // Configurações do sistema
  'DashboardService',     // Métricas e KPIs
  'EmailService',         // Template e envio de emails
  'WorkflowService',      // Fluxos de trabalho customizáveis
  'BudgetService'         // Controle orçamentário
] as const

export default {
  AuthService,
  SolicitationService,
  ApprovalService,
  NotificationService,
  SERVICES,
  SERVICE_METHODS,
  SERVICE_CONFIGS,
  BUSINESS_RULES,
  SERVICE_ERRORS,
  isValidStatusTransition,
  getApprovalRuleByValue,
  calculateDeadline,
  requiresApproval,
  getNextStatusAfterApproval,
  sanitizeServiceData,
  logServiceOperation
}