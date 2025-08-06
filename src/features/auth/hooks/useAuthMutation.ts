import { useMutation, UseMutationOptions, UseMutationResult, useQueryClient } from '@tanstack/react-query'
import { useAuthContext } from '../components/AuthProvider'
import type { Usuario } from '@/shared/types'

/**
 * Interface para configurar mutations autenticadas
 */
interface AuthMutationConfig<TData = unknown, TVariables = void, TError = Error, TContext = unknown> 
  extends Omit<UseMutationOptions<TData, TError, TVariables, TContext>, 'mutationFn'> {
  mutationFn: (variables: TVariables, user: Usuario) => Promise<TData>
  requiresAuth?: boolean
  invalidateQueries?: string[] | string[][]
  optimisticUpdate?: {
    queryKey: string[]
    updater: (oldData: any, variables: TVariables) => any
  }
  retryOnAuthError?: boolean
}

/**
 * Hook para mutations que requerem autenticação
 * Automaticamente gerencia invalidação de cache e optimistic updates
 * Inclui retry logic e tratamento de erros de auth
 */
export function useAuthMutation<TData = unknown, TVariables = void, TError = Error, TContext = unknown>(
  config: AuthMutationConfig<TData, TVariables, TError, TContext>
): UseMutationResult<TData, TError, TVariables, TContext> {
  const context = useAuthContext()
  const queryClient = useQueryClient()

  if (!context) {
    throw new Error('useAuthMutation deve ser usado dentro de um AuthProvider')
  }

  const {
    user,
    isAuthenticated,
    refreshSession
  } = context

  const {
    mutationFn,
    requiresAuth = true,
    invalidateQueries = [],
    optimisticUpdate,
    retryOnAuthError = true,
    retry = 1,
    onSuccess,
    onError,
    onMutate,
    ...mutationOptions
  } = config

  return useMutation({
    ...mutationOptions,
    mutationFn: async (variables: TVariables) => {
      // Verificar autenticação se necessário
      if (requiresAuth && (!isAuthenticated || !user)) {
        throw new Error('Usuário deve estar autenticado para realizar esta operação')
      }

      return mutationFn(variables, user!)
    },

    onMutate: async (variables) => {
      // Executar onMutate customizado primeiro
      let context: TContext | undefined
      if (onMutate) {
        context = await onMutate(variables)
      }

      // Aplicar optimistic update se configurado
      if (optimisticUpdate) {
        const { queryKey, updater } = optimisticUpdate
        
        // Cancelar queries em andamento
        await queryClient.cancelQueries({ queryKey })
        
        // Snapshot do valor anterior
        const previousData = queryClient.getQueryData(queryKey)
        
        // Aplicar update otimista
        queryClient.setQueryData(queryKey, (oldData: any) => {
          return updater(oldData, variables)
        })

        // Retornar context com snapshot para rollback
        return {
          ...context,
          previousData,
          queryKey
        } as TContext
      }

      return context
    },

    onSuccess: async (data, variables, mutationContext) => {
      // Invalidar queries especificadas
      const queriesToInvalidate = Array.isArray(invalidateQueries[0]) 
        ? invalidateQueries as string[][]
        : [invalidateQueries as string[]]

      const invalidatePromises = queriesToInvalidate
        .filter(queryKey => queryKey.length > 0)
        .map(queryKey => queryClient.invalidateQueries({ queryKey }))

      await Promise.all(invalidatePromises)

      // Executar onSuccess customizado
      if (onSuccess) {
        await onSuccess(data, variables, mutationContext)
      }
    },

    onError: async (error, variables, mutationContext) => {
      // Rollback optimistic update se houve erro
      if (optimisticUpdate && mutationContext && 'previousData' in mutationContext) {
        const { previousData, queryKey } = mutationContext as any
        queryClient.setQueryData(queryKey, previousData)
      }

      // Tentar refresh de sessão em erros de auth
      if (retryOnAuthError && isAuthError(error) && isAuthenticated) {
        try {
          await refreshSession()
        } catch (refreshError) {
          console.error('Erro ao renovar sessão:', refreshError)
        }
      }

      // Executar onError customizado
      if (onError) {
        await onError(error, variables, mutationContext)
      }
    },

    retry: (failureCount, error) => {
      // Retry personalizado para erros de autenticação
      if (retryOnAuthError && isAuthError(error)) {
        return failureCount < 2
      }

      // Para outros erros, usar configuração padrão
      if (typeof retry === 'function') {
        return retry(failureCount, error as TError, {} as any)
      }
      
      return typeof retry === 'number' ? failureCount < retry : Boolean(retry)
    },

    // Meta para identificar mutations autenticadas
    meta: {
      ...mutationOptions.meta,
      requiresAuth,
      userId: user?.id
    }
  })
}

/**
 * Hook para atualizar perfil do usuário
 */
export function useUpdateProfileMutation() {
  return useAuthMutation({
    mutationFn: async (data: Partial<Usuario>, user) => {
      const { AuthService } = await import('../services/AuthService')
      return AuthService.updateProfile(user.id, data)
    },
    invalidateQueries: [
      ['auth', 'currentUser'],
      ['user', 'profile'],
      ['users'] // Para listas de usuários
    ],
    optimisticUpdate: {
      queryKey: ['auth', 'currentUser'],
      updater: (oldUser, newData) => oldUser ? { ...oldUser, ...newData } : oldUser
    }
  })
}

