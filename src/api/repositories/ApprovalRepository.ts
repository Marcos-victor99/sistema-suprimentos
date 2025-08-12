/**
 * ApprovalRepository - Repository para gerenciar aprovações
 * Operações específicas para a entidade Aprovacao
 */

import { Aprovacao } from '@prisma/client'
import { BaseRepository, FilterOptions, PaginatedResult } from './BaseRepository'

// Interfaces específicas para aprovações
export interface ApprovalWithRelations extends Aprovacao {
  solicitacao?: {
    id: string
    titulo: string
    valor_total: number
    prioridade: string
    status: string
    data_necessidade: Date
    solicitante: {
      nome: string
      email: string
    }
    centro_custo: {
      nome: string
      codigo: string
    }
  }
  aprovador?: {
    id: string
    nome: string
    email: string
    papel: string
  }
}

export interface CreateApprovalData {
  solicitacao_id: string
  aprovador_id: string
  nivel: number
  status?: 'pendente' | 'aprovado' | 'rejeitado'
  data_limite?: Date
  comentarios?: string
}

export interface UpdateApprovalData {
  status?: 'pendente' | 'aprovado' | 'rejeitado'
  data_aprovacao?: Date
  comentarios?: string
  observacoes_internas?: string
}

export interface ApprovalFilters {
  status?: ('pendente' | 'aprovado' | 'rejeitado')[]
  aprovador_id?: string
  solicitacao_id?: string
  nivel?: number
  data_inicio?: Date
  data_fim?: Date
  valor_min?: number
  valor_max?: number
  prioridade?: string[]
}

export class ApprovalRepository extends BaseRepository<Aprovacao> {
  constructor() {
    super('aprovacao')
  }

  /**
   * Buscar aprovação com todas as relações
   */
  async findByIdWithRelations(id: string): Promise<ApprovalWithRelations | null> {
    try {
      return await this.findById(id, {
        include: {
          solicitacao: {
            include: {
              solicitante: {
                select: {
                  nome: true,
                  email: true
                }
              },
              centro_custo: {
                select: {
                  nome: true,
                  codigo: true
                }
              }
            }
          },
          aprovador: {
            select: {
              id: true,
              nome: true,
              email: true,
              papel: true
            }
          }
        }
      })
    } catch (error) {
      this.logger.error(`Erro ao buscar aprovação ${id} com relações:`, error)
      throw error
    }
  }

  /**
   * Buscar aprovações pendentes para um aprovador
   */
  async findPendingByApprover(
    aprovadorId: string,
    page = 1,
    pageSize = 10
  ): Promise<PaginatedResult<ApprovalWithRelations>> {
    try {
      return await this.findManyPaginated({
        where: {
          aprovador_id: aprovadorId,
          status: 'pendente'
        },
        include: {
          solicitacao: {
            include: {
              solicitante: {
                select: {
                  nome: true,
                  email: true
                }
              },
              centro_custo: {
                select: {
                  nome: true,
                  codigo: true
                }
              }
            }
          },
          aprovador: {
            select: {
              id: true,
              nome: true,
              email: true,
              papel: true
            }
          }
        },
        orderBy: [
          { solicitacao: { prioridade: 'desc' } },
          { criado_em: 'asc' }
        ]
      }, { page, pageSize })
    } catch (error) {
      this.logger.error(`Erro ao buscar aprovações pendentes do aprovador ${aprovadorId}:`, error)
      throw error
    }
  }

  /**
   * Buscar histórico de aprovações de um aprovador
   */
  async findHistoryByApprover(
    aprovadorId: string,
    page = 1,
    pageSize = 10,
    status?: ('aprovado' | 'rejeitado')[]
  ): Promise<PaginatedResult<ApprovalWithRelations>> {
    try {
      const where: any = {
        aprovador_id: aprovadorId,
        status: {
          in: status || ['aprovado', 'rejeitado']
        }
      }

      return await this.findManyPaginated({
        where,
        include: {
          solicitacao: {
            include: {
              solicitante: {
                select: {
                  nome: true,
                  email: true
                }
              },
              centro_custo: {
                select: {
                  nome: true,
                  codigo: true
                }
              }
            }
          },
          aprovador: {
            select: {
              id: true,
              nome: true,
              email: true,
              papel: true
            }
          }
        },
        orderBy: { data_aprovacao: 'desc' }
      }, { page, pageSize })
    } catch (error) {
      this.logger.error(`Erro ao buscar histórico de aprovações do aprovador ${aprovadorId}:`, error)
      throw error
    }
  }

