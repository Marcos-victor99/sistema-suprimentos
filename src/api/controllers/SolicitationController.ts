/**
 * SolicitationController - Controller para solicitações de compra
 * Endpoints: CRUD de solicitações, mudanças de status, anexos, aprovações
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

// Schema para item de solicitação
const ItemSolicitacaoSchema = z.object({
  descricao: z.string().min(5, 'Descrição deve ter ao menos 5 caracteres').max(500),
  quantidade: z.number().positive('Quantidade deve ser positiva'),
  unidade: z.string().min(1).max(20),
  valor_unitario_estimado: z.number().positive('Valor unitário deve ser positivo').optional(),
  especificacoes: z.string().max(1000).optional(),
  marca_sugerida: z.string().max(100).optional(),
  observacoes: z.string().max(500).optional()
})

// Schema para criar solicitação
const CreateSolicitacaoSchema = z.object({
  titulo: z.string().min(5, 'Título deve ter ao menos 5 caracteres').max(200),
  descricao: z.string().min(10, 'Descrição deve ter ao menos 10 caracteres').max(2000),
  justificativa: z.string().min(10, 'Justificativa deve ter ao menos 10 caracteres').max(1000),
  centro_custo_id: z.string().uuid('Centro de custo inválido'),
  prioridade: CommonSchemas.prioridade,
  data_necessidade: z.string().datetime('Data deve estar no formato ISO').optional(),
  itens: z.array(ItemSolicitacaoSchema).min(1, 'Deve haver ao menos um item'),
  valor_total_estimado: z.number().positive('Valor total deve ser positivo').optional(),
  observacoes: z.string().max(1000).optional()
})

// Schema para atualizar solicitação
const UpdateSolicitacaoSchema = z.object({
  titulo: z.string().min(5).max(200).optional(),
  descricao: z.string().min(10).max(2000).optional(),
  justificativa: z.string().min(10).max(1000).optional(),
  prioridade: CommonSchemas.prioridade.optional(),
  data_necessidade: z.string().datetime().optional(),
  observacoes: z.string().max(1000).optional(),
  itens: z.array(ItemSolicitacaoSchema).optional()
})

// Schema para mudança de status
const ChangeStatusSchema = z.object({
  status: CommonSchemas.statusSolicitacao,
  observacoes: z.string().max(500).optional(),
  dados_aprovacao: z.object({
    aprovado: z.boolean(),
    motivo_rejeicao: z.string().max(500).optional(),
    condicoes: z.string().max(500).optional()
  }).optional()
})

// Schema para filtros de busca
const SolicitationFiltersSchema = z.object({
  status: CommonSchemas.statusSolicitacao.optional(),
  prioridade: CommonSchemas.prioridade.optional(),
  centro_custo_id: z.string().uuid().optional(),
  solicitante_id: z.string().uuid().optional(),
  data_inicio: z.string().datetime().optional(),
  data_fim: z.string().datetime().optional(),
  valor_min: z.number().positive().optional(),
  valor_max: z.number().positive().optional(),
  search: z.string().max(100).optional() // Busca por título/descrição
}).merge(CommonSchemas.pagination)

export class SolicitationController {
  /**
   * GET /api/v1/solicitations
   * Listar solicitações com filtros e paginação
   */
  static list = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!
    const filters = SolicitationFiltersSchema.parse(req.query)

    // Construir condições da query
    const where: any = {}

    // Filtros por papel
    if (user.papel === 'solicitante') {
      where.solicitante_id = user.id
    } else if (user.papel === 'aprovador') {
      // Aprovador vê apenas solicitações que precisa aprovar
      where.status = {
        in: ['validacao', 'aprovacao_solicitante', 'aprovacao_diretoria']
      }
    }
    // Admin e comprador veem todas

    // Aplicar filtros
    if (filters.status) where.status = filters.status
    if (filters.prioridade) where.prioridade = filters.prioridade
    if (filters.centro_custo_id) where.centro_custo_id = filters.centro_custo_id
    if (filters.solicitante_id) where.solicitante_id = filters.solicitante_id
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

    // Executar query com paginação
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
          itens: true,
          anexos: {
            select: { id: true, nome_arquivo: true, tipo: true, tamanho: true }
          },
          historico_status: {
            orderBy: { data_mudanca: 'desc' },
            take: 1,
            include: {
              usuario: {
                select: { nome_completo: true }
              }
            }
          }
        },
        skip: (filters.page - 1) * filters.limit,
        take: filters.limit,
        orderBy: { [filters.sort || 'data_criacao']: filters.order }
      }),
      prisma.solicitacao.count({ where })
    ])

    const totalPages = Math.ceil(total / filters.limit)

    res.json({
      success: true,
      data: {
        solicitations,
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
   * GET /api/v1/solicitations/:id
   * Obter solicitação específica
   */
  static getById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = CommonSchemas.uuidParam.parse(req.params)
    const user = req.user!

    const solicitation = await prisma.solicitacao.findUnique({
      where: { id },
      include: {
        solicitante: {
          select: { id: true, nome_completo: true, email: true, departamento: true }
        },
        centro_custo: {
          select: { id: true, nome: true, codigo: true }
        },
        itens: true,
        anexos: true,
        historico_status: {
          orderBy: { data_mudanca: 'desc' },
          include: {
            usuario: {
              select: { nome_completo: true, papel: true }
            }
          }
        },
        aprovacoes: {
          include: {
            aprovador: {
              select: { nome_completo: true, papel: true }
            }
          }
        }
      }
    })

    if (!solicitation) {
      throw new NotFoundError('Solicitação')
    }

    // Verificar permissões de acesso
    if (user.papel === 'solicitante' && solicitation.solicitante_id !== user.id) {
      throw new AuthorizationError('Acesso negado a esta solicitação')
    }

    res.json({
      success: true,
      data: { solicitation }
    })
  })

  /**
   * POST /api/v1/solicitations
   * Criar nova solicitação
   */
  static create = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!
    const solicitationData = CreateSolicitacaoSchema.parse(req.body)

    // Verificar se centro de custo existe
    const centroCusto = await prisma.centroCusto.findUnique({
      where: { id: solicitationData.centro_custo_id }
    })

    if (!centroCusto) {
      throw new NotFoundError('Centro de custo')
    }

    // Calcular valor total se não fornecido
    let valorTotal = solicitationData.valor_total_estimado
    if (!valorTotal && solicitationData.itens.some(item => item.valor_unitario_estimado)) {
      valorTotal = solicitationData.itens.reduce((total, item) => {
        return total + (item.valor_unitario_estimado || 0) * item.quantidade
      }, 0)
    }

    // Criar solicitação com transação
    const solicitation = await prisma.$transaction(async (tx) => {
      // Criar solicitação
      const newSolicitation = await tx.solicitacao.create({
        data: {
          titulo: solicitationData.titulo,
          descricao: solicitationData.descricao,
          justificativa: solicitationData.justificativa,
          centro_custo_id: solicitationData.centro_custo_id,
          solicitante_id: user.id,
          prioridade: solicitationData.prioridade,
          status: 'fila_solicitacao',
          data_necessidade: solicitationData.data_necessidade ? new Date(solicitationData.data_necessidade) : null,
          valor_total_estimado: valorTotal,
          observacoes: solicitationData.observacoes,
          data_criacao: new Date()
        },
        include: {
          solicitante: {
            select: { nome_completo: true, email: true }
          },
          centro_custo: {
            select: { nome: true, codigo: true }
          }
        }
      })

      // Criar itens
      await tx.itemSolicitacao.createMany({
        data: solicitationData.itens.map(item => ({
          solicitacao_id: newSolicitation.id,
          descricao: item.descricao,
          quantidade: item.quantidade,
          unidade: item.unidade,
          valor_unitario_estimado: item.valor_unitario_estimado,
          especificacoes: item.especificacoes,
          marca_sugerida: item.marca_sugerida,
          observacoes: item.observacoes
        }))
      })

      // Criar primeiro registro no histórico
      await tx.historicoStatus.create({
        data: {
          solicitacao_id: newSolicitation.id,
          status_anterior: null,
          status_novo: 'fila_solicitacao',
          usuario_id: user.id,
          data_mudanca: new Date(),
          observacoes: 'Solicitação criada'
        }
      })

      return newSolicitation
    })

    res.status(201).json({
      success: true,
      message: 'Solicitação criada com sucesso',
      data: { solicitation }
    })
  })

  /**
   * PUT /api/v1/solicitations/:id
   * Atualizar solicitação
   */
  static update = asyncHandler(async (req: Request, res: Response) => {
    const { id } = CommonSchemas.uuidParam.parse(req.params)
    const user = req.user!
    const updateData = UpdateSolicitacaoSchema.parse(req.body)

    // Buscar solicitação atual
    const currentSolicitation = await prisma.solicitacao.findUnique({
      where: { id },
      include: { itens: true }
    })

    if (!currentSolicitation) {
      throw new NotFoundError('Solicitação')
    }

    // Verificar permissões
    if (user.papel === 'solicitante' && currentSolicitation.solicitante_id !== user.id) {
      throw new AuthorizationError('Acesso negado a esta solicitação')
    }

    // Verificar se pode ser editada (apenas em alguns status)
    const editableStatuses = ['fila_solicitacao', 'validacao']
    if (!editableStatuses.includes(currentSolicitation.status)) {
      throw new ConflictError('Solicitação não pode ser editada no status atual')
    }

    // Atualizar com transação
    const updatedSolicitation = await prisma.$transaction(async (tx) => {
      // Se tem novos itens, remover os antigos e criar novos
      if (updateData.itens) {
        await tx.itemSolicitacao.deleteMany({
          where: { solicitacao_id: id }
        })

        await tx.itemSolicitacao.createMany({
          data: updateData.itens.map(item => ({
            solicitacao_id: id,
            descricao: item.descricao,
            quantidade: item.quantidade,
            unidade: item.unidade,
            valor_unitario_estimado: item.valor_unitario_estimado,
            especificacoes: item.especificacoes,
            marca_sugerida: item.marca_sugerida,
            observacoes: item.observacoes
          }))
        })
      }

      // Atualizar solicitação
      const updated = await tx.solicitacao.update({
        where: { id },
        data: {
          ...updateData,
          data_necessidade: updateData.data_necessidade ? new Date(updateData.data_necessidade) : undefined,
          data_atualizacao: new Date()
        },
        include: {
          solicitante: {
            select: { nome_completo: true, email: true }
          },
          centro_custo: {
            select: { nome: true, codigo: true }
          },
          itens: true
        }
      })

      // Criar registro no histórico
      await tx.historicoStatus.create({
        data: {
          solicitacao_id: id,
          status_anterior: currentSolicitation.status,
          status_novo: currentSolicitation.status,
          usuario_id: user.id,
          data_mudanca: new Date(),
          observacoes: 'Solicitação atualizada'
        }
      })

      return updated
    })

    res.json({
      success: true,
      message: 'Solicitação atualizada com sucesso',
      data: { solicitation: updatedSolicitation }
    })
  })

  /**
   * PATCH /api/v1/solicitations/:id/status
   * Alterar status da solicitação
   */
  static changeStatus = asyncHandler(async (req: Request, res: Response) => {
    const { id } = CommonSchemas.uuidParam.parse(req.params)
    const user = req.user!
    const { status, observacoes, dados_aprovacao } = ChangeStatusSchema.parse(req.body)

    // Buscar solicitação atual
    const currentSolicitation = await prisma.solicitacao.findUnique({
      where: { id }
    })

    if (!currentSolicitation) {
      throw new NotFoundError('Solicitação')
    }

    // Verificar permissões por papel
    const allowedTransitions = {
      admin: '*', // Admin pode tudo
      comprador: ['validacao', 'cotacao', 'cotacao_ganhadora', 'homologacao_tecnica', 'contrato_oc', 'pagamento', 'recebimento', 'concluido'],
      aprovador: ['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao', 'pedido_aprovado', 'pedido_reprovado'],
      solicitante: ['aprovacao_solicitante'] // Apenas pode aprovar própria solicitação
    }

    const userAllowedStatuses = allowedTransitions[user.papel] || []
    if (userAllowedStatuses !== '*' && !userAllowedStatuses.includes(status)) {
      throw new AuthorizationError('Você não tem permissão para alterar para este status')
    }

    // Para solicitante, verificar se é dono da solicitação
    if (user.papel === 'solicitante' && currentSolicitation.solicitante_id !== user.id) {
      throw new AuthorizationError('Acesso negado a esta solicitação')
    }

    // Validar transição de status
    const validTransitions = {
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
    }

    const currentValidTransitions = validTransitions[currentSolicitation.status] || []
    if (!currentValidTransitions.includes(status)) {
      throw new ValidationError(`Transição de '${currentSolicitation.status}' para '${status}' não é permitida`)
    }

    // Atualizar com transação
    const updatedSolicitation = await prisma.$transaction(async (tx) => {
      // Atualizar status da solicitação
      const updated = await tx.solicitacao.update({
        where: { id },
        data: {
          status,
          data_atualizacao: new Date()
        }
      })

      // Criar registro no histórico
      await tx.historicoStatus.create({
        data: {
          solicitacao_id: id,
          status_anterior: currentSolicitation.status,
          status_novo: status,
          usuario_id: user.id,
          data_mudanca: new Date(),
          observacoes
        }
      })

      // Se é uma aprovação/reprovação, criar registro na tabela de aprovações
      if (dados_aprovacao && ['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao'].includes(status)) {
        await tx.aprovacao.create({
          data: {
            solicitacao_id: id,
            aprovador_id: user.id,
            aprovado: dados_aprovacao.aprovado,
            motivo_rejeicao: dados_aprovacao.motivo_rejeicao,
            condicoes: dados_aprovacao.condicoes,
            data_aprovacao: new Date()
          }
        })
      }

      return updated
    })

    res.json({
      success: true,
      message: `Status alterado para '${status}' com sucesso`,
      data: { solicitation: updatedSolicitation }
    })
  })

  /**
   * DELETE /api/v1/solicitations/:id
   * Excluir solicitação (soft delete)
   */
  static delete = asyncHandler(async (req: Request, res: Response) => {
    const { id } = CommonSchemas.uuidParam.parse(req.params)
    const user = req.user!

    // Buscar solicitação
    const solicitation = await prisma.solicitacao.findUnique({
      where: { id }
    })

    if (!solicitation) {
      throw new NotFoundError('Solicitação')
    }

    // Verificar permissões
    if (user.papel === 'solicitante' && solicitation.solicitante_id !== user.id) {
      throw new AuthorizationError('Acesso negado a esta solicitação')
    }

    // Apenas permitir exclusão em status iniciais
    const deletableStatuses = ['fila_solicitacao', 'validacao']
    if (!deletableStatuses.includes(solicitation.status)) {
      throw new ConflictError('Solicitação não pode ser excluída no status atual')
    }

    // Soft delete
    await prisma.solicitacao.update({
      where: { id },
      data: {
        ativo: false,
        data_exclusao: new Date()
      }
    })

    res.json({
      success: true,
      message: 'Solicitação excluída com sucesso'
    })
  })

  /**
   * GET /api/v1/solicitations/stats
   * Estatísticas das solicitações
   */
  static getStats = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!

    // Construir where baseado no papel
    const baseWhere: any = { ativo: true }
    if (user.papel === 'solicitante') {
      baseWhere.solicitante_id = user.id
    }

    // Estatísticas por status
    const statusStats = await prisma.solicitacao.groupBy({
      by: ['status'],
      where: baseWhere,
      _count: true,
      _sum: { valor_total_estimado: true }
    })

    // Estatísticas por prioridade
    const priorityStats = await prisma.solicitacao.groupBy({
      by: ['prioridade'],
      where: baseWhere,
      _count: true
    })

    // Total geral
    const totalStats = await prisma.solicitacao.aggregate({
      where: baseWhere,
      _count: true,
      _sum: { valor_total_estimado: true },
      _avg: { valor_total_estimado: true }
    })

    res.json({
      success: true,
      data: {
        total: totalStats,
        byStatus: statusStats,
        byPriority: priorityStats
      }
    })
  })
}

export default SolicitationController