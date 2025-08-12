/**
 * ApprovalService - Serviço de gerenciamento de aprovações
 * Abstrai lógica de negócio do fluxo de aprovações
 */

import { getPrismaClient } from '@/lib/database/prisma-client'
import { 
  NotFoundError,
  AuthorizationError,
  ValidationError,
  ConflictError,
  DatabaseError 
} from '../middleware/ErrorMiddleware'
import type { Usuario, Solicitacao, StatusSolicitacao, Prioridade } from '@prisma/client'

const prisma = getPrismaClient()

// Interfaces para DTOs
export interface ApprovalDecisionDTO {
  aprovado: boolean
  motivo_rejeicao?: string
  condicoes?: string
  observacoes?: string
}

export interface ApprovalFiltersDTO {
  status?: 'pendente' | 'aprovado' | 'rejeitado'
  tipo_aprovacao?: 'solicitante' | 'diretoria' | 'segunda_aprovacao'
  prioridade?: Prioridade
  valor_min?: number
  valor_max?: number
  data_inicio?: Date
  data_fim?: Date
  search?: string
  page?: number
  limit?: number
}

export interface SetApproversDTO {
  aprovadores: string[]
  tipo_aprovacao: 'solicitante' | 'diretoria' | 'segunda_aprovacao'
  observacoes?: string
}

export interface ApprovalWorkflowRule {
  valor_minimo: number
  valor_maximo: number
  approval_levels: Array<{
    level: number
    required_role: string[]
    min_approvers: number
    max_value?: number
  }>
}

export class ApprovalService {
  /**
   * Listar aprovações pendentes para o usuário
   */
  static async listPending(
    filters: ApprovalFiltersDTO, 
    currentUser: Usuario
  ): Promise<{
    approvals: any[]
    pagination: {
      page: number
      limit: number
      total: number
      totalPages: number
      hasNext: boolean
      hasPrev: boolean
    }
  }> {
    try {
      // Verificar se usuário pode aprovar
      if (!this.canUserApprove(currentUser)) {
        throw new AuthorizationError('Usuário não tem permissão para aprovar')
      }

      // Construir where para solicitações que precisam de aprovação
      const where = this.buildPendingApprovalsWhere(filters, currentUser)

      // Configurações de paginação
      const page = filters.page || 1
      const limit = Math.min(filters.limit || 10, 100)
      const skip = (page - 1) * limit

      // Buscar solicitações pendentes
      const [solicitations, total] = await Promise.all([
        prisma.solicitacao.findMany({
          where,
          include: {
            solicitante: {
              select: { id: true, nome_completo: true, email: true, departamento: true }
            },
            centro_custo: {
              select: { id: true, nome: true, codigo: true }
            },
            itens: {
              select: { 
                id: true, 
                descricao: true, 
                quantidade: true, 
                unidade: true, 
                valor_unitario_estimado: true 
              }
            },
            aprovacoes: {
              where: { aprovador_id: currentUser.id },
              orderBy: { data_aprovacao: 'desc' },
              take: 1
            },
            historico_status: {
              orderBy: { data_mudanca: 'desc' },
              take: 3,
              include: {
                usuario: {
                  select: { nome_completo: true, papel: true }
                }
              }
            }
          },
          skip,
          take: limit,
          orderBy: [
            { prioridade: 'desc' }, // Prioridade alta primeiro
            { data_criacao: 'asc' }  // Mais antigas primeiro
          ]
        }),
        prisma.solicitacao.count({ where })
      ])

      // Calcular informações de aprovação
      const approvalsWithInfo = solicitations.map(solicitation => {
        const needsApproval = !solicitation.aprovacoes.length
        const currentApprovalType = this.getApprovalType(solicitation.status)
        const canApprove = this.canUserApproveSpecific(currentUser, solicitation, currentApprovalType)

        return {
          ...solicitation,
          approval_info: {
            needs_approval: needsApproval,
            approval_type: currentApprovalType,
            can_approve: canApprove,
            already_approved: !!solicitation.aprovacoes.length,
            urgency_score: this.calculateUrgencyScore(solicitation)
          }
        }
      })

      const totalPages = Math.ceil(total / limit)

      return {
        approvals: approvalsWithInfo,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      }
    } catch (error) {
      if (error instanceof AuthorizationError) {
        throw error
      }
      throw new DatabaseError('Erro ao buscar aprovações pendentes')
    }
  }

