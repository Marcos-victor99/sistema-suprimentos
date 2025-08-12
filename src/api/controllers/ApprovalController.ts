/**
 * ApprovalController - Controller para fluxo de aprovações
 * Endpoints: listar aprovações pendentes, aprovar/rejeitar, histórico
 */

import { Request, Response } from 'express'
import { z } from 'zod'
import { 
  asyncHandler, 
  ValidationMiddleware, 
  CommonSchemas,
  NotFoundError,
  AuthorizationError,
  ValidationError,
  ConflictError
} from '../middleware'
import { getPrismaClient } from '@/lib/database/prisma-client'

const prisma = getPrismaClient()

// Schema para aprovação/rejeição
const ApprovalDecisionSchema = z.object({
  aprovado: z.boolean(),
  motivo_rejeicao: z.string().max(500).optional(),
  condicoes: z.string().max(500).optional(),
  observacoes: z.string().max(500).optional()
})

// Schema para filtros de aprovação
const ApprovalFiltersSchema = z.object({
  status: z.enum(['pendente', 'aprovado', 'rejeitado']).optional(),
  tipo_aprovacao: z.enum(['solicitante', 'diretoria', 'segunda_aprovacao']).optional(),
  prioridade: CommonSchemas.prioridade.optional(),
  valor_min: z.number().positive().optional(),
  valor_max: z.number().positive().optional(),
  data_inicio: z.string().datetime().optional(),
  data_fim: z.string().datetime().optional(),
  search: z.string().max(100).optional()
}).merge(CommonSchemas.pagination)

// Schema para definir aprovadores
const SetApproversSchema = z.object({
  aprovadores: z.array(z.string().uuid()).min(1, 'Deve haver ao menos um aprovador'),
  tipo_aprovacao: z.enum(['solicitante', 'diretoria', 'segunda_aprovacao']),
  observacoes: z.string().max(500).optional()
})

export class ApprovalController {
  /**
   * GET /api/v1/approvals/pending
   * Listar aprovações pendentes para o usuário logado
   */
  static listPending = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!
    const filters = ApprovalFiltersSchema.parse(req.query)

    // Verificar se usuário pode aprovar
    if (!['admin', 'aprovador', 'comprador'].includes(user.papel)) {
      throw new AuthorizationError('Usuário não tem permissão para aprovar')
    }

    // Construir where para solicitações que precisam de aprovação
    const where: any = {
      ativo: true,
      status: {
        in: ['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao']
      }
    }

    // Aplicar filtros
    if (filters.prioridade) where.prioridade = filters.prioridade
    if (filters.valor_min || filters.valor_max) {
      where.valor_total_estimado = {}
      if (filters.valor_min) where.valor_total_estimado.gte = filters.valor_min
      if (filters.valor_max) where.valor_total_estimado.lte = filters.valor_max
    }

    // Filtro de data
    if (filters.data_inicio || filters.data_fim) {
      where.data_criacao = {}
      if (filters.data_inicio) where.data_criacao.gte = new Date(filters.data_inicio)
      if (filters.data_fim) where.data_criacao.lte = new Date(filters.data_fim)
    }

