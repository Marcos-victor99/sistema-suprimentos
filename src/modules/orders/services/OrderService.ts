/**
 * Serviço para gerenciamento de pedidos de compra
 * Migrado para MySQL - usa MySQLOrderService
 */

import { MySQLOrderService } from './MySQLOrderService'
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
    console.log('[OrderService] Delegando para MySQLOrderService.getDashboardData')
    return MySQLOrderService.getDashboardData()
  }

  /**
   * Buscar lista de pedidos
   */
  static async getOrders(params: UseOrdersParams): Promise<ApiResponse<PaginatedResponse<PedidoResumo>>> {
    console.log('[OrderService] Delegando para MySQLOrderService.getOrders')
    return MySQLOrderService.getOrders(params)
  }

  /**
   * Buscar solicitações aprovadas para conversão
   */
  static async getApprovedRequests(): Promise<ApiResponse<ConversaoSolicitacao[]>> {
    console.log('[OrderService] Delegando para MySQLOrderService.getApprovedRequests')
    return MySQLOrderService.getApprovedRequests()
  }

  /**
   * Agrupar solicitações por fornecedor
   */
  static async groupBySupplierId(solicitacaoIds: string[]): Promise<ApiResponse<GrupoFornecedor[]>> {
    console.log('[OrderService] Delegando para MySQLOrderService.groupBySupplierId')
    return MySQLOrderService.groupBySupplierId(solicitacaoIds)
  }

  /**
   * Criar pedido de compra
   */
  static async createOrder(form: FormularioPedido): Promise<ApiResponse<PedidoCompra>> {
    console.log('[OrderService] Delegando para MySQLOrderService.createOrder')
    return MySQLOrderService.createOrder(form)
  }

  /**
   * Atualizar status do pedido
   */
  static async updateOrderStatus(pedidoId: string, novoStatus: string, observacoes?: string): Promise<ApiResponse<any>> {
    console.log('[OrderService] Delegando para MySQLOrderService.updateOrderStatus')
    return MySQLOrderService.updateOrderStatus(pedidoId, novoStatus, observacoes)
  }

  /**
   * Buscar rastreamento do pedido
   */
  static async getOrderTracking(pedidoId: string): Promise<ApiResponse<RastreamentoPedido[]>> {
    console.log('[OrderService] Delegando para MySQLOrderService.getOrderTracking')
    return MySQLOrderService.getOrderTracking(pedidoId)
  }

  /**
   * Upload de documento
   */
  static async uploadDocument(pedidoId: string, file: File, tipo: string): Promise<ApiResponse<DocumentoPedido>> {
    console.log('[OrderService] Delegando para MySQLOrderService.uploadDocument')
    return MySQLOrderService.uploadDocument(pedidoId, file, tipo)
  }

  /**
   * Gerar PDF do pedido
   */
  static async generatePDF(pedidoId: string): Promise<ApiResponse<{ url: string }>> {
    console.log('[OrderService] Delegando para MySQLOrderService.generatePDF')
    return MySQLOrderService.generatePDF(pedidoId)
  }

  /**
   * Enviar pedido por email
   */
  static async sendOrderByEmail(pedidoId: string, emailData: any): Promise<ApiResponse<any>> {
    console.log('[OrderService] Delegando para MySQLOrderService.sendOrderByEmail')
    return MySQLOrderService.sendOrderByEmail(pedidoId, emailData)
  }

  // Métodos auxiliares removidos - delegados para MySQLOrderService
}