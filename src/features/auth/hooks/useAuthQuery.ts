import { useQuery, UseQueryOptions, UseQueryResult } from '@tanstack/react-query'
import { useAuthContext } from '../components/AuthProvider'
import type { Usuario } from '@/shared/types'

/**
 * Interface para configurar queries autenticadas
 */
interface AuthQueryConfig<TData = unknown, TError = Error> extends Omit<UseQueryOptions<TData, TError>, 'queryFn' | 'enabled'> {
  queryFn: (user: Usuario) => Promise<TData>
  requiresAuth?: boolean
  retryOnAuthError?: boolean
  enabled?: boolean | ((user: Usuario | null, isAuthenticated: boolean) => boolean)
}

/**
 * Hook para queries que requerem autenticação
 * Automaticamente gerencia estado de loading baseado na autenticação
 * Inclui retry logic e token refresh automático
 */
export function useAuthQuery<TData = unknown, TError = Error>(
  config: AuthQueryConfig<TData, TError>
): UseQueryResult<TData, TError> {
  const context = useAuthContext()

  if (!context) {
    throw new Error('useAuthQuery deve ser usado dentro de um AuthProvider')
  }

  const {
    user,
    isAuthenticated,
    isLoading: authLoading,
    isInitialized,
    refreshSession
  } = context

  const {
    queryFn,
    requiresAuth = true,
    retryOnAuthError = true,
    enabled = true,
    retry = 3,
    staleTime = 5 * 60 * 1000, // 5 minutos por padrão
    ...queryOptions
  } = config

  // Determinar se query deve ser habilitada
  const isQueryEnabled = (): boolean => {
    // Aguardar inicialização da auth
    if (!isInitialized) return false

    // Se não requer auth, sempre habilitado
    if (!requiresAuth) return typeof enabled === 'function' ? enabled(user, isAuthenticated) : enabled

    // Se requer auth, verificar se está autenticado
    if (!isAuthenticated || !user) return false

    // Aplicar condição customizada se fornecida
    if (typeof enabled === 'function') {
      return enabled(user, isAuthenticated)
    }

    return Boolean(enabled)
  }

  return useQuery({
    ...queryOptions,
    enabled: isQueryEnabled(),
    queryFn: async () => {
      if (!user && requiresAuth) {
        throw new Error('Usuário não autenticado')
      }
      return queryFn(user!)
    },
    retry: (failureCount, error) => {
      // Se erro de autenticação e retry habilitado
      if (retryOnAuthError && isAuthError(error)) {
        // Tentar refresh da sessão na primeira tentativa
        if (failureCount === 0) {
          refreshSession()
            .then(() => {
              // Query será re-executada automaticamente após refresh
            })
            .catch(console.error)
        }
        
        // Permitir até 2 tentativas para erros de auth
        return failureCount < 2
      }

      // Para outros erros, usar configuração padrão
      if (typeof retry === 'function') {
        return retry(failureCount, error as TError)
      }
      
      return typeof retry === 'number' ? failureCount < retry : Boolean(retry)
    },
    staleTime,
    // Meta para identificar queries autenticadas
    meta: {
      ...queryOptions.meta,
      requiresAuth,
      userId: user?.id
    }
  })
}

/**
 * Hook especializado para dados do usuário atual
 */
export function useCurrentUserQuery<TData = Usuario>(
  selector?: (user: Usuario) => TData,
  options: Omit<AuthQueryConfig<TData>, 'queryFn'> = {}
) {
  return useAuthQuery<TData>({
    ...options,
    queryKey: ['auth', 'currentUser', ...(options.queryKey || [])],
    queryFn: async (user) => {
      if (selector) {
        return selector(user)
      }
      return user as TData
    },
    staleTime: 10 * 60 * 1000, // 10 minutos - dados do usuário mudam pouco
  })
}

/**
 * Hook para dados do perfil do usuário com cache otimizado
 */
export function useUserProfileQuery() {
  const { user } = useAuthContext()
  
  return useAuthQuery({
    queryKey: ['user', 'profile', user?.id],
    queryFn: async (user) => {
      // Retornar dados do perfil já disponíveis no contexto
      return {
        id: user.id,
        nome_completo: user.nome_completo,
        email: user.email,
        papel: user.papel,
        departamento: user.departamento,
        centro_custo_id: user.centro_custo_id,
        telefone: user.telefone,
        ativo: user.ativo,
        data_criacao: user.data_criacao,
        data_atualizacao: user.data_atualizacao
      }
    },
    staleTime: 15 * 60 * 1000, // 15 minutos
    select: (data) => data, // Pass-through, já temos os dados
  })
}

/**
 * Hook para estatísticas do usuário atual
 */
export function useUserStatsQuery() {
  const { user } = useAuthContext()
  
  return useAuthQuery({
    queryKey: ['user', 'stats', user?.id],
    queryFn: async (user) => {
      const { AuthService } = await import('../services/AuthService')
      return AuthService.getUserStats(user.id)
    },
    staleTime: 2 * 60 * 1000, // 2 minutos - estatísticas podem mudar mais frequentemente
    retry: 2
  })
}

/**
 * Hook para configurações do usuário
 */
export function useUserSettingsQuery() {
  const { user } = useAuthContext()
  
  return useAuthQuery({
    queryKey: ['user', 'settings', user?.id],
    queryFn: async (user) => {
      const { AuthService } = await import('../services/AuthService')
      return AuthService.getUserSettings(user.id)
    },
    staleTime: 30 * 60 * 1000, // 30 minutos - configurações raramente mudam
  })
}

/**
 * Hook para verificar permissões específicas com cache
 */
export function usePermissionQuery(permission: string) {
  const { user } = useAuthContext()
  
  return useAuthQuery({
    queryKey: ['user', 'permission', permission, user?.id],
    queryFn: async (user) => {
      const { PermissionService } = await import('../services/PermissionService')
      return PermissionService.hasPermission(user, permission)
    },
    staleTime: 10 * 60 * 1000, // 10 minutos
    select: (hasPermission) => hasPermission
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
    'access denied'
  ]
  
  const authCodes = [
    '401',
    'UNAUTHORIZED',
    'UNAUTHENTICATED',
    'TOKEN_EXPIRED',
    'INVALID_TOKEN'
  ]
  
  return (
    authKeywords.some(keyword => errorMessage.includes(keyword)) ||
    authCodes.some(code => errorCode.includes(code))
  )
}

// Types para melhor DX
export type AuthQueryResult<T> = UseQueryResult<T, Error>
export type AuthQueryConfig_<T> = AuthQueryConfig<T>