    // Busca textual
    if (filters.search) {
      where.OR = [
        { titulo: { contains: filters.search, mode: 'insensitive' } },
        { descricao: { contains: filters.search, mode: 'insensitive' } }
      ]
    }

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
            where: { aprovador_id: user.id },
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
        skip: (filters.page - 1) * filters.limit,
        take: filters.limit,
        orderBy: [
          { prioridade: 'desc' }, // Prioridade alta primeiro
          { data_criacao: 'asc' }  // Mais antigas primeiro
        ]
      }),
      prisma.solicitacao.count({ where })
    ])

    // Calcular informações de aprovação para cada solicitação
    const solicitionsWithApprovalInfo = solicitations.map(solicitation => {
      const needsApproval = !solicitation.aprovacoes.length
      const currentApprovalType = this.getApprovalType(solicitation.status)
      const canApprove = this.canUserApprove(user, solicitation, currentApprovalType)

      return {
        ...solicitation,
        approval_info: {
          needs_approval: needsApproval,
          approval_type: currentApprovalType,
          can_approve: canApprove,
          already_approved: !!solicitation.aprovacoes.length
        }
      }
    })

    const totalPages = Math.ceil(total / filters.limit)

    res.json({
      success: true,
      data: {
        approvals: solicitionsWithApprovalInfo,
        pagination: {
          page: filters.page,
          limit: filters.limit,
          total,
          totalPages,
          hasNext: filters.page < totalPages,
          hasPrev: filters.page > 1
        }
      }
    })
  })

  /**
   * GET /api/v1/approvals/history
   * Histórico de aprovações do usuário
   */
  static getHistory = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!
    const filters = ApprovalFiltersSchema.parse(req.query)

    const where: any = {
      aprovador_id: user.id
    }

    // Aplicar filtros
    if (filters.status) {
      where.aprovado = filters.status === 'aprovado'
    }

    if (filters.data_inicio || filters.data_fim) {
      where.data_aprovacao = {}
      if (filters.data_inicio) where.data_aprovacao.gte = new Date(filters.data_inicio)
      if (filters.data_fim) where.data_aprovacao.lte = new Date(filters.data_fim)
    }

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
        skip: (filters.page - 1) * filters.limit,
        take: filters.limit,
        orderBy: { data_aprovacao: 'desc' }
      }),
      prisma.aprovacao.count({ where })
    ])

    const totalPages = Math.ceil(total / filters.limit)

    res.json({
      success: true,
      data: {
        approvals,
        pagination: {
          page: filters.page,
          limit: filters.limit,
          total,
          totalPages,
          hasNext: filters.page < totalPages,
          hasPrev: filters.page > 1
        }
      }
    })
  })

  /**
   * POST /api/v1/approvals/:solicitationId/approve
   * Aprovar solicitação
   */
  static approve = asyncHandler(async (req: Request, res: Response) => {
    const { solicitationId } = z.object({ 
      solicitationId: z.string().uuid() 
    }).parse(req.params)
    
    const user = req.user!
    const { motivo_rejeicao, condicoes, observacoes } = ApprovalDecisionSchema.parse({
      ...req.body,
      aprovado: true
    })

    // Buscar solicitação
    const solicitation = await prisma.solicitacao.findUnique({
      where: { id: solicitationId },
      include: {
        aprovacoes: {
          where: { aprovador_id: user.id }
        }
      }
    })

    if (!solicitation) {
      throw new NotFoundError('Solicitação')
    }

    // Verificar se pode aprovar
    const currentApprovalType = this.getApprovalType(solicitation.status)
    if (!this.canUserApprove(user, solicitation, currentApprovalType)) {
      throw new AuthorizationError('Você não pode aprovar esta solicitação')
    }

    // Verificar se já aprovou
    if (solicitation.aprovacoes.length > 0) {
      throw new ConflictError('Você já aprovou esta solicitação')
    }

    // Executar aprovação com transação
    const result = await prisma.$transaction(async (tx) => {
      // Criar registro de aprovação
      await tx.aprovacao.create({
        data: {
          solicitacao_id: solicitationId,
          aprovador_id: user.id,
          aprovado: true,
          condicoes,
          observacoes,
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
          usuario_id: user.id,
          data_mudanca: new Date(),
          observacoes: `Aprovação: ${currentApprovalType}${observacoes ? ` - ${observacoes}` : ''}`
        }
      })

      return updatedSolicitation
    })

    res.json({
      success: true,
      message: 'Solicitação aprovada com sucesso',
      data: {
        solicitation: result,
        next_status: result.status
      }
    })
  })

  /**
   * POST /api/v1/approvals/:solicitationId/reject
   * Rejeitar solicitação
   */
  static reject = asyncHandler(async (req: Request, res: Response) => {
    const { solicitationId } = z.object({ 
      solicitationId: z.string().uuid() 
    }).parse(req.params)
    
    const user = req.user!
    const { motivo_rejeicao, observacoes } = ApprovalDecisionSchema.parse({
      ...req.body,
      aprovado: false
    })

    if (!motivo_rejeicao) {
      throw new ValidationError('Motivo da rejeição é obrigatório')
    }

    // Buscar solicitação
    const solicitation = await prisma.solicitacao.findUnique({
      where: { id: solicitationId },
      include: {
        aprovacoes: {
          where: { aprovador_id: user.id }
        }
      }
    })

    if (!solicitation) {
      throw new NotFoundError('Solicitação')
    }

    // Verificar permissões
    const currentApprovalType = this.getApprovalType(solicitation.status)
    if (!this.canUserApprove(user, solicitation, currentApprovalType)) {
      throw new AuthorizationError('Você não pode rejeitar esta solicitação')
    }

    // Verificar se já aprovou/rejeitou
    if (solicitation.aprovacoes.length > 0) {
      throw new ConflictError('Você já avaliou esta solicitação')
    }

    // Executar rejeição com transação
    const result = await prisma.$transaction(async (tx) => {
      // Criar registro de aprovação (rejeitada)
      await tx.aprovacao.create({
        data: {
          solicitacao_id: solicitationId,
          aprovador_id: user.id,
          aprovado: false,
          motivo_rejeicao,
          observacoes,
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
          usuario_id: user.id,
          data_mudanca: new Date(),
          observacoes: `Rejeição: ${motivo_rejeicao}${observacoes ? ` - ${observacoes}` : ''}`
        }
      })

      return updatedSolicitation
    })

    res.json({
      success: true,
      message: 'Solicitação rejeitada',
      data: {
        solicitation: result,
        rejection_reason: motivo_rejeicao
      }
    })
  })

  /**
   * GET /api/v1/approvals/:solicitationId/details
   * Detalhes da aprovação de uma solicitação específica
   */
  static getApprovalDetails = asyncHandler(async (req: Request, res: Response) => {
    const { solicitationId } = z.object({ 
      solicitationId: z.string().uuid() 
    }).parse(req.params)

    const user = req.user!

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
    if (user.papel === 'solicitante' && solicitation.solicitante_id !== user.id) {
      throw new AuthorizationError('Acesso negado a esta solicitação')
    }

    // Informações de aprovação
    const currentApprovalType = this.getApprovalType(solicitation.status)
    const canApprove = this.canUserApprove(user, solicitation, currentApprovalType)
    const userApproval = solicitation.aprovacoes.find(a => a.aprovador_id === user.id)

    // Próximos passos
    const nextSteps = this.getNextSteps(solicitation)

    res.json({
      success: true,
      data: {
        solicitation,
        approval_info: {
          current_approval_type: currentApprovalType,
          can_approve: canApprove,
          user_approval: userApproval,
          next_steps: nextSteps,
          requires_approval: ['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao'].includes(solicitation.status)
        }
      }
    })
  })

  /**
   * GET /api/v1/approvals/stats
   * Estatísticas de aprovações
   */
  static getStats = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!

    // Estatísticas das aprovações do usuário
    const userApprovals = await prisma.aprovacao.groupBy({
      by: ['aprovado'],
      where: { aprovador_id: user.id },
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
          none: { aprovador_id: user.id }
        }
      }
    })

    // Tempo médio de aprovação do usuário (últimos 30 dias)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const recentApprovals = await prisma.aprovacao.findMany({
      where: {
        aprovador_id: user.id,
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

    res.json({
      success: true,
      data: {
        user_approvals: userApprovals,
        pending_count: pendingApprovals,
        average_approval_time_hours: Math.round(avgApprovalTime / (1000 * 60 * 60)),
        recent_activity: recentApprovals.length
      }
    })
  })

  // Métodos utilitários privados
  private static getApprovalType(status: string): string {
    switch (status) {
      case 'aprovacao_solicitante': return 'solicitante'
      case 'aprovacao_diretoria': return 'diretoria'
      case 'segunda_aprovacao': return 'segunda_aprovacao'
      default: return 'unknown'
    }
  }

  private static canUserApprove(user: any, solicitation: any, approvalType: string): boolean {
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

  private static getNextStatusAfterApproval(solicitation: any, approvalType: string, approved: boolean): string {
    if (!approved) {
      return 'pedido_reprovado'
    }

    switch (approvalType) {
      case 'solicitante':
        return 'aprovacao_diretoria'
      case 'diretoria':
        // Verificar se precisa de segunda aprovação (ex: valor alto)
        if (solicitation.valor_total_estimado > 100000) {
          return 'segunda_aprovacao'
        }
        return 'pedido_aprovado'
      case 'segunda_aprovacao':
        return 'pedido_aprovado'
      default:
        return solicitation.status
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
}

export default ApprovalController