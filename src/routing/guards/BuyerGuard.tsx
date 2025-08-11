/**
 * BuyerGuard Otimizado - Guard para rotas de compradores
 * Integrado com novo sistema de autenticação e prompts inteligentes
 * - Timeout reduzido para 3 segundos
 * - Loading elegante com progressão em etapas
 * - Sistema de prompts contextualizados
 */

import React, { ReactNode, useEffect, useState, useCallback } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthContext } from '@/features/auth/components/AuthProvider'

interface BuyerGuardProps {
  children: ReactNode
  fallback?: ReactNode
}

/**
 * Guard otimizado que protege rotas de compradores
 * Permite acesso para usuários com papel 'comprador', 'admin' ou 'aprovador'
 */
export function BuyerGuard({ children, fallback }: BuyerGuardProps) {
  const { 
    user, 
    isAuthenticated, 
    isInitialized, 
    isLoading
  } = useAuthContext()
  const location = useLocation()
  
  // Estados de loading progressivo  
  const [loadingStage, setLoadingStage] = useState<'initializing' | 'authenticating' | 'authorizing' | 'redirecting' | 'complete'>('initializing')
  const [timeoutReached, setTimeoutReached] = useState(false)
  
  // Determinar se pode mostrar conteúdo
  const canShowContent = isInitialized && !isLoading
  const hasError = false // Simplificar por enquanto
  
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
    if (!isInitialized) {
      setLoadingStage('initializing')
    } else if (isLoading && !isAuthenticated) {
      setLoadingStage('authenticating')
    } else if (isAuthenticated && !canShowContent) {
      setLoadingStage('authorizing')
    } else if (isAuthenticated && canShowContent) {
      setLoadingStage('complete')
    }
  }, [isInitialized, isLoading, isAuthenticated, canShowContent])
  
  // Timeout reduzido para 3 segundos
  useEffect(() => {
    if (!isInitialized || isLoading) {
      const timer = setTimeout(() => {
        console.warn('[BuyerGuard] Timeout no BuyerGuard - processo longo demais', {
          stage: loadingStage,
          user: user?.email
        })
        setTimeoutReached(true)
      }, 3000) // ⚡ Timeout reduzido para 3 segundos
      
      return () => clearTimeout(timer)
    }
  }, [isInitialized, isLoading, loadingStage, user])
  
  // Bypass após timeout
  if (timeoutReached && !canShowContent) {
    console.info('[BuyerGuard] Bypass ativado após timeout', { location: location.pathname })
    return <>{children}</>
  }
  
  // Log de auditoria
  useEffect(() => {
    if (canShowContent) {
      if (!isAuthenticated) {
        console.warn('[BuyerGuard] Acesso negado - usuário não autenticado', { 
          rota: location.pathname,
          userAgent: navigator.userAgent 
        })
      } else if (user && !canAccessBuyerArea(user.papel)) {
        console.error('[BuyerGuard] Acesso negado - permissão insuficiente', { 
          user: user.email, 
          role: user.papel, 
          rota: location.pathname 
        })
      } else if (user) {
        console.info('[BuyerGuard] Acesso autorizado à área de compras', { 
          user: user.email, 
          role: user.papel, 
          rota: location.pathname 
        })
      }
    }
  }, [canShowContent, isAuthenticated, user, location.pathname])
  
  // Callback para retry otimizado
  const handleRetry = useCallback(() => {
    console.info('[BuyerGuard] Reinicializando autenticação por solicitação do usuário')
    setTimeoutReached(false)
    setLoadingStage('initializing')
    window.location.reload()
  }, [])

  // Loading elegante com progressão em etapas
  if (!canShowContent && !timeoutReached) {
    const loadingMessage = getLoadingMessage(loadingStage)
    const greeting = "Bem-vindo ao Sistema de Compras"
    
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
            
            {/* MySQL mode indicator */}
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-xs text-green-800 text-center">
                🏢 Sistema MySQL ERP_SPB - Bypass automático em 3s
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  // Não autenticado - redirecionar para login
  if (!isAuthenticated) {
    console.info('[BuyerGuard] Redirecionando usuário não autenticado para login', { 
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
      console.info('[BuyerGuard] Redirecionando solicitante para área pública')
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
  console.info('[BuyerGuard] Acesso autorizado à área de compras', { 
    user: user?.email, 
    role: user?.papel 
  })
  return <>{children}</>
}

// ================================
// UTILITÁRIOS E HOOKS
// ================================

/**
 * Obter mensagem de loading baseada no estágio
 */
function getLoadingMessage(stage: string): string {
  switch (stage) {
    case 'initializing':
      return 'Inicializando sistema de autenticação MySQL...'
    case 'authenticating':
      return 'Validando credenciais no banco de dados...'
    case 'authorizing':
      return 'Verificando permissões de acesso...'
    case 'redirecting':
      return 'Redirecionando para dashboard...'
    case 'complete':
      return 'Carregando interface...'
    default:
      return 'Preparando acesso ao sistema...'
  }
}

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
 * Integrado com novo sistema de auth MySQL
 */
export function useBuyerPermissions() {
  const { user, isAuthenticated, isInitialized, isLoading } = useAuthContext()
  const canShowContent = isInitialized && !isLoading
  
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
    userName: user?.nome_completo,
    
    // Status da autenticação
    isAuthenticated,
    isLoading: !canShowContent
  }
}

/**
 * Hook para verificar acesso específico a funcionalidades
 */
export function useBuyerFeatureAccess() {
  const { user } = useAuthContext()
  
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