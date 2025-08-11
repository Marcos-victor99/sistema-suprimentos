/**
 * Hook para gerenciamento de pedidos de compra
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { OrderServiceAdapter } from '@/lib/database/ServiceAdapter'
import type { 
  UseOrdersParams,
  UseOrderTrackingParams,
  FormularioPedido,
  PedidoCompra
} from '../types'
import { toast } from 'sonner'

export function useOrders(params: UseOrdersParams = {}) {
  return useQuery({
    queryKey: ['orders', params],
    queryFn: () => OrderServiceAdapter.getOrders(params),
    select: (data) => data.data,
    refetchInterval: params.auto_refresh ? 60000 : undefined,
    staleTime: 30000,
  })
}

export function useOrdersDashboard() {
  return useQuery({
    queryKey: ['orders-dashboard'],
    queryFn: () => OrderServiceAdapter.getDashboardData(),
    select: (data) => data.data,
    refetchInterval: 120000, // Refetch every 2 minutes
    staleTime: 60000,
  })
}

export function useApprovedRequests() {
  return useQuery({
    queryKey: ['approved-requests'],
    queryFn: () => OrderServiceAdapter.getApprovedRequests(),
    select: (data) => data.data,
    staleTime: 300000, // 5 minutes - approved requests don't change often
  })
}

export function useCreateOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (form: FormularioPedido) => OrderServiceAdapter.createOrder(form),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Pedido criado com sucesso')
        // Invalidate related queries
        queryClient.invalidateQueries({ queryKey: ['orders'] })
        queryClient.invalidateQueries({ queryKey: ['orders-dashboard'] })
        queryClient.invalidateQueries({ queryKey: ['approved-requests'] })
      } else {
        toast.error(data.error || 'Erro ao criar pedido')
      }
    },
    onError: (error) => {
      console.error('Erro ao criar pedido:', error)
      toast.error('Erro inesperado ao criar pedido')
    }
  })
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ pedidoId, status, observacoes }: { 
      pedidoId: string; 
      status: string; 
      observacoes?: string 
    }) => OrderServiceAdapter.updateOrderStatus(pedidoId, status, observacoes),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Status atualizado com sucesso')
        queryClient.invalidateQueries({ queryKey: ['orders'] })
        queryClient.invalidateQueries({ queryKey: ['orders-dashboard'] })
        queryClient.invalidateQueries({ queryKey: ['order-tracking'] })
      } else {
        toast.error(data.error || 'Erro ao atualizar status')
      }
    }
  })
}

export function useOrderTracking(params: UseOrderTrackingParams) {
  return useQuery({
    queryKey: ['order-tracking', params.pedido_id],
    queryFn: () => OrderServiceAdapter.getOrderTracking(params.pedido_id),
    select: (data) => data.data,
    enabled: !!params.pedido_id,
    refetchInterval: params.atualizar_automaticamente ? 60000 : undefined,
  })
}

export function useUploadDocument() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ pedidoId, file, tipo }: { 
      pedidoId: string; 
      file: File; 
      tipo: string 
    }) => OrderServiceAdapter.uploadDocument(pedidoId, file, tipo),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Documento enviado com sucesso')
        queryClient.invalidateQueries({ queryKey: ['order-tracking'] })
      } else {
        toast.error(data.error || 'Erro ao enviar documento')
      }
    },
    onError: (error) => {
      console.error('Erro no upload:', error)
      toast.error('Erro inesperado no upload do documento')
    }
  })
}

export function useGeneratePDF() {
  return useMutation({
    mutationFn: (pedidoId: string) => OrderServiceAdapter.generatePDF(pedidoId),
    onSuccess: (data) => {
      if (data.success) {
        // Open PDF in new window
        window.open(data.data.url, '_blank')
        toast.success('PDF gerado com sucesso')
      } else {
        toast.error(data.error || 'Erro ao gerar PDF')
      }
    },
    onError: (error) => {
      console.error('Erro ao gerar PDF:', error)
      toast.error('Erro inesperado ao gerar PDF')
    }
  })
}

export function useSendOrderByEmail() {
  return useMutation({
    mutationFn: ({ pedidoId, emailData }: { 
      pedidoId: string; 
      emailData: any 
    }) => OrderServiceAdapter.sendOrderByEmail(pedidoId, emailData),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Pedido enviado por email')
      } else {
        toast.error(data.error || 'Erro ao enviar email')
      }
    },
    onError: (error) => {
      console.error('Erro ao enviar email:', error)
      toast.error('Erro inesperado ao enviar email')
    }
  })
}

export function useGroupBySupplierId() {
  return useMutation({
    mutationFn: (solicitacaoIds: string[]) => OrderServiceAdapter.groupBySupplierId(solicitacaoIds),
    onSuccess: (data) => {
      if (!data.success) {
        toast.error(data.error || 'Erro ao agrupar por fornecedor')
      }
    }
  })
}

// Hook personalizado para conversão de solicitações em pedidos
export function useOrderConverter() {
  const queryClient = useQueryClient()

  const approvedRequests = useApprovedRequests()
  const groupBySupplierId = useGroupBySupplierId()
  const createOrder = useCreateOrder()

  const convertToPurchaseOrders = async (solicitacaoIds: string[]) => {
    try {
      // Group by supplier
      const groupResult = await groupBySupplierId.mutateAsync(solicitacaoIds)
      
      if (groupResult.success && groupResult.data) {
        return groupResult.data
      } else {
        throw new Error('Falha ao agrupar solicitações')
      }
    } catch (error) {
      console.error('Erro na conversão:', error)
      toast.error('Erro ao processar conversão')
      throw error
    }
  }

  return {
    approvedRequests,
    convertToPurchaseOrders,
    createOrder,
    isLoading: approvedRequests.isLoading || groupBySupplierId.isPending,
    error: approvedRequests.error
  }
}

// Hook para controle de status personalizado
export function useOrderStatusControl(pedidoId: string) {
  const updateStatus = useUpdateOrderStatus()
  const tracking = useOrderTracking({ pedido_id: pedidoId, atualizar_automaticamente: true })

  const availableStatusTransitions = (currentStatus: string) => {
    const transitions: Record<string, string[]> = {
      'rascunho': ['aguardando_envio', 'cancelado'],
      'aguardando_envio': ['enviado', 'cancelado'],
      'enviado': ['confirmado_fornecedor', 'cancelado'],
      'confirmado_fornecedor': ['em_producao', 'cancelado'],
      'em_producao': ['em_transito'],
      'em_transito': ['entrega_parcial', 'entregue'],
      'entrega_parcial': ['entregue'],
      'entregue': ['faturado'],
      'faturado': [],
      'cancelado': [],
      'devolvido': []
    }

    return transitions[currentStatus] || []
  }

  const canTransitionTo = (currentStatus: string, newStatus: string) => {
    return availableStatusTransitions(currentStatus).includes(newStatus)
  }

  return {
    updateStatus: updateStatus.mutate,
    tracking: tracking.data || [],
    isUpdating: updateStatus.isPending,
    availableStatusTransitions,
    canTransitionTo,
    refetchTracking: tracking.refetch
  }
}