/**
 * Hook para alterar senha
 */
export function useChangePasswordMutation() {
  return useAuthMutation({
    mutationFn: async (data: { currentPassword: string; newPassword: string }, user) => {
      const { AuthService } = await import('../services/AuthService')
      return AuthService.changePassword(user.id, data.currentPassword, data.newPassword)
    },
    // Não invalidar cache pois senha não afeta dados visíveis
    invalidateQueries: []
  })
}

/**
 * Hook para atualizar configurações do usuário
 */
export function useUpdateUserSettingsMutation() {
  const { user } = useAuthContext()
  
  return useAuthMutation({
    mutationFn: async (settings: Record<string, any>) => {
      const { AuthService } = await import('../services/AuthService')
      return AuthService.updateUserSettings(user!.id, settings)
    },
    invalidateQueries: [['user', 'settings']],
    optimisticUpdate: {
      queryKey: ['user', 'settings', user?.id],
      updater: (oldSettings, newSettings) => ({ ...oldSettings, ...newSettings })
    }
  })
}

/**
 * Hook para operações de admin - criar usuário
 */
export function useCreateUserMutation() {
  return useAuthMutation({
    mutationFn: async (userData: {
      email: string
      password: string
      nome_completo: string
      papel: string
      departamento?: string
      centro_custo_id?: string
      telefone?: string
    }, user) => {
      const { AuthService } = await import('../services/AuthService')
      return AuthService.createUser(userData)
    },
    invalidateQueries: [
      ['users'],
      ['user', 'stats'] // Estatísticas podem incluir contadores de usuários
    ]
  })
}

/**
 * Hook para operações de admin - atualizar usuário
 */
export function useUpdateUserMutation() {
  return useAuthMutation({
    mutationFn: async (data: { userId: string; updates: Partial<Usuario> }, user) => {
      const { AuthService } = await import('../services/AuthService')
      return AuthService.updateUser(data.userId, data.updates)
    },
    invalidateQueries: [
      ['users'],
      ['user', 'profile'],
      ['auth', 'currentUser'] // Caso seja o próprio usuário
    ],
    optimisticUpdate: {
      queryKey: ['users'],
      updater: (oldUsers, { userId, updates }) => {
        if (!Array.isArray(oldUsers)) return oldUsers
        
        return oldUsers.map(user => 
          user.id === userId ? { ...user, ...updates } : user
        )
      }
    }
  })
}

/**
 * Hook para desativar usuário
 */
export function useDeactivateUserMutation() {
  return useAuthMutation({
    mutationFn: async (userId: string, user) => {
      const { AuthService } = await import('../services/AuthService')
      return AuthService.deactivateUser(userId)
    },
    invalidateQueries: [['users']],
    optimisticUpdate: {
      queryKey: ['users'],
      updater: (oldUsers, userId) => {
        if (!Array.isArray(oldUsers)) return oldUsers
        
        return oldUsers.map(user => 
          user.id === userId ? { ...user, ativo: false } : user
        )
      }
    }
  })
}

/**
 * Hook para reativar usuário
 */
export function useReactivateUserMutation() {
  return useAuthMutation({
    mutationFn: async (userId: string, user) => {
      const { AuthService } = await import('../services/AuthService')
      return AuthService.reactivateUser(userId)
    },
    invalidateQueries: [['users']],
    optimisticUpdate: {
      queryKey: ['users'],
      updater: (oldUsers, userId) => {
        if (!Array.isArray(oldUsers)) return oldUsers
        
        return oldUsers.map(user => 
          user.id === userId ? { ...user, ativo: true } : user
        )
      }
    }
  })
}

/**
 * Hook genérico para operações simples que só precisam invalidar cache
 */
export function useSimpleAuthMutation<TVariables = void>(
  mutationFn: (variables: TVariables, user: Usuario) => Promise<any>,
  options: {
    invalidateQueries?: string[][]
    requiresAuth?: boolean
    retryOnAuthError?: boolean
  } = {}
) {
  return useAuthMutation({
    mutationFn,
    ...options
  })
}

/**
 * Utility para verificar se um erro é relacionado à autenticação
 */
function isAuthError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false
  
  const errorMessage = 'message' in error ? String(error.message).toLowerCase() : ''
  const errorCode = 'code' in error ? String(error.code) : ''
  
  const authKeywords = [
    'unauthorized',
    'unauthenticated', 
    'invalid token',
    'token expired',
    'session expired',
    'authentication failed',
    'access denied',
    'forbidden'
  ]
  
  const authCodes = [
    '401',
    '403',
    'UNAUTHORIZED',
    'UNAUTHENTICATED',
    'TOKEN_EXPIRED',
    'INVALID_TOKEN',
    'FORBIDDEN'
  ]
  
  return (
    authKeywords.some(keyword => errorMessage.includes(keyword)) ||
    authCodes.some(code => errorCode.includes(code))
  )
}

// Types para melhor DX
export type AuthMutationResult<T, V> = UseMutationResult<T, Error, V, unknown>
export type AuthMutationConfig_<T, V> = AuthMutationConfig<T, V>