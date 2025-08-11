/**
 * BuyerGuard Otimizado - Guard para rotas de compradores
 * Integrado com novo sistema de autenticação e prompts inteligentes
 * - Timeout reduzido para 3 segundos
 * - Loading elegante com progressão em etapas
 * - Sistema de prompts contextualizados
 */

import React, { ReactNode, useEffect, useState, useCallback } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/providers/auth/AuthProvider'
import { usePrompts } from '@/hooks/usePrompts'
import { useAuthLoadingState } from '@/hooks/useAuthOptimized'

interface BuyerGuardProps {
  children: ReactNode
  fallback?: ReactNode
}

/**
 * Guard otimizado que protege rotas de compradores
 * Permite acesso para usuários com papel 'comprador', 'admin' ou 'aprovador'
 */
export function BuyerGuard({ children, fallback }: BuyerGuardProps) {
  const { user, isAuthenticated, isInitialized, isLoading, retry } = useAuth()
  const { isInitializing, isReady, hasError, canShowContent } = useAuthLoadingState()
  const prompts = usePrompts({ userRole: user?.papel || 'comprador', module: 'BuyerGuard' })
  const location = useLocation()
  
  // Estados de loading progressivo
  const [loadingStage, setLoadingStage] = useState<'initializing' | 'authenticating' | 'authorizing' | 'redirecting' | 'complete'>('initializing')
  const [timeoutReached, setTimeoutReached] = useState(false)
  
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true'
  
  // Mapeamento de progresso por etapa
  const stageToProgress: Record<typeof loadingStage, number> = {
    initializing: 0.2,
    authenticating: 0.4,
    authorizing: 0.7,
    redirecting: 0.9,
    complete: 1.0
  }
  
  // Progressão de loading com etapas
  useEffect(() => {
    if (isInitializing) {
      setLoadingStage('initializing')
    } else if (isLoading && !isAuthenticated) {
      setLoadingStage('authenticating')
    } else if (isAuthenticated && !canShowContent) {
      setLoadingStage('authorizing')
    } else if (isAuthenticated && canShowContent) {
      setLoadingStage('complete')
    }
  }, [isInitializing, isLoading, isAuthenticated, canShowContent])
  
  // Timeout reduzido para 3 segundos
  useEffect(() => {
    if (isInitializing || isLoading) {
      const timer = setTimeout(() => {
        prompts.log('WARNING', 'Timeout no BuyerGuard - processo longo demais', {
          stage: loadingStage,
          isDemo: isDemoMode,
          user: user?.email
        })
        setTimeoutReached(true)
      }, 3000) // ⚡ Timeout reduzido para 3 segundos
      
      return () => clearTimeout(timer)
    }
  }, [isInitializing, isLoading, loadingStage, isDemoMode, user, prompts])
  
  // Bypass inteligente em modo demo após timeout
  if (isDemoMode && timeoutReached && !canShowContent) {
    prompts.log('INFO', 'Bypass demo ativado para BuyerGuard', { location: location.pathname })
    return <>{children}</>
  }
  
  // Log de auditoria inteligente usando sistema de prompts
  useEffect(() => {
    if (isReady) {
      if (!isAuthenticated) {
        prompts.log('WARNING', 'Acesso negado - usuário não autenticado', { 
          rota: location.pathname,
          userAgent: navigator.userAgent 
        })
      } else if (user && !canAccessBuyerArea(user.papel)) {
        prompts.log('ERROR', 'Acesso negado - permissão insuficiente', { 
          user: user.email, 
          role: user.papel, 
          rota: location.pathname 
        })
      } else if (user) {
        prompts.log('INFO', 'Acesso autorizado à área de compras', { 
          user: user.email, 
          role: user.papel, 
          rota: location.pathname 
        })
      }
    }
  }, [isReady, isAuthenticated, user, location.pathname, prompts])
  
  // Callback para retry otimizado
  const handleRetry = useCallback(() => {
    prompts.log('INFO', 'Reinicializando autenticação por solicitação do usuário')
    setTimeoutReached(false)
    setLoadingStage('initializing')
    
    if (retry && typeof retry === 'function') {
      retry()
    } else {
      prompts.log('WARNING', 'Método retry não disponível - recarregando página')
      window.location.reload()
    }
  }, [retry, prompts])

  // Loading elegante com progressão em etapas
  if (!canShowContent && !timeoutReached) {
    const loadingMessage = prompts.showAuthLoading(loadingStage)
    const greeting = prompts.getGreeting()
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          {/* Header elegante */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4 animate-bounce">🛒</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Sistema de Compras
            </h1>
            <p className="text-lg text-gray-600 mb-4">
              {greeting}
            </p>
          </div>
          
          {/* Loading progressivo */}
          <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <div className="animate-spin w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full"></div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Preparando Acesso
              </h3>
              <p className="text-sm text-gray-600">
                {loadingMessage}
              </p>
            </div>
            
            {/* Barra de progresso */}
            <div className="mb-6">
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Progresso</span>
                <span>{Math.round((stageToProgress[loadingStage] || 0) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(stageToProgress[loadingStage] || 0) * 100}%` }}
                ></div>
              </div>
            </div>
            
            {/* Botão de retry (aparecer após timeout ou erro) */}
            {(timeoutReached || hasError) && (
              <div className="text-center">
                <button
                  onClick={handleRetry}
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                >
                  🔄 Tentar Novamente
                </button>
              </div>
            )}
            
            {/* Demo mode indicator */}
            {isDemoMode && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-xs text-yellow-800 text-center">
                  🎭 Modo Demonstração - Bypass automático em {3}s
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
  
  // Não autenticado - redirecionar para login com prompt inteligente
  if (!isAuthenticated) {
    prompts.log('INFO', 'Redirecionando usuário não autenticado para login', { 
      from: location.pathname 
    })
    return (
      <Navigate 
        to="/login/comprador" 
        state={{ from: location.pathname }} 
        replace 
      />
    )
  }
  
  // Autenticado mas sem permissão - interface elegante
  if (!user || !canAccessBuyerArea(user.papel)) {
    if (fallback) {
      return <>{fallback}</>
    }
    
    // Se for um usuário comum (solicitante), redirecionar para área pública
    if (user?.papel === 'solicitante') {
      prompts.log('INFO', 'Redirecionando solicitante para área pública')
      return <Navigate to="/" replace />
    }
    
    // Interface elegante para acesso negado
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-pink-50">
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg text-center">
            <div className="text-6xl mb-6">🚫</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Área Restrita
            </h1>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Esta seção é destinada exclusivamente para <strong>compradores</strong>, 
              <strong> aprovadores</strong> e <strong>administradores</strong> do sistema.
            </p>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-yellow-800">
                <strong>Usuário atual:</strong> {user?.nome || user?.email}
              </p>
              <p className="text-sm text-yellow-800">
                <strong>Perfil:</strong> {user?.papel || 'Não definido'}
              </p>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => window.location.href = '/'}
                className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                🏠 Voltar para Área Pública
              </button>
              <button
                onClick={() => window.location.href = '/solicitar'}
                className="w-full px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                📝 Fazer Nova Solicitação
              </button>
            </div>
            
            <p className="text-xs text-gray-500 mt-6">
              Precisa de acesso especial? Entre em contato com o administrador do sistema.
            </p>
          </div>
        </div>
      </div>
    )
  }
  
  // Usuário autorizado - log de sucesso e renderizar
  prompts.log('INFO', 'Acesso autorizado à área de compras', { 
    user: user?.email, 
    role: user?.papel 
  })
  return <>{children}</>
}

// ================================
// UTILITÁRIOS E HOOKS
// ================================

/**
 * Verifica se um usuário pode acessar a área de compradores
 * Permite acesso para: comprador, admin, aprovador
 */
function canAccessBuyerArea(userRole: string | undefined): boolean {
  if (!userRole) return false
  
  const allowedRoles = ['comprador', 'admin', 'aprovador']
  return allowedRoles.includes(userRole)
}

/**
 * Hook otimizado para verificar permissões de comprador
 * Integrado com novo sistema de auth
 */
export function useBuyerPermissions() {
  const { user, isAuthenticated } = useAuth()
  const { canShowContent } = useAuthLoadingState()
  
  return {
    // Permissões básicas
    canAccessBuyerArea: isAuthenticated && canAccessBuyerArea(user?.papel),
    canShowBuyerContent: canShowContent && canAccessBuyerArea(user?.papel),
    
    // Roles específicos
    isComprador: user?.papel === 'comprador',
    isAdmin: user?.papel === 'admin', 
    isAprovador: user?.papel === 'aprovador',
    
    // Informações do usuário
    userRole: user?.papel,
    userEmail: user?.email,
    userName: user?.nome,
    
    // Status da autenticação
    isAuthenticated,
    isLoading: !canShowContent
  }
}

/**
 * Hook para verificar acesso específico a funcionalidades
 */
export function useBuyerFeatureAccess() {
  const { user } = useAuth()
  
  return {
    // Funcionalidades por role
    canCreateOrder: ['comprador', 'admin'].includes(user?.papel || ''),
    canApproveOrder: ['aprovador', 'admin'].includes(user?.papel || ''),
    canManageSuppliers: ['comprador', 'admin'].includes(user?.papel || ''),
    canViewReports: ['comprador', 'aprovador', 'admin'].includes(user?.papel || ''),
    canManageUsers: user?.papel === 'admin',
    canViewAuditLogs: user?.papel === 'admin',
    
    // Informações contextuais
    userRole: user?.papel,
    hasFullAccess: user?.papel === 'admin'
  }
}

export default BuyerGuard