  /**
   * Buscar aprovações de uma solicitação
   */
  async findBySolicitation(solicitacaoId: string): Promise<ApprovalWithRelations[]> {
    try {
      return await this.findMany({
        where: { solicitacao_id: solicitacaoId },
        include: {
          aprovador: {
            select: {
              id: true,
              nome: true,
              email: true,
              papel: true
            }
          }
        },
        orderBy: { nivel: 'asc' }
      })
    } catch (error) {
      this.logger.error(`Erro ao buscar aprovações da solicitação ${solicitacaoId}:`, error)
      throw error
    }
  }

  /**
   * Buscar aprovações com filtros avançados
   */
  async findWithFilters(
    filters: ApprovalFilters = {},
    page = 1,
    pageSize = 10
  ): Promise<PaginatedResult<ApprovalWithRelations>> {
    try {
      const where: any = {}
      this.applyFilters(where, filters)

      return await this.findManyPaginated({
        where,
        include: {
          solicitacao: {
            include: {
              solicitante: {
                select: {
                  nome: true,
                  email: true
                }
              },
              centro_custo: {
                select: {
                  nome: true,
                  codigo: true
                }
              }
            }
          },
          aprovador: {
            select: {
              id: true,
              nome: true,
              email: true,
              papel: true
            }
          }
        },
        orderBy: { criado_em: 'desc' }
      }, { page, pageSize })
    } catch (error) {
      this.logger.error('Erro ao buscar aprovações com filtros:', error)
      throw error
    }
  }

  /**
   * Aplicar filtros na query
   */
  private applyFilters(where: any, filters: ApprovalFilters): void {
    if (filters.status && filters.status.length > 0) {
      where.status = { in: filters.status }
    }

    if (filters.aprovador_id) {
      where.aprovador_id = filters.aprovador_id
    }

    if (filters.solicitacao_id) {
      where.solicitacao_id = filters.solicitacao_id
    }

    if (filters.nivel) {
      where.nivel = filters.nivel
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
      where.solicitacao = {
        valor_total: {}
      }
      if (filters.valor_min) {
        where.solicitacao.valor_total.gte = filters.valor_min
      }
      if (filters.valor_max) {
        where.solicitacao.valor_total.lte = filters.valor_max
      }
    }

    if (filters.prioridade && filters.prioridade.length > 0) {
      where.solicitacao = {
        ...where.solicitacao,
        prioridade: { in: filters.prioridade }
      }
    }
  }

  /**
   * Criar aprovação
   */
  async createApproval(data: CreateApprovalData): Promise<ApprovalWithRelations> {
    try {
      const approval = await this.create(data, {
        include: {
          solicitacao: {
            include: {
              solicitante: {
                select: {
                  nome: true,
                  email: true
                }
              },
              centro_custo: {
                select: {
                  nome: true,
                  codigo: true
                }
              }
            }
          },
          aprovador: {
            select: {
              id: true,
              nome: true,
              email: true,
              papel: true
            }
          }
        }
      })

      this.logger.info(`Aprovação criada para solicitação ${data.solicitacao_id} - Aprovador: ${data.aprovador_id}`)
      return approval
    } catch (error) {
      this.logger.error('Erro ao criar aprovação:', error)
      throw error
    }
  }

  /**
   * Aprovar solicitação
   */
  async approve(
    id: string,
    aprovadorId: string,
    comentarios?: string
  ): Promise<ApprovalWithRelations> {
    try {
      const approval = await this.update(id, {
        status: 'aprovado',
        data_aprovacao: new Date(),
        comentarios,
        atualizado_em: new Date()
      }, {
        include: {
          solicitacao: {
            include: {
              solicitante: {
                select: {
                  nome: true,
                  email: true
                }
              },
              centro_custo: {
                select: {
                  nome: true,
                  codigo: true
                }
              }
            }
          },
          aprovador: {
            select: {
              id: true,
              nome: true,
              email: true,
              papel: true
            }
          }
        }
      })

      this.logger.info(`Aprovação ${id} aprovada por ${aprovadorId}`)
      return approval
    } catch (error) {
      this.logger.error(`Erro ao aprovar aprovação ${id}:`, error)
      throw error
    }
  }

  /**
   * Rejeitar solicitação
   */
  async reject(
    id: string,
    aprovadorId: string,
    comentarios: string
  ): Promise<ApprovalWithRelations> {
    try {
      const approval = await this.update(id, {
        status: 'rejeitado',
        data_aprovacao: new Date(),
        comentarios,
        atualizado_em: new Date()
      }, {
        include: {
          solicitacao: {
            include: {
              solicitante: {
                select: {
                  nome: true,
                  email: true
                }
              },
              centro_custo: {
                select: {
                  nome: true,
                  codigo: true
                }
              }
            }
          },
          aprovador: {
            select: {
              id: true,
              nome: true,
              email: true,
              papel: true
            }
          }
        }
      })

      this.logger.info(`Aprovação ${id} rejeitada por ${aprovadorId}`)
      return approval
    } catch (error) {
      this.logger.error(`Erro ao rejeitar aprovação ${id}:`, error)
      throw error
    }
  }

