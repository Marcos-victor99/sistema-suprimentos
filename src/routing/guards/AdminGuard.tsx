/**
 * AdminGuard - Guard para rotas administrativas
 * Verifica se o usuário tem privilégios de administrador
 */

import React, { ReactNode, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '@/lib/auth'

interface AdminGuardProps {
  children: ReactNode
  fallback?: ReactNode
}

/**
 * Guard que protege rotas administrativas
 * Permite acesso apenas para usuários com papel 'admin'
 */
export function AdminGuard({ children, fallback }: AdminGuardProps) {
  const { user, isAuthenticated, isInitialized, isLoading } = useAuth()
  const location = useLocation()
  
  // Log de auditoria para tentativas de acesso administrativo
  useEffect(() => {
    if (isInitialized && !isLoading) {
      if (!isAuthenticated) {
        console.warn(`[AdminGuard] Tentativa de acesso não autenticado à área admin. Rota: ${location.pathname}`)
      } else if (user && !isAdmin(user.papel)) {
        console.warn(`[AdminGuard] Tentativa de acesso não autorizado à área admin. User: ${user.email}, Role: ${user.papel}, Rota: ${location.pathname}`)
        
        // Registrar tentativa de acesso não autorizado (implementar posteriormente)
        // auditService.logUnauthorizedAccess(user.id, location.pathname, 'admin_area')
      } else if (user) {
        console.log(`[AdminGuard] Acesso administrativo autorizado - User: ${user.email}, Rota: ${location.pathname}`)
      }
    }
  }, [isAuthenticated, isInitialized, isLoading, user, location.pathname])
  
  // Ainda carregando - mostrar loading
  if (isLoading || !isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500 mx-auto mb-2"></div>
          <p className="text-gray-600">Verificando privilégios administrativos...</p>
        </div>
      </div>
    )
  }
  
  // Não autenticado ou sem permissão
  if (!isAuthenticated || !user || !isAdmin(user.papel)) {
    if (fallback) {
      return <>{fallback}</>
    }
    
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <div className="text-8xl mb-6">👑</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Área Administrativa</h1>
          <p className="text-gray-600 mb-4">
            Esta área requer privilégios de administrador do sistema.
          </p>
          {user && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-yellow-800">
                <strong>Usuário atual:</strong> {user.nome_completo || user.email}
              </p>
              <p className="text-sm text-yellow-800">
                <strong>Perfil:</strong> {user.papel}
              </p>
              <p className="text-xs text-yellow-600 mt-2">
                Entre em contato com o administrador do sistema para solicitar acesso.
              </p>
            </div>
          )}
          <div className="space-y-4">
            <button
              onClick={() => window.history.back()}
              className="block w-full px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Voltar
            </button>
            <button
              onClick={() => window.location.href = '/compradores/dashboard'}
              className="block w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Ir para Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }
  
  // Usuário admin - renderizar children
  return <>{children}</>
}

/**
 * Verifica se um usuário é administrador
 */
function isAdmin(userRole: string | undefined): boolean {
  return userRole === 'admin'
}

/**
 * Hook para verificar privilégios administrativos
 */
export function useAdminPermissions() {
  const { user, isAuthenticated } = useAuth()
  
  const hasAdminAccess = isAuthenticated && isAdmin(user?.papel)
  
  return {
    hasAdminAccess,
    isAdmin: hasAdminAccess,
    canManageUsers: hasAdminAccess,
    canManageSystem: hasAdminAccess,
    canViewAuditLogs: hasAdminAccess,
    canManageRoles: hasAdminAccess,
    canDeleteData: hasAdminAccess,
    userRole: user?.papel
  }
}

/**
 * Higher-order component para proteger componentes administrativos
 */
export function withAdminAccess<P extends object>(
  Component: React.ComponentType<P>
) {
  return function AdminProtectedComponent(props: P) {
    const { hasAdminAccess } = useAdminPermissions()
    
    if (!hasAdminAccess) {
      return (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 font-medium">⚠️ Acesso Restrito</p>
          <p className="text-sm text-yellow-600">
            Este componente requer privilégios de administrador.
          </p>
        </div>
      )
    }
    
    return <Component {...props} />
  }
}

/**
 * Componente para mostrar conteúdo apenas para admins
 */
export function AdminOnly({ 
  children, 
  fallback 
}: { 
  children: ReactNode
  fallback?: ReactNode 
}) {
  const { hasAdminAccess } = useAdminPermissions()
  
  if (!hasAdminAccess) {
    return fallback ? <>{fallback}</> : null
  }
  
  return <>{children}</>
}

export default AdminGuard