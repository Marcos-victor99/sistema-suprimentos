/**
 * Hook específico para notificações de aprovação
 */

import { useCallback } from 'react'
import { useNotifications } from '@/shared/contexts/NotificationContext'
import { toast } from 'sonner'

export interface ApprovalNotificationConfig {
  // Tipos de notificação para aprovação
  onApprovalRequest?: boolean
  onApprovalResponse?: boolean
  onDelegation?: boolean
  onDeadlineAlert?: boolean
  onWorkflowComplete?: boolean
  
  // Configurações de som
  playSound?: boolean
  soundVolume?: number
  
  // Configurações visuais
  showToast?: boolean
  toastDuration?: number
  
  // Auto-actions
  autoMarkAsRead?: boolean
  autoNavigateOnClick?: boolean
}

const defaultConfig: ApprovalNotificationConfig = {
  onApprovalRequest: true,
  onApprovalResponse: true,
  onDelegation: true,
  onDeadlineAlert: true,
  onWorkflowComplete: true,
  playSound: true,
  soundVolume: 0.5,
  showToast: true,
  toastDuration: 5000,
  autoMarkAsRead: false,
  autoNavigateOnClick: true
}

export function useApprovalNotifications(config: ApprovalNotificationConfig = defaultConfig) {
  const {
    notifications,
    unreadCount,
    isConnected,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    createLocalNotification
  } = useNotifications()

  // Filtrar apenas notificações de aprovação
  const approvalNotifications = notifications.filter(n => 
    n.tipo.startsWith('approval_') || n.origem_modulo === 'approval'
  )

  const approvalUnreadCount = approvalNotifications.filter(n => !n.lida).length

  // Criar notificação de nova solicitação
  const notifyNewApprovalRequest = useCallback((data: {
    solicitacaoId: string
    titulo: string
    solicitante: string
    valor: number
    prioridade: 'baixa' | 'media' | 'alta' | 'urgente'
  }) => {
    if (!config.onApprovalRequest) return

    createLocalNotification({
      tipo: 'approval_request',
      titulo: 'Nova Aprovação Solicitada',
      mensagem: `${data.solicitante} solicitou aprovação para "${data.titulo}" no valor de ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(data.valor)}`,
      importante: data.prioridade === 'urgente',
      lida: false,
      dados: {
        solicitacao_id: data.solicitacaoId,
        valor: data.valor,
        prioridade: data.prioridade
      },
      acao_principal: {
        label: 'Revisar Agora',
        url: `/approval/queue?highlight=${data.solicitacaoId}`
      },
      acao_secundaria: {
        label: 'Ver Detalhes',
        url: `/approval/details/${data.solicitacaoId}`
      },
      origem_modulo: 'approval'
    })

    // Toast adicional para casos urgentes
    if (data.prioridade === 'urgente' && config.showToast) {
      toast.error(`🚨 Aprovação URGENTE necessária`, {
        description: `${data.solicitante} - ${data.titulo}`,
        duration: 10000,
        action: {
          label: 'Revisar',
          onClick: () => window.location.href = `/approval/details/${data.solicitacaoId}`
        }
      })
    }
  }, [config, createLocalNotification])

  // Notificar resposta de aprovação
  const notifyApprovalResponse = useCallback((data: {
    solicitacaoId: string
    titulo: string
    aprovador: string
    acao: 'aprovado' | 'rejeitado' | 'mais_informacoes'
    comentario?: string
  }) => {
    if (!config.onApprovalResponse) return

    const acaoMap = {
      aprovado: { tipo: 'approval_approved', emoji: '✅', texto: 'aprovada' },
      rejeitado: { tipo: 'approval_rejected', emoji: '❌', texto: 'rejeitada' },
      mais_informacoes: { tipo: 'approval_delegated', emoji: '❓', texto: 'requer mais informações' }
    }

    const acaoInfo = acaoMap[data.acao]

    createLocalNotification({
      tipo: acaoInfo.tipo as any,
      titulo: `Solicitação ${acaoInfo.texto}`,
      mensagem: `${data.aprovador} ${acaoInfo.texto} sua solicitação "${data.titulo}"${data.comentario ? `: ${data.comentario}` : ''}`,
      importante: data.acao === 'rejeitado',
      lida: false,
      dados: {
        solicitacao_id: data.solicitacaoId,
        acao: data.acao,
        aprovador: data.aprovador
      },
      acao_principal: {
        label: 'Ver Solicitação',
        url: `/solicitation/details/${data.solicitacaoId}`
      },
      origem_modulo: 'approval'
    })
  }, [config, createLocalNotification])

  // Notificar delegação
  const notifyDelegation = useCallback((data: {
    solicitacaoId: string
    titulo: string
    delegadoPor: string
    delegadoPara: string
    comentario?: string
  }) => {
    if (!config.onDelegation) return

    createLocalNotification({
      tipo: 'approval_delegated',
      titulo: 'Aprovação Delegada para Você',
      mensagem: `${data.delegadoPor} delegou a aprovação de "${data.titulo}" para você${data.comentario ? `: ${data.comentario}` : ''}`,
      importante: true,
      lida: false,
      dados: {
        solicitacao_id: data.solicitacaoId,
        delegado_por: data.delegadoPor
      },
      acao_principal: {
        label: 'Revisar Agora',
        url: `/approval/details/${data.solicitacaoId}`
      },
      origem_modulo: 'approval'
    })
  }, [config, createLocalNotification])

  // Notificar prazo aproximando
  const notifyDeadlineApproaching = useCallback((data: {
    solicitacaoId: string
    titulo: string
    diasRestantes: number
    prioridade: 'baixa' | 'media' | 'alta' | 'urgente'
  }) => {
    if (!config.onDeadlineAlert) return

    const isUrgent = data.diasRestantes <= 1
    const isImportant = data.diasRestantes <= 3 || data.prioridade === 'urgente'

    createLocalNotification({
      tipo: 'deadline_approaching',
      titulo: isUrgent ? '⏰ Prazo Vencendo HOJE' : `Prazo em ${data.diasRestantes} dias`,
      mensagem: `A solicitação "${data.titulo}" ${isUrgent ? 'vence hoje' : `vence em ${data.diasRestantes} dias`} e precisa de sua aprovação`,
      importante: isImportant,
      lida: false,
      dados: {
        solicitacao_id: data.solicitacaoId,
        dias_restantes: data.diasRestantes,
        urgente: isUrgent
      },
      acao_principal: {
        label: 'Aprovar Agora',
        url: `/approval/details/${data.solicitacaoId}`
      },
      acao_secundaria: {
        label: 'Ver Fila',
        url: `/approval/queue`
      },
      origem_modulo: 'approval'
    })

    // Toast especial para prazos urgentes
    if (isUrgent && config.showToast) {
      toast.warning('⏰ Prazo vencendo HOJE!', {
        description: data.titulo,
        duration: 15000,
        action: {
          label: 'Revisar',
          onClick: () => window.location.href = `/approval/details/${data.solicitacaoId}`
        }
      })
    }
  }, [config, createLocalNotification])

  // Notificar conclusão de workflow
  const notifyWorkflowComplete = useCallback((data: {
    solicitacaoId: string
    titulo: string
    tempoTotal: number
    resultado: 'aprovado' | 'rejeitado' | 'cancelado'
  }) => {
    if (!config.onWorkflowComplete) return

    const resultadoMap = {
      aprovado: { emoji: '🎉', texto: 'foi aprovada e concluída' },
      rejeitado: { emoji: '❌', texto: 'foi rejeitada' },
      cancelado: { emoji: '🚫', texto: 'foi cancelada' }
    }

    const resultadoInfo = resultadoMap[data.resultado]

    createLocalNotification({
      tipo: 'workflow_completed',
      titulo: `Workflow Concluído ${resultadoInfo.emoji}`,
      mensagem: `A solicitação "${data.titulo}" ${resultadoInfo.texto} após ${data.tempoTotal} horas de processamento`,
      importante: false,
      lida: false,
      dados: {
        solicitacao_id: data.solicitacaoId,
        resultado: data.resultado,
        tempo_total: data.tempoTotal
      },
      acao_principal: {
        label: 'Ver Detalhes',
        url: `/solicitation/details/${data.solicitacaoId}`
      },
      origem_modulo: 'approval'
    })
  }, [config, createLocalNotification])

  // Marcar todas as notificações de aprovação como lidas
  const markAllApprovalAsRead = useCallback(async () => {
    const approvalIds = approvalNotifications
      .filter(n => !n.lida)
      .map(n => n.id)
    
    for (const id of approvalIds) {
      await markAsRead(id)
    }
  }, [approvalNotifications, markAsRead])

  // Obter estatísticas das notificações de aprovação
  const getApprovalStats = useCallback(() => {
    const stats = {
      total: approvalNotifications.length,
      unread: approvalUnreadCount,
      urgent: approvalNotifications.filter(n => n.importante && !n.lida).length,
      byType: {
        requests: approvalNotifications.filter(n => n.tipo === 'approval_request').length,
        responses: approvalNotifications.filter(n => n.tipo.includes('approval_') && n.tipo !== 'approval_request').length,
        deadlines: approvalNotifications.filter(n => n.tipo === 'deadline_approaching').length,
        delegations: approvalNotifications.filter(n => n.tipo === 'approval_delegated').length
      },
      recent: approvalNotifications.filter(n => {
        const created = new Date(n.data_criacao)
        const now = new Date()
        const diffHours = (now.getTime() - created.getTime()) / (1000 * 60 * 60)
        return diffHours <= 24
      }).length
    }

    return stats
  }, [approvalNotifications, approvalUnreadCount])

  // Simular notificações para teste
  const simulateApprovalNotifications = useCallback(() => {
    const testNotifications = [
      {
        solicitacaoId: 'SOL-001',
        titulo: 'Compra de Equipamentos de TI',
        solicitante: 'João Silva',
        valor: 15000,
        prioridade: 'urgente' as const
      },
      {
        solicitacaoId: 'SOL-002',
        titulo: 'Contratação de Serviços de Limpeza',
        solicitante: 'Maria Santos',
        valor: 5000,
        prioridade: 'media' as const
      },
      {
        solicitacaoId: 'SOL-003',
        titulo: 'Material de Escritório',
        solicitante: 'Pedro Costa',
        valor: 800,
        prioridade: 'baixa' as const
      }
    ]

    // Simular diferentes tipos de notificação
    setTimeout(() => {
      notifyNewApprovalRequest(testNotifications[0])
    }, 1000)

    setTimeout(() => {
      notifyApprovalResponse({
        solicitacaoId: 'SOL-004',
        titulo: 'Compra de Software',
        aprovador: 'Carlos Manager',
        acao: 'aprovado',
        comentario: 'Aprovado conforme solicitado'
      })
    }, 3000)

    setTimeout(() => {
      notifyDeadlineApproaching({
        solicitacaoId: 'SOL-005',
        titulo: 'Renovação de Licenças',
        diasRestantes: 1,
        prioridade: 'alta'
      })
    }, 5000)

    setTimeout(() => {
      notifyDelegation({
        solicitacaoId: 'SOL-006',
        titulo: 'Contratação de Consultoria',
        delegadoPor: 'Ana Diretora',
        delegadoPara: 'Você',
        comentario: 'Por favor, analise urgentemente'
      })
    }, 7000)
  }, [notifyNewApprovalRequest, notifyApprovalResponse, notifyDeadlineApproaching, notifyDelegation])

  return {
    // Notificações filtradas
    approvalNotifications,
    approvalUnreadCount,
    
    // Estado da conexão
    isConnected,
    
    // Ações básicas
    markAsRead,
    markAllApprovalAsRead,
    deleteNotification,
    
    // Criadores de notificação
    notifyNewApprovalRequest,
    notifyApprovalResponse,
    notifyDelegation,
    notifyDeadlineApproaching,
    notifyWorkflowComplete,
    
    // Utilidades
    getApprovalStats,
    simulateApprovalNotifications,
    
    // Configuração
    config: { ...defaultConfig, ...config }
  }
}