/**
 * Exemplo de uso do Debug Dashboard e Error Tracking
 * Demonstra como integrar o sistema de debug em uma aplicação React
 */

import React, { useState } from 'react'
import { 
  AuthDebugDashboard, 
  AuthErrorNotifications, 
  AuthErrorBadge,
  useAuthErrorTracking,
  AuthConfigManager 
} from '@/lib/auth'

// Componente de exemplo para mostrar o dashboard
export function DebugPageExample() {
  const [showDashboard, setShowDashboard] = useState(false)
  
  // Toggle do dashboard baseado no ambiente
  const isDevelopment = AuthConfigManager.isDebugEnabled()
  
  if (!isDevelopment) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Debug Dashboard</h2>
        <p className="text-gray-600">O dashboard de debug está disponível apenas em modo desenvolvimento.</p>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header com toggle do dashboard */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Sistema de Autenticação - Debug</h1>
            <div className="flex items-center gap-4">
              <AuthErrorBadge 
                onClick={() => setShowDashboard(true)}
                className="hover:scale-110 transition-transform"
              />
              <button
                onClick={() => setShowDashboard(!showDashboard)}
                className={`
                  px-4 py-2 rounded-lg font-medium transition-colors
                  ${showDashboard 
                    ? 'bg-red-500 hover:bg-red-600 text-white' 
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                  }
                `}
              >
                {showDashboard ? 'Fechar Dashboard' : 'Abrir Dashboard'}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Conteúdo principal */}
      <div className="max-w-7xl mx-auto p-6">
        {showDashboard ? (
          <AuthDebugDashboard />
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-6">🛠️</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Debug Tools</h2>
            <p className="text-gray-600 mb-8">
              Ferramentas avançadas para monitoramento e debug do sistema de autenticação.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="text-3xl mb-3">📊</div>
                <h3 className="font-bold text-lg mb-2">Dashboard</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Interface visual completa com métricas em tempo real
                </p>
                <button
                  onClick={() => setShowDashboard(true)}
                  className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Abrir Dashboard
                </button>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="text-3xl mb-3">🚨</div>
                <h3 className="font-bold text-lg mb-2">Error Tracking</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Sistema de rastreamento de erros em tempo real
                </p>
                <ErrorTrackingExample />
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="text-3xl mb-3">🔍</div>
                <h3 className="font-bold text-lg mb-2">Debug Tools</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Ferramentas avançadas de troubleshooting
                </p>
                <DebugActionsExample />
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Sistema de notificações sempre ativo */}
      <AuthErrorNotifications
        position="top-right"
        enableToasts={true}
        enableBadge={false} // Já temos um badge customizado
        enableCriticalAlerts={true}
        onErrorClick={(errorId) => {
          console.log('Clicked on error:', errorId)
          setShowDashboard(true)
        }}
      />
    </div>
  )
}

// Componente de exemplo para error tracking
function ErrorTrackingExample() {
  const { 
    stats, 
    trackedErrors, 
    trackError,
    hasUnresolvedErrors 
  } = useAuthErrorTracking()
  
  const simulateError = () => {
    const mockError = {
      code: 'AUTH_NETWORK_ERROR',
      message: 'Erro simulado para demonstração',
      userMessage: 'Falha na conexão com o servidor',
      statusCode: 500,
      timestamp: new Date()
    }
    
    trackError(mockError as any, 'demo_operation', {
      userAgent: navigator.userAgent,
      url: window.location.href
    })
  }
  
  return (
    <div className="space-y-2">
      <div className="text-xs text-gray-500">
        <div>Total: {stats.totalErrors}</div>
        <div>Únicos: {stats.uniqueErrors}</div>
        <div>Não Resolvidos: {hasUnresolvedErrors ? 'Sim' : 'Não'}</div>
      </div>
      <button
        onClick={simulateError}
        className="w-full px-3 py-1 bg-orange-500 text-white rounded text-sm hover:bg-orange-600"
      >
        Simular Erro
      </button>
    </div>
  )
}

// Componente de exemplo para debug actions
function DebugActionsExample() {
  const [lastAction, setLastAction] = useState<string>('')
  const [isExecuting, setIsExecuting] = useState(false)
  
  const executeAction = async (action: string) => {
    setIsExecuting(true)
    setLastAction('')
    
    try {
      // Simular execução de ação de debug
      await new Promise(resolve => setTimeout(resolve, 1000))
      setLastAction(`${action} executado com sucesso!`)
    } catch (error) {
      setLastAction(`Erro ao executar ${action}`)
    } finally {
      setIsExecuting(false)
    }
  }
  
  return (
    <div className="space-y-2">
      <button
        onClick={() => executeAction('testConnection')}
        disabled={isExecuting}
        className="w-full px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 disabled:opacity-50"
      >
        {isExecuting ? 'Executando...' : 'Testar Conexão'}
      </button>
      
      <button
        onClick={() => executeAction('validateConfig')}
        disabled={isExecuting}
        className="w-full px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600 disabled:opacity-50"
      >
        {isExecuting ? 'Executando...' : 'Validar Config'}
      </button>
      
      {lastAction && (
        <div className="text-xs p-2 bg-gray-100 rounded mt-2">
          {lastAction}
        </div>
      )}
    </div>
  )
}

// Componente para uso em layout principal
export function AuthDebugLayout({ children }: { children: React.ReactNode }) {
  const isDevelopment = AuthConfigManager.isDebugEnabled()
  
  return (
    <>
      {children}
      
      {/* Sistema de notificações apenas em desenvolvimento */}
      {isDevelopment && (
        <AuthErrorNotifications
          position="top-right"
          maxNotifications={3}
          enableToasts={true}
          enableBadge={true}
          enableCriticalAlerts={true}
          autoCloseDelay={5000}
        />
      )}
    </>
  )
}

// Hook para usar em componentes individuais
export function useAuthDebugHook() {
  const isDevelopment = AuthConfigManager.isDebugEnabled()
  const errorTracking = useAuthErrorTracking({
    maxErrors: 20,
    enableNotifications: !isDevelopment, // Só notificar se não tiver o dashboard
    enableConsoleLog: isDevelopment,
    enableLocalStorage: false
  })
  
  return {
    isDebugEnabled: isDevelopment,
    ...errorTracking,
    
    // Helpers
    logDebugInfo: (info: any) => {
      if (isDevelopment) {
        console.log('[Auth Debug]', info)
      }
    },
    
    trackCustomError: (message: string, operation: string) => {
      if (isDevelopment) {
        const mockError = {
          code: 'AUTH_CUSTOM_ERROR',
          message,
          userMessage: message,
          statusCode: 0,
          timestamp: new Date()
        }
        
        errorTracking.trackError(mockError as any, operation, {
          custom: true,
          timestamp: new Date().toISOString()
        })
      }
    }
  }
}

export default DebugPageExample