  /**
   * Histórico de aprovações do usuário
   */
  static async getHistory(
    filters: ApprovalFiltersDTO, 
    currentUser: Usuario
  ): Promise<{
    approvals: any[]
    pagination: any
  }> {
    try {
      const where: any = {
        aprovador_id: currentUser.id
      }

      // Aplicar filtros
      if (filters.status) {
        where.aprovado = filters.status === 'aprovado'
      }

      if (filters.data_inicio || filters.data_fim) {
        where.data_aprovacao = {}
        if (filters.data_inicio) where.data_aprovacao.gte = filters.data_inicio
        if (filters.data_fim) where.data_aprovacao.lte = filters.data_fim
      }

      const page = filters.page || 1
      const limit = Math.min(filters.limit || 10, 100)
      const skip = (page - 1) * limit

      const [approvals, total] = await Promise.all([
        prisma.aprovacao.findMany({
          where,
          include: {
            solicitacao: {
              include: {
                solicitante: {
                  select: { nome_completo: true, departamento: true }
                },
                centro_custo: {
                  select: { nome: true, codigo: true }
                }
              }
            }
          },
          skip,
          take: limit,
          orderBy: { data_aprovacao: 'desc' }
        }),
        prisma.aprovacao.count({ where })
      ])

      const totalPages = Math.ceil(total / limit)

      return {
        approvals,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      }
    } catch (error) {
      throw new DatabaseError('Erro ao buscar histórico de aprovações')
    }
  }

