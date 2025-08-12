/**
 * Temporal.io Workflows para Sistema de Compras
 * Definição de workflows para aprovação e processamento de solicitações
 */

import { 
  proxyActivities, 
  sleep, 
  defineSignal, 
  defineQuery,
  setHandler,
  condition
} from '@temporalio/workflow'
import type {
  ApprovalWorkflow,
  ApprovalDecision,
  ApprovalResult,
  WorkflowActivities,
  NotificationData,
  Approver
} from './types'

// Configuração das atividades com timeouts
const activities = proxyActivities<WorkflowActivities>({
  startToCloseTimeout: '5 minutes',
  heartbeatTimeout: '30 seconds',
  retryPolicy: {
    initialInterval: '1 second',
    backoffCoefficient: 2,
    maximumInterval: '1 minute',
    maximumAttempts: 3
  }
})

// Signals para comunicação externa
export const approvalDecisionSignal = defineSignal<[ApprovalDecision]>('approvalDecision')
export const additionalInfoSignal = defineSignal<[Record<string, unknown>]>('additionalInfo')
export const cancelWorkflowSignal = defineSignal<[string]>('cancelWorkflow')

// Queries para consultar estado do workflow
export const getCurrentStepQuery = defineQuery<number>('getCurrentStep')
export const getWorkflowStatusQuery = defineQuery<string>('getWorkflowStatus')
export const getPendingApproversQuery = defineQuery<string[]>('getPendingApprovers')

/**
 * Workflow principal de aprovação de solicitações
 */
export async function approvalWorkflow(
  solicitationId: string,
  workflowConfig: ApprovalWorkflow
): Promise<ApprovalResult> {
  // Estado do workflow
  let currentStep = 0
  let workflowStatus = 'initializing'
  let pendingApprovers: string[] = []
  let cancelRequested = false
  let cancelReason = ''
  
  // Configurar handlers dos signals
  setHandler(approvalDecisionSignal, (decision: ApprovalDecision) => {
    console.log(`🎯 Decisão recebida para step ${currentStep}:`, decision)
  })
  
  setHandler(additionalInfoSignal, (info: Record<string, unknown>) => {
    console.log('📄 Informações adicionais recebidas:', info)
  })
  
  setHandler(cancelWorkflowSignal, (reason: string) => {
    console.log('🚫 Cancelamento solicitado:', reason)
    cancelRequested = true
    cancelReason = reason
  })
  
  // Configurar handlers das queries
  setHandler(getCurrentStepQuery, () => currentStep)
  setHandler(getWorkflowStatusQuery, () => workflowStatus)
  setHandler(getPendingApproversQuery, () => pendingApprovers)
  
  try {
    console.log(`🚀 Iniciando workflow de aprovação para solicitação ${solicitationId}`)
    workflowStatus = 'running'
    
    // Validar solicitação antes de iniciar
    const isValid = await activities.validateSolicitation(solicitationId)
    if (!isValid) {
      await activities.updateSolicitationStatus(solicitationId, 'validacao_reprovada')
      return {
        result: 'rejected',
        reason: 'Solicitação inválida',
        completedSteps: 0,
        totalSteps: workflowConfig.steps.length
      }
    }
    
    await activities.updateSolicitationStatus(solicitationId, 'aprovacao_iniciada')
    
    // Processar cada step do workflow
    for (const step of workflowConfig.steps) {
      if (cancelRequested) {
        await activities.updateSolicitationStatus(solicitationId, 'cancelado')
        return {
          result: 'rejected',
          reason: `Workflow cancelado: ${cancelReason}`,
          completedSteps: currentStep,
          totalSteps: workflowConfig.steps.length
        }
      }
      
      currentStep = step.stepNumber
      workflowStatus = `step_${step.stepNumber}_processing`
      
      console.log(`📋 Processando step ${step.stepNumber}: ${step.name}`)
      
      // Atualizar status da solicitação
      await activities.updateSolicitationStatus(
        solicitationId, 
        `aprovacao_step_${step.stepNumber}`
      )
      
      // Obter lista de aprovadores para este passo
      const approvers = await activities.getApprovers(step, solicitationId)
      pendingApprovers = approvers.map(a => a.id)
      
      if (approvers.length === 0) {
        console.warn(`⚠️ Nenhum aprovador encontrado para step ${step.stepNumber}`)
        continue
      }
      
      console.log(`👥 Encontrados ${approvers.length} aprovadores para step ${step.stepNumber}`)
      
      // Enviar notificações
      for (const approver of approvers) {
        const notificationData: NotificationData = {
          type: 'approval_required',
          solicitationId,
          stepNumber: step.stepNumber,
          priority: workflowConfig.settings.autoApproveThreshold && 
                   step.stepNumber === 1 ? 'normal' : 'high',
          metadata: {
            stepName: step.name,
            approverName: approver.name,
            timeoutHours: step.timeoutHours || 48
          }
        }
        
        await activities.sendNotification(approver.id, notificationData)
      }
      
      workflowStatus = `step_${step.stepNumber}_waiting`
      
      // Aguardar aprovação ou timeout
      const stepResult = await processStepApproval(
        solicitationId, 
        step, 
        approvers
      )
      
      console.log(`📊 Resultado do step ${step.stepNumber}:`, stepResult)
      
      // Registrar resultado do passo
      await activities.recordApprovalStep(
        solicitationId, 
        step.stepNumber, 
        stepResult.decision
      )
      
      // Processar resultado
      if (stepResult.decision === 'rejected') {
        await activities.updateSolicitationStatus(solicitationId, 'pedido_reprovado')
        return {
          result: 'rejected',
          reason: stepResult.comments || 'Rejeitado na aprovação',
          completedSteps: step.stepNumber,
          totalSteps: workflowConfig.steps.length,
          finalApprover: stepResult.approver
        }
      }
      
      if (stepResult.decision === 'more_info') {
        workflowStatus = 'waiting_additional_info'
        await activities.updateSolicitationStatus(
          solicitationId, 
          'mais_informacoes_necessarias'
        )
        
        // Aguardar informações adicionais
        await condition(() => false) // Aguardar signal de informações adicionais
        
        // Quando informações forem fornecidas, reprocessar o step
        continue
      }
      
      pendingApprovers = []
    }
    
    // Todos os passos foram aprovados
    workflowStatus = 'completed'
    await activities.updateSolicitationStatus(solicitationId, 'pedido_aprovado')
    
    console.log(`✅ Workflow concluído com sucesso para solicitação ${solicitationId}`)
    
    return {
      result: 'approved',
      completedSteps: workflowConfig.steps.length,
      totalSteps: workflowConfig.steps.length
    }
    
  } catch (error) {
    console.error(`❌ Erro no workflow:`, error)
    workflowStatus = 'error'
    await activities.updateSolicitationStatus(solicitationId, 'erro_processamento')
    
    return {
      result: 'rejected',
      reason: `Erro interno: ${error}`,
      completedSteps: currentStep,
      totalSteps: workflowConfig.steps.length
    }
  }
}

