import React, { createContext, useContext, useEffect, useReducer, useCallback } from 'react'
import { AuthApiService } from '@/lib/api/AuthApiService'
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
} from '../types'
import type { Usuario, Role, Permission } from '@/shared/types'

// Interface para Session (MySQL JWT-based)
interface MySQLSession {
  access_token: string
  refresh_token: string
  expires_at: number
  token_type: 'Bearer'
}

// Actions para o reducer
type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_SESSION'; payload: MySQLSession | null }
  | { type: 'SET_USER'; payload: Usuario | null }
  | { type: 'SET_ERROR'; payload: AuthError | null }
  | { type: 'SET_INITIALIZED'; payload: boolean }
  | { type: 'RESET_AUTH' }

// Estado inicial
const initialState: AuthState = {
  session: null,
  user: null,
  isLoading: true,
  isAuthenticated: false,
  isInitialized: false,
  error: null,
}

// Reducer para gerenciar o estado
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    
    case 'SET_SESSION':
      return {
        ...state,
        session: action.payload,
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

// Context
const AuthContext = createContext<AuthContextValue | null>(null)

// Instância do AuthApiService (HTTP client - sem Prisma no browser)
const authService = new AuthApiService()

// Função para buscar dados completos do usuário
async function fetchUserData(userId: string): Promise<Usuario | null> {
  try {
    const user = await authService.getUserById(userId)
    return user
  } catch (error) {
    console.error('Erro inesperado ao buscar usuário:', error)
    return null
  }
}

// Função para criar usuário na tabela usuarios (MySQL)
async function createUserProfile(email: string, userData: CreateUserData): Promise<Usuario> {
  try {
    // Note: MySQLAuthService.createUser já cria o perfil completo
    const result = await authService.createUser({
      email,
      password: 'temporaria123', // Será alterada no primeiro login
      nome_completo: userData.nome_completo,
      telefone: userData.telefone,
      departamento: userData.departamento,
      centro_custo_id: userData.centro_custo_id,
      papel: userData.papel || 'solicitante'
    })

    if (!result.success || !result.user) {
      throw new DatabaseError('Não foi possível criar o perfil do usuário')
    }

    return result.user
  } catch (error) {
    console.error('Erro inesperado ao criar perfil:', error)
    throw error
  }
}

// Mapeamento de permissões por papel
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
export function AuthProvider({ children, config, middleware, fallback }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Função para emitir eventos de auth
  const emitAuthEvent = useCallback((type: AuthEventType, session: MySQLSession | null, user: Usuario | null) => {
    const event: AuthEvent = {
      type,
      session: session as any, // Compatibilidade com interface AuthEvent
      user,
      timestamp: new Date(),
    }
    
    // Pode ser usado para logging, analytics, etc.
    console.debug('Auth Event:', event)
    
    // Dispatch custom event para components que precisam escutar
    window.dispatchEvent(new CustomEvent('auth:change', { detail: event }))
  }, [])

  // Função para tratar mudanças na sessão MySQL
  const handleSessionChange = useCallback(async (session: MySQLSession | null) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    dispatch({ type: 'SET_SESSION', payload: session })

    if (session?.access_token) {
      // Verificar token e buscar dados do usuário
      try {
        const tokenData = await authService.verifyToken(session.access_token)
        if (tokenData.success && tokenData.userId) {
          const userData = await fetchUserData(tokenData.userId)
          dispatch({ type: 'SET_USER', payload: userData })
          emitAuthEvent('SIGNED_IN', session, userData)
        } else {
          dispatch({ type: 'SET_USER', payload: null })
          emitAuthEvent('SIGNED_OUT', null, null)
        }
      } catch (error) {
        console.error('Erro ao verificar token:', error)
        dispatch({ type: 'SET_USER', payload: null })
        emitAuthEvent('SIGNED_OUT', null, null)
      }
    } else {
      dispatch({ type: 'SET_USER', payload: null })
      emitAuthEvent('SIGNED_OUT', null, null)
    }

    dispatch({ type: 'SET_LOADING', payload: false })
  }, [emitAuthEvent])

  // Inicializar auth provider - MySQL Only
  useEffect(() => {
    let isMounted = true
    let isInitialized = false

    const initializeAuth = async () => {
      // Prevenir múltiplas inicializações
      if (isInitialized) return
      isInitialized = true
      
      try {
        console.log('🔄 Inicializando AuthProvider MySQL...')

        // Verificar se existe token salvo no localStorage
        const savedToken = localStorage.getItem('auth_token')
        const savedRefreshToken = localStorage.getItem('refresh_token')
        
        if (savedToken && isMounted) {
          // Verificar se o token ainda é válido
          try {
            const tokenData = await authService.verifyToken(savedToken)
            
            if (tokenData.success && tokenData.userId) {
              const userData = await fetchUserData(tokenData.userId)
              
              if (userData) {
                const session: MySQLSession = {
                  access_token: savedToken,
                  refresh_token: savedRefreshToken || '',
                  expires_at: tokenData.expiresAt || Date.now() + 86400000, // 24h padrão
                  token_type: 'Bearer'
                }
                
                dispatch({ type: 'SET_SESSION', payload: session })
                dispatch({ type: 'SET_USER', payload: userData })
                emitAuthEvent('SIGNED_IN', session, userData)
                
                console.log('✅ Sessão restaurada automaticamente')
              }
            } else {
              // Token inválido - limpar localStorage
              localStorage.removeItem('auth_token')
              localStorage.removeItem('refresh_token')
            }
          } catch (error) {
            console.warn('Token salvo inválido, limpando:', error)
            localStorage.removeItem('auth_token')
            localStorage.removeItem('refresh_token')
          }
        }

      } catch (error) {
        console.error('❌ Erro na inicialização do auth:', error)
        if (isMounted) {
          dispatch({ type: 'SET_ERROR', payload: new AuthError('Falha na inicialização') })
        }
      } finally {
        if (isMounted) {
          dispatch({ type: 'SET_INITIALIZED', payload: true })
        }
      }
    }

    initializeAuth()

    return () => {
      isMounted = false
    }
  }, [])

  // Métodos de autenticação - MySQL
  const signIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'SET_ERROR', payload: null })

      console.log('🔐 AuthProvider MySQL SignIn:', { email })

      // Middleware antes do login
      if (middleware?.beforeSignIn) {
        const canProceed = await middleware.beforeSignIn({ email, password })
        if (!canProceed) {
          return { success: false, error: new AuthError('Login cancelado pelo middleware') }
        }
      }

      // Fazer login usando MySQLAuthService
      const result = await authService.signIn(email, password)

      if (!result.success || !result.user) {
        const authError = result.error || new AuthError('Email ou senha incorretos')
        dispatch({ type: 'SET_ERROR', payload: authError })
        middleware?.onError?.(authError)
        return { success: false, error: authError }
      }

      // Salvar tokens no localStorage
      if (result.tokens?.access_token) {
        localStorage.setItem('auth_token', result.tokens.access_token)
      }
      if (result.tokens?.refresh_token) {
        localStorage.setItem('refresh_token', result.tokens.refresh_token)
      }

      // Criar sessão MySQL
      const session: MySQLSession = {
        access_token: result.tokens?.access_token || '',
        refresh_token: result.tokens?.refresh_token || '',
        expires_at: result.tokens?.expires_at || Date.now() + 86400000,
        token_type: 'Bearer'
      }

      // Atualizar estado local
      dispatch({ type: 'SET_SESSION', payload: session })
      dispatch({ type: 'SET_USER', payload: result.user })
      
      // Emit auth event
      emitAuthEvent('SIGNED_IN', session, result.user)

      // Middleware após o login
      if (middleware?.afterSignIn) {
        await middleware.afterSignIn(result.user, session as any)
      }

      return {
        success: true,
        user: result.user,
        session: session as any,
        message: 'Login realizado com sucesso'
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

      console.log('🚪 AuthProvider MySQL SignOut')

      // Middleware antes do logout
      if (middleware?.beforeSignOut && state.user) {
        const canProceed = await middleware.beforeSignOut(state.user)
        if (!canProceed) return
      }

      // Limpar tokens do localStorage
      localStorage.removeItem('auth_token')
      localStorage.removeItem('refresh_token')

      // Reset do estado
      dispatch({ type: 'RESET_AUTH' })
      emitAuthEvent('SIGNED_OUT', null, null)

      // Middleware após logout
      if (middleware?.afterSignOut) {
        await middleware.afterSignOut()
      }

      console.log('✅ Logout realizado com sucesso')

    } catch (error) {
      console.error('❌ Erro no logout:', error)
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

      console.log('📝 AuthProvider MySQL SignUp:', { email })

      // Criar conta usando MySQLAuthService
      const result = await authService.createUser({
        email,
        password,
        nome_completo: userData.nome_completo,
        telefone: userData.telefone,
        departamento: userData.departamento,
        centro_custo_id: userData.centro_custo_id,
        papel: userData.papel || 'solicitante'
      })

      if (!result.success || !result.user) {
        const authError = result.error || new AuthError('Erro ao criar usuário')
        dispatch({ type: 'SET_ERROR', payload: authError })
        return { success: false, error: authError }
      }

      return {
        success: true,
        user: result.user,
        session: null, // Usuário precisa fazer login após criação
        message: 'Conta criada com sucesso. Faça login para continuar.'
      }

    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado no cadastro')
      dispatch({ type: 'SET_ERROR', payload: authError })
      return { success: false, error: authError }
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }, [])

  const resetPassword = useCallback(async (email: string): Promise<void> => {
    try {
      console.log('🔑 Reset Password MySQL:', { email })
      
      // TODO: Implementar reset de senha via email 
      // Por enquanto, apenas log da ação
      console.warn('Reset de senha não implementado ainda para MySQL')
      
      throw new AuthError('Funcionalidade de recuperação de senha ainda não implementada')
    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado na recuperação')
      dispatch({ type: 'SET_ERROR', payload: authError })
      throw authError
    }
  }, [])

  const updatePassword = useCallback(async (newPassword: string): Promise<void> => {
    try {
      if (!state.user) {
        throw new SessionError('Usuário não autenticado')
      }

      console.log('🔑 Update Password MySQL:', { userId: state.user.id })
      
      const result = await authService.updatePassword(state.user.id, newPassword)
      
      if (!result.success) {
        throw new AuthError('Erro ao atualizar senha')
      }

      console.log('✅ Senha atualizada com sucesso')
    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado na atualização de senha')
      dispatch({ type: 'SET_ERROR', payload: authError })
      throw authError
    }
  }, [state.user])

  const refreshSession = useCallback(async (): Promise<void> => {
    try {
      const refreshToken = localStorage.getItem('refresh_token')
      if (!refreshToken) {
        throw new SessionError('Refresh token não encontrado')
      }

      console.log('🔄 Refresh Session MySQL')
      
      const result = await authService.refreshToken(refreshToken)
      
      if (!result.success || !result.tokens) {
        throw new SessionError('Erro ao renovar sessão')
      }

      // Atualizar tokens no localStorage
      localStorage.setItem('auth_token', result.tokens.access_token)
      if (result.tokens.refresh_token) {
        localStorage.setItem('refresh_token', result.tokens.refresh_token)
      }

      // Atualizar sessão no estado
      const session: MySQLSession = {
        access_token: result.tokens.access_token,
        refresh_token: result.tokens.refresh_token || refreshToken,
        expires_at: result.tokens.expires_at || Date.now() + 86400000,
        token_type: 'Bearer'
      }
      
      dispatch({ type: 'SET_SESSION', payload: session })
      console.log('✅ Sessão renovada com sucesso')
      
    } catch (error) {
      const authError = error instanceof AuthError ? error : new SessionError('Erro inesperado na renovação de sessão')
      dispatch({ type: 'SET_ERROR', payload: authError })
      throw authError
    }
  }, [])

  const updateProfile = useCallback(async (data: UpdateProfileData): Promise<Usuario> => {
    try {
      if (!state.user) {
        throw new SessionError('Usuário não autenticado')
      }

      console.log('👤 Update Profile MySQL:', { userId: state.user.id })

      const result = await authService.updateUser(state.user.id, {
        nome_completo: data.nome_completo,
        telefone: data.telefone,
        departamento: data.departamento
      })

      if (!result.success || !result.user) {
        throw new DatabaseError('Erro ao atualizar perfil')
      }

      dispatch({ type: 'SET_USER', payload: result.user })
      emitAuthEvent('USER_UPDATED', state.session, result.user)

      console.log('✅ Perfil atualizado com sucesso')
      return result.user
      
    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado na atualização do perfil')
      dispatch({ type: 'SET_ERROR', payload: authError })
      throw authError
    }
  }, [state.user, state.session, emitAuthEvent])

  // Métodos de permissão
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

  // Métodos utilitários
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

  // Context value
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
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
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