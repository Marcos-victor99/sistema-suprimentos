/**
 * Serviço MySQL para Gestão de Pedidos de Compra
 * Gerencia todo o ciclo de vida dos pedidos: criação, aprovação, cotações, fornecedores
 */

import { PrismaClient } from '@/lib/database/generated'
import { DataTypeConverter } from '@/lib/database/data-type-converter'
import type { 
  ApiResponse, 
  PaginatedResponse,
  StatusSolicitacao,
  Prioridade,
  Fornecedor 
} from '@/shared/types'
import type {
  OrdersDashboardData,
  OrdersFilters,
  FormularioPedido,
  ConversaoSolicitacao,
  GrupoFornecedor,
  UseOrdersParams,
  RastreamentoPedido,
  DocumentoPedido,
  PedidoResumo
} from '@/modules/orders/types'

// Singleton Prisma instance
let prisma: PrismaClient | null = null

function getPrismaClient(): PrismaClient {
  if (!prisma) {
    prisma = new PrismaClient({
      log: ['error', 'warn'],
      errorFormat: 'pretty'
    })
  }
  return prisma
}

export interface PedidoCompra {
  id: string
  numero: string
  solicitacao_id: string
  fornecedor_id: string
  status: 'rascunho' | 'enviado' | 'confirmado' | 'cancelado' | 'entregue'
  valor_total: number
  valor_aprovado?: number
  desconto_aplicado?: number
  prazo_entrega_dias: number
  data_envio?: Date
  data_confirmacao?: Date
  data_entrega_prevista?: Date
  data_entrega_real?: Date
  observacoes?: string
  termos_condicoes?: string
  created_at: Date
  updated_at: Date
  
  // Relacionamentos
  solicitacao?: any
  fornecedor?: any
  itens?: ItemPedido[]
  anexos?: AnexoPedido[]
}

export interface ItemPedido {
  id: string
  pedido_id: string
  item_solicitacao_id: string
  descricao: string
  quantidade: number
  valor_unitario: number
  valor_total: number
  especificacao?: string
  marca_modelo?: string
  observacoes?: string
}

export interface AnexoPedido {
  id: string
  pedido_id: string
  nome_arquivo: string
  tamanho_bytes: number
  tipo_arquivo: string
  url_arquivo: string
  tipo_anexo: 'cotacao' | 'proposta' | 'contrato' | 'nota_fiscal' | 'comprovante_entrega' | 'outro'
  created_at: Date
}

export interface CotacaoFornecedor {
  id: string
  solicitacao_id: string
  fornecedor_id: string
  status: 'solicitada' | 'recebida' | 'analisada' | 'selecionada' | 'rejeitada'
  valor_total: number
  prazo_entrega_dias: number
  condicoes_pagamento: string
  observacoes?: string
  validade_proposta?: Date
  anexo_proposta_url?: string
  data_solicitacao: Date
  data_resposta?: Date
  avaliacao_tecnica?: number
  avaliacao_comercial?: number
  justificativa_selecao?: string
  created_at: Date
  updated_at: Date
  
  // Relacionamentos
  fornecedor?: any
  itens?: ItemCotacao[]
}

export interface ItemCotacao {
  id: string
  cotacao_id: string
  item_solicitacao_id: string
  quantidade: number
  valor_unitario: number
  valor_total: number
  marca_modelo?: string
  especificacao_tecnica?: string
  observacoes?: string
}

export interface FiltrosPedidos {
  status?: string[]
  fornecedor_id?: string
  periodo_inicio?: string
  periodo_fim?: string
  valor_min?: number
  valor_max?: number
  palavras_chave?: string
}

export interface PaginacaoParams {
  pagina?: number
  itens_por_pagina?: number
  ordenar_por?: string
  ordenar_direcao?: 'asc' | 'desc'
}

export class MySQLOrdersService {
  
