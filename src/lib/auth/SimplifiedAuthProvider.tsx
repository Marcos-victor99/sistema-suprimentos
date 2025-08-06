import React, { createContext, useContext, useEffect, useCallback, useMemo } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { UnifiedAuthService, AuthConfigManager } from '@/lib/auth'
import { useAuthInitialization, useAuthData, AuthQueryUtils } from './AuthQueries'
import { AuthErrorHandler } from './AuthErrorHandler'
import type { 
  AuthContextValue, 
  AuthEvent,
  AuthEventType,
  AuthProviderProps,
  AuthError,
  Usuario,
  Role,
  Permission,
  CreateUserData,
  UpdateProfileData,
  AuthResult
} from '@/features/auth/types'
import type { Session } from '@supabase/supabase-js'

/**
 * AuthProvider Simplificado
 * Remove lógica de negócio duplicada e usa UnifiedAuthService + React Query
 * Foca apenas no gerenciamento de estado React
 */

// Mapeamento de permissões por papel (mantido do AuthProvider original)
const PERMISSIONS_BY_ROLE: Record<Role, Permission[]> = {
  admin: [
    'users.read', 'users.create', 'users.update', 'users.delete',
    'solicitations.read', 'solicitations.create', 'solicitations.update', 'solicitations.delete',
    'approvals.read', 'approvals.create', 'approvals.update', 'approvals.delete',
    'orders.read', 'orders.create', 'orders.update', 'orders.delete',
    'suppliers.read', 'suppliers.create', 'suppliers.update', 'suppliers.delete',
    'reports.read', 'settings.read', 'settings.update'
  ],
  comprador: [
    'solicitations.read', 'solicitations.update',
    'orders.read', 'orders.create', 'orders.update',
    'suppliers.read', 'suppliers.create', 'suppliers.update',
    'reports.read'
  ],
  aprovador: [
    'solicitations.read',
    'approvals.read', 'approvals.create', 'approvals.update',
    'reports.read'
  ],
  solicitante: [
    'solicitations.read', 'solicitations.create', 'solicitations.update'
  ]
}

// Context
const AuthContext = createContext<AuthContextValue | null>(null)

// Query Client para React Query (será criado se não existir)
let authQueryClient: QueryClient | null = null

function getQueryClient(): QueryClient {
  if (!authQueryClient) {
    authQueryClient = new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 5 * 60 * 1000, // 5 minutos
          cacheTime: 10 * 60 * 1000, // 10 minutos
          retry: (failureCount, error: any) => {
            // Não retry para erros de auth
            if (error?.statusCode === 401 || error?.statusCode === 403) {
              return false
            }
            return failureCount < 3
          },
          refetchOnWindowFocus: false,
        }
      }
    })
  }
  return authQueryClient
}

