/**
 * NotificationService - Serviço de notificações
 * Gerencia envio de notificações in-app, email e push
 */

import { getPrismaClient } from '@/lib/database/prisma-client'
import { DatabaseError } from '../middleware/ErrorMiddleware'
import type { Usuario, Solicitacao, StatusSolicitacao } from '@prisma/client'

const prisma = getPrismaClient()

// Interfaces para DTOs
export interface NotificationData {
  title: string
  message: string
  type: NotificationType
  priority: NotificationPriority
  action_url?: string
  metadata?: Record<string, any>
}

export interface EmailNotificationData {
  to: string[]
  cc?: string[]
  bcc?: string[]
  subject: string
  html_content: string
  text_content?: string
  template?: string
  template_data?: Record<string, any>
}

export interface PushNotificationData {
  title: string
  body: string
  icon?: string
  badge?: string
  action_url?: string
  data?: Record<string, any>
}

export type NotificationType = 
  | 'solicitation_created'
  | 'solicitation_approved'
  | 'solicitation_rejected'
  | 'status_changed'
  | 'deadline_reminder'
  | 'budget_alert'
  | 'system_update'

export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent'

export type NotificationChannel = 'in_app' | 'email' | 'push' | 'sms'

export class NotificationService {
  /**
   * Enviar notificação geral
   */
  static async send(
    userId: string,
    notification: NotificationData,
    channels: NotificationChannel[] = ['in_app']
  ): Promise<void> {
    try {
      const promises = []

      // Notificação in-app (sempre criar no banco)
      if (channels.includes('in_app')) {
        promises.push(this.createInAppNotification(userId, notification))
      }

      // Email
      if (channels.includes('email')) {
        promises.push(this.sendEmailNotification(userId, notification))
      }

      // Push notification
      if (channels.includes('push')) {
        promises.push(this.sendPushNotification(userId, notification))
      }

      // SMS (futuro)
      if (channels.includes('sms')) {
        promises.push(this.sendSMSNotification(userId, notification))
      }

      await Promise.allSettled(promises)
    } catch (error) {
      console.error('[NotificationService] Erro ao enviar notificação:', error)
      throw new DatabaseError('Erro ao enviar notificação')
    }
  }

  /**
   * Notificar nova solicitação criada
   */
  static async notifyNewSolicitation(solicitation: any): Promise<void> {
    try {
      // Buscar aprovadores que devem ser notificados
      const approvers = await this.getApproversForSolicitation(solicitation)

      const notification: NotificationData = {
        title: 'Nova Solicitação para Aprovação',
        message: `Solicitação "${solicitation.titulo}" criada por ${solicitation.solicitante.nome_completo}`,
        type: 'solicitation_created',
        priority: this.getPriorityByValue(solicitation.valor_total_estimado),
        action_url: `/approvals/${solicitation.id}`,
        metadata: {
          solicitation_id: solicitation.id,
          solicitante: solicitation.solicitante.nome_completo,
          valor: solicitation.valor_total_estimado
        }
      }

      // Enviar para cada aprovador
      const promises = approvers.map(approver => 
        this.send(approver.id, notification, ['in_app', 'email'])
      )

      await Promise.allSettled(promises)
    } catch (error) {
      console.error('[NotificationService] Erro ao notificar nova solicitação:', error)
    }
  }

  /**
   * Notificar mudança de status
   */
  static async notifyStatusChange(
    solicitation: any, 
    previousStatus: StatusSolicitacao, 
    newStatus: StatusSolicitacao, 
    changedBy: Usuario
  ): Promise<void> {
    try {
      const recipients = await this.getRecipientsForStatusChange(solicitation, newStatus)

      const statusDescriptions = this.getStatusDescriptions()
      const notification: NotificationData = {
        title: 'Status da Solicitação Alterado',
        message: `Solicitação "${solicitation.titulo}" alterada de "${statusDescriptions[previousStatus]}" para "${statusDescriptions[newStatus]}" por ${changedBy.nome_completo}`,
        type: 'status_changed',
        priority: this.getPriorityByStatus(newStatus),
        action_url: `/solicitations/${solicitation.id}`,
        metadata: {
          solicitation_id: solicitation.id,
          previous_status: previousStatus,
          new_status: newStatus,
          changed_by: changedBy.nome_completo
        }
      }

      // Enviar para recipients relevantes
      const promises = recipients.map(recipient => 
        this.send(recipient.id, notification, ['in_app', 'email'])
      )

      await Promise.allSettled(promises)
    } catch (error) {
      console.error('[NotificationService] Erro ao notificar mudança de status:', error)
    }
  }

