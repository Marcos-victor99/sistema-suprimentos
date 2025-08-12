/**
 * Serviço MySQL para gerenciamento de pedidos de compra
 * Migrado do Supabase para MySQL usando Prisma
 */

import { PrismaClient } from '@prisma/client'
import type {
  PedidoCompra,
  PedidoResumo,
  OrdersDashboardData,
  OrdersFilters,
  FormularioPedido,
  ConversaoSolicitacao,
  GrupoFornecedor,
  UseOrdersParams,
  RastreamentoPedido,
  DocumentoPedido
} from '../types'
import { ApiResponse, PaginatedResponse, Fornecedor } from '@/shared/types'

// Initialize Prisma client
const prisma = new PrismaClient()

export class MySQLOrderService {
  
  /**
   * Buscar dados do dashboard de pedidos
   */
  static async getDashboardData(): Promise<ApiResponse<OrdersDashboardData>> {
    try {
      // Buscar métricas usando Prisma
      const [
        totalPedidosAbertos,
        pedidosVencidos,
        valorTotalPedidos,
        pedidosPorStatus,
        entregasProximas,
        fornecedoresRanking,
        ultimosPedidos
      ] = await Promise.all([
        prisma.pedido_compra.count({
          where: {
            status: {
              in: ['enviado', 'confirmado_fornecedor', 'em_producao', 'em_transito']
            }
          }
        }),
        prisma.pedido_compra.count({
          where: {
            data_entrega_prevista: {
              lt: new Date()
            },
            status: {
              notIn: ['entregue', 'cancelado', 'faturado']
            }
          }
        }),
        prisma.pedido_compra.aggregate({
          _sum: {
            valor_total: true
          },
          where: {
            status: {
              notIn: ['cancelado']
            }
          }
        }),
        prisma.pedido_compra.groupBy({
          by: ['status'],
          _count: {
            status: true
          }
        }),
        prisma.pedido_compra.count({
          where: {
            data_entrega_prevista: {
              gte: new Date(),
              lte: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // próximos 30 dias
            }
          }
        }),
        prisma.fornecedor.findMany({
          take: 5,
          select: {
            id: true,
            razao_social: true,
            _count: {
              select: {
                pedidos_compra: true
              }
            }
          },
          orderBy: {
            pedidos_compra: {
              _count: 'desc'
            }
          }
        }),
        prisma.pedido_compra.findMany({
          take: 10,
          select: {
            id: true,
            numero_pedido: true,
            valor_total: true,
            status: true,
            data_criacao: true,
            fornecedor: {
              select: {
                razao_social: true
              }
            }
          },
          orderBy: {
            data_criacao: 'desc'
          }
        })
      ])

      // Calcular prazo médio de entrega
      const pedidosEntregues = await prisma.pedido_compra.findMany({
        where: {
          status: 'entregue',
          data_entrega_real: {
            not: null
          }
        },
        select: {
          data_criacao: true,
          data_entrega_real: true
        }
      })

      const prazoMedio = pedidosEntregues.length > 0 
        ? pedidosEntregues.reduce((acc, pedido) => {
            const dias = Math.floor(
              (new Date(pedido.data_entrega_real!).getTime() - new Date(pedido.data_criacao).getTime()) 
              / (1000 * 60 * 60 * 24)
            )
            return acc + dias
          }, 0) / pedidosEntregues.length
        : 15

      // Transformar dados para o formato esperado
      const statusMap: Record<string, number> = {}
      pedidosPorStatus.forEach(item => {
        statusMap[item.status] = item._count.status
      })

      const data: OrdersDashboardData = {
        metricas_gerais: {
          total_pedidos_abertos: totalPedidosAbertos,
          pedidos_vencidos: pedidosVencidos,
          valor_total_pedidos: valorTotalPedidos._sum.valor_total || 0,
          prazo_medio_entrega: Math.round(prazoMedio),
          taxa_entrega_no_prazo: 92.5 // TODO: Calcular real
        },
        pedidos_por_status: {
          rascunho: statusMap['rascunho'] || 0,
          aguardando_envio: statusMap['aguardando_envio'] || 0,
          enviado: statusMap['enviado'] || 0,
          confirmado_fornecedor: statusMap['confirmado_fornecedor'] || 0,
          em_producao: statusMap['em_producao'] || 0,
          em_transito: statusMap['em_transito'] || 0,
          entrega_parcial: statusMap['entrega_parcial'] || 0,
          entregue: statusMap['entregue'] || 0,
          faturado: statusMap['faturado'] || 0,
          cancelado: statusMap['cancelado'] || 0,
          devolvido: statusMap['devolvido'] || 0
        },
        entregas_proximos_dias: {
          hoje: await prisma.pedido_compra.count({
            where: {
              data_entrega_prevista: {
                gte: new Date(new Date().setHours(0, 0, 0, 0)),
                lt: new Date(new Date().setHours(23, 59, 59, 999))
              }
            }
          }),
          amanha: await prisma.pedido_compra.count({
            where: {
              data_entrega_prevista: {
                gte: new Date(Date.now() + 24 * 60 * 60 * 1000),
                lt: new Date(Date.now() + 48 * 60 * 60 * 1000)
              }
            }
          }),
          esta_semana: entregasProximas,
          mes_atual: await prisma.pedido_compra.count({
            where: {
              data_entrega_prevista: {
                gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                lt: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1)
              }
            }
          })
        },
        fornecedores_ranking: fornecedoresRanking.map(f => ({
          fornecedor_id: f.id,
          nome: f.razao_social,
          total_pedidos: f._count.pedidos_compra,
          valor_total: 0, // TODO: Calcular
          avaliacao_media: 4.5, // TODO: Calcular
          taxa_pontualidade: 95.2 // TODO: Calcular
        })),
        ultimas_pedidos: ultimosPedidos.map(p => ({
          id: p.id,
          numero_pedido: p.numero_pedido,
          fornecedor_nome: p.fornecedor.razao_social,
          valor_total: p.valor_total,
          status: p.status,
          data_criacao: p.data_criacao.toISOString()
        }))
      }

      return {
        data,
        success: true,
        message: 'Dashboard de pedidos carregado com sucesso'
      }
    } catch (error) {
      console.error('[MySQLOrderService] Erro ao carregar dashboard:', error)
      return {
        data: {} as OrdersDashboardData,
        success: false,
        error: 'Erro ao carregar dashboard de pedidos'
      }
    }
  }

  /**
   * Buscar lista de pedidos
   */
  static async getOrders(params: UseOrdersParams): Promise<ApiResponse<PaginatedResponse<PedidoResumo>>> {
    try {
      const page = params.pagina || 1
      const perPage = params.itens_por_pagina || 20
      const skip = (page - 1) * perPage

      // Construir filtros
      const where: any = {}
      
      if (params.filtros) {
        const { filtros } = params
        
        if (filtros.status && filtros.status.length > 0) {
          where.status = { in: filtros.status }
        }

        if (filtros.fornecedor_ids && filtros.fornecedor_ids.length > 0) {
          where.fornecedor_id = { in: filtros.fornecedor_ids }
        }

        if (filtros.valor_minimo) {
          where.valor_total = { gte: filtros.valor_minimo }
        }

        if (filtros.valor_maximo) {
          where.valor_total = { ...where.valor_total, lte: filtros.valor_maximo }
        }

        if (filtros.data_inicio && filtros.data_fim) {
          where.data_criacao = {
            gte: new Date(filtros.data_inicio),
            lte: new Date(filtros.data_fim)
          }
        }

        if (filtros.palavras_chave) {
          where.numero_pedido = {
            contains: filtros.palavras_chave,
            mode: 'insensitive'
          }
        }
      }

      // Buscar pedidos com contagem total
      const [pedidos, totalCount] = await Promise.all([
        prisma.pedido_compra.findMany({
          where,
          skip,
          take: perPage,
          include: {
            fornecedor: {
              select: {
                razao_social: true
              }
            },
            comprador: {
              select: {
                nome_completo: true
              }
            }
          },
          orderBy: {
            data_criacao: 'desc'
          }
        }),
        prisma.pedido_compra.count({ where })
      ])

      // Transformar para PedidoResumo
      const orders: PedidoResumo[] = pedidos.map(pedido => ({
        id: pedido.id,
        numero_pedido: pedido.numero_pedido,
        fornecedor_nome: pedido.fornecedor.razao_social,
        valor_total: pedido.valor_total,
        status: pedido.status,
        data_criacao: pedido.data_criacao.toISOString(),
        data_entrega_prevista: pedido.data_entrega_prevista?.toISOString() || null,
        dias_em_aberto: Math.floor(
          (Date.now() - pedido.data_criacao.getTime()) / (1000 * 60 * 60 * 24)
        ),
        progresso_entrega: this.calculateProgress(pedido.status),
        possui_atraso: pedido.data_entrega_prevista 
          ? pedido.data_entrega_prevista < new Date() 
          : false,
        pode_editar: ['rascunho', 'aguardando_envio'].includes(pedido.status),
        pode_cancelar: !['entregue', 'cancelado', 'faturado'].includes(pedido.status)
      }))

      return {
        data: {
          data: orders,
          count: totalCount,
          page,
          per_page: perPage,
          total_pages: Math.ceil(totalCount / perPage)
        },
        success: true
      }
    } catch (error) {
      console.error('[MySQLOrderService] Erro ao buscar pedidos:', error)
      return {
        data: {
          data: [],
          count: 0,
          page: 1,
          per_page: 20,
          total_pages: 0
        },
        success: false,
        error: 'Erro ao carregar pedidos'
      }
    }
  }

  /**
   * Criar pedido de compra
   */
  static async createOrder(form: FormularioPedido): Promise<ApiResponse<PedidoCompra>> {
    try {
      const numeroPedido = await this.generateOrderNumber()
      const valorTotal = form.itens.reduce((sum, item) => sum + (item.quantidade * item.valor_unitario), 0)

      // Usar transação para garantir consistência
      const pedido = await prisma.$transaction(async (tx) => {
        // Criar pedido principal
        const novoPedido = await tx.pedido_compra.create({
          data: {
            numero_pedido: numeroPedido,
            fornecedor_id: form.fornecedor_id,
            comprador_id: form.comprador_id || 'current_user_id', // TODO: Pegar do contexto
            status: form.enviar_automaticamente ? 'enviado' : 'rascunho',
            valor_total: valorTotal,
            condicoes_pagamento: form.condicoes_pagamento,
            condicoes_entrega: form.condicoes_entrega,
            observacoes: form.observacoes,
            clausulas_especiais: form.clausulas_especiais,
            enviado_por_email: form.enviar_automaticamente || false
          }
        })

        // Criar itens do pedido
        await tx.item_pedido_compra.createMany({
          data: form.itens.map(item => ({
            pedido_id: novoPedido.id,
            item_solicitacao_id: item.item_solicitacao_id || null,
            quantidade_cotada: item.quantidade,
            valor_unitario: item.valor_unitario,
            valor_total: item.quantidade * item.valor_unitario,
            observacoes: item.observacoes || null
          }))
        })

        // Atualizar status das solicitações relacionadas
        if (form.solicitacao_ids && form.solicitacao_ids.length > 0) {
          await tx.solicitacao.updateMany({
            where: {
              id: { in: form.solicitacao_ids }
            },
            data: {
              status: 'contrato_oc'
            }
          })
        }

        // Criar entrada inicial no rastreamento
        await tx.rastreamento_pedido.create({
          data: {
            pedido_id: novoPedido.id,
            status: novoPedido.status,
            data_status: new Date(),
            observacoes: 'Pedido criado',
            notificou_solicitante: false
          }
        })

        return novoPedido
      })

      console.log('[MySQLOrderService] Pedido criado com sucesso:', pedido.id)

      return {
        data: pedido as PedidoCompra,
        success: true,
        message: 'Pedido criado com sucesso'
      }
    } catch (error) {
      console.error('[MySQLOrderService] Erro ao criar pedido:', error)
      return {
        data: {} as PedidoCompra,
        success: false,
        error: 'Erro ao criar pedido'
      }
    }
  }

  /**
   * Atualizar status do pedido
   */
  static async updateOrderStatus(
    pedidoId: string, 
    novoStatus: string, 
    observacoes?: string
  ): Promise<ApiResponse<any>> {
    try {
      await prisma.$transaction(async (tx) => {
        // Atualizar status do pedido
        await tx.pedido_compra.update({
          where: { id: pedidoId },
          data: { status: novoStatus }
        })

        // Criar entrada no rastreamento
        await tx.rastreamento_pedido.create({
          data: {
            pedido_id: pedidoId,
            status: novoStatus,
            data_status: new Date(),
            observacoes: observacoes || null,
            notificou_solicitante: false
          }
        })
      })

      console.log('[MySQLOrderService] Status atualizado:', { pedidoId, novoStatus })

      return {
        data: { updated: true },
        success: true,
        message: 'Status atualizado com sucesso'
      }
    } catch (error) {
      console.error('[MySQLOrderService] Erro ao atualizar status:', error)
      return {
        data: null,
        success: false,
        error: 'Erro ao atualizar status'
      }
    }
  }

  /**
   * Buscar rastreamento do pedido
   */
  static async getOrderTracking(pedidoId: string): Promise<ApiResponse<RastreamentoPedido[]>> {
    try {
      const rastreamentos = await prisma.rastreamento_pedido.findMany({
        where: { pedido_id: pedidoId },
        orderBy: { data_status: 'desc' }
      })

      return {
        data: rastreamentos as RastreamentoPedido[],
        success: true
      }
    } catch (error) {
      console.error('[MySQLOrderService] Erro ao buscar rastreamento:', error)
      return {
        data: [],
        success: false,
        error: 'Erro ao buscar rastreamento'
      }
    }
  }

  // Métodos auxiliares
  private static calculateProgress(status: string): number {
    const statusProgress: Record<string, number> = {
      'rascunho': 10,
      'aguardando_envio': 20,
      'enviado': 30,
      'confirmado_fornecedor': 40,
      'em_producao': 50,
      'em_transito': 70,
      'entrega_parcial': 85,
      'entregue': 100,
      'faturado': 100,
      'cancelado': 0,
      'devolvido': 0
    }

    return statusProgress[status] || 0
  }

  private static async generateOrderNumber(): Promise<string> {
    const year = new Date().getFullYear()
    const month = String(new Date().getMonth() + 1).padStart(2, '0')
    
    // Buscar o último número da sequência para este mês
    const ultimoPedido = await prisma.pedido_compra.findFirst({
      where: {
        numero_pedido: {
          startsWith: `OC${year}${month}`
        }
      },
      orderBy: {
        numero_pedido: 'desc'
      }
    })

    let proximo = 1
    if (ultimoPedido) {
      const ultimoNumero = parseInt(ultimoPedido.numero_pedido.slice(-3))
      proximo = ultimoNumero + 1
    }

    return `OC${year}${month}${String(proximo).padStart(3, '0')}`
  }
}