/**
 * BuyerGuard - Guard para rotas de compradores
 * Verifica se o usuário está autenticado e tem perfil de comprador ou admin
 */

import React, { ReactNode, useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/lib/auth'

interface BuyerGuardProps {
  children: ReactNode
  fallback?: ReactNode
}

/**
 * Guard que protege rotas de compradores
 * Permite acesso para usuários com papel 'comprador' ou 'admin'
 */
export function BuyerGuard({ children, fallback }: BuyerGuardProps) {
  const { user, isAuthenticated, isInitialized, isLoading } = useAuth()
  const location = useLocation()
  
  // Log de auditoria para tentativas de acesso
  useEffect(() => {
    if (isInitialized && !isLoading) {
      if (!isAuthenticated) {
        console.log(`[BuyerGuard] Acesso negado - Usuário não autenticado. Rota: ${location.pathname}`)
      } else if (user && !canAccessBuyerArea(user.papel)) {
        console.log(`[BuyerGuard] Acesso negado - Usuário sem permissão. User: ${user.email}, Role: ${user.papel}, Rota: ${location.pathname}`)
      } else if (user) {
        console.log(`[BuyerGuard] Acesso autorizado - User: ${user.email}, Role: ${user.papel}, Rota: ${location.pathname}`)
      }
    }
  }, [isAuthenticated, isInitialized, isLoading, user, location.pathname])
  
  // Ainda carregando - mostrar loading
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
  
  // Não autenticado - redirecionar para login
  if (!isAuthenticated) {
    return (
      <Navigate 
        to="/login/comprador" 
        state={{ from: location.pathname }} 
        replace 
      />
    )
  }
  
  // Autenticado mas sem permissão - mostrar fallback ou redirecionar
  if (!user || !canAccessBuyerArea(user.papel)) {
    if (fallback) {
      return <>{fallback}</>
    }
    
    // Se for um usuário comum (solicitante), redirecionar para área pública
    if (user?.papel === 'solicitante') {
      return <Navigate to="/" replace />
    }
    
    // Outros casos - acesso negado
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <div className="text-8xl mb-6">🚫</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Acesso Restrito</h1>
          <p className="text-gray-600 mb-4">
            Esta área é restrita para compradores e administradores.
          </p>
          <p className="text-sm text-gray-500 mb-8">
            Seu perfil atual: <strong>{user?.papel || 'Desconhecido'}</strong>
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Voltar para área pública
          </button>
        </div>
      </div>
    )
  }
  
  // Usuário autorizado - renderizar children
  return <>{children}</>
}

/**
 * Verifica se um usuário pode acessar a área de compradores
 */
function canAccessBuyerArea(userRole: string | undefined): boolean {
  if (!userRole) return false
  
  const allowedRoles = ['comprador', 'admin', 'aprovador']
  return allowedRoles.includes(userRole)
}

/**
 * Hook para verificar permissões de comprador
 */
export function useBuyerPermissions() {
  const { user, isAuthenticated } = useAuth()
  
  return {
    canAccessBuyerArea: isAuthenticated && canAccessBuyerArea(user?.papel),
    isComprador: user?.papel === 'comprador',
    isAdmin: user?.papel === 'admin',
    isAprovador: user?.papel === 'aprovador',
    userRole: user?.papel
  }
}

export default BuyerGuard