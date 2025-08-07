/**
 * Sistema completo de notificações - index de exportações
 */

// Componentes principais
export { NotificationCenter } from './NotificationCenter'
export { NotificationSettings } from './NotificationSettings'

// Context e hooks
export { NotificationProvider, useNotifications } from '@/shared/contexts/NotificationContext'
export type { Notification } from '@/shared/contexts/NotificationContext'

// Hooks específicos de módulos
export { useApprovalNotifications } from '@/modules/approval/hooks/useApprovalNotifications'

// Tipos e interfaces
export type { ApprovalNotificationConfig } from '@/modules/approval/hooks/useApprovalNotifications'