  /**
   * Notificar aprovação
   */
  static async notifyApproval(solicitation: any, approver: Usuario): Promise<void> {
    try {
      const notification: NotificationData = {
        title: 'Solicitação Aprovada',
        message: `Sua solicitação "${solicitation.titulo}" foi aprovada por ${approver.nome_completo}`,
        type: 'solicitation_approved',
        priority: 'medium',
        action_url: `/solicitations/${solicitation.id}`,
        metadata: {
          solicitation_id: solicitation.id,
          approver: approver.nome_completo
        }
      }

      // Notificar o solicitante
      await this.send(solicitation.solicitante_id, notification, ['in_app', 'email'])

      // Se há próximos aprovadores, notificá-los também
      const nextApprovers = await this.getNextApprovers(solicitation)
      if (nextApprovers.length > 0) {
        const nextApprovalNotification: NotificationData = {
          title: 'Solicitação Aguardando Sua Aprovação',
          message: `Solicitação "${solicitation.titulo}" aprovada por ${approver.nome_completo} e aguarda sua análise`,
          type: 'solicitation_created',
          priority: this.getPriorityByValue(solicitation.valor_total_estimado),
          action_url: `/approvals/${solicitation.id}`
        }

        const promises = nextApprovers.map(nextApprover => 
          this.send(nextApprover.id, nextApprovalNotification, ['in_app', 'email'])
        )

        await Promise.allSettled(promises)
      }
    } catch (error) {
      console.error('[NotificationService] Erro ao notificar aprovação:', error)
    }
  }

  /**
   * Notificar rejeição
   */
  static async notifyRejection(
    solicitation: any, 
    approver: Usuario, 
    rejectionReason: string
  ): Promise<void> {
    try {
      const notification: NotificationData = {
        title: 'Solicitação Rejeitada',
        message: `Sua solicitação "${solicitation.titulo}" foi rejeitada por ${approver.nome_completo}. Motivo: ${rejectionReason}`,
        type: 'solicitation_rejected',
        priority: 'high',
        action_url: `/solicitations/${solicitation.id}`,
        metadata: {
          solicitation_id: solicitation.id,
          approver: approver.nome_completo,
          rejection_reason: rejectionReason
        }
      }

      // Notificar o solicitante
      await this.send(solicitation.solicitante_id, notification, ['in_app', 'email'])
    } catch (error) {
      console.error('[NotificationService] Erro ao notificar rejeição:', error)
    }
  }

