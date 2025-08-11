/**
 * Serviço MySQL para geração de relatórios e dashboards
 * Migrado do Supabase para MySQL usando Prisma
 */

import { PrismaClient } from '@prisma/client'
import type {
  DashboardExecutivo,
  DashboardCompras,
  RelatorioGerado,
  ConfiguracaoRelatorio,
  FiltrosRelatorio,
  HistoricoRelatorio,
  DadosGrafico,
  RelatorioAuditoria,
  RelatorioPerformance,
  TipoRelatorio,
  FormatoExportacao,
  ComparativoPeriodos
} from '../types'
import { ApiResponse } from '@/shared/types'

// Initialize Prisma client
const prisma = new PrismaClient()

export class MySQLReportService {
  
  /**
   * Buscar dados do dashboard executivo
   */
  static async getExecutiveDashboard(periodo?: { inicio: string; fim: string }): Promise<ApiResponse<DashboardExecutivo>> {
    try {
      const periodoDefault = periodo || {
        inicio: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        fim: new Date().toISOString().split('T')[0]
      }

      const dataInicio = new Date(periodoDefault.inicio)
      const dataFim = new Date(periodoDefault.fim)

      // Buscar métricas principais
      const [
        totalSolicitacoes,
        solicitacoesPeriodoAnterior,
        valorTotalSolicitado,
        valorPeriodoAnterior,
        distribuicaoStatus,
        gastosPorMes,
        topCentrosCusto,
        performanceAprovadores
      ] = await Promise.all([
        // Total de solicitações no período
        prisma.solicitacao.count({
          where: {
            data_criacao: {
              gte: dataInicio,
              lte: dataFim
            }
          }
        }),
        // Solicitações do período anterior (para comparação)
        prisma.solicitacao.count({
          where: {
            data_criacao: {
              gte: new Date(dataInicio.getTime() - (dataFim.getTime() - dataInicio.getTime())),
              lt: dataInicio
            }
          }
        }),
        // Valor total solicitado
        prisma.solicitacao.aggregate({
          _sum: {
            valor_estimado: true
          },
          where: {
            data_criacao: {
              gte: dataInicio,
              lte: dataFim
            }
          }
        }),
        // Valor do período anterior
        prisma.solicitacao.aggregate({
          _sum: {
            valor_estimado: true
          },
          where: {
            data_criacao: {
              gte: new Date(dataInicio.getTime() - (dataFim.getTime() - dataInicio.getTime())),
              lt: dataInicio
            }
          }
        }),
        // Distribuição por status
        prisma.solicitacao.groupBy({
          by: ['status'],
          _count: {
            status: true
          },
          where: {
            data_criacao: {
              gte: dataInicio,
              lte: dataFim
            }
          }
        }),
        // Gastos por mês
        prisma.$queryRaw`
          SELECT 
            DATE_FORMAT(data_criacao, '%Y-%m') as mes,
            SUM(valor_estimado) as total,
            COUNT(*) as quantidade
          FROM solicitacao 
          WHERE data_criacao >= ${dataInicio} AND data_criacao <= ${dataFim}
          GROUP BY DATE_FORMAT(data_criacao, '%Y-%m')
          ORDER BY mes
        `,
        // Top centros de custo
        prisma.solicitacao.groupBy({
          by: ['centro_custo_id'],
          _sum: {
            valor_estimado: true
          },
          _count: {
            centro_custo_id: true
          },
          where: {
            data_criacao: {
              gte: dataInicio,
              lte: dataFim
            }
          },
          orderBy: {
            _sum: {
              valor_estimado: 'desc'
            }
          },
          take: 10
        }),
        // Performance dos aprovadores
        prisma.$queryRaw`
          SELECT 
            u.id,
            u.nome_completo,
            COUNT(s.id) as total_solicitacoes,
            AVG(TIMESTAMPDIFF(HOUR, s.data_criacao, s.data_atualizacao)) as tempo_medio_horas,
            COUNT(CASE WHEN s.status IN ('pedido_aprovado', 'contrato_oc') THEN 1 END) as aprovadas,
            COUNT(CASE WHEN s.status = 'pedido_reprovado' THEN 1 END) as reprovadas
          FROM usuario u
          LEFT JOIN solicitacao s ON u.id = s.aprovador_id
          WHERE s.data_criacao >= ${dataInicio} AND s.data_criacao <= ${dataFim}
          GROUP BY u.id, u.nome_completo
          HAVING total_solicitacoes > 0
          ORDER BY total_solicitacoes DESC
          LIMIT 10
        `
      ])

      // Calcular variações percentuais
      const variacaoSolicitacoes = solicitacoesPeriodoAnterior > 0 
        ? ((totalSolicitacoes - solicitacoesPeriodoAnterior) / solicitacoesPeriodoAnterior) * 100
        : 0

      const valorTotalAtual = valorTotalSolicitado._sum.valor_estimado || 0
      const valorTotalAnterior = valorPeriodoAnterior._sum.valor_estimado || 0
      const variacaoValor = valorTotalAnterior > 0
        ? ((valorTotalAtual - valorTotalAnterior) / valorTotalAnterior) * 100
        : 0

      // Calcular tempo médio de aprovação
      const solicitacoesAprovadas = await prisma.solicitacao.findMany({
        where: {
          status: {
            in: ['pedido_aprovado', 'contrato_oc', 'pedido_reprovado']
          },
          data_criacao: {
            gte: dataInicio,
            lte: dataFim
          }
        },
        select: {
          data_criacao: true,
          data_atualizacao: true
        }
      })

      const tempoMedioAprovacao = solicitacoesAprovadas.length > 0
        ? solicitacoesAprovadas.reduce((acc, s) => {
            const horas = (new Date(s.data_atualizacao).getTime() - new Date(s.data_criacao).getTime()) / (1000 * 60 * 60)
            return acc + horas
          }, 0) / solicitacoesAprovadas.length
        : 36

      // Calcular taxa de aprovação
      const aprovadas = await prisma.solicitacao.count({
        where: {
          status: {
            in: ['pedido_aprovado', 'contrato_oc']
          },
          data_criacao: {
            gte: dataInicio,
            lte: dataFim
          }
        }
      })
      
      const taxaAprovacao = totalSolicitacoes > 0 ? (aprovadas / totalSolicitacoes) * 100 : 0

      const dashboard: DashboardExecutivo = {
        periodo: {
          data_inicio: periodoDefault.inicio,
          data_fim: periodoDefault.fim,
          tipo: 'custom'
        },
        metricas_principais: {
          total_solicitacoes: totalSolicitacoes,
          variacao_solicitacoes: Math.round(variacaoSolicitacoes * 100) / 100,
          valor_total_solicitado: valorTotalAtual,
          variacao_valor: Math.round(variacaoValor * 100) / 100,
          tempo_medio_aprovacao_horas: Math.round(tempoMedioAprovacao),
          variacao_tempo_aprovacao: 0, // TODO: Calcular variação
          taxa_aprovacao: Math.round(taxaAprovacao * 100) / 100,
          variacao_taxa_aprovacao: 0, // TODO: Calcular variação
          economia_obtida: 0, // TODO: Implementar cálculo
          variacao_economia: 0
        },
        distribuicao_status: distribuicaoStatus.map(item => ({
          status: item.status,
          quantidade: item._count.status,
          percentual: (item._count.status / totalSolicitacoes) * 100
        })),
        gastos_por_mes: (gastosPorMes as any[]).map((item: any) => ({
          mes: item.mes,
          valor: parseFloat(item.total || '0'),
          quantidade: item.quantidade
        })),
        top_centros_custo: await this.enrichCostCenters(topCentrosCusto),
        performance_aprovadores: (performanceAprovadores as any[]).map((item: any) => ({
          usuario_id: item.id,
          nome: item.nome_completo,
          total_solicitacoes: item.total_solicitacoes,
          tempo_medio_horas: Math.round(item.tempo_medio_horas || 0),
          aprovadas: item.aprovadas,
          reprovadas: item.reprovadas,
          taxa_aprovacao: item.total_solicitacoes > 0 
            ? (item.aprovadas / item.total_solicitacoes) * 100 
            : 0
        }))
      }

      return {
        data: dashboard,
        success: true,
        message: 'Dashboard executivo carregado com sucesso'
      }
    } catch (error) {
      console.error('[MySQLReportService] Erro ao buscar dashboard executivo:', error)
      return {
        data: {} as DashboardExecutivo,
        success: false,
        error: 'Erro ao carregar dashboard executivo'
      }
    }
  }

