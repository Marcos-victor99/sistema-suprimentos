// MySQLAuthProvider - Substituto do AuthProvider com Supabase
// Implementa a mesma interface mas usando MySQL + JWT

import React, { createContext, useContext, useEffect, useReducer, useCallback, useRef } from 'react'
import { getMySQLAuthService } from './MySQLAuthService'
import type { Usuario, Role, Permission } from '@/shared/types'
import type { 
  AuthContextValue, 
  AuthState, 
  AuthResult, 
  CreateUserData, 
  UpdateProfileData,
  AuthEvent,
  AuthEventType,
  AuthProviderProps,
  AuthError,
  DatabaseError,
  SessionError,
  PermissionError
} from '@/features/auth/types'

// Interface para sessão MySQL (substituindo Session do Supabase)
interface MySQLSession {
  access_token: string
  refresh_token: string
  user: {
    id: string
    email: string
  }
  expires_at: number
  token_type: 'Bearer'
}

// Actions para o reducer (mesmas do AuthProvider original)
type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_SESSION'; payload: MySQLSession | null }
  | { type: 'SET_USER'; payload: Usuario | null }
  | { type: 'SET_ERROR'; payload: AuthError | null }
  | { type: 'SET_INITIALIZED'; payload: boolean }
  | { type: 'RESET_AUTH' }

// Estado inicial (mesmo do AuthProvider original)
const initialState: AuthState = {
  session: null,
  user: null,
  isLoading: true,
  isAuthenticated: false,
  isInitialized: false,
  error: null,
}

// Reducer para gerenciar o estado (mesmo do AuthProvider original)
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    
    case 'SET_SESSION':
      return {
        ...state,
        session: action.payload as any, // Cast para compatibilidade
        isAuthenticated: !!action.payload,
        error: null,
      }
    
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        error: null,
      }
    
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      }
    
    case 'SET_INITIALIZED':
      return {
        ...state,
        isInitialized: action.payload,
        isLoading: !action.payload,
      }
    
    case 'RESET_AUTH':
      return {
        ...initialState,
        isInitialized: true,
        isLoading: false,
      }
    
    default:
      return state
  }
}

// Context (mesmo do AuthProvider original)
const MySQLAuthContext = createContext<AuthContextValue | null>(null)

// Mapeamento de permissões por papel (mesmo do AuthProvider original)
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

