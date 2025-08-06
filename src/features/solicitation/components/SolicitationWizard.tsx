import React from 'react'
import { WizardProvider } from '../context/WizardProvider'
import { WizardContainer } from './WizardContainer'
import { Step1InformacoesGerais } from './steps/Step1InformacoesGerais'
import { WizardSteps, WizardCompleteData } from '../types/wizard.types'
import { useWizard } from '../context/WizardProvider'
import { Alert } from '@/shared/components/atoms'

/**
 * Componente placeholder para etapas não implementadas ainda
 */
const ComingSoonStep: React.FC<{ stepName: string }> = ({ stepName }) => (
  <div className="flex flex-col items-center justify-center py-16">
    <div className="text-center">
      <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
        <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm3 2a1 1 0 000 2h6a1 1 0 100-2H7zm0 4a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">
        {stepName}
      </h3>
      <p className="text-gray-500">
        Esta etapa está sendo desenvolvida e estará disponível em breve.
      </p>
    </div>
  </div>
)

/**
 * Renderizador de etapas baseado no step atual
 */
const StepRenderer: React.FC = () => {
  const { currentStep } = useWizard()
  
  switch (currentStep) {
    case WizardSteps.INFORMACOES_GERAIS:
      return <Step1InformacoesGerais />
    
    case WizardSteps.ITENS:
      return <ComingSoonStep stepName="Itens da Solicitação" />
    
    case WizardSteps.DOCUMENTOS:
      return <ComingSoonStep stepName="Documentos e Anexos" />
    
    case WizardSteps.REVISAO:
      return <ComingSoonStep stepName="Revisão e Confirmação" />
    
    default:
      return (
        <Alert
          variant="danger"
          title="Etapa inválida"
          description="A etapa selecionada não existe."
        />
      )
  }
}

/**
 * Props do SolicitationWizard
 */
interface SolicitationWizardProps {
  onComplete?: (data: WizardCompleteData) => Promise<void>
  onError?: (error: Error) => void
  initialData?: Partial<WizardCompleteData>
  className?: string
}

/**
 * Componente principal do wizard de solicitação
 * 
 * Este componente integra todo o sistema de wizard:
 * - Gerencia o contexto e estado global
 * - Renderiza as etapas baseado no step atual  
 * - Fornece navegação e validação
 * - Implementa auto-save
 * - Controla o fluxo completo da solicitação
 */
export const SolicitationWizard: React.FC<SolicitationWizardProps> = ({
  onComplete,
  onError,
  initialData,
  className
}) => {
  const handleComplete = async (data: WizardCompleteData) => {
    try {
      console.log('🎉 Solicitação completada:', data)
      
      // Aqui seria a integração com a API para salvar a solicitação
      // await solicitation.create(data)
      
      if (onComplete) {
        await onComplete(data)
      }
      
      // Mostrar feedback de sucesso
      alert('Solicitação enviada com sucesso! Você será redirecionado.')
      
    } catch (error) {
      console.error('Erro ao completar solicitação:', error)
      if (onError) {
        onError(error as Error)
      }
    }
  }
  
  const handleError = (error: Error) => {
    console.error('Erro no wizard:', error)
    
    // Aqui poderia implementar sistema de notificações
    alert(`Erro: ${error.message}`)
    
    if (onError) {
      onError(error)
    }
  }
  
  return (
    <WizardProvider
      onComplete={handleComplete}
      onError={handleError}
      initialData={initialData}
      autoSaveConfig={{
        enabled: true,
        interval: 30000, // 30 segundos
        key: 'solicitation_wizard_draft',
        throttleMs: 2000 // 2 segundos de throttle
      }}
    >
      <WizardContainer className={className}>
        <StepRenderer />
      </WizardContainer>
    </WizardProvider>
  )
}

export default SolicitationWizard