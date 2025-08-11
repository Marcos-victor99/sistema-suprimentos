import React, { createContext, useContext, useEffect, useReducer, useCallback } from 'react'
import type { Session, User as SupabaseUser } from '@supabase/supabase-js'
import { supabase } from '@/shared/lib/supabase'
import UnifiedAuthService from '@/lib/auth/UnifiedAuthService'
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

// Actions para o reducer
type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_SESSION'; payload: Session | null }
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

// Função para buscar dados completos do usuário
async function fetchUserData(userId: string): Promise<Usuario | null> {
  try {
    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      .eq('id', userId)
      .eq('ativo', true)
      .single()

    if (error) {
      console.error('Erro ao buscar dados do usuário:', error)
      throw new DatabaseError('Não foi possível carregar os dados do usuário', error.code)
    }

    return data
  } catch (error) {
    console.error('Erro inesperado ao buscar usuário:', error)
    return null
  }
}

// Função para criar usuário na tabela usuarios
async function createUserProfile(userId: string, userData: CreateUserData): Promise<Usuario> {
  try {
    const { data, error } = await supabase
      .from('usuarios')
      .insert({
        id: userId,
        email: '', // Será preenchido via trigger ou atualização posterior
        nome_completo: userData.nome_completo,
        telefone: userData.telefone,
        departamento: userData.departamento,
        centro_custo_id: userData.centro_custo_id,
        papel: userData.papel || 'solicitante',
        ativo: true,
      })
      .select()
      .single()

    if (error) {
      console.error('Erro ao criar perfil do usuário:', error)
      throw new DatabaseError('Não foi possível criar o perfil do usuário', error.code)
    }

    return data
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
  const emitAuthEvent = useCallback((type: AuthEventType, session: Session | null, user: Usuario | null) => {
    const event: AuthEvent = {
      type,
      session,
      user,
      timestamp: new Date(),
    }
    
    // Pode ser usado para logging, analytics, etc.
    console.debug('Auth Event:', event)
    
    // Dispatch custom event para components que precisam escutar
    window.dispatchEvent(new CustomEvent('auth:change', { detail: event }))
  }, [])

  // Função para tratar mudanças na sessão do Supabase
  const handleSessionChange = useCallback(async (session: Session | null) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    dispatch({ type: 'SET_SESSION', payload: session })

    if (session?.user) {
      // Buscar dados completos do usuário
      const userData = await fetchUserData(session.user.id)
      dispatch({ type: 'SET_USER', payload: userData })
      
      emitAuthEvent('SIGNED_IN', session, userData)
    } else {
      dispatch({ type: 'SET_USER', payload: null })
      emitAuthEvent('SIGNED_OUT', null, null)
    }

    dispatch({ type: 'SET_LOADING', payload: false })
  }, [emitAuthEvent])

  // Inicializar auth provider - useRef para evitar dependências
  useEffect(() => {
    let isMounted = true
    let authListener: (() => void) | undefined
    let isInitialized = false

    const initializeAuth = async () => {
      // Prevenir múltiplas inicializações
      if (isInitialized) return
      isInitialized = true
      
      try {
        console.log('🔄 Inicializando AuthProvider...', { isDemo: UnifiedAuthService.isDemoMode() })

        if (UnifiedAuthService.isDemoMode()) {
          // Modo demo - usar UnifiedAuthService
          const demoUser = await UnifiedAuthService.initialize()
          
          if (isMounted) {
            if (demoUser) {
              dispatch({ type: 'SET_SESSION', payload: UnifiedAuthService.getCurrentSession() })
              dispatch({ type: 'SET_USER', payload: demoUser })
              emitAuthEvent('SIGNED_IN', UnifiedAuthService.getCurrentSession(), demoUser)
            }
          }

          // Listener para mudanças do UnifiedAuthService
          authListener = UnifiedAuthService.addListener((user) => {
            if (!isMounted) return
            
            if (user) {
              dispatch({ type: 'SET_SESSION', payload: UnifiedAuthService.getCurrentSession() })
              dispatch({ type: 'SET_USER', payload: user })
              emitAuthEvent('SIGNED_IN', UnifiedAuthService.getCurrentSession(), user)
            } else {
              dispatch({ type: 'RESET_AUTH' })
              emitAuthEvent('SIGNED_OUT', null, null)
            }
          })

        } else {
          // Modo Supabase normal
          const { data: { session }, error } = await supabase.auth.getSession()
          
          if (error) {
            console.error('Erro ao obter sessão inicial:', error)
            dispatch({ type: 'SET_ERROR', payload: new SessionError('Falha ao obter sessão') })
          } else if (isMounted) {
            await handleSessionChange(session)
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

    // Listener para mudanças de auth (apenas para modo Supabase)
    let subscription: any = null
    
    if (!UnifiedAuthService.isDemoMode()) {
      const { data } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (!isMounted) return

        console.debug('Auth state change:', event, session)

        switch (event) {
          case 'SIGNED_IN':
          case 'TOKEN_REFRESHED':
            await handleSessionChange(session)
            break
          
          case 'SIGNED_OUT':
            dispatch({ type: 'RESET_AUTH' })
            emitAuthEvent('SIGNED_OUT', null, null)
            break
          
          case 'PASSWORD_RECOVERY':
            emitAuthEvent('PASSWORD_RECOVERY', session, null)
            break
        }
      })
      subscription = data.subscription
    }

    return () => {
      isMounted = false
      subscription?.unsubscribe()
      authListener?.()
    }
    // Array vazio para executar apenas uma vez na montagem
  }, [])

  // Métodos de autenticação
  const signIn = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'SET_ERROR', payload: null })

      console.log('🔐 AuthProvider.signIn:', { email, isDemo: UnifiedAuthService.isDemoMode() })

      // Middleware antes do login
      if (middleware?.beforeSignIn) {
        const canProceed = await middleware.beforeSignIn({ email, password })
        if (!canProceed) {
          return { success: false, error: new AuthError('Login cancelado pelo middleware') }
        }
      }

      // Usar UnifiedAuthService para login (com fallback automático)
      const result = await UnifiedAuthService.signIn(email, password)

      if (!result.success || !result.user) {
        const authError = result.error || new AuthError('Erro desconhecido no login')
        dispatch({ type: 'SET_ERROR', payload: authError })
        middleware?.onError?.(authError)
        return result
      }

      // Atualizar estado local
      dispatch({ type: 'SET_SESSION', payload: result.session })
      dispatch({ type: 'SET_USER', payload: result.user })
      
      // Emit auth event
      emitAuthEvent('SIGNED_IN', result.session, result.user)

      // Middleware após o login
      if (middleware?.afterSignIn) {
        await middleware.afterSignIn(result.user, result.session)
      }

      return result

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

      console.log('🚪 AuthProvider.signOut:', { isDemo: UnifiedAuthService.isDemoMode() })

      // Middleware antes do logout
      if (middleware?.beforeSignOut && state.user) {
        const canProceed = await middleware.beforeSignOut(state.user)
        if (!canProceed) return
      }

      // Usar UnifiedAuthService para logout (compatível com demo mode)
      await UnifiedAuthService.signOut()

      // Estado será atualizado pelos listeners ou pela resposta do Supabase
      dispatch({ type: 'RESET_AUTH' })
      emitAuthEvent('SIGNED_OUT', null, null)

      // Middleware após logout
      if (middleware?.afterSignOut) {
        await middleware.afterSignOut()
      }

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

      // Criar conta no Supabase Auth
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            nome_completo: userData.nome_completo,
            telefone: userData.telefone,
            departamento: userData.departamento,
          }
        }
      })

      if (error) {
        const authError = new AuthError('Erro ao criar conta', error.message)
        dispatch({ type: 'SET_ERROR', payload: authError })
        return { success: false, error: authError }
      }

      if (!data.user) {
        const authError = new AuthError('Usuário não criado')
        dispatch({ type: 'SET_ERROR', payload: authError })
        return { success: false, error: authError }
      }

      // Criar perfil na tabela usuarios
      const userProfile = await createUserProfile(data.user.id, userData)

      return {
        success: true,
        user: userProfile,
        session: data.session,
        message: data.session ? 'Conta criada com sucesso' : 'Conta criada. Verifique seu email para confirmar'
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
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: config?.redirectUrl || window.location.origin + '/reset-password',
      })

      if (error) {
        throw new AuthError('Erro ao enviar email de recuperação', error.message)
      }
    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado na recuperação')
      dispatch({ type: 'SET_ERROR', payload: authError })
      throw authError
    }
  }, [config?.redirectUrl])

  const updatePassword = useCallback(async (newPassword: string): Promise<void> => {
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword })

      if (error) {
        throw new AuthError('Erro ao atualizar senha', error.message)
      }
    } catch (error) {
      const authError = error instanceof AuthError ? error : new AuthError('Erro inesperado na atualização de senha')
      dispatch({ type: 'SET_ERROR', payload: authError })
      throw authError
    }
  }, [])

  const refreshSession = useCallback(async (): Promise<void> => {
    try {
      const { error } = await supabase.auth.refreshSession()
      if (error) {
        throw new SessionError('Erro ao renovar sessão')
      }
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

      const { data: updatedUser, error } = await supabase
        .from('usuarios')
        .update(data)
        .eq('id', state.user.id)
        .select()
        .single()

      if (error) {
        throw new DatabaseError('Erro ao atualizar perfil', error.code)
      }

      dispatch({ type: 'SET_USER', payload: updatedUser })
      emitAuthEvent('USER_UPDATED', state.session, updatedUser)

      return updatedUser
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