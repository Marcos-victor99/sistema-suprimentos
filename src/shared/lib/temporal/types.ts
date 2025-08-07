/**
 * Tipos para integração com Temporal.io
 * Sistema de workflow para aprovações e processamento de solicitações
 */

export interface ApprovalWorkflow {
  id: string
  name: string
  version: number
  conditions: WorkflowConditions
  steps: ApprovalStep[]
  settings: WorkflowSettings
}

export interface WorkflowConditions {
  minValue?: number
  maxValue?: number
  costCenterIds?: string[]
  categories?: string[]
  requesterRoles?: string[]
  priorities?: ('baixa' | 'media' | 'alta' | 'urgente')[]
}

export interface ApprovalStep {
  stepNumber: number
  name: string
  type: 'user' | 'role' | 'rule'
  approvers: ApproverConfig[]
  requireAllApprovers: boolean
  timeoutHours?: number
  escalationAction?: EscalationAction
}

export interface ApproverConfig {
  type: 'user' | 'role' | 'manager' | 'cost_center_owner'
  value: string // user_id, role_name, etc
  isRequired: boolean
}

export interface EscalationAction {
  type: 'auto_approve' | 'escalate' | 'notify_skip'
  escalateToRole?: string
  escalateToUser?: string
  maxEscalationLevels?: number
  notifyOriginalApprover?: boolean
}

export interface WorkflowSettings {
  autoApproveThreshold?: number
  notificationChannels: ('email' | 'in_app' | 'sms' | 'whatsapp')[]
  enableTimeouts?: boolean
  enableEscalation?: boolean
}

export interface ApprovalDecision {
  decision: 'approved' | 'rejected' | 'more_info'
  approver: string
  comments?: string
  timestamp: Date
}

export interface ApprovalResult {
  result: 'approved' | 'rejected' | 'timeout'
  reason?: string
  completedSteps: number
  totalSteps: number
  finalApprover?: string
}

export interface NotificationData {
  type: 'approval_required' | 'approval_timeout' | 'escalation' | 'completed'
  solicitationId: string
  stepNumber: number
  priority?: 'normal' | 'high' | 'urgent'
  metadata?: Record<string, unknown>
}

export interface Approver {
  id: string
  name: string
  email: string
  phone?: string
  role: string
  isActive: boolean
}

// Workflow execution state
export interface WorkflowExecution {
  id: string
  solicitationId: string
  workflowId: string
  currentStep: number
  status: 'running' | 'completed' | 'failed' | 'cancelled'
  startedAt: Date
  completedAt?: Date
  result?: ApprovalResult
  metadata?: Record<string, unknown>
}

export interface PendingApproval {
  id: string
  executionId: string
  stepNumber: number
  approverId: string
  status: 'pending' | 'approved' | 'rejected' | 'timeout'
  comments?: string
  createdAt: Date
  decidedAt?: Date
}

// Temporal workflow signal types
export interface WorkflowSignals {
  approvalDecision: (decision: ApprovalDecision) => void
  additionalInfoProvided: (info: Record<string, unknown>) => void
  cancelWorkflow: (reason: string) => void
  timeoutStep: (stepNumber: number) => void
}

// Temporal activity types
export interface WorkflowActivities {
  sendNotification: (userId: string, notification: NotificationData) => Promise<void>
  updateSolicitationStatus: (solicitationId: string, status: string) => Promise<void>
  getApprovers: (step: ApprovalStep, solicitationId: string) => Promise<Approver[]>
  recordApprovalStep: (solicitationId: string, stepNumber: number, decision: string) => Promise<void>
  checkBudgetAvailability: (costCenterId: string, amount: number) => Promise<boolean>
  validateSolicitation: (solicitationId: string) => Promise<boolean>
  getUserEmail: (userId: string) => Promise<string>
  getUserPhone: (userId: string) => Promise<string | null>
  findDirectManager: (userId: string) => Promise<Approver | null>
}

// Pre-defined workflows
export const PREDEFINED_WORKFLOWS: ApprovalWorkflow[] = [
  {
    id: 'workflow_small_purchases',
    name: 'Compras Pequenas (até R$ 5.000)',
    version: 1,
    conditions: {
      maxValue: 5000.00
    },
    steps: [
      {
        stepNumber: 1,
        name: 'Aprovação do Gestor Direto',
        type: 'role',
        approvers: [
          {
            type: 'manager',
            value: 'direct_manager',
            isRequired: true
          }
        ],
        requireAllApprovers: true,
        timeoutHours: 48,
        escalationAction: {
          type: 'notify_skip'
        }
      }
    ],
    settings: {
      autoApproveThreshold: 1000.00,
      notificationChannels: ['email', 'in_app'],
      enableTimeouts: true,
      enableEscalation: true
    }
  },
  {
    id: 'workflow_medium_purchases',
    name: 'Compras Médias (R$ 5.001 - R$ 25.000)',
    version: 1,
    conditions: {
      minValue: 5000.01,
      maxValue: 25000.00
    },
    steps: [
      {
        stepNumber: 1,
        name: 'Aprovação do Gestor Direto',
        type: 'role',
        approvers: [
          {
            type: 'manager',
            value: 'direct_manager',
            isRequired: true
          }
        ],
        requireAllApprovers: true,
        timeoutHours: 24
      },
      {
        stepNumber: 2,
        name: 'Aprovação Financeira',
        type: 'role',
        approvers: [
          {
            type: 'role',
            value: 'financial_manager',
            isRequired: true
          }
        ],
        requireAllApprovers: true,
        timeoutHours: 48
      }
    ],
    settings: {
      notificationChannels: ['email', 'in_app', 'sms'],
      enableTimeouts: true,
      enableEscalation: true
    }
  },
  {
    id: 'workflow_large_purchases',
    name: 'Compras Grandes (acima de R$ 25.000)',
    version: 1,
    conditions: {
      minValue: 25000.01
    },
    steps: [
      {
        stepNumber: 1,
        name: 'Aprovação do Gestor Direto',
        type: 'role',
        approvers: [
          {
            type: 'manager',
            value: 'direct_manager',
            isRequired: true
          }
        ],
        requireAllApprovers: true,
        timeoutHours: 24
      },
      {
        stepNumber: 2,
        name: 'Aprovação Financeira + Compras',
        type: 'role',
        approvers: [
          {
            type: 'role',
            value: 'financial_manager',
            isRequired: true
          },
          {
            type: 'role',
            value: 'procurement_manager',
            isRequired: true
          }
        ],
        requireAllApprovers: true,
        timeoutHours: 48
      },
      {
        stepNumber: 3,
        name: 'Aprovação da Diretoria',
        type: 'role',
        approvers: [
          {
            type: 'role',
            value: 'director',
            isRequired: true
          }
        ],
        requireAllApprovers: true,
        timeoutHours: 72,
        escalationAction: {
          type: 'auto_approve'
        }
      }
    ],
    settings: {
      notificationChannels: ['email', 'in_app', 'sms', 'whatsapp'],
      enableTimeouts: true,
      enableEscalation: true
    }
  }
]

export default ApprovalWorkflow