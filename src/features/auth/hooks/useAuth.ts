import { useCallback, useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useAuthContext } from '../components/AuthProvider'
import { AuthService } from '@/shared/lib/authService'
import type { 
  LoginCredentials, 
  SignupCredentials, 
  UpdateProfileData,
  ResetPasswordData,
  AuthResult,
  Usuario
} from '../types'

/**
 * Hook principal de autenticação
 * Fornece interface reativa para todas as operações de auth
 * Integra com TanStack Query para cache management
 */
export function useAuth() {
  const context = useAuthContext()
  const queryClient = useQueryClient()

  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider')
  }

  const {
    session,
    user,
    isLoading,
    isAuthenticated,
    isInitialized,
    error,
    signIn: contextSignIn,
    signOut: contextSignOut,
    signUp: contextSignUp,
    resetPassword: contextResetPassword,
    updatePassword: contextUpdatePassword,
    refreshSession: contextRefreshSession,
    updateProfile: contextUpdateProfile,
    getUserRole,
    getUserPermissions,
    isAdmin,
    isSolicitante,
    isAprovador,
    isComprador
  } = context

  // Login com cache invalidation e fallback
  const signIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    try {
      const result = await AuthService.signIn(email, password)
      
      if (result.success && result.user) {
        // Invalidar todas as queries relacionadas ao usuário
        await queryClient.invalidateQueries({ 
          queryKey: ['auth'] 
        })
        
        // Se não estiver em modo demo, precarregar dados essenciais
        if (!AuthService.isDemoMode() && result.user.id) {
          queryClient.prefetchQuery({
            queryKey: ['user', 'permissions', result.user.id],
            queryFn: () => Promise.resolve(result.user),
            staleTime: 5 * 60 * 1000, // 5 minutos
          })
        }
      }
      
      return result
    } catch (error) {
      console.error('❌ Erro no login:', error)
      throw error
    }
  }, [queryClient])

  // Manter compatibilidade com login via credentials
  const login = useCallback(async (credentials: LoginCredentials): Promise<AuthResult> => {
    return await signIn(credentials.email, credentials.password)
  }, [signIn])

  // Logout com limpeza completa de cache
  const logout = useCallback(async (): Promise<void> => {
    try {
      await contextSignOut()
      
      // Limpar todo o cache do React Query
      queryClient.clear()
      
      // Limpar storage local se necessário
      localStorage.removeItem('draft-solicitation')
      sessionStorage.clear()
      
    } catch (error) {
      console.error('Erro no logout:', error)
      throw error
    }
  }, [contextSignOut, queryClient])

  // Signup com criação de perfil
  const signup = useCallback(async (credentials: SignupCredentials): Promise<AuthResult> => {
    try {
      const result = await contextSignUp(
        credentials.email, 
        credentials.password, 
        {
          nome_completo: credentials.nome_completo,
          telefone: credentials.telefone,
          departamento: credentials.departamento,
          centro_custo_id: credentials.centro_custo_id,
          papel: 'solicitante' // Padrão para novos usuários
        }
      )
      
      if (result.success) {
        // Invalidar cache de usuários (para lista de admin)
        queryClient.invalidateQueries({ 
          queryKey: ['users'] 
        })
      }
      
      return result
    } catch (error) {
      console.error('Erro no signup:', error)
      throw error
    }
  }, [contextSignUp, queryClient])

  // Reset de senha
  const forgotPassword = useCallback(async (email: string): Promise<void> => {
    try {
      await contextResetPassword(email)
    } catch (error) {
      console.error('Erro ao enviar reset de senha:', error)
      throw error
    }
  }, [contextResetPassword])

  // Atualizar senha
  const changePassword = useCallback(async (newPassword: string): Promise<void> => {
    try {
      await contextUpdatePassword(newPassword)
    } catch (error) {
      console.error('Erro ao alterar senha:', error)
      throw error
    }
  }, [contextUpdatePassword])

  // Atualizar perfil com optimistic update
  const updateProfile = useCallback(async (data: UpdateProfileData): Promise<Usuario> => {
    if (!user) {
      throw new Error('Usuário deve estar logado para atualizar perfil')
    }

    try {
      // Optimistic update no cache
      queryClient.setQueryData(['auth', 'user'], (oldUser: Usuario | undefined) => {
        if (!oldUser) return oldUser
        return { ...oldUser, ...data }
      })

      // Executar atualização real
      const updatedUser = await contextUpdateProfile(data)

      // Invalidar queries relacionadas
      await queryClient.invalidateQueries({ 
        queryKey: ['user', user.id] 
      })

      return updatedUser

    } catch (error) {
      // Rollback em caso de erro
      queryClient.setQueryData(['auth', 'user'], user)
      console.error('Erro ao atualizar perfil:', error)
      throw error
    }
  }, [user, contextUpdateProfile, queryClient])

  // Refresh session com retry automático
  const refreshSession = useCallback(async (): Promise<void> => {
    try {
      await contextRefreshSession()
    } catch (error) {
      console.error('Erro ao renovar sessão:', error)
      // Em caso de erro, fazer logout automático
      await logout()
      throw error
    }
  }, [contextRefreshSession, logout])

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
    id: user?.id,
    name: user?.nome_completo,
    email: user?.email,
    role: getUserRole(),
    department: user?.departamento,
    costCenter: user?.centro_custo_id,
    isActive: user?.ativo ?? false,
  }), [user, getUserRole])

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
    if (process.env.NODE_ENV !== 'development') return null
    
    return {
      session: session ? {
        user: session.user?.id,
        expires: session.expires_at,
        token: session.access_token?.slice(0, 10) + '...'
      } : null,
      user: user ? {
        id: user.id,
        role: user.papel,
        active: user.ativo
      } : null,
      error: error?.message
    }
  }, [session, user, error])

  return {
    // Estado
    ...authStatus,
    user: userInfo,
    permissions,
    error,
    debugInfo,

    // Métodos de autenticação
    login,
    logout,
    signup,
    forgotPassword,
    changePassword,
    updateProfile,
    refreshSession,

    // Dados originais (para casos avançados)
    rawUser: user,
    rawSession: session,
  }
}

// Type helpers para melhor DX
export type UseAuthReturn = ReturnType<typeof useAuth>
export type AuthStatus = UseAuthReturn['user']
export type AuthPermissions = UseAuthReturn['permissions']