// Provider interno que usa as queries
function AuthProviderInternal({ children, config, middleware, fallback }: AuthProviderProps) {
  // Usar hooks de query para gerenciar estado
  const initializationQuery = useAuthInitialization()
  const authDataQuery = useAuthData()
  
  // Estado derivado das queries
  const isInitialized = initializationQuery.data?.isInitialized ?? false
  const user = authDataQuery.data?.user || null
  const session = authDataQuery.data?.session || null
  const isAuthenticated = authDataQuery.data?.isAuthenticated ?? false
  const isLoading = initializationQuery.isLoading || authDataQuery.isLoading
  const error = initializationQuery.data?.error || authDataQuery.error || null

  // Função para emitir eventos de auth
  const emitAuthEvent = useCallback((type: AuthEventType, session: Session | null, user: Usuario | null) => {
    const event: AuthEvent = {
      type,
      session,
      user,
      timestamp: new Date(),
    }
    
    // Log do evento
    if (AuthConfigManager.isDebugEnabled()) {
      console.debug('Auth Event:', event)
    }
    
    // Dispatch custom event
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('auth:change', { detail: event }))
    }
  }, [])

  // Métodos de autenticação que delegam para UnifiedAuthService
  const signIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    const context = AuthErrorHandler.createContext('login', { email })
    
    try {
      // Middleware antes do login
      if (middleware?.beforeSignIn) {
        const canProceed = await middleware.beforeSignIn({ email, password })
        if (!canProceed) {
          return { success: false, error: new AuthError('Login cancelado pelo middleware') }
        }
      }

      const result = await UnifiedAuthService.signIn(email, password)

      if (result.success && result.user) {
        // Invalidar queries para forçar refetch
        const queryClient = getQueryClient()
        AuthQueryUtils.invalidateAll(queryClient)
        
        // Emit auth event
        emitAuthEvent('SIGNED_IN', result.session || null, result.user)

        // Middleware após o login
        if (middleware?.afterSignIn && result.session) {
          await middleware.afterSignIn(result.user, result.session)
        }
      } else if (result.error) {
        // Usar AuthErrorHandler para tratar erro
        const errorHandling = await AuthErrorHandler.handle(result.error, context)
        
        if (middleware?.onError) {
          middleware.onError(result.error)
        }
        
        // Se o error handler não conseguiu tratar, retornar o erro original
        if (errorHandling.shouldThrow) {
          return result
        }
      }

      return result

    } catch (error) {
      // Usar AuthErrorHandler para normalizar e tratar erro
      const errorHandling = await AuthErrorHandler.handle(error, context)
      
      const normalizedError = AuthErrorHandler.normalize(error, context)
      const authError = new AuthError(normalizedError.userMessage, normalizedError.code, normalizedError.statusCode)
      
      if (middleware?.onError) {
        middleware.onError(authError)
      }
      
      return { success: false, error: authError }
    }
  }, [middleware, emitAuthEvent])

  const signOut = useCallback(async (): Promise<void> => {
    const context = AuthErrorHandler.createContext('logout', { userId: user?.id })
    
    try {
      // Middleware antes do logout
      if (middleware?.beforeSignOut && user) {
        const canProceed = await middleware.beforeSignOut(user)
        if (!canProceed) return
      }

      await UnifiedAuthService.signOut()

      // Limpar cache do React Query
      const queryClient = getQueryClient()
      AuthQueryUtils.clearAll(queryClient)
      
      // Emit auth event
      emitAuthEvent('SIGNED_OUT', null, null)

      // Middleware após logout
      if (middleware?.afterSignOut) {
        await middleware.afterSignOut()
      }

    } catch (error) {
      // Usar AuthErrorHandler para tratar erro de logout
      const errorHandling = await AuthErrorHandler.handle(error, context)
      const normalizedError = AuthErrorHandler.normalize(error, context)
      
      const authError = new AuthError(normalizedError.userMessage, normalizedError.code, normalizedError.statusCode)
      
      if (middleware?.onError) {
        middleware.onError(authError)
      }
      
      if (errorHandling.shouldThrow) {
        throw authError
      }
    }
  }, [middleware, user, emitAuthEvent])

  const signUp = useCallback(async (email: string, password: string, userData: CreateUserData): Promise<AuthResult> => {
    try {
      const result = await UnifiedAuthService.signUp({
        email,
        password,
        nome_completo: userData.nome_completo,
        telefone: userData.telefone,
        departamento: userData.departamento,
        centro_custo_id: userData.centro_custo_id,
      })

      if (result.success) {
        // Invalidar cache
        const queryClient = getQueryClient()
        AuthQueryUtils.invalidateAll(queryClient)
      }

      return result

    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado no cadastro')
      return { success: false, error: authError }
    }
  }, [])

  const resetPassword = useCallback(async (email: string): Promise<void> => {
    try {
      await UnifiedAuthService.resetPassword({ 
        email,
        redirectTo: config?.redirectUrl || window.location.origin + '/reset-password'
      })
    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado na recuperação')
      throw authError
    }
  }, [config?.redirectUrl])

  const updatePassword = useCallback(async (newPassword: string): Promise<void> => {
    try {
      await UnifiedAuthService.updatePassword({ newPassword })
    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado na atualização de senha')
      throw authError
    }
  }, [])

  const refreshSession = useCallback(async (): Promise<void> => {
    try {
      await UnifiedAuthService.refreshSession()
      
      // Invalidar queries para refetch
      const queryClient = getQueryClient()
      AuthQueryUtils.invalidateAll(queryClient)
      
    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado na renovação de sessão')
      throw authError
    }
  }, [])

  const updateProfile = useCallback(async (data: UpdateProfileData): Promise<Usuario> => {
    try {
      if (!user) {
        throw new Error('Usuário não autenticado')
      }

      // Por enquanto, retornar dados mockados
      // TODO: Implementar updateProfile no UnifiedAuthService
      const updatedUser = { ...user, ...data } as Usuario
      
      // Invalidar cache
      const queryClient = getQueryClient()
      AuthQueryUtils.setUserData(queryClient, updatedUser, session)
      
      emitAuthEvent('USER_UPDATED', session, updatedUser)

      return updatedUser
    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado na atualização do perfil')
      throw authError
    }
  }, [user, session, emitAuthEvent])

  // Métodos de permissão (mantidos do AuthProvider original)
  const hasPermission = useCallback((permission: Permission | string): boolean => {
    if (!user || !isAuthenticated) return false
    
    const userPermissions = PERMISSIONS_BY_ROLE[user.papel] || []
    return userPermissions.includes(permission as Permission)
  }, [user, isAuthenticated])

  const hasRole = useCallback((role: Role | Role[]): boolean => {
    if (!user || !isAuthenticated) return false
    
    const roles = Array.isArray(role) ? role : [role]
    return roles.includes(user.papel)
  }, [user, isAuthenticated])

  const hasAnyRole = useCallback((roles: Role[]): boolean => {
    return hasRole(roles)
  }, [hasRole])

  const canAccess = useCallback((resource: string, action: string): boolean => {
    const permission = `${resource}.${action}` as Permission
    return hasPermission(permission)
  }, [hasPermission])

  // Métodos utilitários
  const getUserRole = useCallback((): Role | null => {
    return user?.papel || null
  }, [user])

  const getUserPermissions = useCallback((): string[] => {
    if (!user) return []
    return PERMISSIONS_BY_ROLE[user.papel] || []
  }, [user])

  const isAdmin = useCallback((): boolean => hasRole('admin'), [hasRole])
  const isSolicitante = useCallback((): boolean => hasRole('solicitante'), [hasRole])
  const isAprovador = useCallback((): boolean => hasRole('aprovador'), [hasRole])
  const isComprador = useCallback((): boolean => hasRole('comprador'), [hasRole])

  // Context value com memoização para performance
  const contextValue: AuthContextValue = useMemo(() => ({
    // Estado
    session,
    user,
    isLoading,
    isAuthenticated,
    isInitialized,
    error: error as AuthError | null,
    
    // Métodos de auth
    signIn,
    signOut,
    signUp,
    resetPassword,
    updatePassword,
    refreshSession,
    
    // Métodos de perfil
    updateProfile,
    
    // Métodos de permissão
    hasPermission,
    hasRole,
    hasAnyRole,
    canAccess,
    
    // Métodos utilitários
    getUserRole,
    getUserPermissions,
    isAdmin,
    isSolicitante,
    isAprovador,
    isComprador,
  }), [
    session, user, isLoading, isAuthenticated, isInitialized, error,
    signIn, signOut, signUp, resetPassword, updatePassword, refreshSession,
    updateProfile, hasPermission, hasRole, hasAnyRole, canAccess,
    getUserRole, getUserPermissions, isAdmin, isSolicitante, isAprovador, isComprador
  ])

  // Fallback durante loading inicial
  if (!isInitialized && fallback) {
    return <>{fallback}</>
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

// Provider principal que encapsula QueryClientProvider
export function AuthProvider(props: AuthProviderProps) {
  const queryClient = getQueryClient()
  
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProviderInternal {...props} />
    </QueryClientProvider>
  )
}

// Hook para usar o AuthContext
export function useAuthContext(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext deve ser usado dentro de um AuthProvider')
  }
  return context
}

// Export do context para uso avançado
export { AuthContext }