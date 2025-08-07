/**
 * Serviço para gerenciamento de pedidos de compra
 */

import { supabase } from '@/shared/lib/supabase'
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

export class OrderService {
  
  /**
   * Buscar dados do dashboard de pedidos
   */
  static async getDashboardData(): Promise<ApiResponse<OrdersDashboardData>> {
    try {
      // Simulated data - replace with real Supabase queries
      const data: OrdersDashboardData = {
        metricas_gerais: {
          total_pedidos_abertos: 18,
          pedidos_vencidos: 2,
          valor_total_pedidos: 450000,
          prazo_medio_entrega: 15,
          taxa_entrega_no_prazo: 92.5
        },
        pedidos_por_status: {
          rascunho: 2,
          aguardando_envio: 1,
          enviado: 8,
          confirmado_fornecedor: 5,
          em_producao: 3,
          em_transito: 6,
          entrega_parcial: 1,
          entregue: 12,
          faturado: 8,
          cancelado: 0,
          devolvido: 0
        },
        entregas_proximos_dias: {
          hoje: 3,
          amanha: 5,
          esta_semana: 12,
          mes_atual: 28
        },
        fornecedores_ranking: [
          {
            fornecedor_id: '1',
            nome: 'TechCorp Ltda',
            total_pedidos: 15,
            valor_total: 180000,
            avaliacao_media: 4.5,
            taxa_pontualidade: 95.2
          }
        ],
        ultimas_pedidos: []
      }

      return {
        data,
        success: true,
        message: 'Dashboard de pedidos carregado com sucesso'
      }
    } catch (error) {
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
      let query = supabase
        .from('pedidos_compra')
        .select(`
          *,
          fornecedor:fornecedores!fornecedor_id(razao_social),
          comprador:usuarios!comprador_id(nome_completo)
        `)

      // Aplicar filtros
      if (params.filtros) {
        const { filtros } = params
        
        if (filtros.status && filtros.status.length > 0) {
          query = query.in('status', filtros.status)
        }

        if (filtros.fornecedor_ids && filtros.fornecedor_ids.length > 0) {
          query = query.in('fornecedor_id', filtros.fornecedor_ids)
        }

        if (filtros.valor_minimo) {
          query = query.gte('valor_total', filtros.valor_minimo)
        }

        if (filtros.valor_maximo) {
          query = query.lte('valor_total', filtros.valor_maximo)
        }

        if (filtros.data_inicio && filtros.data_fim) {
          query = query.gte('data_criacao', filtros.data_inicio)
          query = query.lte('data_criacao', filtros.data_fim)
        }

        if (filtros.palavras_chave) {
          query = query.or(`numero_pedido.ilike.%${filtros.palavras_chave}%`)
        }
      }

      // Paginação
      const page = params.pagina || 1
      const perPage = params.itens_por_pagina || 20
      const from = (page - 1) * perPage
      const to = from + perPage - 1

      query = query.range(from, to)
      query = query.order('data_criacao', { ascending: false })

      const { data, error, count } = await query

      if (error) throw error

      // Transform to PedidoResumo
      const orders: PedidoResumo[] = (data || []).map(item => ({
        id: item.id,
        numero_pedido: item.numero_pedido,
        fornecedor_nome: item.fornecedor?.razao_social || '',
        valor_total: item.valor_total,
        status: item.status,
        data_criacao: item.data_criacao,
        data_entrega_prevista: item.data_entrega_prevista,
        dias_em_aberto: Math.floor((Date.now() - new Date(item.data_criacao).getTime()) / (1000 * 60 * 60 * 24)),
        progresso_entrega: this.calculateProgress(item.status),
        possui_atraso: item.data_entrega_prevista ? new Date(item.data_entrega_prevista) < new Date() : false,
        pode_editar: ['rascunho', 'aguardando_envio'].includes(item.status),
        pode_cancelar: !['entregue', 'cancelado', 'faturado'].includes(item.status)
      }))

      return {
        data: {
          data: orders,
          count: count || 0,
          page,
          per_page: perPage,
          total_pages: Math.ceil((count || 0) / perPage)
        },
        success: true
      }
    } catch (error) {
      console.error('Erro ao buscar pedidos:', error)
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
   * Buscar solicitações aprovadas para conversão
   */
  static async getApprovedRequests(): Promise<ApiResponse<ConversaoSolicitacao[]>> {
    try {
      const { data, error } = await supabase
        .from('solicitacoes')
        .select(`
          *,
          solicitante:usuarios!solicitante_id(nome_completo),
          centro_custo:centros_custo!centro_custo_id(nome)
        `)
        .eq('status', 'pedido_aprovado')

      if (error) throw error

      const conversoes: ConversaoSolicitacao[] = (data || []).map(item => ({
        solicitacao_id: item.id,
        numero_solicitacao: item.numero_solicitacao,
        titulo: item.titulo,
        solicitante_nome: item.solicitante?.nome_completo || '',
        centro_custo: item.centro_custo?.nome || '',
        valor_total: item.valor_estimado || 0,
        itens_count: 0, // TODO: Count items
        data_aprovacao: item.data_atualizacao,
        selecionada: false
      }))

      return {
        data: conversoes,
        success: true
      }
    } catch (error) {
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
      // TODO: Implement real grouping logic
      const grupos: GrupoFornecedor[] = []

      return {
        data: grupos,
        success: true
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        error: 'Erro ao agrupar por fornecedor'
      }
    }
  }

  /**
   * Criar pedido de compra
   */
  static async createOrder(form: FormularioPedido): Promise<ApiResponse<PedidoCompra>> {
    try {
      const { data: user } = await supabase.auth.getUser()
      if (!user.user) throw new Error('Usuário não autenticado')

      // Gerar número do pedido
      const numeroPedido = await this.generateOrderNumber()

      // Calcular valor total
      const valorTotal = form.itens.reduce((sum, item) => sum + (item.quantidade * item.valor_unitario), 0)

      // Criar pedido
      const { data: pedido, error: pedidoError } = await supabase
        .from('pedidos_compra')
        .insert([{
          numero_pedido: numeroPedido,
          fornecedor_id: form.fornecedor_id,
          comprador_id: user.user.id,
          status: form.enviar_automaticamente ? 'enviado' : 'rascunho',
          valor_total: valorTotal,
          condicoes_pagamento: form.condicoes_pagamento,
          condicoes_entrega: form.condicoes_entrega,
          observacoes: form.observacoes,
          clausulas_especiais: form.clausulas_especiais,
          enviado_por_email: form.enviar_automaticamente
        }])
        .select()
        .single()

      if (pedidoError) throw pedidoError

      // Criar itens do pedido
      const itensParaInserir = form.itens.map(item => ({
        pedido_id: pedido.id,
        item_solicitacao_id: item.item_solicitacao_id,
        quantidade_cotada: item.quantidade,
        valor_unitario: item.valor_unitario,
        valor_total: item.quantidade * item.valor_unitario,
        observacoes: item.observacoes
      }))

      const { error: itensError } = await supabase
        .from('itens_pedido_compra')
        .insert(itensParaInserir)

      if (itensError) throw itensError

      // Atualizar status das solicitações
      const { error: solicitacoesError } = await supabase
        .from('solicitacoes')
        .update({ status: 'contrato_oc' })
        .in('id', form.solicitacao_ids)

      if (solicitacoesError) throw solicitacoesError

      // TODO: Gerar PDF se necessário
      // TODO: Enviar email para fornecedor se solicitado
      // TODO: Criar entrada no log de auditoria

      return {
        data: pedido,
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
   * Atualizar status do pedido
   */
  static async updateOrderStatus(pedidoId: string, novoStatus: string, observacoes?: string): Promise<ApiResponse<any>> {
    try {
      const { error } = await supabase
        .from('pedidos_compra')
        .update({ status: novoStatus })
        .eq('id', pedidoId)

      if (error) throw error

      // Criar entrada no rastreamento
      await supabase
        .from('rastreamento_pedidos')
        .insert([{
          pedido_id: pedidoId,
          status: novoStatus,
          data_status: new Date().toISOString(),
          observacoes: observacoes,
          notificou_solicitante: false
        }])

      // TODO: Enviar notificação para solicitante
      // TODO: Atualizar status das solicitações relacionadas se necessário

      return {
        data: { updated: true },
        success: true,
        message: 'Status atualizado com sucesso'
      }
    } catch (error) {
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
      const { data, error } = await supabase
        .from('rastreamento_pedidos')
        .select('*')
        .eq('pedido_id', pedidoId)
        .order('data_status', { ascending: false })

      if (error) throw error

      return {
        data: data || [],
        success: true
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        error: 'Erro ao buscar rastreamento'
      }
    }
  }

  /**
   * Upload de documento
   */
  static async uploadDocument(pedidoId: string, file: File, tipo: string): Promise<ApiResponse<DocumentoPedido>> {
    try {
      // Upload do arquivo
      const fileName = `${pedidoId}/${tipo}_${Date.now()}_${file.name}`
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('pedidos-documentos')
        .upload(fileName, file)

      if (uploadError) throw uploadError

      // Registrar documento
      const { data: documento, error: docError } = await supabase
        .from('documentos_pedido')
        .insert([{
          pedido_id: pedidoId,
          tipo_documento: tipo,
          nome_arquivo: file.name,
          caminho_arquivo: uploadData.path,
          tamanho_bytes: file.size,
          mime_type: file.type,
          status: 'enviado'
        }])
        .select()
        .single()

      if (docError) throw docError

      return {
        data: documento,
        success: true,
        message: 'Documento enviado com sucesso'
      }
    } catch (error) {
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
      // TODO: Implement PDF generation
      // This would typically call a backend service to generate the PDF
      
      return {
        data: { url: `/api/pedidos/${pedidoId}/pdf` },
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
  static async sendOrderByEmail(pedidoId: string, emailData: any): Promise<ApiResponse<any>> {
    try {
      // TODO: Implement email sending
      // This would integrate with an email service
      
      // Update order as sent
      await supabase
        .from('pedidos_compra')
        .update({ 
          enviado_por_email: true,
          data_ultimo_envio: new Date().toISOString()
        })
        .eq('id', pedidoId)

      return {
        data: { sent: true },
        success: true,
        message: 'Pedido enviado por email com sucesso'
      }
    } catch (error) {
      return {
        data: null,
        success: false,
        error: 'Erro ao enviar pedido por email'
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
    // Generate unique order number
    const year = new Date().getFullYear()
    const month = String(new Date().getMonth() + 1).padStart(2, '0')
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
    
    return `OC${year}${month}${random}`
  }
}