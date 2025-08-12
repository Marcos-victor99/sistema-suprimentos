/**
 * SolicitationService - Serviço de gerenciamento de solicitações
 * Abstrai lógica de negócio relacionada às solicitações de compra
 */

import { getPrismaClient } from '@/lib/database/prisma-client'
import { 
  NotFoundError,
  AuthorizationError,
  ValidationError,
  ConflictError,
  DatabaseError 
} from '../middleware/ErrorMiddleware'
import type { Usuario, Solicitacao, ItemSolicitacao, StatusSolicitacao, Prioridade } from '@prisma/client'

const prisma = getPrismaClient()

// Interfaces para DTOs
export interface CreateSolicitacaoDTO {
  titulo: string
  descricao: string
  justificativa: string
  centro_custo_id: string
  prioridade: Prioridade
  data_necessidade?: Date
  valor_total_estimado?: number
  observacoes?: string
  itens: CreateItemSolicitacaoDTO[]
}

export interface CreateItemSolicitacaoDTO {
  descricao: string
  quantidade: number
  unidade: string
  valor_unitario_estimado?: number
  especificacoes?: string
  marca_sugerida?: string
  observacoes?: string
}

export interface UpdateSolicitacaoDTO {
  titulo?: string
  descricao?: string
  justificativa?: string
  prioridade?: Prioridade
  data_necessidade?: Date
  observacoes?: string
  itens?: CreateItemSolicitacaoDTO[]
}

export interface SolicitationFiltersDTO {
  status?: StatusSolicitacao
  prioridade?: Prioridade
  centro_custo_id?: string
  solicitante_id?: string
  data_inicio?: Date
  data_fim?: Date
  valor_min?: number
  valor_max?: number
  search?: string
  page?: number
  limit?: number
  sort?: string
  order?: 'asc' | 'desc'
}

export interface ChangeStatusDTO {
  status: StatusSolicitacao
  observacoes?: string
  dados_aprovacao?: {
    aprovado: boolean
    motivo_rejeicao?: string
    condicoes?: string
  }
}

export interface SolicitationStats {
  total: {
    count: number
    valor_total: number
    valor_medio: number
  }
  by_status: Array<{
    status: StatusSolicitacao
    count: number
    valor_total: number
  }>
  by_priority: Array<{
    prioridade: Prioridade
    count: number
  }>
}

