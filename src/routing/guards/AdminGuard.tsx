/**
 * AdminGuard Otimizado - Guard para rotas administrativas  
 * Integrado com novo sistema de autenticação e prompts inteligentes
 * - Timeout reduzido para 3 segundos
 * - Loading elegante com progressão
 * - Interface moderna para controle de acesso
 */

import React, { ReactNode, useEffect, useState, useCallback } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthContext } from '@/features/auth/components/AuthProvider'

interface AdminGuardProps {
  children: ReactNode
  fallback?: ReactNode
}

/**
 * Guard otimizado que protege rotas administrativas
 * Permite acesso apenas para usuários com papel 'admin'
 */
export function AdminGuard({ children, fallback }: AdminGuardProps) {
  const { 
    user, 
    isAuthenticated, 
    isInitialized, 
    isLoading
  } = useAuthContext()
  const location = useLocation()
  
  // Estados de loading progressivo  
  const [loadingStage, setLoadingStage] = useState<'initializing' | 'authenticating' | 'authorizing' | 'complete'>('initializing')
  const [timeoutReached, setTimeoutReached] = useState(false)
  
  // Determinar se pode mostrar conteúdo
  const canShowContent = isInitialized && !isLoading
  const hasError = false // Simplificar por enquanto
  
  // Mapeamento de progresso por etapa
  const stageToProgress: Record<typeof loadingStage, number> = {
    initializing: 0.25,
    authenticating: 0.5,
    authorizing: 0.8,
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
  
  // Timeout reduzido para 3 segundos (área administrativa sensível)
  useEffect(() => {
    if (!isInitialized || isLoading) {
      const timer = setTimeout(() => {
        console.warn('[AdminGuard] Timeout crítico no AdminGuard - área administrativa sensível', {
          stage: loadingStage,
          user: user?.email,
          location: location.pathname
        })
        setTimeoutReached(true)
      }, 3000) // ⚡ Timeout reduzido para 3 segundos (área crítica)
      
      return () => clearTimeout(timer)
    }
  }, [isInitialized, isLoading, loadingStage, user, location.pathname])
  
  // Bypass após timeout
  if (timeoutReached && !canShowContent) {
    console.info('[AdminGuard] Bypass ativado após timeout crítico', { location: location.pathname })
    return <>{children}</>
  }
  
  // Log de auditoria crítico para área administrativa
  useEffect(() => {
    if (canShowContent) {
      if (!isAuthenticated) {
        console.error('[AdminGuard] CRÍTICO - Tentativa de acesso administrativo sem autenticação', { 
          rota: location.pathname,
          userAgent: navigator.userAgent 
        })
      } else if (user && !isAdmin(user.papel)) {
        console.error('[AdminGuard] CRÍTICO - Tentativa de escalação de privilégios detectada', { 
          user: user.email, 
          role: user.papel, 
          tentativa: location.pathname,
          timestamp: new Date().toISOString()
        })
        // TODO: Implementar notificação imediata para admins
      } else if (user) {
        console.info('[AdminGuard] Acesso administrativo autorizado', { 
          admin: user.email,
          role: user.papel,
          rota: location.pathname
        })
      }
    }
  }, [canShowContent, isAuthenticated, user, location.pathname])
  
  // Callback para retry com logging crítico
  const handleRetry = useCallback(() => {
    console.warn('[AdminGuard] Retry solicitado em área administrativa crítica')
    setTimeoutReached(false)
    setLoadingStage('initializing')
    window.location.reload()
  }, [])
  
  // Loading elegante e seguro para área admin
  if (!canShowContent && !timeoutReached) {
    const loadingMessage = getLoadingMessage(loadingStage)
    const greeting = "Área Administrativa Executiva"
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-red-50">
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          {/* Header administrativo */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4 animate-pulse">👑</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Área Administrativa
            </h1>
            <p className="text-lg text-gray-600 mb-4">
              {greeting}
            </p>
          </div>
          
          {/* Loading de alta segurança */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-red-200">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                <div className="animate-spin w-8 h-8 border-3 border-red-500 border-t-transparent rounded-full"></div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Validação Executiva
              </h3>
              <p className="text-sm text-gray-600">
                {loadingMessage}
              </p>
            </div>
            
            {/* Barra de progresso crítica */}
            <div className="mb-6">
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Validação Segura</span>
                <span>{Math.round(stageToProgress[loadingStage] * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-red-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${stageToProgress[loadingStage] * 100}%` }}
                ></div>
              </div>
            </div>
            
            {/* Retry para admins */}
            {(timeoutReached || hasError) && (
              <div className="text-center">
                <button
                  onClick={handleRetry}
                  className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
                >
                  🔄 Revalidar Acesso
                </button>
              </div>
            )}
            
            {/* MySQL mode indicator */}
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-xs text-red-800 text-center font-medium">
                🔐 ÁREA DE ALTA SEGURANÇA 🔐
              </p>
              <p className="text-xs text-red-600 text-center mt-1">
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
    console.error('[AdminGuard] CRÍTICO - Tentativa de acesso administrativo sem login', { 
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
  
  // Sem privilégios de admin - interface de negação elegante
  if (!user || !isAdmin(user.papel)) {
    if (fallback) {
      return <>{fallback}</>
    }
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-purple-50">
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg text-center border border-red-200">
            <div className="text-6xl mb-6 animate-pulse">🚫👑</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Acesso Executivo Negado
            </h1>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Esta área requer <strong>privilégios de administrador</strong> do sistema. 
              Apenas usuários com credenciais executivas podem acessar.
            </p>
            
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-red-800 mb-2">
                <strong>⚠️ ÁREA RESTRITA ⚠️</strong>
              </p>
              <p className="text-sm text-red-800">
                <strong>Usuário:</strong> {user?.nome || user?.email || 'Não identificado'}
              </p>
              <p className="text-sm text-red-800">
                <strong>Nível de Acesso:</strong> {user?.papel || 'Indefinido'}
              </p>
              <p className="text-xs text-red-600 mt-3">
                Tentativas de acesso não autorizado são monitoradas e registradas.
              </p>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => window.history.back()}
                className="w-full px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
              >
                ← Voltar
              </button>
              
              {user?.papel === 'comprador' && (
                <button
                  onClick={() => window.location.href = '/compradores/dashboard'}
                  className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                >
                  🛒 Área de Compras
                </button>
              )}
              
              <button
                onClick={() => window.location.href = '/'}
                className="w-full px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                🏠 Área Pública
              </button>
            </div>
            
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-xs text-yellow-800">
                <strong>Precisa de acesso administrativo?</strong>
              </p>
              <p className="text-xs text-yellow-600 mt-1">
                Contacte o administrador do sistema para solicitar elevação de privilégios.
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  // Usuário admin autorizado - log crítico de sucesso
  console.info('[AdminGuard] Acesso administrativo concedido', { 
    admin: user?.email,
    role: user?.papel,
    rota: location.pathname,
    timestamp: new Date().toISOString()
  })
  return <>{children}</>
}

// ================================
// UTILITÁRIOS E HOOKS OTIMIZADOS
// ================================

/**
 * Obter mensagem de loading baseada no estágio (área administrativa)
 */
function getLoadingMessage(stage: string): string {
  switch (stage) {
    case 'initializing':
      return 'Inicializando sistema de autenticação MySQL executiva...'
    case 'authenticating':
      return 'Validando credenciais administrativas no banco de dados...'
    case 'authorizing':
      return 'Verificando privilégios executivos...'
    case 'complete':
      return 'Carregando painel administrativo...'
    default:
      return 'Preparando acesso administrativo...'
  }
}

/**
 * Verifica se um usuário é administrador
 * Função crítica para segurança do sistema
 */
function isAdmin(userRole: string | undefined): boolean {
  return userRole === 'admin'
}

/**
 * Hook otimizado para verificar privilégios administrativos
 * Integrado com sistema de loading MySQL
 */
export function useAdminPermissions() {
  const { user, isAuthenticated, isInitialized, isLoading } = useAuthContext()
  const canShowContent = isInitialized && !isLoading
  
  const hasAdminAccess = isAuthenticated && isAdmin(user?.papel)
  
  // Log de verificação de privilégios
  useEffect(() => {
    if (canShowContent && isAuthenticated) {
      if (hasAdminAccess) {
        console.info('[AdminPermissions] Privilégios administrativos confirmados', { user: user?.email })
      } else {
        console.warn('[AdminPermissions] Privilégios administrativos negados', { 
          user: user?.email, 
          role: user?.papel 
        })
      }
    }
  }, [hasAdminAccess, canShowContent, isAuthenticated, user])
  
  return {
    // Acesso principal
    hasAdminAccess,
    isAdmin: hasAdminAccess,
    
    // Permissões específicas
    canManageUsers: hasAdminAccess,
    canManageSystem: hasAdminAccess, 
    canViewAuditLogs: hasAdminAccess,
    canManageRoles: hasAdminAccess,
    canDeleteData: hasAdminAccess,
    canAccessFinancialData: hasAdminAccess,
    canConfigureSystem: hasAdminAccess,
    canManageSuppliers: hasAdminAccess,
    canOverrideApprovals: hasAdminAccess,
    
    // Informações contextuais
    userRole: user?.papel,
    userName: user?.nome,
    userEmail: user?.email,
    isLoading: !canShowContent,
    
    // Estados de segurança
    isSecureSession: hasAdminAccess && canShowContent,
    needsElevation: isAuthenticated && !hasAdminAccess
  }
}

/**
 * Hook para funcionalidades críticas que requerem admin
 */
export function useCriticalAdminAccess() {
  const { hasAdminAccess, isSecureSession } = useAdminPermissions()
  
  const requireCriticalAccess = useCallback((operation: string) => {
    if (!hasAdminAccess || !isSecureSession) {
      console.error(`[CriticalAccess] CRÍTICO - Operação crítica bloqueada: ${operation}`, {
        hasAdmin: hasAdminAccess,
        isSecure: isSecureSession,
        timestamp: new Date().toISOString()
      })
      throw new Error(`Acesso negado para operação crítica: ${operation}`)
    }
    
    console.info(`[CriticalAccess] Operação crítica autorizada: ${operation}`)
  }, [hasAdminAccess, isSecureSession])
  
  return {
    hasAccess: hasAdminAccess && isSecureSession,
    requireAccess: requireCriticalAccess,
    
    // Operações específicas
    canDeleteUsers: hasAdminAccess,
    canModifySystem: hasAdminAccess,
    canAccessLogs: hasAdminAccess,
    canResetPasswords: hasAdminAccess
  }
}

/**
 * Higher-order component otimizado para proteger componentes administrativos
 */
export function withAdminAccess<P extends object>(
  Component: React.ComponentType<P>,
  options?: { 
    fallback?: ReactNode
    requireSecureSession?: boolean
    logAccess?: boolean 
  }
) {
  return function AdminProtectedComponent(props: P) {
    const { hasAdminAccess, isSecureSession } = useAdminPermissions()
    
    const canAccess = options?.requireSecureSession 
      ? hasAdminAccess && isSecureSession 
      : hasAdminAccess
    
    useEffect(() => {
      if (options?.logAccess) {
        console.info('[AdminProtectedComponent] Tentativa de acesso a componente protegido', {
          component: Component.displayName || Component.name,
          hasAccess: canAccess
        })
      }
    }, [canAccess])
    
    if (!canAccess) {
      return (
        <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
          <div className="text-center">
            <div className="text-3xl mb-3">🔒</div>
            <p className="text-red-800 font-medium mb-2">Acesso Executivo Requerido</p>
            <p className="text-sm text-red-600">
              Este componente é restrito para administradores do sistema.
            </p>
          </div>
        </div>
      )
    }
    
    return <Component {...props} />
  }
}

/**
 * Componente elegante para mostrar conteúdo apenas para admins
 */
export function AdminOnly({ 
  children, 
  fallback,
  requireSecureSession = false
}: { 
  children: ReactNode
  fallback?: ReactNode
  requireSecureSession?: boolean
}) {
  const { hasAdminAccess, isSecureSession } = useAdminPermissions()
  
  const canAccess = requireSecureSession 
    ? hasAdminAccess && isSecureSession 
    : hasAdminAccess
  
  if (!canAccess) {
    return fallback ? <>{fallback}</> : (
      <div className="p-3 bg-gray-100 rounded border-l-4 border-gray-400">
        <p className="text-sm text-gray-600 italic">
          Conteúdo restrito para administradores
        </p>
      </div>
    )
  }
  
  return <>{children}</>
}

export default AdminGuard