/**
 * React Hook para integração com Temporal.io
 * Facilita o uso de workflows em componentes React
 */

import { useState, useEffect, useCallback } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { 
  temporalService,
  startApprovalWorkflow,
  sendApprovalDecision,
  getWorkflowStatus,
  cancelWorkflow,
  waitForWorkflowCompletion,
  listRunningWorkflows
} from '@/shared/lib/temporal'

import type { 
  ApprovalWorkflow, 
  ApprovalDecision, 
  ApprovalResult 
} from '@/shared/lib/temporal'

interface UseTemporalWorkflowOptions {
  solicitationId?: string
  autoRefresh?: boolean
  onSuccess?: (result: ApprovalResult) => void
  onError?: (error: Error) => void
}

interface WorkflowState {
  workflowId: string | null
  status: string
  currentStep: number
  pendingApprovers: string[]
  isRunning: boolean
}

/**
 * Hook principal para gerenciar workflows Temporal
 */
export function useTemporalWorkflow(options: UseTemporalWorkflowOptions = {}) {
  const { 
    solicitationId, 
    autoRefresh = true, 
    onSuccess, 
    onError 
  } = options
  
  const queryClient = useQueryClient()
  const [workflowState, setWorkflowState] = useState<WorkflowState>({
    workflowId: null,
    status: 'idle',
    currentStep: 0,
    pendingApprovers: [],
    isRunning: false
  })

  // Query para listar workflows em execução
  const { 
    data: runningWorkflows, 
    isLoading: loadingWorkflows,
    refetch: refetchWorkflows 
  } = useQuery({
    queryKey: ['temporal-workflows', 'running', solicitationId],
    queryFn: () => listRunningWorkflows(solicitationId),
    enabled: !!solicitationId && autoRefresh,
    refetchInterval: autoRefresh ? 30000 : false, // 30 segundos
    onError: (error) => {
      console.error('Erro ao buscar workflows:', error)
      onError?.(error as Error)
    }
  })

  // Query para status de workflow específico
  const { 
    data: workflowStatus, 
    isLoading: loadingStatus,
    refetch: refetchStatus 
  } = useQuery({
    queryKey: ['temporal-workflow', 'status', workflowState.workflowId],
    queryFn: () => getWorkflowStatus(workflowState.workflowId!),
    enabled: !!workflowState.workflowId && autoRefresh,
    refetchInterval: autoRefresh ? 10000 : false, // 10 segundos
    onSuccess: (data) => {
      setWorkflowState(prev => ({
        ...prev,
        ...data
      }))
    },
    onError: (error) => {
      console.error('Erro ao buscar status do workflow:', error)
      onError?.(error as Error)
    }
  })

  // Mutation para iniciar workflow
  const startWorkflowMutation = useMutation({
    mutationFn: async ({ 
      solicitationId, 
      workflowConfig 
    }: { 
      solicitationId: string
      workflowConfig?: ApprovalWorkflow 
    }) => {
      const handle = await startApprovalWorkflow(solicitationId, workflowConfig)
      return handle
    },
    onSuccess: (handle) => {
      setWorkflowState(prev => ({
        ...prev,
        workflowId: handle.workflowId,
        status: 'running',
        isRunning: true
      }))
      
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: ['temporal-workflows'] })
      
      toast.success('Workflow de aprovação iniciado!', {
        description: `ID: ${handle.workflowId}`
      })
      
      console.log('✅ Workflow iniciado:', handle.workflowId)
    },
    onError: (error) => {
      console.error('❌ Erro ao iniciar workflow:', error)
      toast.error('Erro ao iniciar workflow de aprovação')
      onError?.(error as Error)
    }
  })

  // Mutation para enviar decisão de aprovação
  const sendDecisionMutation = useMutation({
    mutationFn: async ({ 
      workflowId, 
      decision 
    }: { 
      workflowId: string
      decision: ApprovalDecision 
    }) => {
      await sendApprovalDecision(workflowId, decision)
      return decision
    },
    onSuccess: (decision) => {
      // Atualizar estado local
      queryClient.invalidateQueries({ 
        queryKey: ['temporal-workflow', 'status', workflowState.workflowId] 
      })
      
      const actionText = {
        approved: 'aprovada',
        rejected: 'rejeitada',
        more_info: 'solicitadas mais informações'
      }[decision.decision]
      
      toast.success(`Solicitação ${actionText}!`)
      
      console.log('✅ Decisão enviada:', decision)
    },
    onError: (error) => {
      console.error('❌ Erro ao enviar decisão:', error)
      toast.error('Erro ao processar decisão')
      onError?.(error as Error)
    }
  })

  // Mutation para cancelar workflow
  const cancelWorkflowMutation = useMutation({
    mutationFn: async ({ 
      workflowId, 
      reason 
    }: { 
      workflowId: string
      reason?: string 
    }) => {
      await cancelWorkflow(workflowId, reason)
    },
    onSuccess: () => {
      setWorkflowState(prev => ({
        ...prev,
        status: 'cancelled',
        isRunning: false
      }))
      
      queryClient.invalidateQueries({ queryKey: ['temporal-workflows'] })
      
      toast.success('Workflow cancelado')
      console.log('✅ Workflow cancelado')
    },
    onError: (error) => {
      console.error('❌ Erro ao cancelar workflow:', error)
      toast.error('Erro ao cancelar workflow')
      onError?.(error as Error)
    }
  })

  // Mutation para aguardar resultado
  const waitForResultMutation = useMutation({
    mutationFn: async ({ 
      workflowId, 
      timeout 
    }: { 
      workflowId: string
      timeout?: number 
    }) => {
      return waitForWorkflowCompletion(workflowId, timeout)
    },
    onSuccess: (result) => {
      setWorkflowState(prev => ({
        ...prev,
        status: 'completed',
        isRunning: false
      }))
      
      onSuccess?.(result)
      
      const resultText = result.result === 'approved' 
        ? 'aprovada' 
        : 'rejeitada'
      
      toast.success(`Solicitação ${resultText}!`, {
        description: `${result.completedSteps}/${result.totalSteps} etapas concluídas`
      })
      
      console.log('✅ Workflow concluído:', result)
    },
    onError: (error) => {
      console.error('❌ Erro ao aguardar resultado:', error)
      onError?.(error as Error)
    }
  })

  // Funções de conveniência
  const startWorkflow = useCallback((
    solicitationId: string, 
    workflowConfig?: ApprovalWorkflow
  ) => {
    startWorkflowMutation.mutate({ solicitationId, workflowConfig })
  }, [startWorkflowMutation])

  const sendDecision = useCallback((decision: ApprovalDecision) => {
    if (!workflowState.workflowId) {
      toast.error('Nenhum workflow ativo encontrado')
      return
    }
    
    sendDecisionMutation.mutate({ 
      workflowId: workflowState.workflowId, 
      decision 
    })
  }, [workflowState.workflowId, sendDecisionMutation])

  const cancelCurrentWorkflow = useCallback((reason?: string) => {
    if (!workflowState.workflowId) {
      toast.error('Nenhum workflow ativo encontrado')
      return
    }
    
    cancelWorkflowMutation.mutate({ 
      workflowId: workflowState.workflowId, 
      reason 
    })
  }, [workflowState.workflowId, cancelWorkflowMutation])

  const waitForResult = useCallback((timeout?: number) => {
    if (!workflowState.workflowId) {
      toast.error('Nenhum workflow ativo encontrado')
      return
    }
    
    waitForResultMutation.mutate({ 
      workflowId: workflowState.workflowId, 
      timeout 
    })
  }, [workflowState.workflowId, waitForResultMutation])

  const refreshWorkflows = useCallback(() => {
    refetchWorkflows()
    if (workflowState.workflowId) {
      refetchStatus()
    }
  }, [refetchWorkflows, refetchStatus, workflowState.workflowId])

  // Atualizar workflowId baseado nos workflows em execução
  useEffect(() => {
    if (runningWorkflows && runningWorkflows.length > 0 && !workflowState.workflowId) {
      const latestWorkflow = runningWorkflows[0]
      setWorkflowState(prev => ({
        ...prev,
        workflowId: latestWorkflow.workflowId,
        status: latestWorkflow.status,
        isRunning: true
      }))
    }
  }, [runningWorkflows, workflowState.workflowId])

  return {
    // Estado
    workflowState,
    runningWorkflows: runningWorkflows || [],
    workflowStatus,
    
    // Loading states
    isLoading: loadingWorkflows || loadingStatus,
    isStartingWorkflow: startWorkflowMutation.isPending,
    isSendingDecision: sendDecisionMutation.isPending,
    isCancelling: cancelWorkflowMutation.isPending,
    isWaitingResult: waitForResultMutation.isPending,
    
    // Actions
    startWorkflow,
    sendDecision,
    cancelCurrentWorkflow,
    waitForResult,
    refreshWorkflows,
    
    // Raw mutations (for advanced usage)
    startWorkflowMutation,
    sendDecisionMutation,
    cancelWorkflowMutation,
    waitForResultMutation
  }
}

