/**
 * Temporal.io Activities para Sistema de Compras
 * Atividades que executam ações externas (banco de dados, APIs, notificações)
 */

import { supabase } from '../supabase'
import type { 
  WorkflowActivities, 
  NotificationData, 
  Approver, 
  ApprovalStep
} from './types'
import type { Usuario } from '@/shared/types'

/**
 * Implementação das atividades do Temporal
 */
export const activities: WorkflowActivities = {
  
  /**
   * Envia notificação para um usuário
   */
  async sendNotification(userId: string, notification: NotificationData): Promise<void> {
    console.log(`📧 Enviando notificação para usuário ${userId}:`, notification)
    
    try {
      // 1. Obter dados do usuário
      const user = await getUserById(userId)
      if (!user) {
        throw new Error(`Usuário ${userId} não encontrado`)
      }
      
      // 2. Enviar email
      if (user.email) {
        await sendEmail(user.email, notification)
      }
      
      // 3. Criar notificação in-app
      await createInAppNotification(userId, notification)
      
      // 4. SMS/WhatsApp para casos urgentes
      if (notification.priority === 'urgent' && user.telefone) {
        await sendSMSNotification(user.telefone, notification)
      }
      
      console.log(`✅ Notificação enviada com sucesso para ${user.nome_completo}`)
      
    } catch (error) {
      console.error(`❌ Erro ao enviar notificação:`, error)
      throw error
    }
  },
  
  /**
   * Atualiza o status de uma solicitação
   */
  async updateSolicitationStatus(solicitationId: string, status: string): Promise<void> {
    console.log(`🔄 Atualizando status da solicitação ${solicitationId} para: ${status}`)
    
    try {
      const { error } = await supabase
        .from('solicitacoes')
        .update({ 
          status: status,
          data_atualizacao: new Date().toISOString(),
          status_anterior: status // TODO: Implementar lógica de status anterior
        })
        .eq('id', solicitationId)
      
      if (error) {
        throw new Error(`Erro ao atualizar status: ${error.message}`)
      }
      
      // Emitir evento para outras partes do sistema
      await emitStatusChangeEvent(solicitationId, status)
      
      console.log(`✅ Status atualizado com sucesso`)
      
    } catch (error) {
      console.error(`❌ Erro ao atualizar status:`, error)
      throw error
    }
  },
  
  /**
   * Obtém lista de aprovadores para um step
   */
  async getApprovers(step: ApprovalStep, solicitationId: string): Promise<Approver[]> {
    console.log(`👥 Obtendo aprovadores para step ${step.stepNumber}`)
    
    const approvers: Approver[] = []
    
    try {
      for (const approverConfig of step.approvers) {
        switch (approverConfig.type) {
          case 'user':
            const user = await getUserById(approverConfig.value)
            if (user) {
              approvers.push(mapUserToApprover(user))
            }
            break
            
          case 'role':
            const usersWithRole = await getUsersByRole(approverConfig.value)
            approvers.push(...usersWithRole.map(mapUserToApprover))
            break
            
          case 'manager':
            const solicitation = await getSolicitationById(solicitationId)
            if (solicitation) {
              const manager = await findDirectManager(solicitation.solicitante_id)
              if (manager) {
                approvers.push(mapUserToApprover(manager))
              }
            }
            break
            
          case 'cost_center_owner':
            const costCenterOwner = await getCostCenterOwner(approverConfig.value)
            if (costCenterOwner) {
              approvers.push(mapUserToApprover(costCenterOwner))
            }
            break
        }
      }
      
      // Filtrar aprovadores duplicados e inativos
      const uniqueApprovers = approvers.filter((approver, index, arr) => 
        arr.findIndex(a => a.id === approver.id) === index && approver.isActive
      )
      
      console.log(`✅ Encontrados ${uniqueApprovers.length} aprovadores únicos`)
      
      return uniqueApprovers
      
    } catch (error) {
      console.error(`❌ Erro ao obter aprovadores:`, error)
      throw error
    }
  },
  
  /**
   * Registra resultado de um step de aprovação
   */
  async recordApprovalStep(
    solicitationId: string, 
    stepNumber: number, 
    decision: string
  ): Promise<void> {
    console.log(`📝 Registrando step ${stepNumber} da solicitação ${solicitationId}: ${decision}`)
    
    try {
      const { error } = await supabase
        .from('historico_aprovacoes')
        .insert({
          solicitacao_id: solicitationId,
          nivel_aprovacao: stepNumber,
          status_aprovacao: decision,
          data_decisao: new Date().toISOString(),
          criado_em: new Date().toISOString()
        })
      
      if (error) {
        throw new Error(`Erro ao registrar aprovação: ${error.message}`)
      }
      
      console.log(`✅ Step registrado com sucesso`)
      
    } catch (error) {
      console.error(`❌ Erro ao registrar step:`, error)
      throw error
    }
  },
  
  /**
   * Verifica disponibilidade orçamentária
   */
  async checkBudgetAvailability(costCenterId: string, amount: number): Promise<boolean> {
    console.log(`💰 Verificando orçamento do centro ${costCenterId} para valor ${amount}`)
    
    try {
      // Buscar dados do centro de custo
      const { data: costCenter, error } = await supabase
        .from('centros_custo')
        .select('orcamento_anual, orcamento_mensal')
        .eq('id', costCenterId)
        .single()
      
      if (error || !costCenter) {
        console.warn(`Centro de custo ${costCenterId} não encontrado`)
        return false
      }
      
      // Calcular gastos do mês atual
      const currentMonth = new Date().toISOString().slice(0, 7) // YYYY-MM
      
      const { data: monthlyExpenses } = await supabase
        .from('solicitacoes')
        .select('valor_aprovado')
        .eq('centro_custo_id', costCenterId)
        .gte('data_criacao', `${currentMonth}-01`)
        .lt('data_criacao', `${currentMonth}-32`)
        .neq('status', 'arquivado_reprovado')
      
      const totalMonthlySpent = monthlyExpenses?.reduce(
        (sum, expense) => sum + (expense.valor_aprovado || 0), 0
      ) || 0
      
      const remainingBudget = costCenter.orcamento_mensal - totalMonthlySpent
      const hasAvailableBudget = remainingBudget >= amount
      
      console.log(`💰 Orçamento disponível: ${remainingBudget}, Solicitado: ${amount}, Aprovado: ${hasAvailableBudget}`)
      
      return hasAvailableBudget
      
    } catch (error) {
      console.error(`❌ Erro ao verificar orçamento:`, error)
      return false
    }
  },
  
  /**
   * Valida uma solicitação
   */
  async validateSolicitation(solicitationId: string): Promise<boolean> {
    console.log(`✅ Validando solicitação ${solicitationId}`)
    
    try {
      const solicitation = await getSolicitationById(solicitationId)
      if (!solicitation) {
        return false
      }
      
      // Validações básicas
      const validations = [
        !!solicitation.titulo && solicitation.titulo.length >= 3,
        !!solicitation.descricao && solicitation.descricao.length >= 10,
        !!solicitation.justificativa && solicitation.justificativa.length >= 20,
        !!solicitation.centro_custo_id,
        !!solicitation.solicitante_id,
        solicitation.valor_estimado && solicitation.valor_estimado > 0
      ]
      
      const isValid = validations.every(v => v === true)
      
      console.log(`✅ Validação da solicitação: ${isValid ? 'APROVADA' : 'REPROVADA'}`)
      
      return isValid
      
    } catch (error) {
      console.error(`❌ Erro na validação:`, error)
      return false
    }
  },
  
  /**
   * Obtém email de um usuário
   */
  async getUserEmail(userId: string): Promise<string> {
    const user = await getUserById(userId)
    return user?.email || ''
  },
  
  /**
   * Obtém telefone de um usuário
   */
  async getUserPhone(userId: string): Promise<string | null> {
    const user = await getUserById(userId)
    return user?.telefone || null
  },
  
  /**
   * Encontra o gestor direto de um usuário
   */
  async findDirectManager(userId: string): Promise<Approver | null> {
    try {
      // TODO: Implementar lógica de hierarquia organizacional
      // Por enquanto, buscar usuários com papel 'aprovador' no mesmo departamento
      
      const user = await getUserById(userId)
      if (!user?.departamento) {
        return null
      }
      
      const { data: managers } = await supabase
        .from('usuarios')
        .select('*')
        .eq('departamento', user.departamento)
        .eq('papel', 'aprovador')
        .eq('ativo', true)
        .limit(1)
      
      if (managers && managers.length > 0) {
        return mapUserToApprover(managers[0])
      }
      
      return null
      
    } catch (error) {
      console.error(`❌ Erro ao encontrar gestor direto:`, error)
      return null
    }
  }
}

