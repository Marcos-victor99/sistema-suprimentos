import React, { ReactNode, Suspense, useMemo } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth, usePermissions } from '../hooks'
import type { Role, Permission } from '@/shared/types'

/**
 * Loading component padrão para rotas protegidas
 */
const DefaultLoadingComponent: React.FC = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
  </div>
)

/**
 * Página de acesso negado
 */
const AccessDeniedPage: React.FC<{ 
  message?: string 
  redirectPath?: string 
}> = ({ 
  message = "Você não tem permissão para acessar esta página.",
  redirectPath = "/"
}) => (
  <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
    <div className="max-w-md">
      <div className="text-6xl text-red-500 mb-4">🚫</div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        Acesso Negado
      </h1>
      <p className="text-gray-600 mb-6">
        {message}
      </p>
      <button
        onClick={() => window.location.href = redirectPath}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Voltar ao Início
      </button>
    </div>
  </div>
)

/**
 * Configuração para proteção de rota
 */
export interface RouteProtectionConfig {
  // Exige que o usuário esteja logado
  requireAuth?: boolean
  
  // Papeis necessários (qualquer um dos listados)
  requiredRoles?: Role[]
  
  // Permissões necessárias (todas devem ser satisfeitas)
  requiredPermissions?: Permission[]
  
  // Verificação customizada
  customCheck?: (user: any, permissions: any) => boolean | Promise<boolean>
  
  // Página de redirecionamento quando não autenticado
  redirectTo?: string
  
  // Página para acesso negado
  fallbackComponent?: React.ComponentType<any>
  
  // Loading component customizado
  loadingComponent?: React.ComponentType<any>
  
  // Middleware adicional
  middleware?: Array<(user: any, location: any) => boolean | Promise<boolean>>
}

/**
 * Props do componente ProtectedRoute
 */
interface ProtectedRouteProps extends RouteProtectionConfig {
  children: ReactNode
}

/**
 * Componente para proteger rotas baseado em autenticação e permissões
 * Suporta lazy loading, middleware e redirecionamentos inteligentes
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = true,
  requiredRoles = [],
  requiredPermissions = [],
  customCheck,
  redirectTo = '/login',
  fallbackComponent: FallbackComponent = AccessDeniedPage,
  loadingComponent: LoadingComponent = DefaultLoadingComponent,
  middleware = []
}) => {
  const location = useLocation()
  const auth = useAuth()
  const permissions = usePermissions()

  const {
    isLoggedIn,
    isLoading,
    isInitialized,
    rawUser
  } = auth

  // Memoizar verificações para otimizar performance
  const accessCheck = useMemo(async () => {
    // Aguardar inicialização da auth
    if (!isInitialized) {
      return { allowed: false, loading: true }
    }

    // Se não exige autenticação, sempre permitir
    if (!requireAuth) {
      return { allowed: true, loading: false }
    }

    // Verificar se está logado
    if (!isLoggedIn || !rawUser) {
      return { 
        allowed: false, 
        loading: false, 
        needsAuth: true,
        redirectTo: redirectTo 
      }
    }

    // Verificar papeis necessários
    if (requiredRoles.length > 0) {
      const hasRequiredRole = permissions.hasAnyPermission(
        requiredRoles.map(role => `role.${role}`)
      )
      if (!hasRequiredRole) {
        return { 
          allowed: false, 
          loading: false, 
          reason: `Acesso restrito aos papeis: ${requiredRoles.join(', ')}` 
        }
      }
    }

    // Verificar permissões necessárias
    if (requiredPermissions.length > 0) {
      const hasAllPermissions = permissions.hasAllPermissions(requiredPermissions)
      if (!hasAllPermissions) {
        return { 
          allowed: false, 
          loading: false, 
          reason: `Permissões necessárias: ${requiredPermissions.join(', ')}` 
        }
      }
    }

    // Executar verificação customizada
    if (customCheck) {
      try {
        const customResult = await customCheck(rawUser, permissions)
        if (!customResult) {
          return { 
            allowed: false, 
            loading: false, 
            reason: 'Verificação customizada falhou' 
          }
        }
      } catch (error) {
        console.error('Erro na verificação customizada:', error)
        return { 
          allowed: false, 
          loading: false, 
          reason: 'Erro na verificação de acesso' 
        }
      }
    }

    // Executar middleware
    for (const middlewareFn of middleware) {
      try {
        const middlewareResult = await middlewareFn(rawUser, location)
        if (!middlewareResult) {
          return { 
            allowed: false, 
            loading: false, 
            reason: 'Middleware negou acesso' 
          }
        }
      } catch (error) {
        console.error('Erro no middleware:', error)
        return { 
          allowed: false, 
          loading: false, 
          reason: 'Erro no middleware de autenticação' 
        }
      }
    }

    return { allowed: true, loading: false }
  }, [
    isInitialized,
    requireAuth,
    isLoggedIn,
    rawUser,
    requiredRoles,
    requiredPermissions,
    customCheck,
    middleware,
    location,
    permissions,
    redirectTo
  ])

  // Aguardar verificação assíncrona
  const [checkResult, setCheckResult] = React.useState<{
    allowed: boolean
    loading: boolean
    needsAuth?: boolean
    redirectTo?: string
    reason?: string
  }>({ allowed: false, loading: true })

  React.useEffect(() => {
    Promise.resolve(accessCheck).then(setCheckResult)
  }, [accessCheck])

  // Mostrar loading se ainda não inicializou ou está verificando
  if (isLoading || checkResult.loading) {
    return (
      <Suspense fallback={<LoadingComponent />}>
        <LoadingComponent />
      </Suspense>
    )
  }

  // Redirecionar para login se não autenticado
  if (checkResult.needsAuth) {
    return (
      <Navigate 
        to={checkResult.redirectTo || redirectTo} 
        state={{ 
          from: location.pathname,
          reason: 'authentication_required' 
        }} 
        replace 
      />
    )
  }

  // Mostrar página de acesso negado se não tem permissão
  if (!checkResult.allowed) {
    return (
      <Suspense fallback={<LoadingComponent />}>
        <FallbackComponent 
          message={checkResult.reason}
          redirectPath="/"
        />
      </Suspense>
    )
  }

  // Renderizar conteúdo protegido
  return (
    <Suspense fallback={<LoadingComponent />}>
      {children}
    </Suspense>
  )
}

/**
 * HOC para proteger componentes com configuração inline
 */
