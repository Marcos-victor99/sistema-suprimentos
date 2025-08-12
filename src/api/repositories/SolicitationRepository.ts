/**
 * SolicitationRepository - Repository para gerenciar solicitações
 * Operações específicas para a entidade Solicitacao_Compra
 */

import { Solicitacao_Compra } from '@prisma/client'
import { BaseRepository, FilterOptions, PaginatedResult } from './BaseRepository'

// Interfaces específicas para solicitações
export interface SolicitationWithRelations extends Solicitacao_Compra {
  solicitante?: {
    id: string
    nome: string
    email: string
  }
  centro_custo?: {
    id: string
    nome: string
    codigo: string
  }
  aprovacoes?: Array<{
    id: string
    aprovador_id: string
    status: string
    data_aprovacao: Date | null
    comentarios: string | null
    aprovador: {
      nome: string
      email: string
    }
  }>
  itens?: Array<{
    id: string
    descricao: string
    quantidade: number
    valor_unitario: number
    valor_total: number
  }>
}

export interface CreateSolicitationData {
  titulo: string
  descricao: string
  justificativa: string
  valor_total: number
  prioridade: 'baixa' | 'media' | 'alta' | 'urgente'
  data_necessidade: Date
  centro_custo_id: string
  solicitante_id: string
  categoria?: string
  fornecedor_sugerido?: string
  observacoes?: string
}

export interface UpdateSolicitationData {
  titulo?: string
  descricao?: string
  justificativa?: string
  valor_total?: number
  prioridade?: 'baixa' | 'media' | 'alta' | 'urgente'
  data_necessidade?: Date
  categoria?: string
  fornecedor_sugerido?: string
  observacoes?: string
  status?: string
}

export interface SolicitationFilters {
  status?: string[]
  prioridade?: 'baixa' | 'media' | 'alta' | 'urgente'[]
  solicitante_id?: string
  centro_custo_id?: string
  data_inicio?: Date
  data_fim?: Date
  valor_min?: number
  valor_max?: number
  categoria?: string
  titulo?: string
}

export class SolicitationRepository extends BaseRepository<Solicitacao_Compra> {
  constructor() {
    super('solicitacao_Compra')
  }