// Funções auxiliares privadas

async function getUserById(userId: string): Promise<Usuario | null> {
  try {
    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .eq('id', userId)
      .eq('ativo', true)
      .single()
    
    if (error) {
      console.error(`Erro ao buscar usuário ${userId}:`, error)
      return null
    }
    
    return data
  } catch (error) {
    console.error(`Erro inesperado ao buscar usuário:`, error)
    return null
  }
}

async function getUsersByRole(role: string): Promise<Usuario[]> {
  try {
    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .eq('papel', role)
      .eq('ativo', true)
    
    if (error) {
      console.error(`Erro ao buscar usuários com papel ${role}:`, error)
      return []
    }
    
    return data || []
  } catch (error) {
    console.error(`Erro inesperado ao buscar usuários:`, error)
    return []
  }
}

async function getSolicitationById(solicitationId: string) {
  try {
    const { data, error } = await supabase
      .from('solicitacoes')
      .select('*')
      .eq('id', solicitationId)
      .single()
    
    if (error) {
      console.error(`Erro ao buscar solicitação ${solicitationId}:`, error)
      return null
    }
    
    return data
  } catch (error) {
    console.error(`Erro inesperado ao buscar solicitação:`, error)
    return null
  }
}

async function getCostCenterOwner(costCenterId: string): Promise<Usuario | null> {
  try {
    const { data: costCenter, error } = await supabase
      .from('centros_custo')
      .select('responsavel_id')
      .eq('id', costCenterId)
      .single()
    
    if (error || !costCenter?.responsavel_id) {
      return null
    }
    
    return getUserById(costCenter.responsavel_id)
  } catch (error) {
    console.error(`Erro ao buscar responsável do centro de custo:`, error)
    return null
  }
}