/**
 * Hook simplificado para iniciar workflow
 */
export function useStartWorkflow() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: startApprovalWorkflow,
    onSuccess: (handle) => {
      queryClient.invalidateQueries({ queryKey: ['temporal-workflows'] })
      toast.success('Workflow iniciado!', {
        description: `ID: ${handle.workflowId}`
      })
    },
    onError: (error) => {
      console.error('Erro ao iniciar workflow:', error)
      toast.error('Erro ao iniciar workflow')
    }
  })
}

/**
 * Hook para enviar decisões de aprovação
 */
export function useSendApprovalDecision() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ workflowId, decision }: {
      workflowId: string
      decision: ApprovalDecision
    }) => sendApprovalDecision(workflowId, decision),
    onSuccess: (_, { decision }) => {
      queryClient.invalidateQueries({ queryKey: ['temporal-workflow'] })
      
      const actionText = {
        approved: 'aprovada',
        rejected: 'rejeitada', 
        more_info: 'solicitadas mais informações'
      }[decision.decision]
      
      toast.success(`Solicitação ${actionText}!`)
    },
    onError: (error) => {
      console.error('Erro ao enviar decisão:', error)
      toast.error('Erro ao processar decisão')
    }
  })
}

/**
 * Hook para listar workflows em execução
 */
export function useRunningWorkflows(solicitationId?: string) {
  return useQuery({
    queryKey: ['temporal-workflows', 'running', solicitationId],
    queryFn: () => listRunningWorkflows(solicitationId),
    refetchInterval: 30000, // 30 segundos
    onError: (error) => {
      console.error('Erro ao buscar workflows:', error)
    }
  })
}

export default useTemporalWorkflow