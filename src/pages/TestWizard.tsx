import React from 'react'
import { SolicitationWizard } from '@/features/solicitation'
import type { WizardCompleteData } from '@/features/solicitation'

/**
 * Página de teste do wizard de solicitação
 * 
 * Esta página serve para testar a implementação do wizard
 * durante o desenvolvimento. Em produção, o wizard seria
 * integrado nas rotas principais da aplicação.
 */
export const TestWizard: React.FC = () => {
  const handleComplete = async (data: WizardCompleteData) => {
    console.log('✅ Wizard completed with data:', data)
    
    // Simular delay da API
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    alert('Solicitação criada com sucesso!')
  }
  
  const handleError = (error: Error) => {
    console.error('❌ Wizard error:', error)
    alert(`Erro: ${error.message}`)
  }
  
  // Dados iniciais para teste (opcional)
  const initialData = {
    step1: {
      titulo: 'Teste de Notebook',
      descricao: 'Descrição de teste para desenvolvimento',
      // Outros campos opcionais...
    }
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header da página */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">
                Sistema de Compras - Teste Wizard
              </h1>
            </div>
            <div className="text-sm text-gray-500">
              Ambiente de Desenvolvimento
            </div>
          </div>
        </div>
      </div>
      
      {/* Conteúdo principal */}
      <main className="py-8">
        <SolicitationWizard
          onComplete={handleComplete}
          onError={handleError}
          // initialData={initialData} // Descomente para testar com dados iniciais
        />
      </main>
      
      {/* Footer de desenvolvimento */}
      <div className="fixed bottom-4 right-4 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs">
        🧪 Modo de Teste - FASE 2.1
      </div>
    </div>
  )
}

export default TestWizard