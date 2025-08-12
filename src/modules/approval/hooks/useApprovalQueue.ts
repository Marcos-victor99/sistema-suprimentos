/**
 * Hook para gerenciamento da fila de aprovações
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ApprovalServiceAdapter } from '@/lib/database/ServiceAdapter'
import type { 
  UseApprovalQueueParams,
  AprovacaoResumo,
  FormularioAprovacao,
  AcaoLoteAprovacao
} from '../types'
import { toast } from 'sonner'

export function useApprovalQueue(params: UseApprovalQueueParams = {}) {
  return useQuery({
    queryKey: ['approval-queue', params],
    queryFn: () => ApprovalServiceAdapter.getApprovalQueue(params),
    select: (data) => data.data,
    refetchInterval: 30000, // Refetch every 30 seconds
    staleTime: 10000, // Consider data stale after 10 seconds
  })
}

export function useApprovalDashboard() {
  return useQuery({
    queryKey: ['approval-dashboard'],
    queryFn: () => ApprovalServiceAdapter.getDashboardData(),
    select: (data) => data.data,
    refetchInterval: 60000, // Refetch every minute
    staleTime: 30000,
  })
}

export function useApproveRequest() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ solicitacaoId, form }: { solicitacaoId: string; form: FormularioAprovacao }) =>
      ApprovalServiceAdapter.approveRequest(solicitacaoId, form),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Solicitação aprovada com sucesso')
        // Invalidate and refetch approval queue
        queryClient.invalidateQueries({ queryKey: ['approval-queue'] })
        queryClient.invalidateQueries({ queryKey: ['approval-dashboard'] })
      } else {
        toast.error(data.error || 'Erro ao aprovar solicitação')
      }
    },
    onError: (error) => {
      console.error('Erro na aprovação:', error)
      toast.error('Erro inesperado ao aprovar solicitação')
    }
  })
}

export function useRejectRequest() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ solicitacaoId, form }: { solicitacaoId: string; form: FormularioAprovacao }) =>
      ApprovalServiceAdapter.rejectRequest(solicitacaoId, form),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Solicitação rejeitada')
        queryClient.invalidateQueries({ queryKey: ['approval-queue'] })
        queryClient.invalidateQueries({ queryKey: ['approval-dashboard'] })
      } else {
        toast.error(data.error || 'Erro ao rejeitar solicitação')
      }
    },
    onError: (error) => {
      console.error('Erro na rejeição:', error)
      toast.error('Erro inesperado ao rejeitar solicitação')
    }
  })
}

export function useRequestMoreInfo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ solicitacaoId, form }: { solicitacaoId: string; form: FormularioAprovacao }) =>
      ApprovalServiceAdapter.requestMoreInfo(solicitacaoId, form),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Informações solicitadas ao solicitante')
        queryClient.invalidateQueries({ queryKey: ['approval-queue'] })
        queryClient.invalidateQueries({ queryKey: ['approval-dashboard'] })
      } else {
        toast.error(data.error || 'Erro ao solicitar informações')
      }
    }
  })
}

export function useBulkApprovalActions() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (acao: AcaoLoteAprovacao) => ApprovalServiceAdapter.bulkAction(acao),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Operação em lote concluída')
        queryClient.invalidateQueries({ queryKey: ['approval-queue'] })
        queryClient.invalidateQueries({ queryKey: ['approval-dashboard'] })
      } else {
        toast.error(data.error || 'Erro na operação em lote')
      }
    },
    onError: (error) => {
      console.error('Erro na operação em lote:', error)
      toast.error('Erro inesperado na operação em lote')
    }
  })
}

export function useWorkflowTimeline(solicitacaoId: string) {
  return useQuery({
    queryKey: ['workflow-timeline', solicitacaoId],
    queryFn: () => ApprovalServiceAdapter.getWorkflowTimeline(solicitacaoId),
    select: (data) => data.data,
    enabled: !!solicitacaoId,
  })
}

export function useApprovalNotifications(userId: string) {
  return useQuery({
    queryKey: ['approval-notifications', userId],
    queryFn: () => ApprovalServiceAdapter.getNotifications(userId),
    select: (data) => data.data,
    enabled: !!userId,
    refetchInterval: 30000, // Check for new notifications every 30 seconds
  })
}

export function useApproverMetrics(approverId: string, periodo: { inicio: string; fim: string }) {
  return useQuery({
    queryKey: ['approver-metrics', approverId, periodo],
    queryFn: () => ApprovalServiceAdapter.getApproverMetrics(approverId, periodo),
    select: (data) => data.data,
    enabled: !!approverId && !!periodo.inicio && !!periodo.fim,
  })
}