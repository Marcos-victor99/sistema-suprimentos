/**
 * Cliente Temporal.io para Sistema de Compras
 * Configuração e funções para iniciar e gerenciar workflows
 */

import { Client, WorkflowHandle } from '@temporalio/client'
import type { 
  approvalWorkflow,
  fullSolicitationWorkflow 
} from './workflows'
import type { 
  ApprovalWorkflow, 
  ApprovalResult, 
  ApprovalDecision,
  PREDEFINED_WORKFLOWS
} from './types'

// Configuração do cliente Temporal
const temporalConfig = {
  // Em produção, configurar com endereço real do Temporal Server
  address: process.env.TEMPORAL_SERVER_URL || 'localhost:7233',
  // Namespace separado para ambiente
  namespace: process.env.TEMPORAL_NAMESPACE || 'suprimentos-dev',
  // Task queue para processamento
  taskQueue: 'suprimentos-workflow-queue'
}

let temporalClient: Client | null = null

/**
 * Inicializa o cliente Temporal
 */
export async function initializeTemporalClient(): Promise<Client> {
  if (temporalClient) {
    return temporalClient
  }
  
  try {
    console.log('🔗 Conectando ao Temporal Server...', temporalConfig)
    
    temporalClient = new Client({
      address: temporalConfig.address,
      namespace: temporalConfig.namespace,
      // Em produção, configurar TLS e autenticação
      tls: process.env.NODE_ENV === 'production' ? {} : false
    })
    
    console.log('✅ Cliente Temporal conectado com sucesso')
    return temporalClient
    
  } catch (error) {
    console.error('❌ Erro ao conectar com Temporal Server:', error)
    
    // Em desenvolvimento, usar modo mock se Temporal não estiver disponível
    if (process.env.NODE_ENV === 'development') {
      console.warn('⚠️ Temporal Server indisponível, usando modo mock')
      return createMockTemporalClient()
    }
    
    throw error
  }
}

/**
 * Inicia workflow de aprovação para uma solicitação
 */
export async function startApprovalWorkflow(
  solicitationId: string,
  workflowConfig?: ApprovalWorkflow
): Promise<WorkflowHandle<typeof approvalWorkflow>> {
  const client = await initializeTemporalClient()
  
  // Se não foi passado workflow, selecionar baseado na solicitação
  if (!workflowConfig) {
    workflowConfig = await selectWorkflowForSolicitation(solicitationId)
  }
  
  const workflowId = `approval-${solicitationId}-${Date.now()}`
  
  console.log(`🚀 Iniciando workflow de aprovação:`, {
    workflowId,
    solicitationId,
    workflowName: workflowConfig.name
  })
  
  try {
    const handle = await client.workflow.start(approvalWorkflow, {
      args: [solicitationId, workflowConfig],
      taskQueue: temporalConfig.taskQueue,
      workflowId,
      // Workflow pode executar por até 30 dias
      workflowExecutionTimeout: '30 days',
      // Task individual pode levar até 1 minuto
      workflowTaskTimeout: '1 minute',
      // Retry policy para falhas temporárias
      retryPolicy: {
        initialInterval: '10 seconds',
        backoffCoefficient: 2,
        maximumInterval: '5 minutes',
        maximumAttempts: 5
      }
    })
    
    console.log(`✅ Workflow iniciado com ID: ${workflowId}`)
    return handle
    
  } catch (error) {
    console.error(`❌ Erro ao iniciar workflow:`, error)
    throw error
  }
}

/**
 * Inicia workflow completo (aprovação + processamento)
 */
export async function startFullSolicitationWorkflow(
  solicitationId: string
): Promise<WorkflowHandle<typeof fullSolicitationWorkflow>> {
  const client = await initializeTemporalClient()
  const workflowId = `full-solicitation-${solicitationId}-${Date.now()}`
  
  console.log(`🚀 Iniciando workflow completo para solicitação ${solicitationId}`)
  
  try {
    const handle = await client.workflow.start(fullSolicitationWorkflow, {
      args: [solicitationId],
      taskQueue: temporalConfig.taskQueue,
      workflowId,
      workflowExecutionTimeout: '60 days', // Processo completo pode levar mais tempo
      workflowTaskTimeout: '1 minute'
    })
    
    console.log(`✅ Workflow completo iniciado com ID: ${workflowId}`)
    return handle
    
  } catch (error) {
    console.error(`❌ Erro ao iniciar workflow completo:`, error)
    throw error
  }
}