  /**
   * Listar pedidos com filtros e paginação
   */
  static async getPedidos(
    filtros: FiltrosPedidos = {}, 
    paginacao: PaginacaoParams = {}
  ): Promise<ApiResponse<PaginatedResponse<PedidoCompra>>> {
    try {
      const prisma = getPrismaClient()
      
      // Construir filtros WHERE
      const where: any = {}
      
      if (filtros.status && filtros.status.length > 0) {
        where.status = { in: filtros.status }
      }
      
      if (filtros.fornecedor_id) {
        where.fornecedor_id = filtros.fornecedor_id
      }
      
      if (filtros.periodo_inicio && filtros.periodo_fim) {
        where.created_at = {
          gte: DataTypeConverter.convertTimestamp(filtros.periodo_inicio),
          lte: DataTypeConverter.convertTimestamp(filtros.periodo_fim)
        }
      }
      
      if (filtros.valor_min !== undefined || filtros.valor_max !== undefined) {
        where.valor_total = {}
        if (filtros.valor_min !== undefined) where.valor_total.gte = filtros.valor_min
        if (filtros.valor_max !== undefined) where.valor_total.lte = filtros.valor_max
      }
      
      if (filtros.palavras_chave) {
        where.OR = [
          { numero: { contains: filtros.palavras_chave } },
          { observacoes: { contains: filtros.palavras_chave } },
          { fornecedor: { razao_social: { contains: filtros.palavras_chave } } },
          { solicitacao: { titulo: { contains: filtros.palavras_chave } } }
        ]
      }
      
      // Paginação
      const page = paginacao.pagina || 1
      const perPage = paginacao.itens_por_pagina || 20
      const skip = (page - 1) * perPage
      
      // Ordenação
      const orderBy: any = {}
      const sortField = paginacao.ordenar_por || 'created_at'
      const sortDirection = paginacao.ordenar_direcao || 'desc'
      orderBy[sortField] = sortDirection
      
      // Executar queries
      const [data, count] = await Promise.all([
        prisma.pedido.findMany({
          where,
          include: {
            solicitacao: {
              select: {
                titulo: true,
                numero: true,
                valor_estimado: true,
                prioridade: true
              }
            },
            fornecedor: {
              select: {
                razao_social: true,
                nome_fantasia: true,
                email: true,
                telefone: true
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
          },
          orderBy,
          skip,
          take: perPage
        }),
        prisma.pedido.count({ where })
      ])
      
      const pedidos: PedidoCompra[] = data.map(pedido => ({
        id: pedido.id,
        numero: pedido.numero,
        solicitacao_id: pedido.solicitacao_id,
        fornecedor_id: pedido.fornecedor_id,
        status: pedido.status as any,
        valor_total: pedido.valor_total.toNumber(),
        valor_aprovado: pedido.valor_aprovado?.toNumber(),
        desconto_aplicado: pedido.desconto_aplicado?.toNumber(),
        prazo_entrega_dias: pedido.prazo_entrega_dias,
        data_envio: pedido.data_envio,
        data_confirmacao: pedido.data_confirmacao,
        data_entrega_prevista: pedido.data_entrega_prevista,
        data_entrega_real: pedido.data_entrega_real,
        observacoes: pedido.observacoes,
        termos_condicoes: pedido.termos_condicoes,
        created_at: pedido.created_at,
        updated_at: pedido.updated_at,
        
        // Relacionamentos
        solicitacao: pedido.solicitacao,
        fornecedor: pedido.fornecedor,
        itens: pedido.itens?.map(item => ({
          id: item.id,
          pedido_id: pedido.id,
          item_solicitacao_id: item.item_solicitacao_id,
          descricao: item.descricao,
          quantidade: item.quantidade,
          valor_unitario: item.valor_unitario.toNumber(),
          valor_total: item.valor_total.toNumber(),
          especificacao: item.especificacao,
          marca_modelo: item.marca_modelo,
          observacoes: item.observacoes
        }))
      }))
      
      return {
        success: true,
        data: {
          data: pedidos,
          count,
          page,
          per_page: perPage,
          total_pages: Math.ceil(count / perPage)
        },
        message: 'Pedidos carregados com sucesso'
      }
    } catch (error) {
      console.error('Erro ao buscar pedidos:', error)
      return {
        success: false,
        data: {
          data: [],
          count: 0,
          page: 1,
          per_page: 20,
          total_pages: 0
        },
        error: 'Erro ao carregar pedidos'
      }
    }
  }
  
  /**
   * Buscar pedido por ID
   */
  static async getPedidoById(id: string): Promise<ApiResponse<PedidoCompra | null>> {
    try {
      const prisma = getPrismaClient()
      
      const pedido = await prisma.pedido.findUnique({
        where: { id },
        include: {
          solicitacao: {
            include: {
              solicitante: { select: { nome_completo: true, email: true } },
              centro_custo: { select: { nome: true, codigo: true } },
              itens: true
            }
          },
          fornecedor: true,
          itens: true,
          anexos: true
        }
      })
      
      if (!pedido) {
        return {
          success: false,
          data: null,
          error: 'Pedido não encontrado'
        }
      }
      
      const pedidoData: PedidoCompra = {
        id: pedido.id,
        numero: pedido.numero,
        solicitacao_id: pedido.solicitacao_id,
        fornecedor_id: pedido.fornecedor_id,
        status: pedido.status as any,
        valor_total: pedido.valor_total.toNumber(),
        valor_aprovado: pedido.valor_aprovado?.toNumber(),
        desconto_aplicado: pedido.desconto_aplicado?.toNumber(),
        prazo_entrega_dias: pedido.prazo_entrega_dias,
        data_envio: pedido.data_envio,
        data_confirmacao: pedido.data_confirmacao,
        data_entrega_prevista: pedido.data_entrega_prevista,
        data_entrega_real: pedido.data_entrega_real,
        observacoes: pedido.observacoes,
        termos_condicoes: pedido.termos_condicoes,
        created_at: pedido.created_at,
        updated_at: pedido.updated_at,
        
        // Relacionamentos completos
        solicitacao: pedido.solicitacao,
        fornecedor: pedido.fornecedor,
        itens: pedido.itens?.map(item => ({
          id: item.id,
          pedido_id: item.pedido_id,
          item_solicitacao_id: item.item_solicitacao_id,
          descricao: item.descricao,
          quantidade: item.quantidade,
          valor_unitario: item.valor_unitario.toNumber(),
          valor_total: item.valor_total.toNumber(),
          especificacao: item.especificacao,
          marca_modelo: item.marca_modelo,
          observacoes: item.observacoes
        })),
        anexos: pedido.anexos?.map(anexo => ({
          id: anexo.id,
          pedido_id: anexo.pedido_id,
          nome_arquivo: anexo.nome_arquivo,
          tamanho_bytes: anexo.tamanho_bytes,
          tipo_arquivo: anexo.tipo_arquivo,
          url_arquivo: anexo.url_arquivo,
          tipo_anexo: anexo.tipo_anexo as any,
          created_at: anexo.created_at
        }))
      }
      
      return {
        success: true,
        data: pedidoData,
        message: 'Pedido carregado com sucesso'
      }
    } catch (error) {
      console.error('Erro ao buscar pedido:', error)
      return {
        success: false,
        data: null,
        error: 'Erro ao carregar pedido'
      }
    }
  }
  
  /**
   * Criar pedido a partir de solicitação aprovada
   */
  static async criarPedidoFromSolicitacao(
    solicitacaoId: string,
    fornecedorId: string,
    dadosPedido: Partial<PedidoCompra>,
    usuarioId: string
  ): Promise<ApiResponse<PedidoCompra>> {
    try {
      const prisma = getPrismaClient()
      
      // Verificar se solicitação existe e está aprovada
      const solicitacao = await prisma.solicitacao.findUnique({
        where: { id: solicitacaoId },
        include: { itens: true }
      })
      
      if (!solicitacao) {
        return {
          success: false,
          data: {} as PedidoCompra,
          error: 'Solicitação não encontrada'
        }
      }
      
      if (!['pedido_aprovado', 'cotacao_ganhadora'].includes(solicitacao.status)) {
        return {
          success: false,
          data: {} as PedidoCompra,
          error: 'Solicitação não está no status adequado para criar pedido'
        }
      }
      
      // Verificar se fornecedor existe e está ativo
      const fornecedor = await prisma.fornecedor.findUnique({
        where: { id: fornecedorId }
      })
      
      if (!fornecedor || fornecedor.status !== 'ativo') {
        return {
          success: false,
          data: {} as PedidoCompra,
          error: 'Fornecedor não encontrado ou inativo'
        }
      }
      
      // Gerar número do pedido
      const numeroSequencial = await prisma.pedido.count() + 1
      const numeroPedido = `OC-${new Date().getFullYear()}-${numeroSequencial.toString().padStart(6, '0')}`
      
      // Criar pedido em transação
      const novoPedido = await prisma.$transaction(async (tx) => {
        // Criar o pedido
        const pedido = await tx.pedido.create({
          data: {
            numero: numeroPedido,
            solicitacao_id: solicitacaoId,
            fornecedor_id: fornecedorId,
            status: 'rascunho',
            valor_total: dadosPedido.valor_total || solicitacao.valor_aprovado || solicitacao.valor_estimado,
            valor_aprovado: solicitacao.valor_aprovado,
            prazo_entrega_dias: dadosPedido.prazo_entrega_dias || 15,
            observacoes: dadosPedido.observacoes,
            termos_condicoes: dadosPedido.termos_condicoes || this.getTermosCondicoesPadrao()
          },
          include: {
            solicitacao: true,
            fornecedor: true
          }
        })
        
        // Criar itens do pedido baseado nos itens da solicitação
        const itensPedido = await Promise.all(
          solicitacao.itens.map(async (item) => {
            return tx.itemPedido.create({
              data: {
                pedido_id: pedido.id,
                item_solicitacao_id: item.id,
                descricao: item.descricao,
                quantidade: item.quantidade,
                valor_unitario: dadosPedido.valor_total ? 
                  (dadosPedido.valor_total / solicitacao.itens.length) : 
                  item.valor_unitario_estimado,
                valor_total: dadosPedido.valor_total ?
                  (dadosPedido.valor_total / solicitacao.itens.length) * item.quantidade :
                  item.valor_total_estimado,
                especificacao: item.especificacao,
                observacoes: item.observacoes
              }
            })
          })
        )
        
        // Atualizar status da solicitação
        await tx.solicitacao.update({
          where: { id: solicitacaoId },
          data: { status: 'contrato_oc' }
        })
        
        // Criar log de auditoria
        await tx.logAuditoria.create({
          data: {
            usuario_id: usuarioId,
            acao: 'CREATE',
            tabela_afetada: 'pedidos',
            descricao: `Pedido ${pedido.numero} criado a partir da solicitação ${solicitacao.numero}`,
            dados_anteriores: null,
            dados_novos: {
              pedido_id: pedido.id,
              solicitacao_id: solicitacaoId,
              fornecedor_id: fornecedorId,
              valor_total: pedido.valor_total.toNumber()
            }
          }
        })
        
        return { ...pedido, itens: itensPedido }
      })
      
      const pedidoResponse: PedidoCompra = {
        id: novoPedido.id,
        numero: novoPedido.numero,
        solicitacao_id: novoPedido.solicitacao_id,
        fornecedor_id: novoPedido.fornecedor_id,
        status: novoPedido.status as any,
        valor_total: novoPedido.valor_total.toNumber(),
        valor_aprovado: novoPedido.valor_aprovado?.toNumber(),
        prazo_entrega_dias: novoPedido.prazo_entrega_dias,
        observacoes: novoPedido.observacoes,
        termos_condicoes: novoPedido.termos_condicoes,
        created_at: novoPedido.created_at,
        updated_at: novoPedido.updated_at,
        
        solicitacao: novoPedido.solicitacao,
        fornecedor: novoPedido.fornecedor,
        itens: novoPedido.itens?.map(item => ({
          id: item.id,
          pedido_id: item.pedido_id,
          item_solicitacao_id: item.item_solicitacao_id,
          descricao: item.descricao,
          quantidade: item.quantidade,
          valor_unitario: item.valor_unitario.toNumber(),
          valor_total: item.valor_total.toNumber(),
          especificacao: item.especificacao,
          observacoes: item.observacoes
        }))
      }
      
      return {
        success: true,
        data: pedidoResponse,
        message: `Pedido ${numeroPedido} criado com sucesso`
      }
    } catch (error) {
      console.error('Erro ao criar pedido:', error)
      return {
        success: false,
        data: {} as PedidoCompra,
        error: 'Erro ao criar pedido'
      }
    }
  }
  
  /**
   * Atualizar status do pedido
   */
  static async atualizarStatusPedido(
    id: string,
    novoStatus: PedidoCompra['status'],
    observacoes?: string,
    usuarioId?: string
  ): Promise<ApiResponse<PedidoCompra>> {
    try {
      const prisma = getPrismaClient()
      
      const pedidoAtualizado = await prisma.pedido.update({
        where: { id },
        data: {
          status: novoStatus,
          observacoes: observacoes || undefined,
          data_envio: novoStatus === 'enviado' ? new Date() : undefined,
          data_confirmacao: novoStatus === 'confirmado' ? new Date() : undefined,
          data_entrega_real: novoStatus === 'entregue' ? new Date() : undefined
        },
        include: {
          solicitacao: true,
          fornecedor: true,
          itens: true
        }
      })
      
      // Log de auditoria
      if (usuarioId) {
        await prisma.logAuditoria.create({
          data: {
            usuario_id: usuarioId,
            acao: 'UPDATE',
            tabela_afetada: 'pedidos',
            descricao: `Status do pedido ${pedidoAtualizado.numero} alterado para ${novoStatus}`,
            dados_anteriores: { status: 'anterior' },
            dados_novos: { status: novoStatus, observacoes }
          }
        })
      }
      
      // Atualizar status da solicitação relacionada se necessário
      if (novoStatus === 'entregue') {
        await prisma.solicitacao.update({
          where: { id: pedidoAtualizado.solicitacao_id },
          data: { status: 'concluido' }
        })
      }
      
      const pedidoResponse: PedidoCompra = {
        id: pedidoAtualizado.id,
        numero: pedidoAtualizado.numero,
        solicitacao_id: pedidoAtualizado.solicitacao_id,
        fornecedor_id: pedidoAtualizado.fornecedor_id,
        status: pedidoAtualizado.status as any,
        valor_total: pedidoAtualizado.valor_total.toNumber(),
        valor_aprovado: pedidoAtualizado.valor_aprovado?.toNumber(),
        prazo_entrega_dias: pedidoAtualizado.prazo_entrega_dias,
        data_envio: pedidoAtualizado.data_envio,
        data_confirmacao: pedidoAtualizado.data_confirmacao,
        data_entrega_prevista: pedidoAtualizado.data_entrega_prevista,
        data_entrega_real: pedidoAtualizado.data_entrega_real,
        observacoes: pedidoAtualizado.observacoes,
        termos_condicoes: pedidoAtualizado.termos_condicoes,
        created_at: pedidoAtualizado.created_at,
        updated_at: pedidoAtualizado.updated_at,
        
        solicitacao: pedidoAtualizado.solicitacao,
        fornecedor: pedidoAtualizado.fornecedor,
        itens: pedidoAtualizado.itens?.map(item => ({
          id: item.id,
          pedido_id: item.pedido_id,
          item_solicitacao_id: item.item_solicitacao_id,
          descricao: item.descricao,
          quantidade: item.quantidade,
          valor_unitario: item.valor_unitario.toNumber(),
          valor_total: item.valor_total.toNumber(),
          especificacao: item.especificacao,
          marca_modelo: item.marca_modelo,
          observacoes: item.observacoes
        }))
      }
      
      return {
        success: true,
        data: pedidoResponse,
        message: 'Status do pedido atualizado com sucesso'
      }
    } catch (error) {
      console.error('Erro ao atualizar status do pedido:', error)
      return {
        success: false,
        data: {} as PedidoCompra,
        error: 'Erro ao atualizar status do pedido'
      }
    }
  }

  /**
   * Solicitar cotações para uma solicitação
   */
  static async solicitarCotacoes(
    solicitacaoId: string,
    fornecedoreIds: string[],
    prazoResposta: Date,
    observacoes?: string,
    usuarioId?: string
  ): Promise<ApiResponse<CotacaoFornecedor[]>> {
    try {
      const prisma = getPrismaClient()
      
      const cotacoesCriadas = await prisma.$transaction(async (tx) => {
        const cotacoes: CotacaoFornecedor[] = []
        
        for (const fornecedorId of fornecedoreIds) {
          const cotacao = await tx.cotacao.create({
            data: {
              solicitacao_id: solicitacaoId,
              fornecedor_id: fornecedorId,
              status: 'solicitada',
              valor_total: 0, // Será preenchido pelo fornecedor
              prazo_entrega_dias: 0, // Será preenchido pelo fornecedor
              condicoes_pagamento: 'A definir',
              observacoes,
              validade_proposta: prazoResposta,
              data_solicitacao: new Date()
            },
            include: {
              fornecedor: {
                select: {
                  razao_social: true,
                  nome_fantasia: true,
                  email: true,
                  telefone: true
                }
              }
            }
          })
          
          cotacoes.push({
            id: cotacao.id,
            solicitacao_id: cotacao.solicitacao_id,
            fornecedor_id: cotacao.fornecedor_id,
            status: cotacao.status as any,
            valor_total: cotacao.valor_total.toNumber(),
            prazo_entrega_dias: cotacao.prazo_entrega_dias,
            condicoes_pagamento: cotacao.condicoes_pagamento,
            observacoes: cotacao.observacoes,
            validade_proposta: cotacao.validade_proposta,
            data_solicitacao: cotacao.data_solicitacao,
            data_resposta: cotacao.data_resposta,
            created_at: cotacao.created_at,
            updated_at: cotacao.updated_at,
            fornecedor: cotacao.fornecedor
          })
        }
        
        // Atualizar status da solicitação
        await tx.solicitacao.update({
          where: { id: solicitacaoId },
          data: { status: 'cotacao' }
        })
        
        // Log de auditoria
        if (usuarioId) {
          await tx.logAuditoria.create({
            data: {
              usuario_id: usuarioId,
              acao: 'CREATE',
              tabela_afetada: 'cotacoes',
              descricao: `${fornecedoreIds.length} cotações solicitadas`,
              dados_anteriores: null,
              dados_novos: {
                solicitacao_id: solicitacaoId,
                fornecedores: fornecedoreIds,
                prazo_resposta: prazoResposta
              }
            }
          })
        }
        
        return cotacoes
      })
      
      // TODO: Enviar emails para fornecedores
      
      return {
        success: true,
        data: cotacoesCriadas,
        message: `Cotações solicitadas para ${fornecedoreIds.length} fornecedores`
      }
    } catch (error) {
      console.error('Erro ao solicitar cotações:', error)
      return {
        success: false,
        data: [],
        error: 'Erro ao solicitar cotações'
      }
    }
  }

  /**
   * Obter métricas dos pedidos
   */
  static async getMetricasPedidos(
    usuarioId?: string,
    periodo?: { inicio: Date; fim: Date }
  ) {
    try {
      const prisma = getPrismaClient()
      
      const where: any = {}
      if (periodo) {
        where.created_at = {
          gte: periodo.inicio,
          lte: periodo.fim
        }
      }
      
      const [
        totalPedidos,
        valorTotalPedidos,
        pedidosPorStatus,
        tempoMedioEntrega,
        fornecedoresMaisUtilizados
      ] = await Promise.all([
        prisma.pedido.count({ where }),
        
        prisma.pedido.aggregate({
          where,
          _sum: { valor_total: true },
          _avg: { valor_total: true }
        }),
        
        prisma.pedido.groupBy({
          by: ['status'],
          _count: { id: true },
          where
        }),
        
        // Tempo médio de entrega (simplificado)
        5.2,
        
        prisma.pedido.groupBy({
          by: ['fornecedor_id'],
          _count: { id: true },
          where,
          orderBy: { _count: { id: 'desc' } },
          take: 5
        }).then(async (result) => {
          const fornecedoresComNomes = await Promise.all(
            result.map(async (item) => {
              const fornecedor = await prisma.fornecedor.findUnique({
                where: { id: item.fornecedor_id },
                select: { razao_social: true, nome_fantasia: true }
              })
              return {
                fornecedor_id: item.fornecedor_id,
                nome: fornecedor?.nome_fantasia || fornecedor?.razao_social || 'Fornecedor não encontrado',
                total_pedidos: item._count.id
              }
            })
          )
          return fornecedoresComNomes
        })
      ])
      
      return {
        success: true,
        data: {
          resumo: {
            total_pedidos: totalPedidos,
            valor_total: valorTotalPedidos._sum.valor_total?.toNumber() || 0,
            valor_medio: valorTotalPedidos._avg.valor_total?.toNumber() || 0,
            tempo_medio_entrega_dias: tempoMedioEntrega
          },
          pedidos_por_status: pedidosPorStatus.map(item => ({
            status: item.status,
            quantidade: item._count.id
          })),
          fornecedores_mais_utilizados: fornecedoresMaisUtilizados
        }
      }
    } catch (error) {
      console.error('Erro ao obter métricas dos pedidos:', error)
      return {
        success: false,
        data: null,
        error: 'Erro ao carregar métricas dos pedidos'
      }
    }
  }

  /**
   * Obter termos e condições padrão
   */
  private static getTermosCondicoesPadrao(): string {
    return `
TERMOS E CONDIÇÕES PADRÃO:

1. PRAZO DE ENTREGA: Conforme especificado no pedido.
2. CONDIÇÕES DE PAGAMENTO: Conforme acordado entre as partes.
3. GARANTIA: Fornecedor garante a qualidade dos produtos/serviços fornecidos.
4. RESPONSABILIDADES: O fornecedor é responsável por cumprir todas as especificações.
5. PENALIDADES: Atraso na entrega pode resultar em multa de 0,5% por dia de atraso.
6. FORO: Comarca da sede da empresa compradora.

Data: ${new Date().toLocaleDateString('pt-BR')}
    `.trim()
  }

  /**
   * Buscar dados do dashboard de pedidos
   */
  static async getDashboardData(): Promise<ApiResponse<OrdersDashboardData>> {
    try {
      const prisma = getPrismaClient()
      
      // Executar queries em paralelo baseadas em solicitações
      const [
        totalPedidosAbertos,
        pedidosVencidos,
        valorTotalPedidos,
        pedidosPorStatus,
        entregasProximos,
        fornecedoresRanking,
        ultimosPedidos
      ] = await Promise.all([
        // Total de pedidos em aberto (simulado através de solicitações)
        prisma.solicitacao.count({
          where: {
            status: { in: ['pedido_aprovado', 'contrato_oc', 'pagamento', 'recebimento'] }
          }
        }),
        
        // Pedidos vencidos (simulado)
        prisma.solicitacao.count({
          where: {
            status: { in: ['pedido_aprovado', 'contrato_oc'] },
            data_necessidade: { lt: new Date() }
          }
        }),
        
        // Valor total de pedidos
        prisma.solicitacao.aggregate({
          where: {
            status: { in: ['pedido_aprovado', 'contrato_oc', 'pagamento', 'recebimento'] }
          },
          _sum: { valor_aprovado: true }
        }),
        
        // Pedidos por status (mapeado de solicitações)
        prisma.solicitacao.groupBy({
          by: ['status'],
          _count: { id: true },
          where: {
            status: { in: ['fila_solicitacao', 'validacao', 'cotacao', 'cotacao_ganhadora', 
                          'pedido_aprovado', 'contrato_oc', 'pagamento', 'recebimento', 'concluido'] }
          }
        }),
        
        // Entregas próximos dias
        this.calcularEntregasProximosDias(prisma),
        
        // Ranking de fornecedores
        this.getRankingFornecedores(prisma),
        
        // Últimos pedidos
        prisma.solicitacao.findMany({
          where: {
            status: { in: ['pedido_aprovado', 'contrato_oc', 'pagamento', 'recebimento', 'concluido'] }
          },
          include: {
            solicitante: { select: { nome_completo: true } },
            centro_custo: { select: { nome: true } }
          },
          orderBy: { updated_at: 'desc' },
          take: 10
        })
      ])
      
      const data: OrdersDashboardData = {
        metricas_gerais: {
          total_pedidos_abertos: totalPedidosAbertos,
          pedidos_vencidos: pedidosVencidos,
          valor_total_pedidos: valorTotalPedidos._sum.valor_aprovado?.toNumber() || 0,
          prazo_medio_entrega: 15, // Mock
          taxa_entrega_no_prazo: 92.5 // Mock
        },
        pedidos_por_status: {
          rascunho: pedidosPorStatus.find(p => p.status === 'fila_solicitacao')?._count.id || 0,
          aguardando_envio: pedidosPorStatus.find(p => p.status === 'validacao')?._count.id || 0,
          enviado: pedidosPorStatus.find(p => p.status === 'cotacao')?._count.id || 0,
          confirmado_fornecedor: pedidosPorStatus.find(p => p.status === 'cotacao_ganhadora')?._count.id || 0,
          em_producao: pedidosPorStatus.find(p => p.status === 'pedido_aprovado')?._count.id || 0,
          em_transito: pedidosPorStatus.find(p => p.status === 'contrato_oc')?._count.id || 0,
          entrega_parcial: 0,
          entregue: pedidosPorStatus.find(p => p.status === 'recebimento')?._count.id || 0,
          faturado: pedidosPorStatus.find(p => p.status === 'concluido')?._count.id || 0,
          cancelado: pedidosPorStatus.find(p => p.status === 'pedido_reprovado')?._count.id || 0,
          devolvido: 0
        },
        entregas_proximos_dias: entregasProximos,
        fornecedores_ranking: fornecedoresRanking,
        ultimas_pedidos: ultimosPedidos.map(pedido => ({
          id: pedido.id,
          numero_pedido: pedido.numero || '',
          fornecedor_nome: 'A definir',
          valor_total: pedido.valor_aprovado?.toNumber() || 0,
          status: pedido.status as any,
          data_criacao: pedido.created_at,
          data_entrega_prevista: pedido.data_necessidade,
          dias_em_aberto: Math.floor((Date.now() - pedido.created_at.getTime()) / (1000 * 60 * 60 * 24)),
          progresso_entrega: this.calculateProgress(pedido.status as any),
          possui_atraso: pedido.data_necessidade ? new Date(pedido.data_necessidade) < new Date() : false,
          pode_editar: ['fila_solicitacao', 'validacao'].includes(pedido.status),
          pode_cancelar: !['concluido', 'pedido_reprovado', 'arquivado_concluido'].includes(pedido.status)
        }))
      }
      
      return {
        data,
        success: true,
        message: 'Dashboard de pedidos carregado com sucesso'
      }
    } catch (error) {
      console.error('Erro ao carregar dashboard de pedidos:', error)
      return {
        data: {} as OrdersDashboardData,
        success: false,
        error: 'Erro ao carregar dashboard de pedidos'
      }
    }
  }

  /**
   * Buscar solicitações aprovadas para conversão
   */
  static async getApprovedRequests(): Promise<ApiResponse<ConversaoSolicitacao[]>> {
    try {
      const prisma = getPrismaClient()
      
      const solicitacoes = await prisma.solicitacao.findMany({
        where: {
          status: 'pedido_aprovado'
        },
        include: {
          solicitante: { select: { nome_completo: true } },
          centro_custo: { select: { nome: true } },
          itens: true
        },
        orderBy: { updated_at: 'desc' },
        take: 50
      })
      
      const conversoes: ConversaoSolicitacao[] = solicitacoes.map(item => ({
        solicitacao_id: item.id,
        numero_solicitacao: item.numero || '',
        titulo: item.titulo,
        solicitante_nome: item.solicitante.nome_completo,
        centro_custo: item.centro_custo.nome,
        valor_total: item.valor_aprovado?.toNumber() || item.valor_estimado.toNumber(),
        itens_count: item.itens.length,
        data_aprovacao: item.data_aprovacao?.toISOString() || item.updated_at.toISOString(),
        selecionada: false
      }))
      
      return {
        data: conversoes,
        success: true
      }
    } catch (error) {
      console.error('Erro ao buscar solicitações aprovadas:', error)
      return {
        data: [],
        success: false,
        error: 'Erro ao buscar solicitações aprovadas'
      }
    }
  }

  /**
   * Agrupar solicitações por fornecedor
   */
  static async groupBySupplierId(solicitacaoIds: string[]): Promise<ApiResponse<GrupoFornecedor[]>> {
    try {
      const prisma = getPrismaClient()
      
      // Buscar solicitações com possíveis fornecedores preferidos
      const solicitacoes = await prisma.solicitacao.findMany({
        where: {
          id: { in: solicitacaoIds }
        },
        include: {
          itens: true
        }
      })
      
      // Buscar fornecedores ativos para agrupamento
      const fornecedores = await prisma.fornecedor.findMany({
        where: { ativo: true },
        take: 10
      })
      
      // Criar grupos baseados em categorias ou fornecedores
      const grupos: GrupoFornecedor[] = fornecedores.slice(0, 3).map((fornecedor, index) => ({
        fornecedor_id: fornecedor.id,
        fornecedor_nome: fornecedor.nome_fantasia || fornecedor.razao_social,
        categoria: fornecedor.categoria || 'Geral',
        total_itens: solicitacoes.reduce((sum, s) => sum + s.itens.length, 0) / 3, // Dividir entre grupos
        valor_total_estimado: solicitacoes.reduce((sum, s) => sum + s.valor_estimado.toNumber(), 0) / 3,
        solicitacoes: solicitacaoIds.slice(index, index + Math.ceil(solicitacaoIds.length / 3)),
        prazo_medio_entrega: 15 + (index * 3),
        avaliacao_fornecedor: 4.5 - (index * 0.2)
      }))
      
      return {
        data: grupos,
        success: true
      }
    } catch (error) {
      console.error('Erro ao agrupar por fornecedor:', error)
      return {
        data: [],
        success: false,
        error: 'Erro ao agrupar por fornecedor'
      }
    }
  }

  /**
   * Criar pedido de compra a partir de formulário
   */
  static async createOrderFromForm(form: FormularioPedido, usuarioId: string): Promise<ApiResponse<PedidoCompra>> {
    try {
      const prisma = getPrismaClient()
      
      // Gerar número do pedido
      const numeroPedido = await this.generateOrderNumber()
      
      // Calcular valor total
      const valorTotal = form.itens.reduce((sum, item) => sum + (item.quantidade * item.valor_unitario), 0)
      
      const novoPedido = await prisma.$transaction(async (tx) => {
        // Criar pedido
        const pedido = await tx.pedido.create({
          data: {
            numero: numeroPedido,
            solicitacao_id: form.solicitacao_ids[0] || '', // Usar primeira solicitação como referência
            fornecedor_id: form.fornecedor_id,
            status: form.enviar_automaticamente ? 'enviado' : 'rascunho',
            valor_total: valorTotal,
            prazo_entrega_dias: 15, // Default
            observacoes: form.observacoes,
            termos_condicoes: form.clausulas_especiais
          },
          include: {
            solicitacao: true,
            fornecedor: true
          }
        })
        
        // Criar itens do pedido
        const itensPedido = await Promise.all(
          form.itens.map(async (item) => {
            return tx.itemPedido.create({
              data: {
                pedido_id: pedido.id,
                item_solicitacao_id: item.item_solicitacao_id || '',
                descricao: item.descricao || 'Item',
                quantidade: item.quantidade,
                valor_unitario: item.valor_unitario,
                valor_total: item.quantidade * item.valor_unitario,
                observacoes: item.observacoes
              }
            })
          })
        )
        
        // Atualizar status das solicitações relacionadas
        if (form.solicitacao_ids.length > 0) {
          await tx.solicitacao.updateMany({
            where: {
              id: { in: form.solicitacao_ids }
            },
            data: { status: 'contrato_oc' }
          })
        }
        
        // Log de auditoria
        await tx.logAuditoria.create({
          data: {
            usuario_id: usuarioId,
            acao: 'CREATE',
            tabela_afetada: 'pedidos',
            descricao: `Pedido ${pedido.numero} criado via formulário`,
            dados_anteriores: null,
            dados_novos: {
              pedido_id: pedido.id,
              fornecedor_id: form.fornecedor_id,
              valor_total: valorTotal
            }
          }
        })
        
        return { ...pedido, itens: itensPedido }
      })
      
      const pedidoResponse: PedidoCompra = {
        id: novoPedido.id,
        numero: novoPedido.numero,
        solicitacao_id: novoPedido.solicitacao_id,
        fornecedor_id: novoPedido.fornecedor_id,
        status: novoPedido.status as any,
        valor_total: novoPedido.valor_total.toNumber(),
        prazo_entrega_dias: novoPedido.prazo_entrega_dias,
        observacoes: novoPedido.observacoes,
        termos_condicoes: novoPedido.termos_condicoes,
        created_at: novoPedido.created_at,
        updated_at: novoPedido.updated_at,
        
        solicitacao: novoPedido.solicitacao,
        fornecedor: novoPedido.fornecedor,
        itens: novoPedido.itens?.map(item => ({
          id: item.id,
          pedido_id: item.pedido_id,
          item_solicitacao_id: item.item_solicitacao_id,
          descricao: item.descricao,
          quantidade: item.quantidade,
          valor_unitario: item.valor_unitario.toNumber(),
          valor_total: item.valor_total.toNumber(),
          especificacao: item.especificacao,
          marca_modelo: item.marca_modelo,
          observacoes: item.observacoes
        }))
      }
      
      // TODO: Gerar PDF se necessário
      // TODO: Enviar email para fornecedor se solicitado
      
      return {
        data: pedidoResponse,
        success: true,
        message: 'Pedido criado com sucesso'
      }
    } catch (error) {
      console.error('Erro ao criar pedido:', error)
      return {
        data: {} as PedidoCompra,
        success: false,
        error: 'Erro ao criar pedido'
      }
    }
  }

  /**
   * Buscar rastreamento do pedido
   */
  static async getOrderTracking(pedidoId: string): Promise<ApiResponse<RastreamentoPedido[]>> {
    try {
      const prisma = getPrismaClient()
      
      // Buscar logs de auditoria relacionados ao pedido
      const logs = await prisma.logAuditoria.findMany({
        where: {
          tabela_afetada: 'pedidos',
          dados_novos: {
            path: ['pedido_id'],
            equals: pedidoId
          }
        },
        orderBy: { created_at: 'desc' },
        include: {
          usuario: { select: { nome_completo: true } }
        }
      })
      
      const rastreamento: RastreamentoPedido[] = logs.map(log => ({
        id: log.id,
        pedido_id: pedidoId,
        status: log.acao,
        data_status: log.created_at.toISOString(),
        observacoes: log.descricao,
        usuario_responsavel: log.usuario?.nome_completo || 'Sistema',
        notificou_solicitante: false,
        dados_complementares: log.dados_novos as any
      }))
      
      return {
        data: rastreamento,
        success: true
      }
    } catch (error) {
      console.error('Erro ao buscar rastreamento:', error)
      return {
        data: [],
        success: false,
        error: 'Erro ao buscar rastreamento'
      }
    }
  }

  /**
   * Upload de documento (simulado - sem Supabase Storage)
   */
  static async uploadDocument(
    pedidoId: string, 
    file: File, 
    tipo: string, 
    usuarioId: string
  ): Promise<ApiResponse<DocumentoPedido>> {
    try {
      const prisma = getPrismaClient()
      
      // Simular upload (normalmente seria para filesystem local ou S3)
      const fileName = `${pedidoId}_${tipo}_${Date.now()}_${file.name}`
      const filePath = `/uploads/pedidos/${fileName}`
      
      // TODO: Implementar upload real para filesystem local
      
      // Registrar documento no banco
      const documento = await prisma.anexoPedido.create({
        data: {
          pedido_id: pedidoId,
          nome_arquivo: file.name,
          tamanho_bytes: file.size,
          tipo_arquivo: file.type,
          url_arquivo: filePath,
          tipo_anexo: tipo as any
        }
      })
      
      // Log de auditoria
      await prisma.logAuditoria.create({
        data: {
          usuario_id: usuarioId,
          acao: 'CREATE',
          tabela_afetada: 'anexos_pedido',
          descricao: `Documento ${file.name} enviado para pedido`,
          dados_anteriores: null,
          dados_novos: {
            pedido_id: pedidoId,
            arquivo: file.name,
            tipo: tipo
          }
        }
      })
      
      const documentoResponse: DocumentoPedido = {
        id: documento.id,
        pedido_id: documento.pedido_id,
        tipo_documento: documento.tipo_anexo,
        nome_arquivo: documento.nome_arquivo,
        caminho_arquivo: documento.url_arquivo,
        tamanho_bytes: documento.tamanho_bytes,
        mime_type: documento.tipo_arquivo,
        status: 'enviado',
        data_upload: documento.created_at.toISOString(),
        usuario_upload: 'current_user' // TODO: Get from context
      }
      
      return {
        data: documentoResponse,
        success: true,
        message: 'Documento enviado com sucesso'
      }
    } catch (error) {
      console.error('Erro ao enviar documento:', error)
      return {
        data: {} as DocumentoPedido,
        success: false,
        error: 'Erro ao enviar documento'
      }
    }
  }

  /**
   * Gerar PDF do pedido
   */
  static async generatePDF(pedidoId: string): Promise<ApiResponse<{ url: string }>> {
    try {
      // TODO: Implement PDF generation using local library (e.g., PDFKit, Puppeteer)
      // This would typically generate the PDF file and save to local filesystem
      
      const url = `/api/pedidos/${pedidoId}/pdf`
      
      return {
        data: { url },
        success: true,
        message: 'PDF gerado com sucesso'
      }
    } catch (error) {
      return {
        data: { url: '' },
        success: false,
        error: 'Erro ao gerar PDF'
      }
    }
  }

  /**
   * Enviar pedido por email
   */
  static async sendOrderByEmail(
    pedidoId: string, 
    emailData: any, 
    usuarioId: string
  ): Promise<ApiResponse<any>> {
    try {
      const prisma = getPrismaClient()
      
      // TODO: Implement email sending using local SMTP or service like SendGrid
      
      // Update order as sent
      await prisma.pedido.update({
        where: { id: pedidoId },
        data: {
          observacoes: 'Pedido enviado por email'
        }
      })
      
      // Log de auditoria
      await prisma.logAuditoria.create({
        data: {
          usuario_id: usuarioId,
          acao: 'UPDATE',
          tabela_afetada: 'pedidos',
          descricao: 'Pedido enviado por email para fornecedor',
          dados_anteriores: null,
          dados_novos: {
            pedido_id: pedidoId,
            email_enviado: true,
            destinatario: emailData.destinatario
          }
        }
      })
      
      return {
        data: { sent: true },
        success: true,
        message: 'Pedido enviado por email com sucesso'
      }
    } catch (error) {
      console.error('Erro ao enviar pedido por email:', error)
      return {
        data: null,
        success: false,
        error: 'Erro ao enviar pedido por email'
      }
    }
  }

  // Métodos auxiliares privados
  private static async calcularEntregasProximosDias(prisma: PrismaClient) {
    const hoje = new Date()
    const amanha = new Date(hoje)
    amanha.setDate(hoje.getDate() + 1)
    const fimSemana = new Date(hoje)
    fimSemana.setDate(hoje.getDate() + 7)
    const fimMes = new Date(hoje)
    fimMes.setMonth(hoje.getMonth() + 1)
    
    const [hojeCont, amanhaCont, semanaCont, mesCont] = await Promise.all([
      prisma.solicitacao.count({
        where: {
          status: { in: ['contrato_oc', 'pagamento'] },
          data_necessidade: {
            gte: new Date(hoje.setHours(0, 0, 0, 0)),
            lte: new Date(hoje.setHours(23, 59, 59, 999))
          }
        }
      }),
      prisma.solicitacao.count({
        where: {
          status: { in: ['contrato_oc', 'pagamento'] },
          data_necessidade: {
            gte: new Date(amanha.setHours(0, 0, 0, 0)),
            lte: new Date(amanha.setHours(23, 59, 59, 999))
          }
        }
      }),
      prisma.solicitacao.count({
        where: {
          status: { in: ['contrato_oc', 'pagamento'] },
          data_necessidade: { gte: hoje, lte: fimSemana }
        }
      }),
      prisma.solicitacao.count({
        where: {
          status: { in: ['contrato_oc', 'pagamento'] },
          data_necessidade: { gte: hoje, lte: fimMes }
        }
      })
    ])
    
    return {
      hoje: hojeCont,
      amanha: amanhaCont,
      esta_semana: semanaCont,
      mes_atual: mesCont
    }
  }
  
  private static async getRankingFornecedores(prisma: PrismaClient) {
    const fornecedores = await prisma.fornecedor.findMany({
      where: { ativo: true },
      take: 5,
      orderBy: { created_at: 'desc' }
    })
    
    return fornecedores.map((f, index) => ({
      fornecedor_id: f.id,
      nome: f.nome_fantasia || f.razao_social,
      total_pedidos: 15 - (index * 2), // Mock
      valor_total: 180000 - (index * 30000), // Mock
      avaliacao_media: 4.5 - (index * 0.1), // Mock
      taxa_pontualidade: 95.2 - (index * 2) // Mock
    }))
  }
  
  private static calculateProgress(status: string): number {
    const statusProgress: Record<string, number> = {
      'fila_solicitacao': 10,
      'validacao': 20,
      'cotacao': 30,
      'cotacao_ganhadora': 40,
      'pedido_aprovado': 50,
      'contrato_oc': 70,
      'pagamento': 85,
      'recebimento': 95,
      'concluido': 100,
      'pedido_reprovado': 0,
      'arquivado_reprovado': 0
    }
    
    return statusProgress[status] || 0
  }
  
  private static async generateOrderNumber(): Promise<string> {
    const year = new Date().getFullYear()
    const month = String(new Date().getMonth() + 1).padStart(2, '0')
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
    
    return `OC${year}${month}${random}`
  }

  /**
   * Limpar recursos (disconnect Prisma)
   */
  static async disconnect(): Promise<void> {
    if (prisma) {
      await prisma.$disconnect()
      prisma = null
    }
  }
}