  /**
   * Buscar aprovações urgentes (prioridade alta e data limite próxima)
   */
  async findUrgent(): Promise<ApprovalWithRelations[]> {
    try {
      const tomorrow = new Date()
      tomorrow.setDate(tomorrow.getDate() + 1)

      return await this.findMany({
        where: {
          status: 'pendente',
          OR: [
            {
              solicitacao: {
                prioridade: 'urgente'
              }
            },
            {
              data_limite: {
                lte: tomorrow
              }
            }
          ]
        },
        include: {
          solicitacao: {
            include: {
              solicitante: {
                select: {
                  nome: true,
                  email: true
                }
              },
              centro_custo: {
                select: {
                  nome: true,
                  codigo: true
                }
              }
            }
          },
          aprovador: {
            select: {
              id: true,
              nome: true,
              email: true,
              papel: true
            }
          }
        },
        orderBy: [
          { solicitacao: { prioridade: 'desc' } },
          { data_limite: 'asc' }
        ]
      })
    } catch (error) {
      this.logger.error('Erro ao buscar aprovações urgentes:', error)
      throw error
    }
  }

  /**
   * Buscar aprovações vencidas
   */
  async findOverdue(): Promise<ApprovalWithRelations[]> {
    try {
      return await this.findMany({
        where: {
          status: 'pendente',
          data_limite: {
            lt: new Date()
          }
        },
        include: {
          solicitacao: {
            include: {
              solicitante: {
                select: {
                  nome: true,
                  email: true
                }
              },
              centro_custo: {
                select: {
                  nome: true,
                  codigo: true
                }
              }
            }
          },
          aprovador: {
            select: {
              id: true,
              nome: true,
              email: true,
              papel: true
            }
          }
        },
        orderBy: { data_limite: 'asc' }
      })
    } catch (error) {
      this.logger.error('Erro ao buscar aprovações vencidas:', error)
      throw error
    }
  }

  /**
   * Estatísticas de aprovações para um aprovador
   */
  async getApproverStats(aprovadorId: string): Promise<{
    pendentes: number
    aprovadas: number
    rejeitadas: number
    total: number
    tempoMedioAprovacao: number // em horas
    urgentes: number
  }> {
    try {
      const approvals = await this.findMany({
        where: { aprovador_id: aprovadorId },
        include: {
          solicitacao: {
            select: {
              prioridade: true
            }
          }
        }
      })

      const stats = {
        pendentes: 0,
        aprovadas: 0,
        rejeitadas: 0,
        total: approvals.length,
        tempoMedioAprovacao: 0,
        urgentes: 0
      }

      let tempoTotal = 0
      let aprovacoesComTempo = 0

      approvals.forEach(approval => {
        switch (approval.status) {
          case 'pendente':
            stats.pendentes++
            if (approval.solicitacao?.prioridade === 'urgente') {
              stats.urgentes++
            }
            break
          case 'aprovado':
            stats.aprovadas++
            break
          case 'rejeitado':
            stats.rejeitadas++
            break
        }

        // Calcular tempo médio de aprovação
        if (approval.data_aprovacao && approval.criado_em) {
          const tempo = approval.data_aprovacao.getTime() - approval.criado_em.getTime()
          tempoTotal += tempo
          aprovacoesComTempo++
        }
      })

      if (aprovacoesComTempo > 0) {
        stats.tempoMedioAprovacao = Math.round(tempoTotal / aprovacoesComTempo / (1000 * 60 * 60)) // em horas
      }

      return stats
    } catch (error) {
      this.logger.error(`Erro ao buscar estatísticas do aprovador ${aprovadorId}:`, error)
      throw error
    }
  }

  /**
   * Buscar próximo nível de aprovação para uma solicitação
   */
  async getNextApprovalLevel(solicitacaoId: string): Promise<number> {
    try {
      const maxLevel = await this.prisma.aprovacao.aggregate({
        where: { solicitacao_id: solicitacaoId },
        _max: { nivel: true }
      })

      return (maxLevel._max.nivel || 0) + 1
    } catch (error) {
      this.logger.error(`Erro ao buscar próximo nível de aprovação para solicitação ${solicitacaoId}:`, error)
      throw error
    }
  }

  /**
   * Verificar se todas as aprovações de um nível foram concluídas
   */
  async isLevelCompleted(solicitacaoId: string, nivel: number): Promise<boolean> {
    try {
      const pendingCount = await this.count({
        solicitacao_id: solicitacaoId,
        nivel,
        status: 'pendente'
      })

      return pendingCount === 0
    } catch (error) {
      this.logger.error(`Erro ao verificar completude do nível ${nivel} para solicitação ${solicitacaoId}:`, error)
      throw error
    }
  }
}

export default ApprovalRepository