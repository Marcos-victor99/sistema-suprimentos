import { useCallback, useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { 
  UnifiedAuthService, 
  AuthConfigManager, 
  AuthErrorHandler,
  useAuth as useAuthQuery,
  useLoginMutation,
  useLogoutMutation,
  useSignupMutation,
  useResetPasswordMutation,
  useUpdatePasswordMutation,
  useUpdateProfileMutation,
  useRefreshSessionMutation,
  AuthQueryUtils
} from '@/lib/auth'
import type { 
  LoginCredentials, 
  SignupCredentials, 
  UpdateProfileData,
  ResetPasswordData,
  AuthResult,
  Usuario,
  Role
} from '@/features/auth/types'

/**
 * Hook principal de autenticação REFATORADO
 * Usa UnifiedAuthService + React Query + AuthErrorHandler
 * Mantém compatibilidade com a API anterior do useAuth
 */
export function useAuth() {
  const queryClient = useQueryClient()
  
  // Usar hook de query unificado
  const {
    user: rawUser,
    session,
    isAuthenticated,
    isLoading: isQueryLoading,
    error: queryError,
    refetch,
  } = useAuthQuery()
  
  // Mutations do React Query
  const loginMutation = useLoginMutation()
  const logoutMutation = useLogoutMutation()
  const signupMutation = useSignupMutation()
  const resetPasswordMutation = useResetPasswordMutation()
  const updatePasswordMutation = useUpdatePasswordMutation()
  const updateProfileMutation = useUpdateProfileMutation()
  const refreshSessionMutation = useRefreshSessionMutation()
  
  // Estados derivados com melhor tratamento
  const isLoading = useMemo(() => {
    return isQueryLoading || loginMutation.isPending || logoutMutation.isPending
  }, [isQueryLoading, loginMutation.isPending, logoutMutation.isPending])
  
  const isInitialized = useMemo(() => {
    return UnifiedAuthService.isInitialized() && !isQueryLoading
  }, [isQueryLoading])
  
  const error = useMemo(() => {
    return queryError || loginMutation.error || logoutMutation.error
  }, [queryError, loginMutation.error, logoutMutation.error])
  
  // Login com tratamento de erro padronizado
  const signIn = useCallback(async (emailOrCredentials: string | LoginCredentials, password?: string): Promise<AuthResult> => {
    const context = AuthErrorHandler.createContext('login')
    
    try {
      let credentials: LoginCredentials
      
      // Suportar ambos os formatos: signIn(email, password) e signIn(credentials)
      if (typeof emailOrCredentials === 'string') {
        credentials = { email: emailOrCredentials, password: password! }
      } else {
        credentials = emailOrCredentials
      }
      
      const result = await loginMutation.mutateAsync(credentials)
      
      if (!result.success) {
        // Usar AuthErrorHandler para tratamento consistente
        await AuthErrorHandler.handle(result.error, context)
      }
      
      return result
      
    } catch (error) {
      // Tratamento de erro padronizado
      const errorHandling = await AuthErrorHandler.handle(error, context)
      const normalizedError = AuthErrorHandler.normalize(error, context)
      
      return {
        success: false,
        error: new Error(normalizedError.userMessage) as any
      }
    }
  }, [loginMutation])
  
  // Manter compatibilidade com método login separado
  const login = useCallback(async (credentials: LoginCredentials): Promise<AuthResult> => {
    return await signIn(credentials)
  }, [signIn])
  
  // Logout com tratamento de erro
  const signOut = useCallback(async (): Promise<void> => {
    const context = AuthErrorHandler.createContext('logout', { userId: rawUser?.id })
    
    try {
      await logoutMutation.mutateAsync()
    } catch (error) {
      // Tratamento de erro padronizado
      await AuthErrorHandler.handle(error, context)
      throw error
    }
  }, [logoutMutation, rawUser?.id])
  
  // Manter compatibilidade
  const logout = signOut
  
  // Signup com tratamento de erro
  const signUp = useCallback(async (credentials: SignupCredentials): Promise<AuthResult> => {
    const context = AuthErrorHandler.createContext('signup')
    
    try {
      const result = await signupMutation.mutateAsync(credentials)
      
      if (!result.success) {
        await AuthErrorHandler.handle(result.error, context)
      }
      
      return result
      
    } catch (error) {
      const errorHandling = await AuthErrorHandler.handle(error, context)
      const normalizedError = AuthErrorHandler.normalize(error, context)
      
      return {
        success: false,
        error: new Error(normalizedError.userMessage) as any
      }
    }
  }, [signupMutation])
  
  // Manter compatibilidade
  const signup = signUp
  
  // Reset de senha
  const resetPassword = useCallback(async (email: string): Promise<void> => {
    const context = AuthErrorHandler.createContext('reset_password')
    
    try {
      await resetPasswordMutation.mutateAsync({ email })
    } catch (error) {
      await AuthErrorHandler.handle(error, context)
      throw error
    }
  }, [resetPasswordMutation])
  
  // Manter compatibilidade
  const forgotPassword = resetPassword
  
  // Atualizar senha
  const updatePassword = useCallback(async (newPassword: string): Promise<void> => {
    const context = AuthErrorHandler.createContext('update_password')
    
    try {
      await updatePasswordMutation.mutateAsync({ newPassword })
    } catch (error) {
      await AuthErrorHandler.handle(error, context)
      throw error
    }
  }, [updatePasswordMutation])
  
  // Manter compatibilidade
  const changePassword = updatePassword
  
  // Atualizar perfil
  const updateProfile = useCallback(async (data: UpdateProfileData): Promise<Usuario> => {
    const context = AuthErrorHandler.createContext('update_profile', { userId: rawUser?.id })
    
    try {
      const result = await updateProfileMutation.mutateAsync(data)
      return result
    } catch (error) {
      await AuthErrorHandler.handle(error, context)
      throw error
    }
  }, [updateProfileMutation, rawUser?.id])
  
  // Refresh session
  const refreshSession = useCallback(async (): Promise<void> => {
    const context = AuthErrorHandler.createContext('refresh_session')
    
    try {
      await refreshSessionMutation.mutateAsync()
    } catch (error) {
      await AuthErrorHandler.handle(error, context)
      throw error
    }
  }, [refreshSessionMutation])
  
  // Métodos utilitários de permissão (do UnifiedAuthService via user data)
  const getUserRole = useCallback((): Role | null => {
    return rawUser?.papel || null
  }, [rawUser])
  
  const getUserPermissions = useCallback((): string[] => {
    if (!rawUser) return []
    
    // Mapeamento de permissões por papel (mantido para compatibilidade)
    const PERMISSIONS_BY_ROLE = {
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
    } as const
    
    return PERMISSIONS_BY_ROLE[rawUser.papel] || []
  }, [rawUser])
  
  // Helpers de role
  const isAdmin = useCallback((): boolean => rawUser?.papel === 'admin', [rawUser])
  const isSolicitante = useCallback((): boolean => rawUser?.papel === 'solicitante', [rawUser])
  const isAprovador = useCallback((): boolean => rawUser?.papel === 'aprovador', [rawUser])
  const isComprador = useCallback((): boolean => rawUser?.papel === 'comprador', [rawUser])
  
  // Status helpers com memoização
  const authStatus = useMemo(() => ({
    isLoggedIn: isAuthenticated,
    isLoading,
    isInitialized,
    hasError: !!error,
    isGuest: !isAuthenticated && isInitialized,
  }), [isAuthenticated, isLoading, isInitialized, error])

  // User info helpers
  const userInfo = useMemo(() => ({
    id: rawUser?.id,
    name: rawUser?.nome_completo,
    email: rawUser?.email,
    role: getUserRole(),
    department: rawUser?.departamento,
    costCenter: rawUser?.centro_custo_id,
    isActive: rawUser?.ativo ?? false,
  }), [rawUser, getUserRole])

  // Permissions helpers  
  const permissions = useMemo(() => ({
    list: getUserPermissions(),
    isAdmin: isAdmin(),
    isSolicitante: isSolicitante(),
    isAprovador: isAprovador(),
    isComprador: isComprador(),
  }), [getUserPermissions, isAdmin, isSolicitante, isAprovador, isComprador])

  // Debug info (apenas em desenvolvimento)
  const debugInfo = useMemo(() => {
    if (!AuthConfigManager.isDebugEnabled()) return null
    
    return {
      session: session ? {
        user: session.user?.id || rawUser?.id,
        expires: session.expires_at,
        token: session.access_token?.slice(0, 10) + '...'
      } : null,
      user: rawUser ? {
        id: rawUser.id,
        role: rawUser.papel,
        active: rawUser.ativo
      } : null,
      error: error?.message,
      config: AuthConfigManager.getConfig(),
      unifiedAuthService: UnifiedAuthService.getDebugInfo()
    }
  }, [session, rawUser, error])
  
  // API de compatibilidade com useAuth anterior
  return {
    // Estado (formato anterior)
    ...authStatus,
    user: userInfo,
    permissions,
    error,
    debugInfo,

    // Métodos de autenticação (compatibilidade total)
    login,
    logout,
    signup,
    signIn,
    signOut,
    signUp,
    forgotPassword,
    resetPassword,
    changePassword,
    updatePassword,
    updateProfile,
    refreshSession,
    
    // Métodos utilitários
    getUserRole,
    getUserPermissions,
    isAdmin,
    isSolicitante,
    isAprovador,
    isComprador,

    // Dados originais (para casos avançados)
    rawUser,
    rawSession: session,
    
    // Novos utilitários da refatoração
    refetch,
    config: AuthConfigManager.getConfig(),
    
    // Status de loading das mutations
    isLoginLoading: loginMutation.isPending,
    isLogoutLoading: logoutMutation.isPending,
    isSignupLoading: signupMutation.isPending,
    isResetPasswordLoading: resetPasswordMutation.isPending,
    isUpdatePasswordLoading: updatePasswordMutation.isPending,
    isUpdateProfileLoading: updateProfileMutation.isPending,
    isRefreshSessionLoading: refreshSessionMutation.isPending,
    
    // Erros específicos das mutations
    loginError: loginMutation.error,
    logoutError: logoutMutation.error,
    signupError: signupMutation.error,
    resetPasswordError: resetPasswordMutation.error,
    updatePasswordError: updatePasswordMutation.error,
    updateProfileError: updateProfileMutation.error,
    refreshSessionError: refreshSessionMutation.error,
  }
}

// Type helpers para melhor DX (compatibilidade com anterior)
export type UseAuthReturn = ReturnType<typeof useAuth>
export type AuthStatus = UseAuthReturn['user']
export type AuthPermissions = UseAuthReturn['permissions']

// Hook especializado para debug (novo)
export function useAuthDebug() {
  const auth = useAuth()
  
  return {
    ...auth.debugInfo,
    errorStats: AuthErrorHandler.getErrorStats(),
    clearErrorStats: AuthErrorHandler.clearErrorCounts,
    authService: UnifiedAuthService,
    configManager: AuthConfigManager,
  }
}