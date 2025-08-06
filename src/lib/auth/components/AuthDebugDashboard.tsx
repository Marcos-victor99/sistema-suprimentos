/**
 * AuthDebugDashboard - Interface visual para debug e monitoramento
 * Dashboard interativo com informações em tempo real do sistema de autenticação
 */

import React, { useState, useCallback } from 'react'
import { useAuthDebug } from '@/lib/auth'
import type { AuthDebugInfo } from '@/lib/auth'

// Interfaces para o componente
interface DebugCardProps {
  title: string
  children: React.ReactNode
  status?: 'success' | 'warning' | 'error' | 'info'
}

interface ActionButtonProps {
  action: string
  label: string
  description?: string
  variant?: 'primary' | 'secondary' | 'danger'
  disabled?: boolean
  onClick: (action: string) => void
}

// Componente de Card para debug
function DebugCard({ title, children, status = 'info' }: DebugCardProps) {
  const statusColors = {
    success: 'border-green-200 bg-green-50',
    warning: 'border-yellow-200 bg-yellow-50', 
    error: 'border-red-200 bg-red-50',
    info: 'border-blue-200 bg-blue-50'
  }
  
  return (
    <div className={`rounded-lg border-2 p-4 ${statusColors[status]}`}>
      <h3 className="font-bold text-lg mb-3">{title}</h3>
      {children}
    </div>
  )
}

// Componente de botão de ação
function ActionButton({ action, label, description, variant = 'secondary', disabled = false, onClick }: ActionButtonProps) {
  const variantStyles = {
    primary: 'bg-blue-500 hover:bg-blue-600 text-white',
    secondary: 'bg-gray-500 hover:bg-gray-600 text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white'
  }
  
  return (
    <button
      onClick={() => onClick(action)}
      disabled={disabled}
      className={`px-3 py-2 rounded text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]}`}
      title={description}
    >
      {label}
    </button>
  )
}