export function withProtection<P extends object>(
  Component: React.ComponentType<P>,
  config: RouteProtectionConfig
) {
  const ProtectedComponent: React.FC<P> = (props) => (
    <ProtectedRoute {...config}>
      <Component {...props} />
    </ProtectedRoute>
  )

  ProtectedComponent.displayName = `withProtection(${Component.displayName || Component.name})`
  
  return ProtectedComponent
}

/**
 * Hook personalizado para verificar acesso a uma rota
 */
export function useRouteAccess(config: Omit<RouteProtectionConfig, 'children'>) {
  const auth = useAuth()
  const permissions = usePermissions()
  const location = useLocation()

  const {
    requireAuth = true,
    requiredRoles = [],
    requiredPermissions = [],
    customCheck,
    middleware = []
  } = config

  const {
    isLoggedIn,
    isLoading,
    isInitialized,
    rawUser
  } = auth

  return useMemo(() => {
    // Ainda carregando
    if (isLoading || !isInitialized) {
      return { hasAccess: false, isLoading: true, reason: null }
    }

    // Se não exige auth, sempre tem acesso
    if (!requireAuth) {
      return { hasAccess: true, isLoading: false, reason: null }
    }

    // Verificar autenticação
    if (!isLoggedIn || !rawUser) {
      return { 
        hasAccess: false, 
        isLoading: false, 
        reason: 'not_authenticated' 
      }
    }

    // Verificar papeis
    if (requiredRoles.length > 0) {
      const hasRole = requiredRoles.some(role => permissions.hasRole(role))
      if (!hasRole) {
        return { 
          hasAccess: false, 
          isLoading: false, 
          reason: 'insufficient_role' 
        }
      }
    }

    // Verificar permissões
    if (requiredPermissions.length > 0) {
      const hasPermissions = permissions.hasAllPermissions(requiredPermissions)
      if (!hasPermissions) {
        return { 
          hasAccess: false, 
          isLoading: false, 
          reason: 'insufficient_permissions' 
        }
      }
    }

    return { hasAccess: true, isLoading: false, reason: null }
  }, [
    isLoading,
    isInitialized,
    requireAuth,
    isLoggedIn,
    rawUser,
    requiredRoles,
    requiredPermissions,
    permissions
  ])
}

// Componentes de conveniência para casos comuns

/**
 * Rota que requer apenas login
 */
export const AuthenticatedRoute: React.FC<{ children: ReactNode }> = ({ children }) => (
  <ProtectedRoute requireAuth={true}>
    {children}
  </ProtectedRoute>
)

/**
 * Rota apenas para admins
 */
export const AdminRoute: React.FC<{ children: ReactNode }> = ({ children }) => (
  <ProtectedRoute 
    requireAuth={true} 
    requiredRoles={['admin']}
  >
    {children}
  </ProtectedRoute>
)

/**
 * Rota para compradores e admins
 */
export const BuyerRoute: React.FC<{ children: ReactNode }> = ({ children }) => (
  <ProtectedRoute 
    requireAuth={true} 
    requiredRoles={['admin', 'comprador']}
  >
    {children}
  </ProtectedRoute>
)

/**
 * Rota para aprovadores e admins
 */
export const ApproverRoute: React.FC<{ children: ReactNode }> = ({ children }) => (
  <ProtectedRoute 
    requireAuth={true} 
    requiredRoles={['admin', 'aprovador']}
  >
    {children}
  </ProtectedRoute>
)

/**
 * Rota pública (não requer autenticação)
 */
export const PublicRoute: React.FC<{ children: ReactNode }> = ({ children }) => (
  <ProtectedRoute requireAuth={false}>
    {children}
  </ProtectedRoute>
)