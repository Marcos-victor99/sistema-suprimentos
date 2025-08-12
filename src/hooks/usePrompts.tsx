// Hook para Sistema de Prompts Inteligente
// Arquivo: src/hooks/usePrompts.tsx

import React, { useMemo, useCallback } from 'react'
import { createPromptSystem, type PromptSystem, type UserRole } from '@/lib/prompts/prompt-system'
import { useAuth } from '@/providers/auth/AuthProvider'

interface UsePromptsConfig {
  userRole?: UserRole
  module?: string
  debug?: boolean
}

interface PromptModalProps {
  title: string
  message: string
  solution?: string
  technical?: string
  icon?: string
  onConfirm?: () => void
  onCancel?: () => void
  type?: 'info' | 'warning' | 'error' | 'success' | 'confirm'
}

/**
 * Hook principal para usar sistema de prompts
 * Integra com contexto de auth para personalizações automáticas
 */
export function usePrompts(config?: UsePromptsConfig) {
  const { user } = useAuth()
  
  // Configurar sistema de prompts baseado no usuário logado
  const promptSystem = useMemo(() => {
    const userRole = config?.userRole || user?.papel || 'solicitante'
    const module = config?.module || 'General'
    const debug = config?.debug || import.meta.env.NODE_ENV === 'development'
    
    return createPromptSystem({ userRole, module, debug })
  }, [config, user])

  // Função para mostrar toast de sucesso
  const showSuccess = useCallback((message: string, contextual?: boolean) => {
    if (contextual && user?.papel) {
      const contextualMessage = promptSystem.success.contextual[user.papel]
      // Aqui você integraria com sua lib de toast (ex: react-hot-toast, sonner)
      console.log('✅ SUCCESS:', contextualMessage || message)
    } else {
      console.log('✅ SUCCESS:', message)
    }
  }, [promptSystem, user])

  // Função para mostrar toast de erro
  const showError = useCallback((error: string, showSolution = true) => {
    const errorDetails = promptSystem.auth.getErrorMessage(error)
    
    console.error('❌ ERROR:', {
      title: errorDetails.title,
      message: errorDetails.message,
      solution: showSolution ? errorDetails.solution : undefined,
      technical: errorDetails.technical
    })
    
    // Integração com sistema de toast
    // toast.error(errorDetails.message)
  }, [promptSystem])

  // Função para mostrar loading contextualizado
  const showLoading = useCallback((type: 'generic' | 'saving' | 'searching' = 'generic') => {
    if (!user?.papel) return 'Carregando...'
    
    const message = promptSystem.loading[type][user.papel] || 'Carregando...'
    console.log('⏳ LOADING:', message)
    return message
  }, [promptSystem, user])

  // Função para confirmação com modal
  const showConfirm = useCallback(async (
    type: 'delete' | 'save' | 'cancel',
    itemType?: string,
    itemName?: string
  ): Promise<boolean> => {
    let confirmData
    
    switch (type) {
      case 'delete':
        confirmData = promptSystem.confirm.delete(itemType || 'item', itemName || 'sem nome')
        break
      case 'save':
        confirmData = promptSystem.confirm.save(itemType || 'dados')
        break
      case 'cancel':
        confirmData = promptSystem.confirm.cancel()
        break
      default:
        return false
    }

    // Aqui você integraria com sua lib de modal/dialog
    // Por enquanto, usando confirm nativo
    return window.confirm(`${confirmData.title}\n\n${confirmData.message}\n\n${confirmData.solution}`)
  }, [promptSystem])

  // Função para mostrar loading de auth progressivo
  const showAuthLoading = useCallback((stage: 'initializing' | 'authenticating' | 'authorizing' | 'redirecting' | 'complete') => {
    const message = promptSystem.auth.getLoginLoadingMessage(stage)
    console.log('🔐 AUTH LOADING:', message)
    return message
  }, [promptSystem])

  // Função para obter saudação personalizada
  const getGreeting = useCallback(() => {
    return promptSystem.utils.getGreeting()
  }, [promptSystem])

  // Função para logs estruturados
  const log = useCallback((
    level: 'VERBOSE' | 'DEBUG' | 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL',
    message: string,
    data?: any
  ) => {
    const logEntry = promptSystem.log.create(level, message, data)
    const formattedLog = promptSystem.log.format(logEntry)
    
    // Console com cor baseada no nível
    switch (level) {
      case 'ERROR':
      case 'CRITICAL':
        console.error(formattedLog, data)
        break
      case 'WARNING':
        console.warn(formattedLog, data)
        break
      case 'DEBUG':
      case 'VERBOSE':
        console.debug(formattedLog, data)
        break
      default:
        console.log(formattedLog, data)
    }
    
    return logEntry
  }, [promptSystem])

  // Funções específicas por módulo
  const solicitation = useMemo(() => ({
    showCreating: () => {
      if (!user?.papel) return 'Criando solicitação...'
      return promptSystem.solicitation.creating[user.papel]
    },
    showBudgetExceeded: (value: number) => {
      const error = promptSystem.solicitation.budgetExceeded(value)
      showError(`BUDGET_EXCEEDED: ${error.message}`)
      return error
    },
    validateField: (field: 'title' | 'description' | 'value', value: any) => {
      const validation = promptSystem.solicitation.fieldValidation[field]
      
      if (field === 'title') {
        if (!value) return validation.empty
        if (value.length < 3) return validation.tooShort
        if (value.length > 100) return validation.tooLong
      }
      
      if (field === 'description') {
        if (!value) return validation.empty
        if (value.length < 10) return validation.tooShort
      }
      
      if (field === 'value') {
        if (isNaN(value) || value < 0) return validation.invalid
        if (value === 0) return validation.zero
      }
      
      return null
    }
  }), [promptSystem, user, showError])

  const approval = useMemo(() => ({
    showPending: (requestId: string) => {
      return promptSystem.approval.pending(requestId)
    },
    confirmApprove: async (requestId: string) => {
      const confirmData = promptSystem.approval.confirmApprove(requestId)
      return window.confirm(`${confirmData.title}\n\n${confirmData.message}\n\n${confirmData.solution}`)
    },
    showApproved: () => showSuccess(promptSystem.approval.approved),
    showRejected: () => showError(promptSystem.approval.rejected),
    showPendingStatus: () => console.log('⏳', promptSystem.approval.pending)
  }), [promptSystem, showSuccess, showError])

  // Utilitários
  const utils = useMemo(() => ({
    getStatusBadge: (status: string) => promptSystem.utils.getStatusBadge(status),
    getElapsedTime: () => promptSystem.utils.getElapsedTime(),
    formatMessage: (message: string, variables: Record<string, any> = {}) => {
      // Template engine simples
      return message.replace(/\{\{(\w+)\}\}/g, (match, key) => {
        return variables[key] || match
      })
    }
  }), [promptSystem])

  return {
    // Sistema base
    promptSystem,
    
    // Funções gerais
    showSuccess,
    showError,
    showLoading,
    showConfirm,
    log,
    getGreeting,
    
    // Funções específicas de auth
    showAuthLoading,
    
    // Módulos específicos
    solicitation,
    approval,
    
    // Utilitários
    utils,
    
    // Estados de loading contextualizados
    loadingStates: {
      generic: promptSystem.loading.generic,
      saving: promptSystem.loading.saving,
      searching: promptSystem.loading.searching
    },
    
    // Mensagens de sucesso contextualizadas
    successMessages: promptSystem.success,
    
    // Sistema de logs
    logSystem: promptSystem.log
  }
}