/**
 * Envia decisão de aprovação para workflow em andamento
 */
export async function sendApprovalDecision(
  workflowId: string,
  decision: ApprovalDecision
): Promise<void> {
  const client = await initializeTemporalClient()
  
  console.log(`📨 Enviando decisão de aprovação:`, { workflowId, decision })
  
  try {
    const handle = client.workflow.getHandle(workflowId)
    await handle.signal('approvalDecision', decision)
    
    console.log(`✅ Decisão enviada com sucesso`)
    
  } catch (error) {
    console.error(`❌ Erro ao enviar decisão:`, error)
    throw error
  }
}

/**
 * Cancela workflow em andamento
 */
export async function cancelWorkflow(
  workflowId: string,
  reason: string = 'Cancelado pelo usuário'
): Promise<void> {
  const client = await initializeTemporalClient()
  
  console.log(`🚫 Cancelando workflow ${workflowId}: ${reason}`)
  
  try {
    const handle = client.workflow.getHandle(workflowId)
    await handle.signal('cancelWorkflow', reason)
    
    console.log(`✅ Workflow cancelado com sucesso`)
    
  } catch (error) {
    console.error(`❌ Erro ao cancelar workflow:`, error)
    throw error
  }
}

/**
 * Consulta estado atual de um workflow
 */
export async function getWorkflowStatus(
  workflowId: string
): Promise<{
  status: string
  currentStep: number
  pendingApprovers: string[]
  isRunning: boolean
}> {
  const client = await initializeTemporalClient()
  
  try {
    const handle = client.workflow.getHandle(workflowId)
    
    const [status, currentStep, pendingApprovers] = await Promise.all([
      handle.query('getWorkflowStatus'),
      handle.query('getCurrentStep'),
      handle.query('getPendingApprovers')
    ])
    
    const description = await handle.describe()
    const isRunning = description.status.name === 'RUNNING'
    
    return {
      status,
      currentStep,
      pendingApprovers,
      isRunning
    }
    
  } catch (error) {
    console.error(`❌ Erro ao consultar status do workflow:`, error)
    throw error
  }
}

/**
 * Aguarda conclusão de um workflow
 */
export async function waitForWorkflowCompletion(
  workflowId: string,
  timeoutMs: number = 30000 // 30 segundos
): Promise<ApprovalResult> {
  const client = await initializeTemporalClient()
  
  try {
    const handle = client.workflow.getHandle(workflowId)
    
    // Aguardar conclusão com timeout
    const result = await Promise.race([
      handle.result(),
      new Promise<ApprovalResult>((_, reject) => {
        setTimeout(() => reject(new Error('Timeout waiting for workflow')), timeoutMs)
      })
    ])
    
    console.log(`✅ Workflow concluído:`, result)
    return result
    
  } catch (error) {
    console.error(`❌ Erro ao aguardar workflow:`, error)
    throw error
  }
}

/**
 * Lista workflows em execução
 */
export async function listRunningWorkflows(
  solicitationId?: string
): Promise<Array<{
  workflowId: string
  solicitationId?: string
  status: string
  startTime: Date
}>> {
  const client = await initializeTemporalClient()
  
  try {
    // Query para workflows em execução
    const query = solicitationId 
      ? `WorkflowId STARTS_WITH "approval-${solicitationId}"` 
      : 'WorkflowType = "approvalWorkflow"'
    
    const workflows = client.workflow.list({
      query
    })
    
    const results = []
    for await (const workflow of workflows) {
      if (workflow.status.name === 'RUNNING') {
        results.push({
          workflowId: workflow.workflowId,
          solicitationId: extractSolicitationIdFromWorkflowId(workflow.workflowId),
          status: workflow.status.name,
          startTime: workflow.startTime
        })
      }
    }
    
    return results
    
  } catch (error) {
    console.error(`❌ Erro ao listar workflows:`, error)
    return []
  }
}

// Funções auxiliares

/**
 * Seleciona workflow apropriado baseado na solicitação
 */