/**
 * Processa a aprovação de um step específico
 */
async function processStepApproval(
  solicitationId: string,
  step: ApprovalWorkflow['steps'][0],
  approvers: Approver[]
): Promise<ApprovalDecision> {
  const approvalPromises: Promise<ApprovalDecision>[] = []
  
  // Se requer todos os aprovadores
  if (step.requireAllApprovers) {
    const decisions: ApprovalDecision[] = []
    
    for (const approver of approvers) {
      const decision = await waitForApprovalDecision(solicitationId, step.stepNumber)
      decisions.push(decision)
      
      // Se qualquer um rejeitar, rejeitar imediatamente
      if (decision.decision === 'rejected') {
        return decision
      }
    }
    
    // Todos aprovaram
    return {
      decision: 'approved',
      approver: decisions.map(d => d.approver).join(', '),
      timestamp: new Date()
    }
  } else {
    // Qualquer aprovador pode aprovar
    const timeoutPromise = createTimeoutPromise(step)
    const approvalPromise = waitForApprovalDecision(solicitationId, step.stepNumber)
    
    return Promise.race([approvalPromise, timeoutPromise])
  }
}

/**
 * Aguarda uma decisão de aprovação via signal
 */
async function waitForApprovalDecision(
  solicitationId: string,
  stepNumber: number
): Promise<ApprovalDecision> {
  return new Promise((resolve) => {
    setHandler(approvalDecisionSignal, (decision: ApprovalDecision) => {
      // Verificar se a decisão é para este step
      if (decision.approver && decision.decision) {
        resolve(decision)
      }
    })
  })
}

/**
 * Cria promise de timeout para um step
 */
async function createTimeoutPromise(
  step: ApprovalWorkflow['steps'][0]
): Promise<ApprovalDecision> {
  const timeoutHours = step.timeoutHours || 48
  await sleep(`${timeoutHours} hours`)
  
  // Processar escalation se configurado
  if (step.escalationAction) {
    switch (step.escalationAction.type) {
      case 'auto_approve':
        return {
          decision: 'approved',
          approver: 'system_auto_escalation',
          comments: 'Aprovado automaticamente por timeout',
          timestamp: new Date()
        }
      
      case 'escalate':
        // TODO: Implementar lógica de escalation
        break
      
      case 'notify_skip':
        // TODO: Notificar e pular
        break
    }
  }
  
  // Timeout padrão = rejeição
  return {
    decision: 'rejected',
    approver: 'system_timeout',
    comments: `Timeout após ${timeoutHours} horas`,
    timestamp: new Date()
  }
}

/**
 * Workflow para processamento completo de uma solicitação
 * Inclui aprovação + execução do pedido
 */
export async function fullSolicitationWorkflow(
  solicitationId: string
): Promise<ApprovalResult> {
  // Primeiro executar workflow de aprovação
  const workflowConfig = await selectWorkflowForSolicitation(solicitationId)
  const approvalResult = await approvalWorkflow(solicitationId, workflowConfig)
  
  if (approvalResult.result !== 'approved') {
    return approvalResult
  }
  
  // Se aprovado, executar próximas etapas
  await activities.updateSolicitationStatus(solicitationId, 'cotacao')
  
  // TODO: Implementar próximas etapas (cotação, homologação, etc.)
  
  return approvalResult
}

/**
 * Seleciona o workflow apropriado baseado na solicitação
 */
async function selectWorkflowForSolicitation(
  solicitationId: string
): Promise<ApprovalWorkflow> {
  // TODO: Implementar lógica de seleção baseada em valor, categoria, etc.
  // Por enquanto, retornar workflow padrão
  const { PREDEFINED_WORKFLOWS } = await import('./types')
  return PREDEFINED_WORKFLOWS[0] // Workflow pequenas compras
}