  /**
   * Aprovar solicitação
   */
  static async approve(
    solicitationId: string, 
    decision: ApprovalDecisionDTO, 
    currentUser: Usuario
  ): Promise<{ solicitation: any; next_status: StatusSolicitacao }> {
    try {
      // Buscar solicitação
      const solicitation = await prisma.solicitacao.findUnique({
        where: { id: solicitationId },
        include: {
          aprovacoes: {
            where: { aprovador_id: currentUser.id }
          }
        }
      })

      if (!solicitation) {
        throw new NotFoundError('Solicitação')
      }

      // Validar permissões e regras
      const currentApprovalType = this.getApprovalType(solicitation.status)
      this.validateApprovalPermission(currentUser, solicitation, currentApprovalType)
      this.validateNotAlreadyApproved(solicitation.aprovacoes)

      // Executar aprovação com transação
      const result = await prisma.$transaction(async (tx) => {
        // Criar registro de aprovação
        await tx.aprovacao.create({
          data: {
            solicitacao_id: solicitationId,
            aprovador_id: currentUser.id,
            aprovado: true,
            condicoes: decision.condicoes,
            observacoes: decision.observacoes,
            data_aprovacao: new Date()
          }
        })

        // Determinar próximo status
        const nextStatus = this.getNextStatusAfterApproval(solicitation, currentApprovalType, true)

        // Atualizar status da solicitação
        const updatedSolicitation = await tx.solicitacao.update({
          where: { id: solicitationId },
          data: {
            status: nextStatus,
            data_atualizacao: new Date()
          }
        })

        // Criar registro no histórico
        await tx.historicoStatus.create({
          data: {
            solicitacao_id: solicitationId,
            status_anterior: solicitation.status,
            status_novo: nextStatus,
            usuario_id: currentUser.id,
            data_mudanca: new Date(),
            observacoes: `Aprovação: ${currentApprovalType}${decision.observacoes ? ` - ${decision.observacoes}` : ''}`
          }
        })

        return { solicitation: updatedSolicitation, next_status: nextStatus }
      })

      // TODO: Enviar notificações
      // await NotificationService.notifyApproval(result.solicitation, currentUser)

      return result
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof AuthorizationError || error instanceof ConflictError) {
        throw error
      }
      throw new DatabaseError('Erro ao aprovar solicitação')
    }
  }

  /**
   * Rejeitar solicitação
   */
  static async reject(
    solicitationId: string, 
    decision: ApprovalDecisionDTO, 
    currentUser: Usuario
  ): Promise<{ solicitation: any; rejection_reason: string }> {
    try {
      if (!decision.motivo_rejeicao) {
        throw new ValidationError('Motivo da rejeição é obrigatório')
      }

      // Buscar solicitação
      const solicitation = await prisma.solicitacao.findUnique({
        where: { id: solicitationId },
        include: {
          aprovacoes: {
            where: { aprovador_id: currentUser.id }
          }
        }
      })

      if (!solicitation) {
        throw new NotFoundError('Solicitação')
      }

      // Validar permissões e regras
      const currentApprovalType = this.getApprovalType(solicitation.status)
      this.validateApprovalPermission(currentUser, solicitation, currentApprovalType)
      this.validateNotAlreadyApproved(solicitation.aprovacoes)

      // Executar rejeição com transação
      const result = await prisma.$transaction(async (tx) => {
        // Criar registro de aprovação (rejeitada)
        await tx.aprovacao.create({
          data: {
            solicitacao_id: solicitationId,
            aprovador_id: currentUser.id,
            aprovado: false,
            motivo_rejeicao: decision.motivo_rejeicao,
            observacoes: decision.observacoes,
            data_aprovacao: new Date()
          }
        })

        // Determinar próximo status (geralmente pedido_reprovado)
        const nextStatus = this.getNextStatusAfterApproval(solicitation, currentApprovalType, false)

        // Atualizar status da solicitação
        const updatedSolicitation = await tx.solicitacao.update({
          where: { id: solicitationId },
          data: {
            status: nextStatus,
            data_atualizacao: new Date()
          }
        })

        // Criar registro no histórico
        await tx.historicoStatus.create({
          data: {
            solicitacao_id: solicitationId,
            status_anterior: solicitation.status,
            status_novo: nextStatus,
            usuario_id: currentUser.id,
            data_mudanca: new Date(),
            observacoes: `Rejeição: ${decision.motivo_rejeicao}${decision.observacoes ? ` - ${decision.observacoes}` : ''}`
          }
        })

        return updatedSolicitation
      })

      // TODO: Enviar notificações
      // await NotificationService.notifyRejection(result, currentUser, decision.motivo_rejeicao)

      return {
        solicitation: result,
        rejection_reason: decision.motivo_rejeicao!
      }
    } catch (error) {
      if (error instanceof ValidationError || error instanceof NotFoundError || error instanceof AuthorizationError || error instanceof ConflictError) {
        throw error
      }
      throw new DatabaseError('Erro ao rejeitar solicitação')
    }
  }

  /**
   * Obter detalhes da aprovação de uma solicitação
   */
  static async getApprovalDetails(solicitationId: string, currentUser: Usuario): Promise<any> {
    try {
      const solicitation = await prisma.solicitacao.findUnique({
        where: { id: solicitationId },
        include: {
          solicitante: {
            select: { nome_completo: true, email: true, departamento: true }
          },
          centro_custo: {
            select: { nome: true, codigo: true }
          },
          itens: true,
          aprovacoes: {
            include: {
              aprovador: {
                select: { nome_completo: true, papel: true, email: true }
              }
            },
            orderBy: { data_aprovacao: 'desc' }
          },
          historico_status: {
            include: {
              usuario: {
                select: { nome_completo: true, papel: true }
              }
            },
            orderBy: { data_mudanca: 'desc' }
          }
        }
      })

      if (!solicitation) {
        throw new NotFoundError('Solicitação')
      }

      // Verificar permissões de visualização
      this.validateViewPermission(solicitation, currentUser)

      // Informações de aprovação
      const currentApprovalType = this.getApprovalType(solicitation.status)
      const canApprove = this.canUserApproveSpecific(currentUser, solicitation, currentApprovalType)
      const userApproval = solicitation.aprovacoes.find(a => a.aprovador_id === currentUser.id)

      // Próximos passos
      const nextSteps = this.getNextSteps(solicitation)

      // Regras de aprovação aplicáveis
      const approvalRules = this.getApplicableApprovalRules(solicitation)

      return {
        solicitation,
        approval_info: {
          current_approval_type: currentApprovalType,
          can_approve: canApprove,
          user_approval: userApproval,
          next_steps: nextSteps,
          requires_approval: this.requiresApproval(solicitation.status),
          approval_rules: approvalRules,
          urgency_score: this.calculateUrgencyScore(solicitation)
        }
      }
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof AuthorizationError) {
        throw error
      }
      throw new DatabaseError('Erro ao buscar detalhes da aprovação')
    }
  }

  /**
   * Obter estatísticas de aprovações
   */
  static async getStats(currentUser: Usuario): Promise<any> {
    try {
      // Estatísticas das aprovações do usuário
      const userApprovals = await prisma.aprovacao.groupBy({
        by: ['aprovado'],
        where: { aprovador_id: currentUser.id },
        _count: true
      })

      // Aprovações pendentes para o usuário
      const pendingApprovals = await prisma.solicitacao.count({
        where: {
          ativo: true,
          status: {
            in: ['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao']
          },
          aprovacoes: {
            none: { aprovador_id: currentUser.id }
          }
        }
      })

      // Tempo médio de aprovação do usuário (últimos 30 dias)
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

      const recentApprovals = await prisma.aprovacao.findMany({
        where: {
          aprovador_id: currentUser.id,
          data_aprovacao: { gte: thirtyDaysAgo }
        },
        include: {
          solicitacao: {
            select: { data_criacao: true }
          }
        }
      })

      const avgApprovalTime = recentApprovals.length > 0 
        ? recentApprovals.reduce((acc, approval) => {
            const timeDiff = approval.data_aprovacao.getTime() - approval.solicitacao.data_criacao.getTime()
            return acc + timeDiff
          }, 0) / recentApprovals.length
        : 0

      // Distribuição por prioridade das aprovações pendentes
      const priorityDistribution = await prisma.solicitacao.groupBy({
        by: ['prioridade'],
        where: {
          ativo: true,
          status: {
            in: ['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao']
          },
          aprovacoes: {
            none: { aprovador_id: currentUser.id }
          }
        },
        _count: true
      })

      return {
        user_approvals: userApprovals,
        pending_count: pendingApprovals,
        average_approval_time_hours: Math.round(avgApprovalTime / (1000 * 60 * 60)),
        recent_activity: recentApprovals.length,
        priority_distribution: priorityDistribution,
        performance_score: this.calculateApprovalPerformanceScore(currentUser.id, recentApprovals)
      }
    } catch (error) {
      throw new DatabaseError('Erro ao buscar estatísticas de aprovações')
    }
  }

  // Métodos utilitários privados

  private static canUserApprove(user: Usuario): boolean {
    return ['admin', 'aprovador', 'comprador'].includes(user.papel)
  }

  private static canUserApproveSpecific(user: Usuario, solicitation: any, approvalType: string): boolean {
    // Admin pode aprovar tudo
    if (user.papel === 'admin') return true

    // Aprovador pode aprovar baseado no tipo
    if (user.papel === 'aprovador') return true

    // Comprador pode aprovar certos tipos
    if (user.papel === 'comprador' && approvalType === 'diretoria') return true

    // Solicitante só pode aprovar próprias solicitações no nível solicitante
    if (user.papel === 'solicitante' && approvalType === 'solicitante' && solicitation.solicitante_id === user.id) {
      return true
    }

    return false
  }

  private static getApprovalType(status: StatusSolicitacao): string {
    switch (status) {
      case 'aprovacao_solicitante': return 'solicitante'
      case 'aprovacao_diretoria': return 'diretoria'
      case 'segunda_aprovacao': return 'segunda_aprovacao'
      default: return 'unknown'
    }
  }

  private static getNextStatusAfterApproval(solicitation: any, approvalType: string, approved: boolean): StatusSolicitacao {
    if (!approved) {
      return 'pedido_reprovado'
    }

    switch (approvalType) {
      case 'solicitante':
        return 'aprovacao_diretoria'
      case 'diretoria':
        // Verificar se precisa de segunda aprovação baseado no valor
        if ((solicitation.valor_total_estimado || 0) > 100000) {
          return 'segunda_aprovacao'
        }
        return 'pedido_aprovado'
      case 'segunda_aprovacao':
        return 'pedido_aprovado'
      default:
        return solicitation.status
    }
  }

  private static requiresApproval(status: StatusSolicitacao): boolean {
    return ['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao'].includes(status)
  }

  private static calculateUrgencyScore(solicitation: any): number {
    let score = 0

    // Pontuação baseada na prioridade
    const priorityScores = { 'critica': 40, 'alta': 30, 'media': 20, 'baixa': 10 }
    score += priorityScores[solicitation.prioridade] || 0

    // Pontuação baseada no tempo aguardando aprovação
    const daysSinceCreated = Math.floor((Date.now() - new Date(solicitation.data_criacao).getTime()) / (1000 * 60 * 60 * 24))
    score += Math.min(daysSinceCreated * 2, 30) // Máximo 30 pontos

    // Pontuação baseada no valor
    if (solicitation.valor_total_estimado > 50000) score += 20
    else if (solicitation.valor_total_estimado > 10000) score += 10

    // Pontuação baseada na proximidade da data necessária
    if (solicitation.data_necessidade) {
      const daysUntilNeeded = Math.floor((new Date(solicitation.data_necessidade).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
      if (daysUntilNeeded <= 7) score += 20
      else if (daysUntilNeeded <= 14) score += 10
    }

    return Math.min(score, 100) // Máximo 100
  }

  private static buildPendingApprovalsWhere(filters: ApprovalFiltersDTO, currentUser: Usuario): any {
    const where: any = {
      ativo: true,
      status: {
        in: ['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao']
      }
    }

    // Filtros específicos do usuário baseado no papel
    if (currentUser.papel === 'aprovador') {
      // Aprovador vê todas as pendentes que ele pode aprovar
    } else if (currentUser.papel === 'comprador') {
      // Comprador vê apenas aprovações de diretoria
      where.status = 'aprovacao_diretoria'
    }

    // Aplicar filtros adicionais
    if (filters.prioridade) where.prioridade = filters.prioridade
    if (filters.valor_min || filters.valor_max) {
      where.valor_total_estimado = {}
      if (filters.valor_min) where.valor_total_estimado.gte = filters.valor_min
      if (filters.valor_max) where.valor_total_estimado.lte = filters.valor_max
    }

    if (filters.data_inicio || filters.data_fim) {
      where.data_criacao = {}
      if (filters.data_inicio) where.data_criacao.gte = filters.data_inicio
      if (filters.data_fim) where.data_criacao.lte = filters.data_fim
    }

    if (filters.search) {
      where.OR = [
        { titulo: { contains: filters.search, mode: 'insensitive' } },
        { descricao: { contains: filters.search, mode: 'insensitive' } }
      ]
    }

    return where
  }

  private static validateApprovalPermission(user: Usuario, solicitation: any, approvalType: string): void {
    if (!this.canUserApproveSpecific(user, solicitation, approvalType)) {
      throw new AuthorizationError('Você não pode aprovar esta solicitação')
    }
  }

  private static validateNotAlreadyApproved(aprovacoes: any[]): void {
    if (aprovacoes.length > 0) {
      throw new ConflictError('Você já aprovou esta solicitação')
    }
  }

  private static validateViewPermission(solicitation: any, currentUser: Usuario): void {
    if (currentUser.papel === 'solicitante' && solicitation.solicitante_id !== currentUser.id) {
      throw new AuthorizationError('Acesso negado a esta solicitação')
    }
  }

  private static getNextSteps(solicitation: any): string[] {
    const steps = []
    
    switch (solicitation.status) {
      case 'aprovacao_solicitante':
        steps.push('Aguardando aprovação do solicitante')
        break
      case 'aprovacao_diretoria':
        steps.push('Aguardando aprovação da diretoria')
        break
      case 'segunda_aprovacao':
        steps.push('Aguardando segunda aprovação')
        break
      case 'pedido_aprovado':
        steps.push('Gerar ordem de compra')
        break
      case 'contrato_oc':
        steps.push('Processar pagamento')
        break
      case 'pagamento':
        steps.push('Confirmar recebimento')
        break
      default:
        steps.push('Status em análise')
    }

    return steps
  }

  private static getApplicableApprovalRules(solicitation: any): ApprovalWorkflowRule[] {
    // Definir regras de aprovação baseadas no valor
    const valor = solicitation.valor_total_estimado || 0

    const rules: ApprovalWorkflowRule[] = []

    if (valor <= 10000) {
      rules.push({
        valor_minimo: 0,
        valor_maximo: 10000,
        approval_levels: [
          { level: 1, required_role: ['solicitante'], min_approvers: 1 },
          { level: 2, required_role: ['comprador'], min_approvers: 1 }
        ]
      })
    } else if (valor <= 50000) {
      rules.push({
        valor_minimo: 10001,
        valor_maximo: 50000,
        approval_levels: [
          { level: 1, required_role: ['solicitante'], min_approvers: 1 },
          { level: 2, required_role: ['aprovador', 'comprador'], min_approvers: 1 }
        ]
      })
    } else {
      rules.push({
        valor_minimo: 50001,
        valor_maximo: Number.MAX_SAFE_INTEGER,
        approval_levels: [
          { level: 1, required_role: ['solicitante'], min_approvers: 1 },
          { level: 2, required_role: ['aprovador'], min_approvers: 1 },
          { level: 3, required_role: ['admin'], min_approvers: 1 }
        ]
      })
    }

    return rules
  }

  private static calculateApprovalPerformanceScore(userId: string, recentApprovals: any[]): number {
    if (recentApprovals.length === 0) return 0

    // Calcular score baseado na velocidade de aprovação
    const avgTimeHours = recentApprovals.reduce((acc, approval) => {
      const timeDiff = approval.data_aprovacao.getTime() - approval.solicitacao.data_criacao.getTime()
      return acc + (timeDiff / (1000 * 60 * 60))
    }, 0) / recentApprovals.length

    // Score inversamente proporcional ao tempo (mais rápido = melhor score)
    let score = Math.max(0, 100 - (avgTimeHours / 24) * 10) // Penalizar por cada dia

    return Math.round(score)
  }
}

export default ApprovalService