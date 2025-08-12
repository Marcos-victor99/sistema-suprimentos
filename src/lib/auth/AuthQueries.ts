import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { 
  Usuario, 
  AuthResult, 
  LoginCredentials, 
  SignupCredentials,
  UpdateProfileData,
  ResetPasswordData,
  UpdatePasswordData 
} from '@/features/auth/types'
import type { Session } from '@supabase/supabase-js'
import { authService as UnifiedAuthService } from './services'

// Query keys centralizadas para consistência
export const AUTH_QUERY_KEYS = {
  all: ['auth'] as const,
  session: ['auth', 'session'] as const,
  user: ['auth', 'user'] as const,
  profile: (userId: string) => ['auth', 'profile', userId] as const,
  permissions: (userId: string) => ['auth', 'permissions', userId] as const,
  initialization: ['auth', 'initialization'] as const,
  debug: ['auth', 'debug'] as const,
} as const

// Types para as queries
interface AuthQueryData {
  user: Usuario | null
  session: Session | null
  isAuthenticated: boolean
}

interface AuthInitializationData {
  isInitialized: boolean
  user: Usuario | null
  error: Error | null
}

// Configurações padrão para queries
const AUTH_QUERY_CONFIG = {
  staleTime: 5 * 60 * 1000, // 5 minutos
  cacheTime: 10 * 60 * 1000, // 10 minutos
  retry: (failureCount: number, error: any) => {
    // Não fazer retry para erros de autenticação
    if (error?.statusCode === 401 || error?.statusCode === 403) {
      return false
    }
    return failureCount < 3
  },
  refetchOnWindowFocus: false,
  refetchOnReconnect: true,
}

/**
 * Hook para inicialização da autenticação
 * Verifica se existe sessão ativa e carrega dados do usuário
 */
export function useAuthInitialization() {
  return useQuery<AuthInitializationData>({
    queryKey: AUTH_QUERY_KEYS.initialization,
    queryFn: async () => {
      try {
        const user = await UnifiedAuthService.initialize()
        return {
          isInitialized: true,
          user,
          error: null
        }
      } catch (error) {
        return {
          isInitialized: true,
          user: null,
          error: error instanceof Error ? error : new Error('Erro desconhecido')
        }
      }
    },
    ...AUTH_QUERY_CONFIG,
    // Executar apenas uma vez na inicialização
    staleTime: Infinity,
    cacheTime: Infinity,
  })
}

/**
 * Hook para obter dados de autenticação atuais
 */
export function useAuthData() {
  return useQuery<AuthQueryData>({
    queryKey: AUTH_QUERY_KEYS.user,
    queryFn: async () => {
      const user = UnifiedAuthService.getCurrentUser()
      const session = UnifiedAuthService.getCurrentSession()
      
      return {
        user,
        session,
        isAuthenticated: UnifiedAuthService.isAuthenticated()
      }
    },
    ...AUTH_QUERY_CONFIG,
    // Refetch quando a janela recebe foco (para detectar login em outras abas)
    refetchOnWindowFocus: true,
  })
}

/**
 * Hook para obter informações de debug da autenticação
 */
export function useAuthDebugData() {
  return useQuery({
    queryKey: AUTH_QUERY_KEYS.debug,
    queryFn: () => UnifiedAuthService.getDebugInfo(),
    ...AUTH_QUERY_CONFIG,
    // Apenas em desenvolvimento
    enabled: process.env.NODE_ENV === 'development',
    refetchInterval: 2000, // Atualizar a cada 2 segundos para debug
  })
}

/**
 * Hook para mutation de login
 */
