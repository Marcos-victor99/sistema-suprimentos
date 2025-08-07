/**
 * Temporal.io Integration for Sistema de Compras
 * Main export file for workflow engine functionality
 */

// Types
export type {
  ApprovalWorkflow,
  WorkflowConditions,
  ApprovalStep,
  ApproverConfig,
  EscalationAction,
  WorkflowSettings,
  ApprovalDecision,
  ApprovalResult,
  NotificationData,
  Approver,
  WorkflowExecution,
  PendingApproval,
  WorkflowSignals,
  WorkflowActivities
} from './types'

export {
  PREDEFINED_WORKFLOWS
} from './types'

// Workflows
export {
  approvalWorkflow,
  fullSolicitationWorkflow
} from './workflows'

// Activities
export { activities } from './activities'

// Client functions
export {
  initializeTemporalClient,
  startApprovalWorkflow,
  startFullSolicitationWorkflow,
  sendApprovalDecision,
  cancelWorkflow,
  getWorkflowStatus,
  waitForWorkflowCompletion,
  listRunningWorkflows,
  TemporalWorkflowService
} from './client'

// Convenience exports
export { default as TemporalService } from './client'

// Re-export default service instance
export const temporalService = TemporalWorkflowService.getInstance()

/**
 * Utility functions for workflow management
 */

/**
 * Checks if Temporal.io is available and configured
 */
export function isTemporalAvailable(): boolean {
  const hasUrl = !!process.env.TEMPORAL_SERVER_URL
  const isDev = process.env.NODE_ENV === 'development'
  
  // Em desenvolvimento, consideramos disponível mesmo sem configuração
  // (usará modo mock)
  return hasUrl || isDev
}

/**
 * Gets Temporal configuration
 */
export function getTemporalConfig() {
  return {
    serverUrl: process.env.TEMPORAL_SERVER_URL || 'localhost:7233',
    namespace: process.env.TEMPORAL_NAMESPACE || 'suprimentos-dev',
    taskQueue: 'suprimentos-workflow-queue',
    isProduction: process.env.NODE_ENV === 'production',
    isDevelopment: process.env.NODE_ENV === 'development'
  }
}

/**
 * Logs current Temporal status
 */
export function logTemporalStatus() {
  const config = getTemporalConfig()
  const available = isTemporalAvailable()
  
  console.log('🔧 Temporal.io Status:', {
    available,
    config,
    timestamp: new Date().toISOString()
  })
  
  if (!available && config.isProduction) {
    console.warn('⚠️ Temporal.io não está disponível em produção!')
  }
}

/**
 * Initializes Temporal integration
 * Call this during app startup
 */
export async function initializeTemporalIntegration() {
  try {
    logTemporalStatus()
    
    if (isTemporalAvailable()) {
      await initializeTemporalClient()
      console.log('✅ Temporal.io integration initialized successfully')
    } else {
      console.warn('⚠️ Temporal.io integration skipped (not available)')
    }
  } catch (error) {
    console.error('❌ Failed to initialize Temporal.io integration:', error)
    throw error
  }
}