  /**
   * Notificar lembrete de prazo
   */
  static async notifyDeadlineReminder(solicitation: any): Promise<void> {
    try {
      const daysUntilDeadline = Math.ceil(
        (new Date(solicitation.data_necessidade).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      )

      const notification: NotificationData = {
        title: 'Lembrete de Prazo',
        message: `Solicitação "${solicitation.titulo}" tem prazo em ${daysUntilDeadline} dias`,
        type: 'deadline_reminder',
        priority: daysUntilDeadline <= 3 ? 'urgent' : 'high',
        action_url: `/solicitations/${solicitation.id}`,
        metadata: {
          solicitation_id: solicitation.id,
          days_until_deadline: daysUntilDeadline
        }
      }

      // Notificar solicitante e aprovadores pendentes
      const recipients = [solicitation.solicitante_id]
      const pendingApprovers = await this.getPendingApprovers(solicitation)
      recipients.push(...pendingApprovers.map(a => a.id))

      const promises = recipients.map(recipientId => 
        this.send(recipientId, notification, ['in_app', 'email'])
      )

      await Promise.allSettled(promises)
    } catch (error) {
      console.error('[NotificationService] Erro ao notificar lembrete de prazo:', error)
    }
  }

  /**
   * Obter notificações do usuário
   */
  static async getUserNotifications(
    userId: string,
    filters: {
      unread_only?: boolean
      type?: NotificationType
      page?: number
      limit?: number
    } = {}
  ): Promise<{
    notifications: any[]
    pagination: any
    unread_count: number
  }> {
    try {
      const where: any = { usuario_id: userId }
      
      if (filters.unread_only) {
        where.lida = false
      }
      
      if (filters.type) {
        where.tipo = filters.type
      }

      const page = filters.page || 1
      const limit = Math.min(filters.limit || 20, 100)
      const skip = (page - 1) * limit

      const [notifications, total, unreadCount] = await Promise.all([
        prisma.notificacao.findMany({
          where,
          skip,
          take: limit,
          orderBy: { data_criacao: 'desc' }
        }),
        prisma.notificacao.count({ where }),
        prisma.notificacao.count({ 
          where: { usuario_id: userId, lida: false } 
        })
      ])

      const totalPages = Math.ceil(total / limit)

      return {
        notifications,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        },
        unread_count: unreadCount
      }
    } catch (error) {
      throw new DatabaseError('Erro ao buscar notificações')
    }
  }

  /**
   * Marcar notificação como lida
   */
  static async markAsRead(notificationId: string, userId: string): Promise<void> {
    try {
      await prisma.notificacao.updateMany({
        where: { 
          id: notificationId, 
          usuario_id: userId 
        },
        data: { 
          lida: true, 
          data_leitura: new Date() 
        }
      })
    } catch (error) {
      throw new DatabaseError('Erro ao marcar notificação como lida')
    }
  }

  /**
   * Marcar todas as notificações como lidas
   */
  static async markAllAsRead(userId: string): Promise<void> {
    try {
      await prisma.notificacao.updateMany({
        where: { 
          usuario_id: userId, 
          lida: false 
        },
        data: { 
          lida: true, 
          data_leitura: new Date() 
        }
      })
    } catch (error) {
      throw new DatabaseError('Erro ao marcar todas as notificações como lidas')
    }
  }

  // Métodos privados

  private static async createInAppNotification(
    userId: string, 
    notification: NotificationData
  ): Promise<void> {
    try {
      await prisma.notificacao.create({
        data: {
          usuario_id: userId,
          titulo: notification.title,
          mensagem: notification.message,
          tipo: notification.type,
          prioridade: notification.priority,
          action_url: notification.action_url,
          metadata: notification.metadata,
          lida: false,
          data_criacao: new Date()
        }
      })
    } catch (error) {
      console.error('[NotificationService] Erro ao criar notificação in-app:', error)
    }
  }

  private static async sendEmailNotification(
    userId: string, 
    notification: NotificationData
  ): Promise<void> {
    try {
      // Buscar email do usuário
      const user = await prisma.usuario.findUnique({
        where: { id: userId },
        select: { email: true, nome_completo: true }
      })

      if (!user?.email) {
        console.warn('[NotificationService] Usuário sem email:', userId)
        return
      }

      // TODO: Implementar envio real de email
      // Integração com serviços como SendGrid, SES, etc.
      console.log('[NotificationService] Email enviado para:', {
        to: user.email,
        subject: notification.title,
        content: notification.message
      })

      // Registrar tentativa de envio
      await prisma.logNotificacao.create({
        data: {
          usuario_id: userId,
          canal: 'email',
          destinatario: user.email,
          assunto: notification.title,
          conteudo: notification.message,
          status: 'enviado',
          data_envio: new Date()
        }
      })
    } catch (error) {
      console.error('[NotificationService] Erro ao enviar email:', error)
    }
  }

  private static async sendPushNotification(
    userId: string, 
    notification: NotificationData
  ): Promise<void> {
    try {
      // TODO: Implementar push notifications
      // Integração com Firebase, OneSignal, etc.
      console.log('[NotificationService] Push notification enviada:', {
        userId,
        title: notification.title,
        body: notification.message
      })
    } catch (error) {
      console.error('[NotificationService] Erro ao enviar push notification:', error)
    }
  }