export function useLoginMutation() {
  const queryClient = useQueryClient()
  
  return useMutation<AuthResult, Error, LoginCredentials>({
    mutationFn: async (credentials) => {
      const result = await UnifiedAuthService.signIn(credentials.email, credentials.password)
      
      if (!result.success) {
        throw result.error || new Error('Login falhou')
      }
      
      return result
    },
    onSuccess: (data) => {
      // Invalidar e atualizar cache após login bem-sucedido
      queryClient.setQueryData(AUTH_QUERY_KEYS.user, {
        user: data.user,
        session: data.session,
        isAuthenticated: true
      })
      
      // Invalidar queries relacionadas
      queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEYS.all })
      
      // Se tiver userId, precarregar dados do perfil
      if (data.user?.id) {
        queryClient.setQueryData(
          AUTH_QUERY_KEYS.profile(data.user.id),
          data.user
        )
      }
    },
    onError: (error) => {
      console.error('❌ Erro no login:', error)
      
      // Limpar cache em caso de erro
      queryClient.setQueryData(AUTH_QUERY_KEYS.user, {
        user: null,
        session: null,
        isAuthenticated: false
      })
    }
  })
}

/**
 * Hook para mutation de logout
 */
export function useLogoutMutation() {
  const queryClient = useQueryClient()
  
  return useMutation<void, Error, void>({
    mutationFn: async () => {
      await UnifiedAuthService.signOut()
    },
    onSuccess: () => {
      // Limpar todos os dados de autenticação do cache
      queryClient.setQueryData(AUTH_QUERY_KEYS.user, {
        user: null,
        session: null,
        isAuthenticated: false
      })
      
      // Remover dados específicos do usuário
      queryClient.removeQueries({ queryKey: AUTH_QUERY_KEYS.all })
      
      // Opcional: Limpar todo o cache para evitar vazamentos de dados
      queryClient.clear()
      
      console.log('✅ Cache limpo após logout')
    },
    onError: (error) => {
      console.error('❌ Erro no logout:', error)
    }
  })
}

/**
 * Hook para mutation de signup
 */
export function useSignupMutation() {
  const queryClient = useQueryClient()
  
  return useMutation<AuthResult, Error, SignupCredentials>({
    mutationFn: async (credentials) => {
      const result = await UnifiedAuthService.signUp(credentials)
      
      if (!result.success) {
        throw result.error || new Error('Signup falhou')
      }
      
      return result
    },
    onSuccess: (data) => {
      if (data.session && data.user) {
        // Atualizar cache apenas se o login foi automático
        queryClient.setQueryData(AUTH_QUERY_KEYS.user, {
          user: data.user,
          session: data.session,
          isAuthenticated: true
        })
      }
      
      // Invalidar queries de usuários (para admin)
      queryClient.invalidateQueries({ queryKey: ['users'] })
    }
  })
}

/**
 * Hook para mutation de reset de senha
 */
export function useResetPasswordMutation() {
  return useMutation<void, Error, ResetPasswordData>({
    mutationFn: async (data) => {
      await UnifiedAuthService.resetPassword(data)
    }
  })
}

/**
 * Hook para mutation de atualização de senha
 */
export function useUpdatePasswordMutation() {
  return useMutation<void, Error, UpdatePasswordData>({
    mutationFn: async (data) => {
      await UnifiedAuthService.updatePassword(data)
    }
  })
}

/**
 * Hook para mutation de atualização de perfil
 */
export function useUpdateProfileMutation() {
  const queryClient = useQueryClient()
  
  return useMutation<Usuario, Error, UpdateProfileData>({
    mutationFn: async (data) => {
      const currentUser = UnifiedAuthService.getCurrentUser()
      if (!currentUser) {
        throw new Error('Usuário não autenticado')
      }
      
      // Implementar atualização de perfil no UnifiedAuthService
      // Por enquanto, retornando o usuário atual
      return { ...currentUser, ...data } as Usuario
    },
    onMutate: async (newData) => {
      // Optimistic update
      const currentUser = UnifiedAuthService.getCurrentUser()
      if (!currentUser) return
      
      const optimisticUser = { ...currentUser, ...newData }
      
      // Cancelar queries em andamento
      await queryClient.cancelQueries({ queryKey: AUTH_QUERY_KEYS.user })
      
      // Snapshot dos dados anteriores
      const previousUser = queryClient.getQueryData(AUTH_QUERY_KEYS.user)
      
      // Atualizar cache com dados otimistas
      queryClient.setQueryData(AUTH_QUERY_KEYS.user, (old: any) => ({
        ...old,
        user: optimisticUser
      }))
      
      return { previousUser }
    },
    onError: (err, newData, context) => {
      // Rollback em caso de erro
      if (context?.previousUser) {
        queryClient.setQueryData(AUTH_QUERY_KEYS.user, context.previousUser)
      }
    },
    onSettled: () => {
      // Refetch para garantir consistência
      queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEYS.user })
    }
  })
}