  /**
   * Buscar solicitação com todas as relações
   */
  async findByIdWithRelations(id: string): Promise<SolicitationWithRelations | null> {
    try {
      return await this.findById(id, {
        include: {
          solicitante: {
            select: {
              id: true,
              nome: true,
              email: true
            }
          },
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          },
          aprovacoes: {
            include: {
              aprovador: {
                select: {
                  nome: true,
                  email: true
                }
              }
            },
            orderBy: {
              criado_em: 'asc'
            }
          },
          itens: {
            select: {
              id: true,
              descricao: true,
              quantidade: true,
              valor_unitario: true,
              valor_total: true
            }
          }
        }
      })
    } catch (error) {
      this.logger.error(`Erro ao buscar solicitação ${id} com relações:`, error)
      throw error
    }
  }

  /**
   * Buscar solicitações do usuário
   */
  async findByUser(
    userId: string,
    page = 1,
    pageSize = 10,
    status?: string[]
  ): Promise<PaginatedResult<SolicitationWithRelations>> {
    try {
      const where: any = { solicitante_id: userId }
      
      if (status && status.length > 0) {
        where.status = { in: status }
      }

      return await this.findManyPaginated({
        where,
        include: {
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        },
        orderBy: { criado_em: 'desc' }
      }, { page, pageSize })
    } catch (error) {
      this.logger.error(`Erro ao buscar solicitações do usuário ${userId}:`, error)
      throw error
    }
  }

  /**
   * Buscar solicitações por centro de custo
   */
  async findByCostCenter(
    centroCustoId: string,
    page = 1,
    pageSize = 10,
    filters: SolicitationFilters = {}
  ): Promise<PaginatedResult<SolicitationWithRelations>> {
    try {
      const where: any = { centro_custo_id: centroCustoId }
      
      this.applyFilters(where, filters)

      return await this.findManyPaginated({
        where,
        include: {
          solicitante: {
            select: {
              id: true,
              nome: true,
              email: true
            }
          },
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        },
        orderBy: { criado_em: 'desc' }
      }, { page, pageSize })
    } catch (error) {
      this.logger.error(`Erro ao buscar solicitações do centro de custo ${centroCustoId}:`, error)
      throw error
    }
  }

  /**
   * Buscar solicitações com filtros avançados
   */
  async findWithFilters(
    filters: SolicitationFilters = {},
    page = 1,
    pageSize = 10
  ): Promise<PaginatedResult<SolicitationWithRelations>> {
    try {
      const where: any = {}
      this.applyFilters(where, filters)

      return await this.findManyPaginated({
        where,
        include: {
          solicitante: {
            select: {
              id: true,
              nome: true,
              email: true
            }
          },
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        },
        orderBy: { criado_em: 'desc' }
      }, { page, pageSize })
    } catch (error) {
      this.logger.error('Erro ao buscar solicitações com filtros:', error)
      throw error
    }
  }

  /**
   * Aplicar filtros na query
   */
  private applyFilters(where: any, filters: SolicitationFilters): void {
    if (filters.status && filters.status.length > 0) {
      where.status = { in: filters.status }
    }

    if (filters.prioridade && filters.prioridade.length > 0) {
      where.prioridade = { in: filters.prioridade }
    }

    if (filters.solicitante_id) {
      where.solicitante_id = filters.solicitante_id
    }

    if (filters.categoria) {
      where.categoria = { contains: filters.categoria, mode: 'insensitive' }
    }

    if (filters.titulo) {
      where.titulo = { contains: filters.titulo, mode: 'insensitive' }
    }

    if (filters.data_inicio || filters.data_fim) {
      where.criado_em = {}
      if (filters.data_inicio) {
        where.criado_em.gte = filters.data_inicio
      }
      if (filters.data_fim) {
        where.criado_em.lte = filters.data_fim
      }
    }

    if (filters.valor_min || filters.valor_max) {
      where.valor_total = {}
      if (filters.valor_min) {
        where.valor_total.gte = filters.valor_min
      }
      if (filters.valor_max) {
        where.valor_total.lte = filters.valor_max
      }
    }
  }

  /**
   * Buscar solicitações pendentes de aprovação
   */
  async findPendingApproval(
    aprovadorId?: string,
    page = 1,
    pageSize = 10
  ): Promise<PaginatedResult<SolicitationWithRelations>> {
    try {
      const where: any = {
        status: {
          in: ['fila_solicitacao', 'validacao', 'aprovacao_solicitante', 'aprovacao_diretoria']
        }
      }

      // Se especificado aprovador, buscar apenas suas solicitações
      if (aprovadorId) {
        where.OR = [
          {
            aprovacoes: {
              some: {
                aprovador_id: aprovadorId,
                status: 'pendente'
              }
            }
          },
          {
            aprovacoes: {
              none: {
                aprovador_id: aprovadorId
              }
            }
          }
        ]
      }

      return await this.findManyPaginated({
        where,
        include: {
          solicitante: {
            select: {
              id: true,
              nome: true,
              email: true
            }
          },
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          },
          aprovacoes: {
            include: {
              aprovador: {
                select: {
                  nome: true,
                  email: true
                }
              }
            }
          }
        },
        orderBy: [
          { prioridade: 'desc' },
          { criado_em: 'asc' }
        ]
      }, { page, pageSize })
    } catch (error) {
      this.logger.error('Erro ao buscar solicitações pendentes:', error)
      throw error
    }
  }

  /**
   * Criar solicitação
   */
  async createSolicitation(
    data: CreateSolicitationData
  ): Promise<SolicitationWithRelations> {
    try {
      const solicitation = await this.create(data, {
        include: {
          solicitante: {
            select: {
              id: true,
              nome: true,
              email: true
            }
          },
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        }
      })

      this.logger.info(`Solicitação criada: ${solicitation.titulo} por ${solicitation.solicitante?.nome}`)
      return solicitation
    } catch (error) {
      this.logger.error('Erro ao criar solicitação:', error)
      throw error
    }
  }

  /**
   * Atualizar status da solicitação
   */
  async updateStatus(
    id: string,
    status: string,
    userId?: string,
    observacoes?: string
  ): Promise<SolicitationWithRelations> {
    try {
      const updateData: any = { 
        status,
        atualizado_em: new Date()
      }

      if (observacoes) {
        updateData.observacoes = observacoes
      }

      const solicitation = await this.update(id, updateData, {
        include: {
          solicitante: {
            select: {
              id: true,
              nome: true,
              email: true
            }
          },
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        }
      })

      this.logger.info(`Status da solicitação ${id} alterado para: ${status}`)
      return solicitation
    } catch (error) {
      this.logger.error(`Erro ao atualizar status da solicitação ${id}:`, error)
      throw error
    }
  }

  /**
   * Buscar solicitações por prioridade urgente
   */
  async findUrgent(): Promise<SolicitationWithRelations[]> {
    try {
      return await this.findMany({
        where: {
          prioridade: 'urgente',
          status: {
            notIn: ['concluido', 'arquivado_concluido', 'arquivado_reprovado']
          }
        },
        include: {
          solicitante: {
            select: {
              id: true,
              nome: true,
              email: true
            }
          },
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        },
        orderBy: { criado_em: 'asc' }
      })
    } catch (error) {
      this.logger.error('Erro ao buscar solicitações urgentes:', error)
      throw error
    }
  }

  /**
   * Buscar estatísticas de solicitações
   */
  async getStats(centroCustoId?: string): Promise<{
    total: number
    pendentes: number
    aprovadas: number
    rejeitadas: number
    concluidas: number
    valorTotal: number
    porStatus: Record<string, number>
    porPrioridade: Record<string, number>
  }> {
    try {
      const where: any = {}
      if (centroCustoId) {
        where.centro_custo_id = centroCustoId
      }

      const solicitations = await this.findMany({
        where,
        select: {
          status: true,
          prioridade: true,
          valor_total: true
        }
      })

      const stats = {
        total: solicitations.length,
        pendentes: 0,
        aprovadas: 0,
        rejeitadas: 0,
        concluidas: 0,
        valorTotal: 0,
        porStatus: {} as Record<string, number>,
        porPrioridade: {} as Record<string, number>
      }

      solicitations.forEach(sol => {
        // Contadores por status
        stats.porStatus[sol.status] = (stats.porStatus[sol.status] || 0) + 1
        
        // Contadores por prioridade
        stats.porPrioridade[sol.prioridade] = (stats.porPrioridade[sol.prioridade] || 0) + 1
        
        // Valor total
        stats.valorTotal += sol.valor_total || 0

        // Categorização simplificada
        if (['fila_solicitacao', 'validacao', 'aprovacao_solicitante', 'aprovacao_diretoria'].includes(sol.status)) {
          stats.pendentes++
        } else if (['pedido_aprovado', 'contrato_oc', 'pagamento', 'recebimento'].includes(sol.status)) {
          stats.aprovadas++
        } else if (['pedido_reprovado', 'arquivado_reprovado'].includes(sol.status)) {
          stats.rejeitadas++
        } else if (['concluido', 'arquivado_concluido'].includes(sol.status)) {
          stats.concluidas++
        }
      })

      return stats
    } catch (error) {
      this.logger.error('Erro ao buscar estatísticas de solicitações:', error)
      throw error
    }
  }

  /**
   * Buscar solicitações vencidas (data necessidade passou)
   */
  async findOverdue(): Promise<SolicitationWithRelations[]> {
    try {
      return await this.findMany({
        where: {
          data_necessidade: {
            lt: new Date()
          },
          status: {
            notIn: ['concluido', 'arquivado_concluido', 'arquivado_reprovado', 'recebimento']
          }
        },
        include: {
          solicitante: {
            select: {
              id: true,
              nome: true,
              email: true
            }
          },
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        },
        orderBy: { data_necessidade: 'asc' }
      })
    } catch (error) {
      this.logger.error('Erro ao buscar solicitações vencidas:', error)
      throw error
    }
  }
}

export default SolicitationRepository