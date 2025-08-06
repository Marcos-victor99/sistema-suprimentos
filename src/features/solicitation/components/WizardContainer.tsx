import React from 'react'
import { cn } from '@/shared/lib/utils'
import { useWizard } from '../context/WizardProvider'
import { Button, Loading, Alert } from '@/shared/components/atoms'
import { WizardSteps } from '../types/wizard.types'

/**
 * Props do WizardContainer
 */
interface WizardContainerProps {
  children: React.ReactNode
  className?: string
}

/**
 * Componente de progresso do wizard
 */
const WizardProgress: React.FC = () => {
  const { currentStep, completedSteps, steps, goToStep } = useWizard()
  
  return (
    <nav aria-label="Progress" className="mb-8">
      <ol className="flex items-center">
        {steps.map((step, stepIdx) => {
          const isCompleted = completedSteps.includes(step.id)
          const isCurrent = currentStep === step.id
          const isClickable = isCompleted || stepIdx === 0
          
          return (
            <li key={step.id} className={cn(
              'relative',
              stepIdx !== steps.length - 1 && 'pr-8 sm:pr-20'
            )}>
              {/* Connector line */}
              {stepIdx !== steps.length - 1 && (
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className={cn(
                    'h-0.5 w-full',
                    isCompleted ? 'bg-blue-600' : 'bg-gray-200'
                  )} />
                </div>
              )}
              
              {/* Step button */}
              <button
                onClick={() => isClickable && goToStep(step.id)}
                disabled={!isClickable}
                className={cn(
                  'relative flex h-8 w-8 items-center justify-center rounded-full transition-colors',
                  'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                  isCompleted && 'bg-blue-600 text-white hover:bg-blue-700',
                  isCurrent && !isCompleted && 'border-2 border-blue-600 bg-white text-blue-600',
                  !isCurrent && !isCompleted && 'border-2 border-gray-300 bg-white text-gray-400',
                  isClickable && 'cursor-pointer',
                  !isClickable && 'cursor-not-allowed opacity-50'
                )}
              >
                {isCompleted ? (
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <span className="text-sm font-medium">{step.id}</span>
                )}
              </button>
              
              {/* Step info */}
              <div className="absolute top-10 left-1/2 transform -translate-x-1/2 min-w-max">
                <div className="text-center">
                  <div className={cn(
                    'text-sm font-medium',
                    isCompleted && 'text-blue-600',
                    isCurrent && 'text-blue-600',
                    !isCurrent && !isCompleted && 'text-gray-500'
                  )}>
                    {step.title}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {step.description}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/**
 * Indicador de auto-save
 */
const AutoSaveIndicator: React.FC = () => {
  const { lastSaved, autoSaveConfig } = useWizard()
  
  if (!autoSaveConfig.enabled || !lastSaved) return null
  
  const timeDiff = Math.floor((Date.now() - lastSaved.getTime()) / 1000)
  const timeText = timeDiff < 60 
    ? `${timeDiff}s atrás`
    : `${Math.floor(timeDiff / 60)}min atrás`
  
  return (
    <div className="flex items-center space-x-2 text-sm text-gray-500">
      <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
      <span>Salvo automaticamente {timeText}</span>
    </div>
  )
}

/**
 * Botões de navegação
 */
const WizardNavigation: React.FC = () => {
  const { 
    currentStep, 
    previousStep, 
    nextStep, 
    submitWizard, 
    isLoading, 
    steps,
    completedSteps 
  } = useWizard()
  
  const isFirstStep = currentStep === WizardSteps.INFORMACOES_GERAIS
  const isLastStep = currentStep === WizardSteps.REVISAO
  const canGoNext = !isLoading
  const canSubmit = isLastStep && !isLoading && completedSteps.length >= steps.length - 1
  
  const handleNext = async () => {
    if (isLastStep) {
      await submitWizard()
    } else {
      await nextStep()
    }
  }
  
  return (
    <div className="flex items-center justify-between pt-6 border-t border-gray-200">
      <div className="flex-1">
        <AutoSaveIndicator />
      </div>
      
      <div className="flex space-x-3">
        <Button
          variant="secondary"
          onClick={previousStep}
          disabled={isFirstStep || isLoading}
        >
          Anterior
        </Button>
        
        <Button
          variant="primary"
          onClick={handleNext}
          disabled={!canGoNext}
          loading={isLoading}
        >
          {isLastStep ? 'Enviar Solicitação' : 'Próximo'}
        </Button>
      </div>
    </div>
  )
}

/**
 * Componente principal do container do wizard
 */
export const WizardContainer: React.FC<WizardContainerProps> = ({
  children,
  className
}) => {
  const { currentStep, errors, isLoading } = useWizard()
  
  // Pegar erros da etapa atual
  const currentStepErrors = Object.keys(errors)
    .filter(key => key.startsWith(`step${currentStep}.`))
    .map(key => errors[key])
    .flat()
  
  return (
    <div className={cn(
      'max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8',
      className
    )}>
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Nova Solicitação de Compra
        </h1>
        <p className="text-gray-600">
          Preencha as informações abaixo para criar sua solicitação
        </p>
      </div>
      
      {/* Progress */}
      <WizardProgress />
      
      {/* Main content */}
      <div className="bg-white shadow-sm rounded-lg">
        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10 rounded-lg">
            <Loading variant="spinner" size="lg" text="Processando..." />
          </div>
        )}
        
        <div className="relative p-6">
          {/* Errors */}
          {currentStepErrors.length > 0 && (
            <Alert
              variant="danger"
              title="Corrija os seguintes erros:"
              className="mb-6"
            >
              <ul className="mt-2 text-sm list-disc list-inside space-y-1">
                {currentStepErrors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </Alert>
          )}
          
          {/* Step content */}
          <div className="min-h-[400px]">
            {children}
          </div>
        </div>
        
        {/* Navigation */}
        <div className="px-6 pb-6">
          <WizardNavigation />
        </div>
      </div>
    </div>
  )
}

export default WizardContainer