export class SolicitationService {
  /**
   * Listar solicitações com filtros e paginação
   */
  static async list(
    filters: SolicitationFiltersDTO, 
    currentUser: Usuario
  ): Promise<{
    solicitations: any[]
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
      // Construir condições da query baseadas no papel do usuário
      const where = this.buildWhereCondition(filters, currentUser)

      // Configurações de paginação
      const page = filters.page || 1
      const limit = Math.min(filters.limit || 10, 100) // Máximo 100 por página
      const skip = (page - 1) * limit

      // Buscar dados com paginação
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
          skip,
          take: limit,
          orderBy: { [filters.sort || 'data_criacao']: filters.order || 'desc' }
        }),
        prisma.solicitacao.count({ where })
      ])

      const totalPages = Math.ceil(total / limit)

      return {
        solicitations,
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
      throw new DatabaseError('Erro ao buscar solicitações')
    }
  }

  /**
   * Obter solicitação por ID
   */
  static async getById(id: string, currentUser: Usuario): Promise<any> {
    try {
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
      this.validateAccessPermission(solicitation, currentUser)

      return solicitation
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof AuthorizationError) {
        throw error
      }
      throw new DatabaseError('Erro ao buscar solicitação')
    }
  }

  /**
   * Criar nova solicitação
   */
  static async create(data: CreateSolicitacaoDTO, currentUser: Usuario): Promise<any> {
    try {
      // Validar regras de negócio
      await this.validateCreateSolicitation(data, currentUser)

      // Calcular valor total se não fornecido
      const valorTotal = data.valor_total_estimado || this.calculateTotalValue(data.itens)

      // Criar solicitação com transação
      const solicitation = await prisma.$transaction(async (tx) => {
        // Criar solicitação
        const newSolicitation = await tx.solicitacao.create({
          data: {
            titulo: data.titulo,
            descricao: data.descricao,
            justificativa: data.justificativa,
            centro_custo_id: data.centro_custo_id,
            solicitante_id: currentUser.id,
            prioridade: data.prioridade,
            status: 'fila_solicitacao',
            data_necessidade: data.data_necessidade,
            valor_total_estimado: valorTotal,
            observacoes: data.observacoes,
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
          data: data.itens.map(item => ({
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
            usuario_id: currentUser.id,
            data_mudanca: new Date(),
            observacoes: 'Solicitação criada'
          }
        })

        return newSolicitation
      })

      // TODO: Enviar notificação para aprovadores
      // await NotificationService.notifyNewSolicitation(solicitation)

      return solicitation
    } catch (error) {
      if (error instanceof ValidationError || error instanceof NotFoundError) {
        throw error
      }
      throw new DatabaseError('Erro ao criar solicitação')
    }
  }

  /**
   * Atualizar solicitação
   */
  static async update(id: string, data: UpdateSolicitacaoDTO, currentUser: Usuario): Promise<any> {
    try {
      // Buscar solicitação atual
      const currentSolicitation = await prisma.solicitacao.findUnique({
        where: { id },
        include: { itens: true }
      })

      if (!currentSolicitation) {
        throw new NotFoundError('Solicitação')
      }

      // Validar permissões e regras de negócio
      this.validateUpdatePermission(currentSolicitation, currentUser)
      this.validateUpdateRules(currentSolicitation, data)

      // Atualizar com transação
      const updatedSolicitation = await prisma.$transaction(async (tx) => {
        // Se tem novos itens, remover os antigos e criar novos
        if (data.itens) {
          await tx.itemSolicitacao.deleteMany({
            where: { solicitacao_id: id }
          })

          await tx.itemSolicitacao.createMany({
            data: data.itens.map(item => ({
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
            ...data,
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
            usuario_id: currentUser.id,
            data_mudanca: new Date(),
            observacoes: 'Solicitação atualizada'
          }
        })

        return updated
      })

      return updatedSolicitation
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof AuthorizationError || error instanceof ConflictError) {
        throw error
      }
      throw new DatabaseError('Erro ao atualizar solicitação')
    }
  }

  /**
   * Alterar status da solicitação
   */
  static async changeStatus(id: string, statusData: ChangeStatusDTO, currentUser: Usuario): Promise<any> {
    try {
      // Buscar solicitação atual
      const currentSolicitation = await prisma.solicitacao.findUnique({
        where: { id }
      })

      if (!currentSolicitation) {
        throw new NotFoundError('Solicitação')
      }

      // Validar permissões e transição de status
      this.validateStatusChangePermission(currentSolicitation, statusData.status, currentUser)
      this.validateStatusTransition(currentSolicitation.status, statusData.status)

      // Atualizar com transação
      const updatedSolicitation = await prisma.$transaction(async (tx) => {
        // Atualizar status da solicitação
        const updated = await tx.solicitacao.update({
          where: { id },
          data: {
            status: statusData.status,
            data_atualizacao: new Date()
          }
        })

        // Criar registro no histórico
        await tx.historicoStatus.create({
          data: {
            solicitacao_id: id,
            status_anterior: currentSolicitation.status,
            status_novo: statusData.status,
            usuario_id: currentUser.id,
            data_mudanca: new Date(),
            observacoes: statusData.observacoes
          }
        })

        // Se é uma aprovação/reprovação, criar registro na tabela de aprovações
        if (statusData.dados_aprovacao && this.isApprovalStatus(statusData.status)) {
          await tx.aprovacao.create({
            data: {
              solicitacao_id: id,
              aprovador_id: currentUser.id,
              aprovado: statusData.dados_aprovacao.aprovado,
              motivo_rejeicao: statusData.dados_aprovacao.motivo_rejeicao,
              condicoes: statusData.dados_aprovacao.condicoes,
              data_aprovacao: new Date()
            }
          })
        }

        return updated
      })

      // TODO: Enviar notificações baseadas no novo status
      // await NotificationService.notifyStatusChange(updatedSolicitation, currentUser)

      return updatedSolicitation
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof AuthorizationError || error instanceof ValidationError) {
        throw error
      }
      throw new DatabaseError('Erro ao alterar status')
    }
  }

  /**
   * Excluir solicitação (soft delete)
   */
  static async delete(id: string, currentUser: Usuario): Promise<void> {
    try {
      // Buscar solicitação
      const solicitation = await prisma.solicitacao.findUnique({
        where: { id }
      })

      if (!solicitation) {
        throw new NotFoundError('Solicitação')
      }

      // Validar permissões e regras
      this.validateDeletePermission(solicitation, currentUser)

      // Soft delete
      await prisma.solicitacao.update({
        where: { id },
        data: {
          ativo: false,
          data_exclusao: new Date()
        }
      })
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof AuthorizationError || error instanceof ConflictError) {
        throw error
      }
      throw new DatabaseError('Erro ao excluir solicitação')
    }
  }

  /**
   * Obter estatísticas das solicitações
   */
  static async getStats(currentUser: Usuario): Promise<SolicitationStats> {
    try {
      // Construir where baseado no papel
      const baseWhere: any = { ativo: true }
      if (currentUser.papel === 'solicitante') {
        baseWhere.solicitante_id = currentUser.id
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

      return {
        total: {
          count: totalStats._count || 0,
          valor_total: totalStats._sum.valor_total_estimado || 0,
          valor_medio: totalStats._avg.valor_total_estimado || 0
        },
        by_status: statusStats.map(stat => ({
          status: stat.status,
          count: stat._count,
          valor_total: stat._sum.valor_total_estimado || 0
        })),
        by_priority: priorityStats.map(stat => ({
          prioridade: stat.prioridade,
          count: stat._count
        }))
      }
    } catch (error) {
      throw new DatabaseError('Erro ao buscar estatísticas')
    }
  }

  // Métodos de validação privados

  private static buildWhereCondition(filters: SolicitationFiltersDTO, currentUser: Usuario): any {
    const where: any = { ativo: true }

    // Filtros por papel
    if (currentUser.papel === 'solicitante') {
      where.solicitante_id = currentUser.id
    } else if (currentUser.papel === 'aprovador') {
      where.status = {
        in: ['validacao', 'aprovacao_solicitante', 'aprovacao_diretoria']
      }
    }

    // Aplicar filtros específicos
    if (filters.status) where.status = filters.status
    if (filters.prioridade) where.prioridade = filters.prioridade
    if (filters.centro_custo_id) where.centro_custo_id = filters.centro_custo_id
    if (filters.solicitante_id) where.solicitante_id = filters.solicitante_id

    // Filtro de valor
    if (filters.valor_min || filters.valor_max) {
      where.valor_total_estimado = {}
      if (filters.valor_min) where.valor_total_estimado.gte = filters.valor_min
      if (filters.valor_max) where.valor_total_estimado.lte = filters.valor_max
    }

    // Filtro de data
    if (filters.data_inicio || filters.data_fim) {
      where.data_criacao = {}
      if (filters.data_inicio) where.data_criacao.gte = filters.data_inicio
      if (filters.data_fim) where.data_criacao.lte = filters.data_fim
    }

    // Busca textual
    if (filters.search) {
      where.OR = [
        { titulo: { contains: filters.search, mode: 'insensitive' } },
        { descricao: { contains: filters.search, mode: 'insensitive' } }
      ]
    }

    return where
  }

  private static validateAccessPermission(solicitation: any, currentUser: Usuario): void {
    if (currentUser.papel === 'solicitante' && solicitation.solicitante_id !== currentUser.id) {
      throw new AuthorizationError('Acesso negado a esta solicitação')
    }
  }

  private static async validateCreateSolicitation(data: CreateSolicitacaoDTO, currentUser: Usuario): Promise<void> {
    // Verificar se centro de custo existe
    const centroCusto = await prisma.centroCusto.findUnique({
      where: { id: data.centro_custo_id }
    })

    if (!centroCusto) {
      throw new NotFoundError('Centro de custo')
    }

    // Validar itens
    if (!data.itens || data.itens.length === 0) {
      throw new ValidationError('Deve haver ao menos um item na solicitação')
    }
  }

  private static validateUpdatePermission(solicitation: any, currentUser: Usuario): void {
    if (currentUser.papel === 'solicitante' && solicitation.solicitante_id !== currentUser.id) {
      throw new AuthorizationError('Acesso negado a esta solicitação')
    }
  }

  private static validateUpdateRules(solicitation: any, data: UpdateSolicitacaoDTO): void {
    const editableStatuses = ['fila_solicitacao', 'validacao']
    if (!editableStatuses.includes(solicitation.status)) {
      throw new ConflictError('Solicitação não pode ser editada no status atual')
    }
  }

  private static validateStatusChangePermission(solicitation: any, newStatus: StatusSolicitacao, currentUser: Usuario): void {
    const allowedTransitions = {
      admin: '*',
      comprador: ['validacao', 'cotacao', 'cotacao_ganhadora', 'homologacao_tecnica', 'contrato_oc', 'pagamento', 'recebimento', 'concluido'],
      aprovador: ['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao', 'pedido_aprovado', 'pedido_reprovado'],
      solicitante: ['aprovacao_solicitante']
    }

    const userAllowedStatuses = allowedTransitions[currentUser.papel] || []
    if (userAllowedStatuses !== '*' && !userAllowedStatuses.includes(newStatus)) {
      throw new AuthorizationError('Você não tem permissão para alterar para este status')
    }

    if (currentUser.papel === 'solicitante' && solicitation.solicitante_id !== currentUser.id) {
      throw new AuthorizationError('Acesso negado a esta solicitação')
    }
  }

  private static validateStatusTransition(currentStatus: StatusSolicitacao, newStatus: StatusSolicitacao): void {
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

    const allowedTransitions = validTransitions[currentStatus] || []
    if (!allowedTransitions.includes(newStatus)) {
      throw new ValidationError(`Transição de '${currentStatus}' para '${newStatus}' não é permitida`)
    }
  }

  private static validateDeletePermission(solicitation: any, currentUser: Usuario): void {
    if (currentUser.papel === 'solicitante' && solicitation.solicitante_id !== currentUser.id) {
      throw new AuthorizationError('Acesso negado a esta solicitação')
    }

    const deletableStatuses = ['fila_solicitacao', 'validacao']
    if (!deletableStatuses.includes(solicitation.status)) {
      throw new ConflictError('Solicitação não pode ser excluída no status atual')
    }
  }

  private static calculateTotalValue(itens: CreateItemSolicitacaoDTO[]): number {
    return itens.reduce((total, item) => {
      return total + (item.valor_unitario_estimado || 0) * item.quantidade
    }, 0)
  }

  private static isApprovalStatus(status: StatusSolicitacao): boolean {
    return ['aprovacao_solicitante', 'aprovacao_diretoria', 'segunda_aprovacao'].includes(status)
  }
}

export default SolicitationService