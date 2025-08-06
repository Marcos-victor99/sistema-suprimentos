import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  WizardContextValue,
  WizardProviderProps,
  WizardState,
  WizardActions,
  WizardStep,
  AutoSaveConfig,
  StepValidationResult,
  WizardCompleteData,
  Step1Schema,
  Step2Schema,
  Step3Schema,
  Step4Schema,
  WizardCompleteSchema,
  WizardSteps
} from '../types/wizard.types'

/**
 * Configuração das etapas do wizard
 */
const wizardSteps: WizardStep[] = [
  {
    id: WizardSteps.INFORMACOES_GERAIS,
    title: 'Informações Gerais',
    description: 'Dados básicos da solicitação',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2v8h12V6H4z" clipRule="evenodd" />
      </svg>
    ),
    schema: Step1Schema
  },
  {
    id: WizardSteps.ITENS,
    title: 'Itens da Solicitação',
    description: 'Produtos ou serviços solicitados',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
      </svg>
    ),
    schema: Step2Schema
  },
  {
    id: WizardSteps.DOCUMENTOS,
    title: 'Documentos e Anexos',
    description: 'Cotações e documentos adicionais',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm3 2a1 1 0 000 2h6a1 1 0 100-2H7zm0 4a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
      </svg>
    ),
    schema: Step3Schema
  },
  {
    id: WizardSteps.REVISAO,
    title: 'Revisão e Confirmação',
    description: 'Conferir dados antes de enviar',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
    ),
    schema: Step4Schema
  }
]

/**
 * Configuração padrão do auto-save
 */
const defaultAutoSaveConfig: AutoSaveConfig = {
  enabled: true,
  interval: 30000, // 30 segundos
  key: 'wizard_solicitation_draft',
  throttleMs: 2000 // 2 segundos de throttle
}

/**
 * Estado inicial do wizard
 */
const initialState: WizardState = {
  currentStep: WizardSteps.INFORMACOES_GERAIS,
  completedSteps: [],
  data: {},
  isLoading: false,
  errors: {},
  lastSaved: undefined
}

/**
 * Actions do reducer
 */
type WizardAction =
  | { type: 'SET_CURRENT_STEP'; payload: number }
  | { type: 'SET_COMPLETED_STEPS'; payload: number[] }
  | { type: 'ADD_COMPLETED_STEP'; payload: number }
  | { type: 'REMOVE_COMPLETED_STEP'; payload: number }
  | { type: 'SET_DATA'; payload: Partial<WizardCompleteData> }
  | { type: 'UPDATE_STEP_DATA'; payload: { step: number; data: any } }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERRORS'; payload: Record<string, string[]> }
  | { type: 'CLEAR_ERRORS' }
  | { type: 'SET_LAST_SAVED'; payload: Date }
  | { type: 'RESET' }

/**
 * Reducer do wizard
 */
const wizardReducer = (state: WizardState, action: WizardAction): WizardState => {
  switch (action.type) {
    case 'SET_CURRENT_STEP':
      return { ...state, currentStep: action.payload }
    
    case 'SET_COMPLETED_STEPS':
      return { ...state, completedSteps: action.payload }
    
    case 'ADD_COMPLETED_STEP':
      if (state.completedSteps.includes(action.payload)) return state
      return { 
        ...state, 
        completedSteps: [...state.completedSteps, action.payload].sort((a, b) => a - b)
      }
    
    case 'REMOVE_COMPLETED_STEP':
      return {
        ...state,
        completedSteps: state.completedSteps.filter(step => step !== action.payload)
      }
    
    case 'SET_DATA':
      return { ...state, data: { ...state.data, ...action.payload } }
    
    case 'UPDATE_STEP_DATA':
      const { step, data } = action.payload
      const stepKey = `step${step}` as keyof WizardCompleteData
      return {
        ...state,
        data: { ...state.data, [stepKey]: data }
      }
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    
    case 'SET_ERRORS':
      return { ...state, errors: action.payload }
    
    case 'CLEAR_ERRORS':
      return { ...state, errors: {} }
    
    case 'SET_LAST_SAVED':
      return { ...state, lastSaved: action.payload }
    
    case 'RESET':
      return initialState
    
    default:
      return state
  }
}

/**
 * Context do wizard
 */
const WizardContext = createContext<WizardContextValue | null>(null)

/**
 * Hook para usar o contexto do wizard
 */
export const useWizard = () => {
  const context = useContext(WizardContext)
  if (!context) {
    throw new Error('useWizard deve ser usado dentro de um WizardProvider')
  }
  return context
}

/**
 * Throttle helper para auto-save
 */
const throttle = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): T => {
  let timeoutId: NodeJS.Timeout | null = null
  let lastExecTime = 0

  return ((...args: any[]) => {
    const currentTime = Date.now()
    
    if (currentTime - lastExecTime > delay) {
      func(...args)
      lastExecTime = currentTime
    } else {
      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        func(...args)
        lastExecTime = Date.now()
      }, delay - (currentTime - lastExecTime))
    }
  }) as T
}