  private static async sendSMSNotification(
    userId: string, 
    notification: NotificationData
  ): Promise<void> {
    try {
      // TODO: Implementar SMS
      // Integração com Twilio, AWS SNS, etc.
      console.log('[NotificationService] SMS enviado:', {
        userId,
        message: notification.message
      })
    } catch (error) {
      console.error('[NotificationService] Erro ao enviar SMS:', error)
    }
  }

  private static async getApproversForSolicitation(solicitation: any): Promise<Usuario[]> {
    // Buscar aprovadores baseado no valor e regras de negócio
    const valor = solicitation.valor_total_estimado || 0
    
    let roles = ['aprovador']
    if (valor > 50000) {
      roles.push('admin')
    }
    if (valor > 10000) {
      roles.push('comprador')
    }

    return prisma.usuario.findMany({
      where: {
        papel: { in: roles },
        ativo: true
      }
    })
  }

  private static async getRecipientsForStatusChange(
    solicitation: any, 
    newStatus: StatusSolicitacao
  ): Promise<Usuario[]> {
    const recipients = []

    // Sempre incluir o solicitante
    recipients.push({ id: solicitation.solicitante_id })

    // Incluir aprovadores dependendo do status
    if (['aprovacao_diretoria', 'segunda_aprovacao'].includes(newStatus)) {
      const approvers = await this.getApproversForSolicitation(solicitation)
      recipients.push(...approvers)
    }

    return recipients
  }

  private static async getNextApprovers(solicitation: any): Promise<Usuario[]> {
    // Lógica para determinar próximos aprovadores baseado no status atual
    const status = solicitation.status
    
    if (status === 'aprovacao_diretoria') {
      return prisma.usuario.findMany({
        where: {
          papel: { in: ['aprovador', 'admin'] },
          ativo: true
        }
      })
    }

    return []
  }

  private static async getPendingApprovers(solicitation: any): Promise<Usuario[]> {
    // Buscar aprovadores que ainda precisam aprovar
    const status = solicitation.status
    
    if (['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao'].includes(status)) {
      return this.getApproversForSolicitation(solicitation)
    }

    return []
  }

  private static getPriorityByValue(valor: number = 0): NotificationPriority {
    if (valor > 100000) return 'urgent'
    if (valor > 50000) return 'high'
    if (valor > 10000) return 'medium'
    return 'low'
  }

  private static getPriorityByStatus(status: StatusSolicitacao): NotificationPriority {
    const urgentStatuses = ['pedido_reprovado', 'homologacao_reprovada']
    const highStatuses = ['aprovacao_diretoria', 'segunda_aprovacao']
    
    if (urgentStatuses.includes(status)) return 'urgent'
    if (highStatuses.includes(status)) return 'high'
    return 'medium'
  }

  private static getStatusDescriptions(): Record<StatusSolicitacao, string> {
    return {
      'fila_solicitacao': 'Fila de Solicitação',
      'validacao': 'Em Validação',
      'cotacao': 'Em Cotação',
      'cotacao_ganhadora': 'Cotação Selecionada',
      'homologacao_tecnica': 'Homologação Técnica',
      'homologacao_reprovada': 'Homologação Reprovada',
      'aprovacao_solicitante': 'Aguardando Aprovação do Solicitante',
      'aprovacao_diretoria': 'Aguardando Aprovação da Diretoria',
      'pedido_aprovado': 'Pedido Aprovado',
      'pedido_reprovado': 'Pedido Reprovado',
      'segunda_aprovacao': 'Segunda Aprovação',
      'contrato_oc': 'Ordem de Compra Gerada',
      'pagamento': 'Em Pagamento',
      'recebimento': 'Aguardando Recebimento',
      'concluido': 'Concluído',
      'arquivado_concluido': 'Arquivado (Concluído)',
      'arquivado_reprovado': 'Arquivado (Reprovado)'
    }
  }
}

export default NotificationService