async function selectWorkflowForSolicitation(
  solicitationId: string
): Promise<ApprovalWorkflow> {
  try {
    // TODO: Implementar lógica de seleção baseada em:
    // - Valor da solicitação
    // - Categoria
    // - Centro de custo
    // - Prioridade
    
    // Por enquanto, usar workflow padrão baseado no valor
    const { PREDEFINED_WORKFLOWS } = await import('./types')
    
    // Simular busca de dados da solicitação
    // Em produção, buscar do banco de dados
    const valorSolicitacao = 10000 // Exemplo
    
    if (valorSolicitacao <= 5000) {
      return PREDEFINED_WORKFLOWS.find(w => w.id === 'workflow_small_purchases')!
    } else if (valorSolicitacao <= 25000) {
      return PREDEFINED_WORKFLOWS.find(w => w.id === 'workflow_medium_purchases')!
    } else {
      return PREDEFINED_WORKFLOWS.find(w => w.id === 'workflow_large_purchases')!
    }
    
  } catch (error) {
    console.error('Erro ao selecionar workflow, usando padrão:', error)
    const { PREDEFINED_WORKFLOWS } = await import('./types')
    return PREDEFINED_WORKFLOWS[0]
  }
}

function extractSolicitationIdFromWorkflowId(workflowId: string): string | undefined {
  const match = workflowId.match(/approval-([^-]+)-/)
  return match ? match[1] : undefined
}

/**
 * Cliente mock para desenvolvimento quando Temporal não está disponível
 */
function createMockTemporalClient(): any {
  console.warn('🔧 Usando cliente Temporal MOCK para desenvolvimento')
  
  return {
    workflow: {
      start: async (workflowFn: any, options: any) => {
        console.log('MOCK: Workflow iniciado', options)
        return {
          workflowId: options.workflowId,
          signal: async (signalName: string, data: any) => {
            console.log('MOCK: Signal enviado', { signalName, data })
          },
          query: async (queryName: string) => {
            console.log('MOCK: Query executada', queryName)
            return 'mock-result'
          },
          result: async () => {
            console.log('MOCK: Workflow concluído')
            return { result: 'approved', completedSteps: 1, totalSteps: 1 }
          },
          describe: async () => ({
            status: { name: 'RUNNING' }
          })
        }
      },
      getHandle: (workflowId: string) => {
        console.log('MOCK: Handle obtido para', workflowId)
        return {
          signal: async (signalName: string, data: any) => {
            console.log('MOCK: Signal enviado', { signalName, data })
          },
          query: async (queryName: string) => {
            console.log('MOCK: Query executada', queryName)
            return queryName === 'getCurrentStep' ? 1 : 'mock-result'
          },
          result: async () => ({ result: 'approved' }),
          describe: async () => ({ status: { name: 'RUNNING' } })
        }
      },
      list: function* () {
        console.log('MOCK: Listando workflows')
        yield {
          workflowId: 'mock-workflow-123',
          status: { name: 'RUNNING' },
          startTime: new Date()
        }
      }
    }
  }
}

/**
 * Service class para facilitar uso
 */
export class TemporalWorkflowService {
  private static instance: TemporalWorkflowService
  
  static getInstance(): TemporalWorkflowService {
    if (!TemporalWorkflowService.instance) {
      TemporalWorkflowService.instance = new TemporalWorkflowService()
    }
    return TemporalWorkflowService.instance
  }
  
  async startApproval(solicitationId: string, workflowConfig?: ApprovalWorkflow) {
    return startApprovalWorkflow(solicitationId, workflowConfig)
  }
  
  async sendDecision(workflowId: string, decision: ApprovalDecision) {
    return sendApprovalDecision(workflowId, decision)
  }
  
  async getStatus(workflowId: string) {
    return getWorkflowStatus(workflowId)
  }
  
  async cancel(workflowId: string, reason?: string) {
    return cancelWorkflow(workflowId, reason)
  }
  
  async waitForResult(workflowId: string, timeout?: number) {
    return waitForWorkflowCompletion(workflowId, timeout)
  }
  
  async listRunning(solicitationId?: string) {
    return listRunningWorkflows(solicitationId)
  }
}

export default TemporalWorkflowService