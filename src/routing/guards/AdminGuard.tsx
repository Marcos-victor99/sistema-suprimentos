/**
 * AdminGuard Otimizado - Guard para rotas administrativas  
 * Integrado com novo sistema de autenticação e prompts inteligentes
 * - Timeout reduzido para 3 segundos
 * - Loading elegante com progressão
 * - Interface moderna para controle de acesso
 */

import React, { ReactNode, useEffect, useState, useCallback } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/providers/auth/AuthProvider'
import { usePrompts } from '@/hooks/usePrompts'
import { useAuthLoadingState } from '@/hooks/useAuthOptimized'

interface AdminGuardProps {
  children: ReactNode
  fallback?: ReactNode
}

/**
 * Guard otimizado que protege rotas administrativas
 * Permite acesso apenas para usuários com papel 'admin'
 */
export function AdminGuard({ children, fallback }: AdminGuardProps) {
  const { user, isAuthenticated, isInitialized, isLoading, retry } = useAuth()
  const { isInitializing, isReady, hasError, canShowContent } = useAuthLoadingState()
  const prompts = usePrompts({ userRole: 'admin', module: 'AdminGuard' })
  const location = useLocation()
  
  // Estados de loading progressivo
  const [loadingStage, setLoadingStage] = useState<'initializing' | 'authenticating' | 'authorizing' | 'complete'>('initializing')
  const [timeoutReached, setTimeoutReached] = useState(false)
  
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true'
  
  // Mapeamento de progresso para admin
  const stageToProgress = {
    initializing: 0.25,
    authenticating: 0.5,
    authorizing: 0.8,
    complete: 1.0
  }
  
  // Progressão de loading específica para admin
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
  
  // Timeout reduzido específico para área admin (mais rígido)
  useEffect(() => {
    if (isInitializing || isLoading) {
      const timer = setTimeout(() => {
        prompts.log('CRITICAL', 'Timeout crítico no AdminGuard - área sensível', {
          stage: loadingStage,
          user: user?.email,
          location: location.pathname
        })
        setTimeoutReached(true)
      }, 3000) // 3 segundos para admin (área sensível)
      
      return () => clearTimeout(timer)
    }
  }, [isInitializing, isLoading, loadingStage, user, location.pathname, prompts])
  
  // Log de auditoria crítico com sistema de prompts
  useEffect(() => {
    if (isReady) {
      if (!isAuthenticated) {
        prompts.log('CRITICAL', 'Tentativa de acesso administrativo sem autenticação', { 
          rota: location.pathname,
          ip: '192.168.1.1', // TODO: capturar IP real
          userAgent: navigator.userAgent 
        })
      } else if (user && !isAdmin(user.papel)) {
        prompts.log('CRITICAL', 'Tentativa de escalação de privilégios detectada', { 
          user: user.email, 
          role: user.papel, 
          tentativa: location.pathname,
          timestamp: new Date().toISOString()
        })
        // TODO: Implementar notificação imediata para admins
      } else if (user) {
        prompts.log('INFO', 'Acesso administrativo autorizado', { 
          admin: user.email,
          rota: location.pathname,
          sessionId: 'session_123' // TODO: capturar session real
        })
      }
    }
  }, [isReady, isAuthenticated, user, location.pathname, prompts])
  
  // Callback para retry com logging crítico
  const handleRetry = useCallback(() => {
    prompts.log('WARNING', 'Retry solicitado em área administrativa')
    setTimeoutReached(false)
    setLoadingStage('initializing')
    
    if (retry) {
      retry()
    } else {
      prompts.log('ERROR', 'Sistema de retry falhou - recarregando página')
      window.location.reload()
    }
  }, [retry, prompts])
  
  // Loading elegante e seguro para área admin
  if (!canShowContent && !timeoutReached) {
    const loadingMessage = prompts.showAuthLoading(loadingStage)
    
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
              Verificando privilégios executivos...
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
            
            {/* Aviso de área crítica */}
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-xs text-red-800 text-center font-medium">
                🔐 ÁREA DE ALTA SEGURANÇA 🔐
              </p>
              <p className="text-xs text-red-600 text-center mt-1">
                Acesso monitorado e registrado
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  // Não autenticado - redirecionar para login
  if (!isAuthenticated) {
    prompts.log('CRITICAL', 'Tentativa de acesso administrativo sem login', { 
      from: location.pathname 
    })
    return <Navigate to="/login/comprador" state={{ from: location.pathname }} replace />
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
  prompts.log('INFO', 'Acesso administrativo concedido', { 
    admin: user.email, 
    rota: location.pathname,
    timestamp: new Date().toISOString()
  })
  return <>{children}</>
}

// ================================
// UTILITÁRIOS E HOOKS OTIMIZADOS
// ================================

/**
 * Verifica se um usuário é administrador
 * Função crítica para segurança do sistema
 */
function isAdmin(userRole: string | undefined): boolean {
  return userRole === 'admin'
}

/**
 * Hook otimizado para verificar privilégios administrativos
 * Integrado com sistema de loading e prompts inteligentes
 */
export function useAdminPermissions() {
  const { user, isAuthenticated } = useAuth()
  const { canShowContent } = useAuthLoadingState()
  const prompts = usePrompts({ userRole: 'admin', module: 'AdminPermissions' })
  
  const hasAdminAccess = isAuthenticated && isAdmin(user?.papel)
  
  // Log de verificação de privilégios
  useEffect(() => {
    if (canShowContent && isAuthenticated) {
      if (hasAdminAccess) {
        prompts.log('INFO', 'Privilégios administrativos confirmados', { user: user?.email })
      } else {
        prompts.log('WARNING', 'Privilégios administrativos negados', { 
          user: user?.email, 
          role: user?.papel 
        })
      }
    }
  }, [hasAdminAccess, canShowContent, isAuthenticated, user, prompts])
  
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
  const prompts = usePrompts({ userRole: 'admin', module: 'CriticalAccess' })
  
  const requireCriticalAccess = useCallback((operation: string) => {
    if (!hasAdminAccess || !isSecureSession) {
      prompts.log('CRITICAL', `Operação crítica bloqueada: ${operation}`, {
        hasAdmin: hasAdminAccess,
        isSecure: isSecureSession,
        timestamp: new Date().toISOString()
      })
      throw new Error(`Acesso negado para operação crítica: ${operation}`)
    }
    
    prompts.log('INFO', `Operação crítica autorizada: ${operation}`)
  }, [hasAdminAccess, isSecureSession, prompts])
  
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
    const prompts = usePrompts({ userRole: 'admin' })
    
    const canAccess = options?.requireSecureSession 
      ? hasAdminAccess && isSecureSession 
      : hasAdminAccess
    
    useEffect(() => {
      if (options?.logAccess) {
        prompts.log('INFO', 'Tentativa de acesso a componente protegido', {
          component: Component.displayName || Component.name,
          hasAccess: canAccess
        })
      }
    }, [canAccess, prompts])
    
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