/**
 * Provider do wizard
 */
export const WizardProvider: React.FC<WizardProviderProps> = ({
  children,
  autoSaveConfig: userAutoSaveConfig,
  onComplete,
  onError,
  initialData
}) => {
  // Estado do wizard
  const [state, dispatch] = useReducer(wizardReducer, {
    ...initialState,
    data: initialData || {}
  })
  
  // Configuração do auto-save
  const autoSaveConfig = { ...defaultAutoSaveConfig, ...userAutoSaveConfig }
  
  // Form methods do React Hook Form
  const methods = useForm<WizardCompleteData>({
    resolver: zodResolver(WizardCompleteSchema),
    defaultValues: state.data as WizardCompleteData,
    mode: 'onChange'
  })

  /**
   * Salvar progresso no localStorage
   */
  const saveProgress = useCallback(() => {
    if (!autoSaveConfig.enabled) return
    
    try {
      const dataToSave = {
        ...state.data,
        currentStep: state.currentStep,
        completedSteps: state.completedSteps,
        timestamp: new Date().toISOString()
      }
      
      localStorage.setItem(autoSaveConfig.key, JSON.stringify(dataToSave))
      dispatch({ type: 'SET_LAST_SAVED', payload: new Date() })
      
      console.log('📁 Progresso salvo automaticamente')
    } catch (error) {
      console.error('Erro ao salvar progresso:', error)
      onError?.(error as Error)
    }
  }, [state.data, state.currentStep, state.completedSteps, autoSaveConfig, onError])

  /**
   * Versão throttled do saveProgress
   */
  const throttledSaveProgress = useCallback(
    throttle(saveProgress, autoSaveConfig.throttleMs),
    [saveProgress, autoSaveConfig.throttleMs]
  )

  /**
   * Carregar progresso do localStorage
   */
  const loadProgress = useCallback(() => {
    if (!autoSaveConfig.enabled) return
    
    try {
      const savedData = localStorage.getItem(autoSaveConfig.key)
      if (!savedData) return
      
      const parsed = JSON.parse(savedData)
      const { currentStep, completedSteps, timestamp, ...wizardData } = parsed
      
      // Verificar se os dados não são muito antigos (24h)
      const savedTime = new Date(timestamp).getTime()
      const now = new Date().getTime()
      const maxAge = 24 * 60 * 60 * 1000 // 24 horas
      
      if (now - savedTime > maxAge) {
        clearProgress()
        return
      }
      
      dispatch({ type: 'SET_DATA', payload: wizardData })
      dispatch({ type: 'SET_CURRENT_STEP', payload: currentStep || WizardSteps.INFORMACOES_GERAIS })
      dispatch({ type: 'SET_COMPLETED_STEPS', payload: completedSteps || [] })
      dispatch({ type: 'SET_LAST_SAVED', payload: new Date(timestamp) })
      
      // Atualizar form com dados carregados
      methods.reset(wizardData)
      
      console.log('📂 Progresso carregado do rascunho')
    } catch (error) {
      console.error('Erro ao carregar progresso:', error)
      clearProgress() // Limpar dados corrompidos
    }
  }, [autoSaveConfig, methods])

  /**
   * Limpar progresso salvo
   */
  const clearProgress = useCallback(() => {
    try {
      localStorage.removeItem(autoSaveConfig.key)
      console.log('🗑️ Rascunho removido')
    } catch (error) {
      console.error('Erro ao limpar progresso:', error)
    }
  }, [autoSaveConfig.key])

  /**
   * Validar uma etapa específica
   */
  const validateStep = useCallback(async (step: number): Promise<StepValidationResult> => {
    const currentStep = wizardSteps.find(s => s.id === step)
    if (!currentStep) {
      return { isValid: false, errors: { step: ['Etapa inválida'] }, data: null }
    }

    try {
      const stepKey = `step${step}` as keyof WizardCompleteData
      const stepData = state.data[stepKey]
      
      const validatedData = await currentStep.schema.parseAsync(stepData)
      
      return {
        isValid: true,
        errors: {},
        data: validatedData
      }
    } catch (error: any) {
      const errors: Record<string, string[]> = {}
      
      if (error.issues) {
        error.issues.forEach((issue: any) => {
          const path = issue.path.join('.')
          if (!errors[path]) errors[path] = []
          errors[path].push(issue.message)
        })
      }
      
      return {
        isValid: false,
        errors,
        data: null
      }
    }
  }, [state.data])

  /**
   * Validar todas as etapas
   */
  const validateAllSteps = useCallback(async (): Promise<boolean> => {
    const results = await Promise.all(
      wizardSteps.map(step => validateStep(step.id))
    )
    
    const allErrors = results.reduce((acc, result, index) => {
      if (!result.isValid) {
        const stepKey = `step${wizardSteps[index].id}`
        Object.keys(result.errors).forEach(key => {
          const fullKey = `${stepKey}.${key}`
          acc[fullKey] = result.errors[key]
        })
      }
      return acc
    }, {} as Record<string, string[]>)

    dispatch({ type: 'SET_ERRORS', payload: allErrors })
    
    return results.every(result => result.isValid)
  }, [validateStep])

  /**
   * Navegar para uma etapa específica
   */
  const goToStep = useCallback(async (step: number): Promise<boolean> => {
    // Validar etapa atual antes de sair
    if (step !== state.currentStep) {
      const currentValidation = await validateStep(state.currentStep)
      if (currentValidation.isValid) {
        dispatch({ type: 'ADD_COMPLETED_STEP', payload: state.currentStep })
      }
    }
    
    dispatch({ type: 'SET_CURRENT_STEP', payload: step })
    dispatch({ type: 'CLEAR_ERRORS' })
    
    return true
  }, [state.currentStep, validateStep])

  /**
   * Próxima etapa
   */
  const nextStep = useCallback(async (): Promise<boolean> => {
    const validation = await validateStep(state.currentStep)
    
    if (!validation.isValid) {
      dispatch({ type: 'SET_ERRORS', payload: validation.errors })
      return false
    }
    
    dispatch({ type: 'ADD_COMPLETED_STEP', payload: state.currentStep })
    dispatch({ type: 'CLEAR_ERRORS' })
    
    const nextStepId = state.currentStep + 1
    if (nextStepId <= WizardSteps.REVISAO) {
      dispatch({ type: 'SET_CURRENT_STEP', payload: nextStepId })
    }
    
    return true
  }, [state.currentStep, validateStep])

  /**
   * Etapa anterior
   */
  const previousStep = useCallback(() => {
    const prevStepId = state.currentStep - 1
    if (prevStepId >= WizardSteps.INFORMACOES_GERAIS) {
      dispatch({ type: 'SET_CURRENT_STEP', payload: prevStepId })
      dispatch({ type: 'CLEAR_ERRORS' })
    }
  }, [state.currentStep])

  /**
   * Atualizar dados de uma etapa
   */
  const updateStepData = useCallback((step: number, data: any) => {
    dispatch({ type: 'UPDATE_STEP_DATA', payload: { step, data } })
    
    // Atualizar form
    const stepKey = `step${step}` as keyof WizardCompleteData
    methods.setValue(stepKey, data, { shouldValidate: true, shouldDirty: true })
    
    // Auto-save throttled
    throttledSaveProgress()
  }, [methods, throttledSaveProgress])

  /**
   * Submeter wizard
   */
  const submitWizard = useCallback(async (): Promise<boolean> => {
    dispatch({ type: 'SET_LOADING', payload: true })
    
    try {
      const isValid = await validateAllSteps()
      if (!isValid) {
        dispatch({ type: 'SET_LOADING', payload: false })
        return false
      }
      
      const validatedData = await WizardCompleteSchema.parseAsync(state.data)
      
      await onComplete?.(validatedData)
      
      // Limpar rascunho após sucesso
      clearProgress()
      
      dispatch({ type: 'SET_LOADING', payload: false })
      return true
    } catch (error) {
      console.error('Erro ao submeter wizard:', error)
      onError?.(error as Error)
      dispatch({ type: 'SET_LOADING', payload: false })
      return false
    }
  }, [validateAllSteps, state.data, onComplete, onError, clearProgress])

  /**
   * Reset do wizard
   */
  const reset = useCallback(() => {
    dispatch({ type: 'RESET' })
    methods.reset()
    clearProgress()
  }, [methods, clearProgress])

  /**
   * Set loading state
   */
  const setLoading = useCallback((loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading })
  }, [])

  // Auto-save interval
  useEffect(() => {
    if (!autoSaveConfig.enabled) return
    
    const interval = setInterval(() => {
      saveProgress()
    }, autoSaveConfig.interval)
    
    return () => clearInterval(interval)
  }, [autoSaveConfig, saveProgress])

  // Carregar progresso no mount
  useEffect(() => {
    loadProgress()
  }, []) // Executar apenas uma vez

  // Watch form changes para auto-save
  useEffect(() => {
    const subscription = methods.watch((data) => {
      if (Object.keys(data).length > 0) {
        dispatch({ type: 'SET_DATA', payload: data as Partial<WizardCompleteData> })
        throttledSaveProgress()
      }
    })
    
    return () => subscription.unsubscribe()
  }, [methods, throttledSaveProgress])

  // Valor do contexto
  const contextValue: WizardContextValue = {
    // Estado
    ...state,
    steps: wizardSteps,
    autoSaveConfig,
    
    // Ações
    goToStep,
    nextStep,
    previousStep,
    updateStepData,
    validateStep,
    validateAllSteps,
    saveProgress,
    loadProgress,
    clearProgress,
    submitWizard,
    reset,
    setLoading
  }

  return (
    <WizardContext.Provider value={contextValue}>
      <FormProvider {...methods}>
        {children}
      </FormProvider>
    </WizardContext.Provider>
  )
}

export default WizardProvider