/**
 * Hook para mutation de refresh de sessão
 */
export function useRefreshSessionMutation() {
  const queryClient = useQueryClient()
  
  return useMutation<Session | null, Error, void>({
    mutationFn: async () => {
      return await UnifiedAuthService.refreshSession()
    },
    onSuccess: (session) => {
      if (session) {
        // Atualizar sessão no cache
        queryClient.setQueryData(AUTH_QUERY_KEYS.user, (old: any) => ({
          ...old,
          session
        }))
        
        console.log('✅ Sessão renovada com sucesso')
      }
    },
    onError: (error) => {
      console.error('❌ Erro ao renovar sessão:', error)
      
      // Em caso de erro na renovação, fazer logout
      queryClient.setQueryData(AUTH_QUERY_KEYS.user, {
        user: null,
        session: null,
        isAuthenticated: false
      })
    }
  })
}

/**
 * Utilitários para manipular cache manualmente
 */
export const AuthQueryUtils = {
  /**
   * Invalidar todas as queries de autenticação
   */
  invalidateAll: (queryClient: ReturnType<typeof useQueryClient>) => {
    queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEYS.all })
  },
  
  /**
   * Limpar todo o cache de autenticação
   */
  clearAll: (queryClient: ReturnType<typeof useQueryClient>) => {
    queryClient.removeQueries({ queryKey: AUTH_QUERY_KEYS.all })
  },
  
  /**
   * Definir dados do usuário manualmente
   */
  setUserData: (
    queryClient: ReturnType<typeof useQueryClient>, 
    user: Usuario | null, 
    session: Session | null = null
  ) => {
    queryClient.setQueryData(AUTH_QUERY_KEYS.user, {
      user,
      session,
      isAuthenticated: !!user
    })
  },
  
  /**
   * Obter dados atuais do cache
   */
  getUserData: (queryClient: ReturnType<typeof useQueryClient>) => {
    return queryClient.getQueryData<AuthQueryData>(AUTH_QUERY_KEYS.user)
  },
  
  /**
   * Prefetch de dados do usuário
   */
  prefetchUserData: (
    queryClient: ReturnType<typeof useQueryClient>,
    userId: string
  ) => {
    queryClient.prefetchQuery({
      queryKey: AUTH_QUERY_KEYS.profile(userId),
      queryFn: () => UnifiedAuthService.getCurrentUser(),
      ...AUTH_QUERY_CONFIG
    })
  }
}

/**
 * Hook combinado para facilitar o uso
 */
export function useAuth() {
  const authInitialization = useAuthInitialization()
  const authData = useAuthData()
  const loginMutation = useLoginMutation()
  const logoutMutation = useLogoutMutation()
  const debugData = useAuthDebugData()
  
  return {
    // Estado
    user: authData.data?.user || null,
    session: authData.data?.session || null,
    isAuthenticated: authData.data?.isAuthenticated || false,
    isLoading: authInitialization.isLoading || authData.isLoading,
    isInitialized: authInitialization.data?.isInitialized || false,
    error: authInitialization.error || authData.error,
    
    // Actions
    login: loginMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    isLoginLoading: loginMutation.isPending,
    isLogoutLoading: logoutMutation.isPending,
    loginError: loginMutation.error,
    
    // Debug (apenas em desenvolvimento)
    debugInfo: debugData.data,
    
    // Utilitários
    refetch: authData.refetch,
    retry: () => {
      authInitialization.refetch()
      authData.refetch()
    },
  }
}