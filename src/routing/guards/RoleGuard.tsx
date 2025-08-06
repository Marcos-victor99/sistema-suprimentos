/**
 * RoleGuard - Guard flexível baseado em roles/perfis
 * Permite configurar múltiplos roles permitidos
 */

import React, { ReactNode, useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/lib/auth'
import { SecurityLogger } from './SecurityLogger'

export interface RoleGuardProps {
  children: ReactNode
  allowedRoles: string[]
  redirectTo?: string
  fallback?: ReactNode
  requireAll?: boolean // Se true, usuário deve ter TODOS os roles
  logAccess?: boolean
  errorMessage?: string
}

/**
 * Guard baseado em roles que permite configurar múltiplos perfis
 * Útil para rotas que podem ser acessadas por diferentes tipos de usuário
 */
export function RoleGuard({
  children,
  allowedRoles,
  redirectTo,
  fallback,
  requireAll = false,
  logAccess = true,
  errorMessage
}: RoleGuardProps) {
  const { user, isAuthenticated, isInitialized, isLoading } = useAuth()
  const location = useLocation()
  
  // Log de auditoria
  useEffect(() => {
    if (isInitialized && !isLoading && logAccess) {
      if (!isAuthenticated) {
        SecurityLogger.logUnauthorizedAccess({
          route: location.pathname,
          reason: 'not_authenticated',
          requiredRoles: allowedRoles,
          timestamp: new Date()
        })
      } else if (user && !hasRequiredRoles(user.papel, allowedRoles, requireAll)) {
        SecurityLogger.logUnauthorizedAccess({
          route: location.pathname,
          reason: 'insufficient_permissions',
          user: {
            id: user.id,
            email: user.email,
            role: user.papel
          },
          requiredRoles: allowedRoles,
          requireAll,
          timestamp: new Date()
        })
      } else if (user) {
        SecurityLogger.logAuthorizedAccess({
          route: location.pathname,
          user: {
            id: user.id,
            email: user.email,
            role: user.papel
          },
          allowedRoles,
          timestamp: new Date()
        })
      }
    }
  }, [isAuthenticated, isInitialized, isLoading, user, location.pathname, allowedRoles, requireAll, logAccess])
  
  // Loading state
  if (isLoading || !isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
          <p className="text-gray-600">Verificando permissões...</p>
        </div>
      </div>
    )
  }
  
  // Not authenticated
  if (!isAuthenticated) {
    if (redirectTo) {
      return (
        <Navigate 
          to={redirectTo} 
          state={{ from: location.pathname }} 
          replace 
        />
      )
    }
    
    // Default redirect based on required roles
    const defaultRedirect = allowedRoles.includes('admin') 
      ? '/login/comprador'
      : allowedRoles.some(role => ['comprador', 'aprovador'].includes(role))
        ? '/login/comprador'
        : '/login'
    
    return (
      <Navigate 
        to={defaultRedirect} 
        state={{ from: location.pathname }} 
        replace 
      />
    )
  }
  
  // Authenticated but insufficient permissions
  if (!user || !hasRequiredRoles(user.papel, allowedRoles, requireAll)) {
    if (fallback) {
      return <>{fallback}</>
    }
    
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <div className="text-8xl mb-6">🔒</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Acesso Restrito</h1>
          <p className="text-gray-600 mb-4">
            {errorMessage || 'Você não tem permissão para acessar esta área.'}
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="text-sm text-blue-800">
              <p><strong>Seu perfil:</strong> {user?.papel || 'Desconhecido'}</p>
              <p><strong>Perfis necessários:</strong> {allowedRoles.join(', ')}</p>
              {requireAll && (
                <p className="text-xs text-blue-600 mt-2">
                  * É necessário ter todos os perfis listados
                </p>
              )}
            </div>
          </div>
          
          <div className="space-y-3">
            <button
              onClick={() => window.history.back()}
              className="block w-full px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Voltar
            </button>
            
            <button
              onClick={() => {
                const dashboard = canAccessBuyerArea(user?.papel) 
                  ? '/compradores/dashboard' 
                  : '/'
                window.location.href = dashboard
              }}
              className="block w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Ir para Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }
  
  // Authorized access
  return <>{children}</>
}

/**
 * Verifica se o usuário tem os roles necessários
 */
function hasRequiredRoles(
  userRole: string | undefined, 
  allowedRoles: string[], 
  requireAll: boolean = false
): boolean {
  if (!userRole) return false
  
  if (requireAll) {
    // Usuário deve ter todos os roles (cenário menos comum)
    return allowedRoles.every(role => userRole === role)
  } else {
    // Usuário precisa ter pelo menos um dos roles
    return allowedRoles.includes(userRole)
  }
}

/**
 * Helper para verificar se pode acessar área de compradores
 */
function canAccessBuyerArea(userRole: string | undefined): boolean {
  if (!userRole) return false
  return ['comprador', 'admin', 'aprovador'].includes(userRole)
}

/**
 * Hook para verificar roles específicos
 */
export function useRolePermissions(requiredRoles: string[], requireAll: boolean = false) {
  const { user, isAuthenticated } = useAuth()
  
  const hasPermission = isAuthenticated && hasRequiredRoles(user?.papel, requiredRoles, requireAll)
  
  return {
    hasPermission,
    userRole: user?.papel,
    isAuthenticated,
    hasAnyRole: (roles: string[]) => hasRequiredRoles(user?.papel, roles, false),
    hasAllRoles: (roles: string[]) => hasRequiredRoles(user?.papel, roles, true),
    isRole: (role: string) => user?.papel === role
  }
}

/**
 * HOC para proteger componentes com base em roles
 */
export function withRoleAccess<P extends object>(
  Component: React.ComponentType<P>,
  allowedRoles: string[],
  options: {
    requireAll?: boolean
    fallback?: ReactNode
    errorMessage?: string
  } = {}
) {
  return function RoleProtectedComponent(props: P) {
    const { hasPermission } = useRolePermissions(allowedRoles, options.requireAll)
    
    if (!hasPermission) {
      return options.fallback ? (
        <>{options.fallback}</>
      ) : (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 font-medium">⚠️ Acesso Restrito</p>
          <p className="text-sm text-yellow-600">
            {options.errorMessage || 'Este componente requer permissões específicas.'}
          </p>
        </div>
      )
    }
    
    return <Component {...props} />
  }
}

/**
 * Componente condicional baseado em roles
 */
export function RoleOnly({ 
  children, 
  allowedRoles,
  requireAll = false,
  fallback 
}: { 
  children: ReactNode
  allowedRoles: string[]
  requireAll?: boolean
  fallback?: ReactNode 
}) {
  const { hasPermission } = useRolePermissions(allowedRoles, requireAll)
  
  if (!hasPermission) {
    return fallback ? <>{fallback}</> : null
  }
  
  return <>{children}</>
}

export default RoleGuard