// Hook especializado para prompts de auth
export function useAuthPrompts() {
  const prompts = usePrompts({ module: 'Auth' })
  
  return {
    ...prompts,
    showLoginSuccess: () => {
      const { user } = useAuth()
      if (user?.papel) {
        const message = prompts.promptSystem.auth.loginSuccess[user.papel]
        prompts.showSuccess(message)
      }
    },
    getLoadingMessage: prompts.showAuthLoading,
    logLogin: (email: string, success: boolean) => {
      const logEntry = prompts.promptSystem.log.authLogin(email, success)
      console.log(prompts.promptSystem.log.format(logEntry))
    },
    logLogout: (email: string) => {
      const logEntry = prompts.promptSystem.log.authLogout(email)
      console.log(prompts.promptSystem.log.format(logEntry))
    }
  }
}

// Hook especializado para debug
export function useDebugPrompts() {
  const prompts = usePrompts({ debug: true })
  const isDev = import.meta.env.NODE_ENV === 'development'
  
  if (!isDev) {
    return {
      enabled: false,
      log: () => {},
      dump: () => {},
      trace: () => {}
    }
  }
  
  return {
    enabled: true,
    log: prompts.log,
    dump: (label: string, data: any) => {
      console.group(`[DEBUG] ${label}`)
      console.log(data)
      console.groupEnd()
    },
    trace: (operation: string, fn: () => any) => {
      const start = performance.now()
      console.log(`🚀 [TRACE] Starting: ${operation}`)
      
      try {
        const result = fn()
        const end = performance.now()
        console.log(`✅ [TRACE] Completed: ${operation} (${(end - start).toFixed(2)}ms)`)
        return result
      } catch (error) {
        const end = performance.now()
        console.error(`❌ [TRACE] Failed: ${operation} (${(end - start).toFixed(2)}ms)`, error)
        throw error
      }
    }
  }
}

// Componente de Toast personalizado (exemplo)
export const PromptToast: React.FC<PromptModalProps> = ({
  title,
  message,
  solution,
  technical,
  icon,
  type = 'info',
  onConfirm,
  onCancel
}) => {
  const typeStyles = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    confirm: 'bg-purple-50 border-purple-200 text-purple-800'
  }

  return (
    <div className={`border-l-4 p-4 ${typeStyles[type]}`}>
      <div className="flex">
        <div className="flex-shrink-0">
          <span className="text-2xl">{icon}</span>
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium">{title}</h3>
          <div className="mt-2 text-sm">
            <p>{message}</p>
            {solution && (
              <p className="mt-2 font-medium">
                💡 {solution}
              </p>
            )}
            {technical && import.meta.env.NODE_ENV === 'development' && (
              <details className="mt-2">
                <summary className="cursor-pointer text-xs opacity-70">
                  Detalhes técnicos
                </summary>
                <code className="text-xs opacity-60">{technical}</code>
              </details>
            )}
          </div>
          {(onConfirm || onCancel) && (
            <div className="mt-4">
              <div className="flex space-x-2">
                {onConfirm && (
                  <button
                    onClick={onConfirm}
                    className="bg-white px-2 py-1 text-sm border rounded hover:bg-gray-50"
                  >
                    Confirmar
                  </button>
                )}
                {onCancel && (
                  <button
                    onClick={onCancel}
                    className="bg-gray-100 px-2 py-1 text-sm border rounded hover:bg-gray-200"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default usePrompts