// Componente principal do Dashboard
export function AuthDebugDashboard() {
  const [actionResults, setActionResults] = useState<Record<string, any>>({})
  const [isExecutingAction, setIsExecutingAction] = useState<string | null>(null)
  
  const {
    debugInfo,
    isLoading,
    error,
    refetch,
    cacheInfo,
    executeAction,
    clearCache,
    invalidateAllQueries,
    refetchAllQueries,
    exportLogs,
    validateConfig,
    testConnection
  } = useAuthDebug()

  // Handler para executar ações de debug
  const handleExecuteAction = useCallback(async (action: string) => {
    setIsExecutingAction(action)
    
    try {
      let result: any
      
      switch (action) {
        case 'clearCache':
          result = clearCache()
          break
        case 'invalidateQueries':
          result = invalidateAllQueries()
          break
        case 'refetchQueries':
          result = refetchAllQueries()
          break
        case 'exportLogs':
          result = await exportLogs()
          break
        case 'validateConfig':
          result = await validateConfig()
          break
        case 'testConnection':
          result = await testConnection()
          break
        default:
          result = await executeAction(action)
      }
      
      setActionResults(prev => ({
        ...prev,
        [action]: {
          success: true,
          result,
          timestamp: new Date().toLocaleTimeString()
        }
      }))
    } catch (error) {
      setActionResults(prev => ({
        ...prev,
        [action]: {
          success: false,
          error: error instanceof Error ? error.message : 'Erro desconhecido',
          timestamp: new Date().toLocaleTimeString()
        }
      }))
    } finally {
      setIsExecutingAction(null)
    }
  }, [clearCache, invalidateAllQueries, refetchAllQueries, exportLogs, validateConfig, testConnection, executeAction])

  // Função para formatar tempo em ms
  const formatTime = (ms: number | null) => {
    if (ms === null) return 'N/A'
    if (ms < 1000) return `${Math.round(ms)}ms`
    return `${(ms / 1000).toFixed(2)}s`
  }

  // Função para determinar status baseado em dados
  const getStatusFromData = (data: any): 'success' | 'warning' | 'error' | 'info' => {
    if (data?.isAuthenticated) return 'success'
    if (data?.error || data?.totalErrors > 0) return 'error'
    if (data?.warnings?.length > 0) return 'warning'
    return 'info'
  }

  if (isLoading && !debugInfo) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
          <p>Carregando informações de debug...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <h3 className="font-bold text-red-800 mb-2">Erro ao carregar debug dashboard</h3>
        <p className="text-red-600">{error instanceof Error ? error.message : 'Erro desconhecido'}</p>
        <button 
          onClick={() => refetch()} 
          className="mt-2 px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
        >
          Tentar Novamente
        </button>
      </div>
    )
  }

  if (!debugInfo) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h3 className="font-bold text-yellow-800 mb-2">Debug Dashboard Indisponível</h3>
        <p className="text-yellow-600">As informações de debug não estão disponíveis. Verifique se o modo debug está habilitado.</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Auth Debug Dashboard</h1>
        <button 
          onClick={() => refetch()}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          🔄 Atualizar
        </button>
      </div>

      {/* Status Geral */}
      <DebugCard 
        title="🔐 Status de Autenticação" 
        status={getStatusFromData(debugInfo.currentState)}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className={`text-2xl font-bold ${debugInfo.currentState.isAuthenticated ? 'text-green-600' : 'text-red-600'}`}>
              {debugInfo.currentState.isAuthenticated ? '✅' : '❌'}
            </div>
            <p className="text-sm text-gray-600">Autenticado</p>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${debugInfo.currentState.isInitialized ? 'text-green-600' : 'text-yellow-600'}`}>
              {debugInfo.currentState.isInitialized ? '✅' : '⏳'}
            </div>
            <p className="text-sm text-gray-600">Inicializado</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {debugInfo.currentState.user ? '👤' : '👥'}
            </div>
            <p className="text-sm text-gray-600">Usuário</p>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">
              {debugInfo.currentState.timestamp ? new Date(debugInfo.currentState.timestamp).toLocaleTimeString() : 'N/A'}
            </div>
            <p className="text-sm text-gray-600">Última atualização</p>
          </div>
        </div>

        {debugInfo.currentState.user && (
          <div className="mt-4 p-3 bg-white rounded border">
            <h4 className="font-semibold mb-2">Usuário Logado</h4>
            <div className="text-sm">
              <p><strong>ID:</strong> {debugInfo.currentState.user.id}</p>
              <p><strong>Email:</strong> {debugInfo.currentState.user.email}</p>
              <p><strong>Nome:</strong> {debugInfo.currentState.user.nome_completo}</p>
              <p><strong>Papel:</strong> {debugInfo.currentState.user.papel}</p>
            </div>
          </div>
        )}
      </DebugCard>

      {/* Configuração */}
      <DebugCard title="⚙️ Configuração" status={debugInfo.configuration.canAttemptLogin ? 'success' : 'warning'}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold mb-2">Modo de Autenticação</h4>
            <div className="space-y-1 text-sm">
              <p><strong>Modo Atual:</strong> <span className="px-2 py-1 bg-blue-100 rounded text-xs">{debugInfo.configuration.mode}</span></p>
              <p><strong>Demo Habilitado:</strong> {debugInfo.configuration.isDemoEnabled ? '✅ Sim' : '❌ Não'}</p>
              <p><strong>Supabase Habilitado:</strong> {debugInfo.configuration.isSupabaseEnabled ? '✅ Sim' : '❌ Não'}</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Métodos de Login</h4>
            <div className="space-y-1 text-sm">
              <p><strong>Primário:</strong> {debugInfo.configuration.primaryMethod || 'N/A'}</p>
              <p><strong>Secundário:</strong> {debugInfo.configuration.secondaryMethod || 'N/A'}</p>
              <p><strong>Pode Tentar Login:</strong> {debugInfo.configuration.canAttemptLogin ? '✅ Sim' : '❌ Não'}</p>
            </div>
          </div>
        </div>
      </DebugCard>

      {/* Cache e Queries */}
      <DebugCard title="💾 Cache React Query" status={cacheInfo.invalidQueries.length > 0 ? 'warning' : 'success'}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{cacheInfo.cacheSize}</div>
            <p className="text-sm text-gray-600">Total Queries</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{cacheInfo.staleQueries.length}</div>
            <p className="text-sm text-gray-600">Stale</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">{cacheInfo.invalidQueries.length}</div>
            <p className="text-sm text-gray-600">Com Erro</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{cacheInfo.queryKeys.length - cacheInfo.staleQueries.length - cacheInfo.invalidQueries.length}</div>
            <p className="text-sm text-gray-600">Válidas</p>
          </div>
        </div>

        {(cacheInfo.staleQueries.length > 0 || cacheInfo.invalidQueries.length > 0) && (
          <div className="space-y-2">
            {cacheInfo.staleQueries.length > 0 && (
              <div>
                <h4 className="font-semibold text-yellow-700 mb-1">Queries Stale:</h4>
                <div className="text-xs text-gray-600 max-h-20 overflow-y-auto">
                  {cacheInfo.staleQueries.map((key, idx) => (
                    <div key={idx} className="font-mono">{key}</div>
                  ))}
                </div>
              </div>
            )}
            {cacheInfo.invalidQueries.length > 0 && (
              <div>
                <h4 className="font-semibold text-red-700 mb-1">Queries com Erro:</h4>
                <div className="text-xs text-gray-600 max-h-20 overflow-y-auto">
                  {cacheInfo.invalidQueries.map((key, idx) => (
                    <div key={idx} className="font-mono">{key}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </DebugCard>

      {/* Erros e Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DebugCard 
          title="🚨 Estatísticas de Erro" 
          status={debugInfo.errorInfo.totalErrors > 0 ? 'error' : 'success'}
        >
          <div className="space-y-3">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">{debugInfo.errorInfo.totalErrors}</div>
              <p className="text-sm text-gray-600">Total de Erros</p>
            </div>
            
            {debugInfo.errorInfo.mostCommonError && (
              <div className="p-2 bg-red-50 rounded">
                <p className="text-sm"><strong>Erro Mais Comum:</strong></p>
                <p className="text-xs font-mono text-red-700">{debugInfo.errorInfo.mostCommonError}</p>
              </div>
            )}

            {debugInfo.errorInfo.recentErrors.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2">Erros Recentes:</h4>
                <div className="max-h-32 overflow-y-auto space-y-1">
                  {debugInfo.errorInfo.recentErrors.slice(0, 5).map((error, idx) => (
                    <div key={idx} className="text-xs p-2 bg-gray-50 rounded">
                      <div className="font-mono text-red-600">{error.type}</div>
                      <div className="text-gray-500">
                        {error.operation} • {error.count}x • {error.lastSeen.toLocaleTimeString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </DebugCard>

        <DebugCard title="⚡ Performance" status="info">
          <div className="space-y-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {formatTime(debugInfo.performance.averageResponseTime)}
              </div>
              <p className="text-sm text-gray-600">Tempo Médio de Resposta</p>
            </div>
            
            {debugInfo.performance.lastLoginTime && (
              <div className="text-center">
                <div className="text-lg font-semibold text-green-600">
                  {formatTime(debugInfo.performance.lastLoginTime)}
                </div>
                <p className="text-sm text-gray-600">Último Login</p>
              </div>
            )}

            {debugInfo.performance.slowQueries.length > 0 && (
              <div>
                <h4 className="font-semibold text-yellow-700 mb-2">Queries Lentas (&gt;2s):</h4>
                <div className="text-xs space-y-1">
                  {debugInfo.performance.slowQueries.map((query, idx) => (
                    <div key={idx} className="font-mono p-1 bg-yellow-50 rounded">
                      {query}: {formatTime(debugInfo.performance.queryTimes[query])}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </DebugCard>
      </div>

      {/* Ambiente */}
      <DebugCard title="🌍 Ambiente" status={debugInfo.environment.supabaseConfig.hasValidKey ? 'success' : 'warning'}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-semibold mb-2">Aplicação</h4>
            <div className="text-sm space-y-1">
              <p><strong>Modo:</strong> {debugInfo.environment.mode}</p>
              <p><strong>Desenvolvimento:</strong> {debugInfo.environment.isDevelopment ? 'Sim' : 'Não'}</p>
              <p><strong>Produção:</strong> {debugInfo.environment.isProduction ? 'Sim' : 'Não'}</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Supabase</h4>
            <div className="text-sm space-y-1">
              <p><strong>URL:</strong> <span className="font-mono text-xs">{debugInfo.environment.supabaseConfig.url}</span></p>
              <p><strong>Chave Válida:</strong> {debugInfo.environment.supabaseConfig.hasValidKey ? '✅' : '❌'}</p>
              <p><strong>É Demo:</strong> {debugInfo.environment.supabaseConfig.isDemo ? '✅' : '❌'}</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Browser</h4>
            <div className="text-sm">
              <p className="truncate" title={debugInfo.environment.userAgent}>
                <strong>User Agent:</strong> {debugInfo.environment.userAgent.substring(0, 50)}...
              </p>
              <p className="truncate">
                <strong>URL:</strong> {debugInfo.environment.url}
              </p>
            </div>
          </div>
        </div>
      </DebugCard>

      {/* Ações de Debug */}
      <DebugCard title="🛠️ Ações de Debug" status="info">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <ActionButton
            action="clearCache"
            label="Limpar Cache"
            description="Remove todos os dados do cache React Query"
            variant="secondary"
            disabled={isExecutingAction !== null}
            onClick={handleExecuteAction}
          />
          <ActionButton
            action="invalidateQueries"
            label="Invalidar Queries"
            description="Força refetch de todas as queries de auth"
            variant="secondary"
            disabled={isExecutingAction !== null}
            onClick={handleExecuteAction}
          />
          <ActionButton
            action="testConnection"
            label="Testar Conexão"
            description="Testa conectividade com serviços externos"
            variant="primary"
            disabled={isExecutingAction !== null}
            onClick={handleExecuteAction}
          />
          <ActionButton
            action="validateConfig"
            label="Validar Config"
            description="Verifica configurações do sistema"
            variant="primary"
            disabled={isExecutingAction !== null}
            onClick={handleExecuteAction}
          />
          <ActionButton
            action="refreshSession"
            label="Renovar Sessão"
            description="Força renovação da sessão atual"
            variant="secondary"
            disabled={isExecutingAction !== null}
            onClick={handleExecuteAction}
          />
          <ActionButton
            action="exportLogs"
            label="Exportar Logs"
            description="Download dos logs completos de debug"
            variant="secondary"
            disabled={isExecutingAction !== null}
            onClick={handleExecuteAction}
          />
          <ActionButton
            action="simulateError"
            label="Simular Erro"
            description="Simula um erro para teste do sistema"
            variant="danger"
            disabled={isExecutingAction !== null}
            onClick={handleExecuteAction}
          />
          <ActionButton
            action="benchmarkLogin"
            label="Benchmark Login"
            description="Testa performance de login múltiplas vezes"
            variant="secondary"
            disabled={isExecutingAction !== null}
            onClick={handleExecuteAction}
          />
        </div>

        {/* Status da ação atual */}
        {isExecutingAction && (
          <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
              <span className="text-sm">Executando: <strong>{isExecutingAction}</strong></span>
            </div>
          </div>
        )}

        {/* Resultados das ações */}
        {Object.keys(actionResults).length > 0 && (
          <div className="mt-4">
            <h4 className="font-semibold mb-2">Resultados das Ações:</h4>
            <div className="max-h-40 overflow-y-auto space-y-2">
              {Object.entries(actionResults).map(([action, result]) => (
                <div 
                  key={action} 
                  className={`p-2 rounded text-sm ${result.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} border`}
                >
                  <div className="font-semibold">
                    {action} - {result.timestamp}
                  </div>
                  <div className="text-xs mt-1">
                    {result.success ? (
                      <div className="text-green-700">
                        ✅ {result.result?.message || 'Executado com sucesso'}
                      </div>
                    ) : (
                      <div className="text-red-700">
                        ❌ {result.error}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </DebugCard>
    </div>
  )
}

export default AuthDebugDashboard