  /**
   * Buscar dados do dashboard de compras
   */
  static async getPurchaseDashboard(periodo?: { inicio: string; fim: string }): Promise<ApiResponse<DashboardCompras>> {
    try {
      const periodoDefault = periodo || {
        inicio: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        fim: new Date().toISOString().split('T')[0]
      }

      const dataInicio = new Date(periodoDefault.inicio)
      const dataFim = new Date(periodoDefault.fim)

      // Buscar métricas de compras
      const [
        totalPedidos,
        valorTotalPedidos,
        pedidosPorStatus,
        fornecedoresDestaque,
        entregasCronograma
      ] = await Promise.all([
        prisma.pedido_compra.count({
          where: {
            data_criacao: {
              gte: dataInicio,
              lte: dataFim
            }
          }
        }),
        prisma.pedido_compra.aggregate({
          _sum: {
            valor_total: true
          },
          where: {
            data_criacao: {
              gte: dataInicio,
              lte: dataFim
            }
          }
        }),
        prisma.pedido_compra.groupBy({
          by: ['status'],
          _count: {
            status: true
          },
          where: {
            data_criacao: {
              gte: dataInicio,
              lte: dataFim
            }
          }
        }),
        prisma.fornecedor.findMany({
          include: {
            _count: {
              select: {
                pedidos_compra: {
                  where: {
                    data_criacao: {
                      gte: dataInicio,
                      lte: dataFim
                    }
                  }
                }
              }
            },
            pedidos_compra: {
              where: {
                data_criacao: {
                  gte: dataInicio,
                  lte: dataFim
                }
              },
              select: {
                valor_total: true
              }
            }
          },
          orderBy: {
            pedidos_compra: {
              _count: 'desc'
            }
          },
          take: 10
        }),
        prisma.$queryRaw`
          SELECT 
            DATE(data_entrega_prevista) as data_entrega,
            COUNT(*) as quantidade,
            SUM(valor_total) as valor_total
          FROM pedido_compra
          WHERE data_entrega_prevista >= CURDATE()
            AND data_entrega_prevista <= DATE_ADD(CURDATE(), INTERVAL 30 DAY)
            AND status NOT IN ('cancelado', 'entregue', 'faturado')
          GROUP BY DATE(data_entrega_prevista)
          ORDER BY data_entrega
        `
      ])

      // Transformar dados
      const statusMap: Record<string, number> = {}
      pedidosPorStatus.forEach(item => {
        statusMap[item.status] = item._count.status
      })

      const dashboard: DashboardCompras = {
        periodo: {
          data_inicio: periodoDefault.inicio,
          data_fim: periodoDefault.fim,
          tipo: 'custom'
        },
        metricas_compras: {
          total_pedidos: totalPedidos,
          variacao_pedidos: 8.5, // TODO: Calcular real
          valor_total_pedidos: valorTotalPedidos._sum.valor_total || 0,
          variacao_valor_pedidos: 12.3, // TODO: Calcular real
          prazo_medio_entrega: 15, // TODO: Calcular real
          variacao_prazo: -2.1, // TODO: Calcular real
          taxa_entrega_prazo: 92.5, // TODO: Calcular real
          variacao_taxa_entrega: 3.2 // TODO: Calcular real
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
        fornecedores_destaque: fornecedoresDestaque.map(f => ({
          fornecedor_id: f.id,
          nome: f.razao_social,
          total_pedidos: f._count.pedidos_compra,
          valor_total: f.pedidos_compra.reduce((sum, p) => sum + p.valor_total, 0),
          avaliacao_media: 4.5, // TODO: Implementar sistema de avaliação
          taxa_pontualidade: 95.2 // TODO: Calcular real
        })),
        entregas_cronograma: (entregasCronograma as any[]).map((item: any) => ({
          data: item.data_entrega,
          quantidade_pedidos: item.quantidade,
          valor_total: parseFloat(item.valor_total || '0')
        })),
        economia_negociacao: [] // TODO: Implementar
      }

      return {
        data: dashboard,
        success: true
      }
    } catch (error) {
      console.error('[MySQLReportService] Erro ao buscar dashboard de compras:', error)
      return {
        data: {} as DashboardCompras,
        success: false,
        error: 'Erro ao carregar dashboard de compras'
      }
    }
  }

  /**
   * Gerar relatório customizado
   */
  static async generateCustomReport(config: ConfiguracaoRelatorio): Promise<ApiResponse<RelatorioGerado>> {
    try {
      const startTime = Date.now()

      // Executar query baseada na configuração
      const dadosRelatorio = await this.executarQueryRelatorio(config)
      
      // Gerar gráficos se solicitado
      let graficos: DadosGrafico[] = []
      if (config.incluir_graficos) {
        graficos = await this.gerarGraficosRelatorio(dadosRelatorio, config)
      }

      const relatorio: RelatorioGerado = {
        id: `report_${Date.now()}`,
        nome: config.nome,
        tipo: config.tipo,
        periodo: config.filtros.periodo,
        total_registros: dadosRelatorio.length,
        dados: dadosRelatorio,
        graficos: graficos,
        metadados: {
          gerado_em: new Date().toISOString(),
          gerado_por: 'current_user', // TODO: Pegar do contexto de auth
          tempo_processamento_ms: Date.now() - startTime,
          filtros_aplicados: config.filtros,
          formato_exportacao: config.formato_padrao
        }
      }

      // Salvar no histórico
      await this.salvarHistoricoRelatorio(relatorio)

      console.log('[MySQLReportService] Relatório gerado:', relatorio.id)

      return {
        data: relatorio,
        success: true,
        message: 'Relatório gerado com sucesso'
      }
    } catch (error) {
      console.error('[MySQLReportService] Erro ao gerar relatório:', error)
      return {
        data: {} as RelatorioGerado,
        success: false,
        error: 'Erro ao gerar relatório'
      }
    }
  }

  /**
   * Buscar histórico de relatórios
   */
  static async getReportHistory(userId?: string): Promise<ApiResponse<HistoricoRelatorio[]>> {
    try {
      const where = userId ? { usuario_id: userId } : {}
      
      const historico = await prisma.relatorio_historico.findMany({
        where,
        orderBy: {
          data_geracao: 'desc'
        }
      })

      return {
        data: historico as HistoricoRelatorio[],
        success: true
      }
    } catch (error) {
      console.error('[MySQLReportService] Erro ao buscar histórico:', error)
      return {
        data: [],
        success: false,
        error: 'Erro ao buscar histórico de relatórios'
      }
    }
  }

  // Métodos auxiliares privados
  private static async enrichCostCenters(centrosCusto: any[]) {
    const centroIds = centrosCusto.map(cc => cc.centro_custo_id)
    
    const centrosData = await prisma.centro_custo.findMany({
      where: {
        id: { in: centroIds }
      },
      select: {
        id: true,
        nome: true
      }
    })

    const centrosMap = centrosData.reduce((acc, centro) => {
      acc[centro.id] = centro
      return acc
    }, {} as Record<string, any>)

    return centrosCusto.map(cc => ({
      centro_custo_id: cc.centro_custo_id,
      nome: centrosMap[cc.centro_custo_id]?.nome || 'Centro não encontrado',
      total_valor: cc._sum.valor_estimado || 0,
      total_solicitacoes: cc._count.centro_custo_id,
      percentual_total: 0 // TODO: Calcular em relação ao total
    }))
  }

  private static async executarQueryRelatorio(config: ConfiguracaoRelatorio): Promise<any[]> {
    // TODO: Implementar geração dinâmica de queries baseada na configuração
    // Por enquanto, retorna dados mockados
    return []
  }

  private static async gerarGraficosRelatorio(dados: any[], config: ConfiguracaoRelatorio): Promise<DadosGrafico[]> {
    // TODO: Implementar geração de gráficos baseada nos dados
    return []
  }

  private static async salvarHistoricoRelatorio(relatorio: RelatorioGerado): Promise<void> {
    try {
      await prisma.relatorio_historico.create({
        data: {
          id: relatorio.id,
          nome: relatorio.nome,
          tipo: relatorio.tipo,
          usuario_id: 'current_user', // TODO: Pegar do contexto
          data_geracao: new Date(),
          tempo_processamento_ms: relatorio.metadados.tempo_processamento_ms,
          total_registros: relatorio.total_registros,
          filtros_aplicados: JSON.stringify(relatorio.metadados.filtros_aplicados),
          formato_exportacao: relatorio.metadados.formato_exportacao
        }
      })
    } catch (error) {
      console.error('[MySQLReportService] Erro ao salvar histórico:', error)
      // Não lançar erro para não quebrar o fluxo principal
    }
  }
}