function mapUserToApprover(user: Usuario): Approver {
  return {
    id: user.id,
    name: user.nome_completo,
    email: user.email,
    phone: user.telefone || undefined,
    role: user.papel,
    isActive: user.ativo
  }
}

async function sendEmail(email: string, notification: NotificationData): Promise<void> {
  // TODO: Implementar integração com serviço de email (SendGrid, AWS SES, etc.)
  console.log(`📧 Email simulado para ${email}:`, {
    subject: getEmailSubject(notification),
    body: getEmailBody(notification)
  })
}

async function createInAppNotification(
  userId: string, 
  notification: NotificationData
): Promise<void> {
  try {
    const { error } = await supabase
      .from('notificacoes')
      .insert({
        usuario_id: userId,
        tipo: notification.type,
        titulo: getNotificationTitle(notification),
        mensagem: getNotificationMessage(notification),
        dados: notification.metadata,
        lida: false,
        criada_em: new Date().toISOString()
      })
    
    if (error) {
      console.error(`Erro ao criar notificação in-app:`, error)
    }
  } catch (error) {
    console.error(`Erro inesperado ao criar notificação:`, error)
  }
}

async function sendSMSNotification(
  phone: string, 
  notification: NotificationData
): Promise<void> {
  // TODO: Implementar integração com serviço de SMS (Twilio, AWS SNS, etc.)
  console.log(`📱 SMS simulado para ${phone}:`, {
    message: getSMSMessage(notification)
  })
}

async function emitStatusChangeEvent(
  solicitationId: string, 
  status: string
): Promise<void> {
  // TODO: Implementar event bus para comunicação entre módulos
  console.log(`🎯 Evento emitido: solicitation_status_changed`, {
    solicitationId,
    newStatus: status,
    timestamp: new Date()
  })
}

// Funções para formatação de mensagens

function getEmailSubject(notification: NotificationData): string {
  const subjects = {
    approval_required: `🔔 Nova solicitação aguardando sua aprovação`,
    approval_timeout: `⏰ Solicitação próxima do timeout`,
    escalation: `🚨 Solicitação escalada para sua aprovação`,
    completed: `✅ Solicitação processada com sucesso`
  }
  
  return subjects[notification.type] || 'Notificação do Sistema de Compras'
}

function getEmailBody(notification: NotificationData): string {
  return `
    <h2>Sistema de Compras</h2>
    <p>Solicitação: ${notification.solicitationId}</p>
    <p>Step: ${notification.stepNumber}</p>
    <p>Tipo: ${notification.type}</p>
    
    <a href="/compradores/aprovacoes/${notification.solicitationId}">
      Visualizar Solicitação
    </a>
  `
}

function getNotificationTitle(notification: NotificationData): string {
  const titles = {
    approval_required: 'Aprovação Necessária',
    approval_timeout: 'Timeout de Aprovação',
    escalation: 'Solicitação Escalada',
    completed: 'Solicitação Concluída'
  }
  
  return titles[notification.type] || 'Notificação'
}

function getNotificationMessage(notification: NotificationData): string {
  const messages = {
    approval_required: `Nova solicitação (${notification.solicitationId}) aguardando sua aprovação.`,
    approval_timeout: `A solicitação ${notification.solicitationId} está próxima do timeout.`,
    escalation: `A solicitação ${notification.solicitationId} foi escalada para você.`,
    completed: `A solicitação ${notification.solicitationId} foi processada com sucesso.`
  }
  
  return messages[notification.type] || 'Nova notificação'
}

function getSMSMessage(notification: NotificationData): string {
  return `Sistema Compras: Solicitação ${notification.solicitationId} aguarda aprovação. Acesse: https://sistema.empresa.com/compradores/aprovacoes`
}

export default activities