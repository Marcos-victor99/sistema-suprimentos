/**
 * SystemStatusIndicator - Indicador visual do status do sistema
 * Mostra o status da API, modo atual e permite testes
 */

import React, { useState, useEffect } from 'react'
import { serviceManager, type ServiceStatus } from '@/lib/services/ServiceManager'
import { UnifiedAuthService } from '@/lib/auth/UnifiedAuthService'
import { runIntegrationTests, type TestSuite } from '@/lib/tests/IntegrationTest'

// ===== TIPOS =====

interface SystemStatusIndicatorProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
  size?: 'sm' | 'md' | 'lg'
  showDetails?: boolean
  onStatusClick?: (status: ServiceStatus) => void
}

// ===== COMPONENTE =====

export const SystemStatusIndicator: React.FC<SystemStatusIndicatorProps> = ({
  position = 'bottom-right',
  size = 'md',
  showDetails = false,
  onStatusClick
}) => {
  const [status, setStatus] = useState<ServiceStatus>(serviceManager.getStatus())
  const [isExpanded, setIsExpanded] = useState(false)
  const [isRunningTests, setIsRunningTests] = useState(false)
  const [lastTestResults, setLastTestResults] = useState<TestSuite | null>(null)

  // ===== HOOKS =====

  useEffect(() => {
    const unsubscribe = serviceManager.addStatusListener(setStatus)
    return unsubscribe
  }, [])

  // ===== HANDLERS =====

  const handleStatusClick = () => {
    if (onStatusClick) {
      onStatusClick(status)
    } else {
      setIsExpanded(!isExpanded)
    }
  }

  const handleRunTests = async () => {
    setIsRunningTests(true)
    try {
      const results = await runIntegrationTests()
      setLastTestResults(results)
    } catch (error) {
      console.error('Erro ao executar testes:', error)
    } finally {
      setIsRunningTests(false)
    }
  }

  const handleForceHealthCheck = async () => {
    await serviceManager.forceHealthCheck()
  }

  // ===== HELPERS =====

  const getStatusColor = (): string => {
    if (!status.apiAvailable) return 'bg-yellow-500'
    return status.mode === 'api' ? 'bg-green-500' : 'bg-blue-500'
  }

  const getStatusText = (): string => {
    if (!status.apiAvailable) return 'API Indisponível'
    return status.mode === 'api' ? 'API Conectada' : 'Modo Demo'
  }

  const getPositionClasses = (): string => {
    const positions = {
      'top-right': 'top-4 right-4',
      'top-left': 'top-4 left-4',
      'bottom-right': 'bottom-4 right-4',
      'bottom-left': 'bottom-4 left-4'
    }
    return positions[position]
  }

  const getSizeClasses = (): string => {
    const sizes = {
      sm: 'w-3 h-3',
      md: 'w-4 h-4',
      lg: 'w-5 h-5'
    }
    return sizes[size]
  }

  // ===== RENDER =====

  return (
    <div className={`fixed ${getPositionClasses()} z-50`}>
      {/* Indicador principal */}
      <div 
        className="relative cursor-pointer"
        onClick={handleStatusClick}
        title={getStatusText()}
      >
        <div 
          className={`
            ${getSizeClasses()} 
            ${getStatusColor()} 
            rounded-full 
            shadow-lg 
            transition-all 
            duration-300 
            hover:scale-110
          `}
        >
          {/* Pulse animation para loading */}
          {isRunningTests && (
            <div 
              className={`
                absolute inset-0 
                ${getStatusColor()} 
                rounded-full 
                animate-ping 
                opacity-75
              `} 
            />
          )}
        </div>

        {/* Badge de notificação para erros */}
        {status.errors.length > 0 && (
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
        )}
      </div>

      {/* Painel expandido */}
      {isExpanded && (
        <div className="absolute bottom-6 right-0 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Status do Sistema</h3>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          {/* Status atual */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 ${getStatusColor()} rounded-full`} />
              <span className="text-sm font-medium">{getStatusText()}</span>
            </div>
            
            <div className="text-xs text-gray-600">
              Última verificação: {status.lastCheck.toLocaleTimeString()}
            </div>

            {status.uptime > 0 && (
              <div className="text-xs text-gray-600">
                Tempo ativo: {Math.round(status.uptime / 1000)}s
              </div>
            )}
          </div>

          {/* Recursos disponíveis */}
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-900">Recursos</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className={`flex items-center gap-1 ${status.features.auth ? 'text-green-600' : 'text-red-600'}`}>
                <span>{status.features.auth ? '✓' : '✗'}</span>
                <span>Auth</span>
              </div>
              <div className={`flex items-center gap-1 ${status.features.realTimeData ? 'text-green-600' : 'text-red-600'}`}>
                <span>{status.features.realTimeData ? '✓' : '✗'}</span>
                <span>Dados</span>
              </div>
              <div className={`flex items-center gap-1 ${status.features.fileUpload ? 'text-green-600' : 'text-red-600'}`}>
                <span>{status.features.fileUpload ? '✓' : '✗'}</span>
                <span>Upload</span>
              </div>
              <div className={`flex items-center gap-1 ${status.features.notifications ? 'text-green-600' : 'text-red-600'}`}>
                <span>{status.features.notifications ? '✓' : '✗'}</span>
                <span>Notif</span>
              </div>
            </div>
          </div>

          {/* Erros recentes */}
          {status.errors.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-red-900">Erros Recentes</h4>
              <div className="max-h-20 overflow-y-auto space-y-1">
                {status.errors.slice(-3).map((error, index) => (
                  <div key={index} className="text-xs text-red-600 bg-red-50 p-1 rounded">
                    {error}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ações */}
          <div className="flex gap-2">
            <button
              onClick={handleForceHealthCheck}
              className="flex-1 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200"
            >
              Verificar API
            </button>
            <button
              onClick={handleRunTests}
              disabled={isRunningTests}
              className="flex-1 text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 disabled:opacity-50"
            >
              {isRunningTests ? 'Testando...' : 'Executar Testes'}
            </button>
          </div>

          {/* Resultados dos testes */}
          {lastTestResults && (
            <div className="space-y-2 border-t pt-2">
              <h4 className="text-sm font-medium text-gray-900">Último Teste</h4>
              <div className="text-xs space-y-1">
                <div className="flex justify-between">
                  <span>Total:</span>
                  <span>{lastTestResults.summary.total}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Passou:</span>
                  <span>{lastTestResults.summary.passed}</span>
                </div>
                {lastTestResults.summary.failed > 0 && (
                  <div className="flex justify-between text-red-600">
                    <span>Falhou:</span>
                    <span>{lastTestResults.summary.failed}</span>
                  </div>
                )}
                {lastTestResults.summary.skipped > 0 && (
                  <div className="flex justify-between text-yellow-600">
                    <span>Pulados:</span>
                    <span>{lastTestResults.summary.skipped}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Duração:</span>
                  <span>{lastTestResults.summary.duration}ms</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ===== COMPONENTE SIMPLIFICADO =====

export const SimpleStatusIndicator: React.FC<{
  className?: string
}> = ({ className = '' }) => {
  const [status, setStatus] = useState<ServiceStatus>(serviceManager.getStatus())

  useEffect(() => {
    const unsubscribe = serviceManager.addStatusListener(setStatus)
    return unsubscribe
  }, [])

  const getStatusColor = (): string => {
    if (!status.apiAvailable) return 'text-yellow-500'
    return status.mode === 'api' ? 'text-green-500' : 'text-blue-500'
  }

  const getStatusText = (): string => {
    if (!status.apiAvailable) return 'Demo'
    return status.mode === 'api' ? 'API' : 'Demo'
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`w-2 h-2 rounded-full ${getStatusColor().replace('text-', 'bg-')}`} />
      <span className={`text-sm ${getStatusColor()}`}>
        {getStatusText()}
      </span>
    </div>
  )
}

// ===== COMPONENTE PARA DEBUG =====

export const SystemDebugPanel: React.FC = () => {
  const [debugInfo, setDebugInfo] = useState<any>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      const unifiedAuth = UnifiedAuthService.getInstance()
      setDebugInfo({
        unifiedAuth: unifiedAuth.getDebugInfo(),
        serviceManager: serviceManager.getDebugInfo?.() || serviceManager.getStatus()
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  if (!import.meta.env.DEV || !debugInfo) return null

  return (
    <div className="fixed top-4 left-4 w-80 bg-black text-green-400 p-4 rounded font-mono text-xs z-50 max-h-96 overflow-y-auto">
      <h3 className="text-white font-bold mb-2">🔧 DEBUG PANEL</h3>
      <pre className="whitespace-pre-wrap">
        {JSON.stringify(debugInfo, null, 2)}
      </pre>
    </div>
  )
}

export default SystemStatusIndicator