// Provider Component
export function MySQLAuthProvider({ children, config, middleware, fallback }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState)
  const authServiceRef = useRef(getMySQLAuthService())

  // Função para emitir eventos de auth (mesma do AuthProvider original)
  const emitAuthEvent = useCallback((type: AuthEventType, session: MySQLSession | null, user: Usuario | null) => {
    const event: AuthEvent = {
      type,
      session: session as any, // Cast para compatibilidade
      user,
      timestamp: new Date(),
    }
    
    // Pode ser usado para logging, analytics, etc.
    console.debug('[MySQLAuth] Auth Event:', event)
    
    // Dispatch custom event para components que precisam escutar
    window.dispatchEvent(new CustomEvent('auth:change', { detail: event }))
  }, [])

  // Inicializar auth provider
  useEffect(() => {
    let isMounted = true

    const initializeAuth = async () => {
      try {
        console.log('🔄 Inicializando MySQLAuthProvider...')
        dispatch({ type: 'SET_LOADING', payload: true })

        // Verificar se há token salvo no localStorage
        const savedToken = localStorage.getItem('mysql_auth_token')
        const savedUser = localStorage.getItem('mysql_auth_user')

        if (savedToken && savedUser) {
          try {
            // Tentar validar o token salvo
            const user = await authServiceRef.current.getCurrentUser(savedToken)
            
            if (user && isMounted) {
              const session: MySQLSession = {
                access_token: savedToken,
                refresh_token: localStorage.getItem('mysql_refresh_token') || '',
                user: {
                  id: user.id,
                  email: user.email
                },
                expires_at: Date.now() + (24 * 60 * 60 * 1000), // 24h
                token_type: 'Bearer'
              }

              dispatch({ type: 'SET_SESSION', payload: session })
              dispatch({ type: 'SET_USER', payload: user })
              emitAuthEvent('SIGNED_IN', session, user)

              console.log('✅ Sessão MySQL restaurada:', user.email)
            } else {
              // Token inválido, limpar storage
              localStorage.removeItem('mysql_auth_token')
              localStorage.removeItem('mysql_refresh_token')
              localStorage.removeItem('mysql_auth_user')
            }
          } catch (error) {
            console.warn('⚠️ Token salvo inválido, removendo:', error)
            localStorage.removeItem('mysql_auth_token')
            localStorage.removeItem('mysql_refresh_token')  
            localStorage.removeItem('mysql_auth_user')
          }
        }

      } catch (error) {
        console.error('❌ Erro na inicialização do MySQLAuth:', error)
        if (isMounted) {
          dispatch({ type: 'SET_ERROR', payload: new AuthError('Falha na inicialização') })
        }
      } finally {
        if (isMounted) {
          dispatch({ type: 'SET_INITIALIZED', payload: true })
          dispatch({ type: 'SET_LOADING', payload: false })
        }
      }
    }

    initializeAuth()

    return () => {
      isMounted = false
    }
  }, [emitAuthEvent])

  // Métodos de autenticação
  const signIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'SET_ERROR', payload: null })

      console.log('🔐 MySQLAuthProvider.signIn:', { email })

      // Middleware antes do login
      if (middleware?.beforeSignIn) {
        const canProceed = await middleware.beforeSignIn({ email, password })
        if (!canProceed) {
          return { success: false, error: new AuthError('Login cancelado pelo middleware') }
        }
      }

      // Usar MySQLAuthService para login
      const result = await authServiceRef.current.signIn({ email, password })

      if (!result.success || !result.user) {
        const authError = new AuthError(result.error || 'Erro desconhecido no login')
        dispatch({ type: 'SET_ERROR', payload: authError })
        middleware?.onError?.(authError)
        return { success: false, error: authError }
      }

      // Criar sessão MySQL
      const session: MySQLSession = {
        access_token: result.token!,
        refresh_token: result.refreshToken!,
        user: {
          id: result.user.id,
          email: result.user.email
        },
        expires_at: Date.now() + (24 * 60 * 60 * 1000), // 24h
        token_type: 'Bearer'
      }

      // Salvar no localStorage
      localStorage.setItem('mysql_auth_token', result.token!)
      localStorage.setItem('mysql_refresh_token', result.refreshToken!)
      localStorage.setItem('mysql_auth_user', JSON.stringify(result.user))

      // Atualizar estado local
      dispatch({ type: 'SET_SESSION', payload: session })
      dispatch({ type: 'SET_USER', payload: result.user })
      
      // Emit auth event
      emitAuthEvent('SIGNED_IN', session, result.user)

      // Middleware após o login
      if (middleware?.afterSignIn) {
        await middleware.afterSignIn(result.user, session as any)
      }

      console.log('✅ MySQLAuth: Login realizado com sucesso:', result.user.email)

      return {
        success: true,
        user: result.user,
        session: session as any,
        message: result.message
      }

    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError(
        error instanceof Error ? error.message : 'Erro inesperado no login'
      )
      dispatch({ type: 'SET_ERROR', payload: authError })
      middleware?.onError?.(authError)
      
      return { success: false, error: authError }
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [middleware, emitAuthEvent])

  const signOut = useCallback(async (): Promise<void> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })

      console.log('🚪 MySQLAuthProvider.signOut')

      // Middleware antes do logout
      if (middleware?.beforeSignOut && state.user) {
        const canProceed = await middleware.beforeSignOut(state.user)
        if (!canProceed) return
      }

      // Usar MySQLAuthService para logout
      await authServiceRef.current.signOut(state.user?.id)

      // Limpar localStorage
      localStorage.removeItem('mysql_auth_token')
      localStorage.removeItem('mysql_refresh_token')
      localStorage.removeItem('mysql_auth_user')

      // Estado será resetado
      dispatch({ type: 'RESET_AUTH' })
      emitAuthEvent('SIGNED_OUT', null, null)

      // Middleware após logout
      if (middleware?.afterSignOut) {
        await middleware.afterSignOut()
      }

      console.log('✅ MySQLAuth: Logout realizado com sucesso')

    } catch (error) {
      console.error('❌ Erro no logout MySQL:', error)
      const authError = new AuthError('Erro ao fazer logout')
      dispatch({ type: 'SET_ERROR', payload: authError })
      middleware?.onError?.(authError)
      throw authError
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [middleware, state.user, emitAuthEvent])

  const signUp = useCallback(async (email: string, password: string, userData: CreateUserData): Promise<AuthResult> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'SET_ERROR', payload: null })

      console.log('📝 MySQLAuthProvider.signUp:', { email })

      const result = await authServiceRef.current.signUp({
        email,
        password,
        nome_completo: userData.nome_completo,
        telefone: userData.telefone,
        departamento: userData.departamento,
        centro_custo_id: userData.centro_custo_id,
        papel: userData.papel || 'solicitante'
      })

      if (!result.success) {
        const authError = new AuthError(result.error || 'Erro no cadastro')
        dispatch({ type: 'SET_ERROR', payload: authError })
        return { success: false, error: authError }
      }

      return {
        success: true,
        user: result.user!,
        session: null, // Usuário criado mas não logado automaticamente
        message: result.message
      }

    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado no cadastro')
      dispatch({ type: 'SET_ERROR', payload: authError })
      return { success: false, error: authError }
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [])

  // Métodos não implementados (manter compatibilidade)
  const resetPassword = useCallback(async (email: string): Promise<void> => {
    throw new AuthError('Reset de senha não implementado no MySQL ainda')
  }, [])

  const updatePassword = useCallback(async (newPassword: string): Promise<void> => {
    throw new AuthError('Atualização de senha não implementada no MySQL ainda')
  }, [])

  const refreshSession = useCallback(async (): Promise<void> => {
    const refreshToken = localStorage.getItem('mysql_refresh_token')
    if (!refreshToken) throw new SessionError('Sem refresh token')

    const newToken = await authServiceRef.current.refreshAccessToken(refreshToken)
    if (!newToken) throw new SessionError('Erro ao renovar token')

    localStorage.setItem('mysql_auth_token', newToken)
  }, [])

  const updateProfile = useCallback(async (data: UpdateProfileData): Promise<Usuario> => {
    throw new AuthError('Atualização de perfil não implementada no MySQL ainda')
  }, [])

  // Métodos de permissão (mesmos do AuthProvider original)
  const hasPermission = useCallback((permission: Permission | string): boolean => {
    if (!state.user || !state.isAuthenticated) return false
    
    const userPermissions = PERMISSIONS_BY_ROLE[state.user.papel] || []
    return userPermissions.includes(permission as Permission)
  }, [state.user, state.isAuthenticated])

  const hasRole = useCallback((role: Role | Role[]): boolean => {
    if (!state.user || !state.isAuthenticated) return false
    
    const roles = Array.isArray(role) ? role : [role]
    return roles.includes(state.user.papel)
  }, [state.user, state.isAuthenticated])

  const hasAnyRole = useCallback((roles: Role[]): boolean => {
    return hasRole(roles)
  }, [hasRole])

  const canAccess = useCallback((resource: string, action: string): boolean => {
    const permission = `${resource}.${action}` as Permission
    return hasPermission(permission)
  }, [hasPermission])

  // Métodos utilitários (mesmos do AuthProvider original)
  const getUserRole = useCallback((): Role | null => {
    return state.user?.papel || null
  }, [state.user])

  const getUserPermissions = useCallback((): string[] => {
    if (!state.user) return []
    return PERMISSIONS_BY_ROLE[state.user.papel] || []
  }, [state.user])

  const isAdmin = useCallback((): boolean => hasRole('admin'), [hasRole])
  const isSolicitante = useCallback((): boolean => hasRole('solicitante'), [hasRole])
  const isAprovador = useCallback((): boolean => hasRole('aprovador'), [hasRole])
  const isComprador = useCallback((): boolean => hasRole('comprador'), [hasRole])

  // Context value (mesma interface do AuthProvider original)
  const value: AuthContextValue = {
    // Estado
    ...state,
    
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
  }

  // Fallback durante loading inicial
  if (!state.isInitialized && fallback) {
    return <>{fallback}</>
  }

  return (
    <MySQLAuthContext.Provider value={value}>
      {children}
    </MySQLAuthContext.Provider>
  )
}

// Hook para usar o MySQLAuthContext
export function useMySQLAuthContext(): AuthContextValue {
  const context = useContext(MySQLAuthContext)
  if (!context) {
    throw new Error('useMySQLAuthContext deve ser usado dentro de um MySQLAuthProvider')
  }
  return context
}

// Export do context para uso avançado
export { MySQLAuthContext }