// AuthProvider Otimizado - Elimina loops infinitos
// Arquivo: src/providers/auth/AuthProvider.tsx

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react'
import { supabaseAuthService } from '@/services/auth/SupabaseAuthService'
import type { Usuario, AuthContextValue, AuthResult } from '@/services/auth/AuthTypes'

interface AuthProviderProps {
  children: React.ReactNode
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<Usuario | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isInitialized, setIsInitialized] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // Refs para evitar múltiplas inicializações
  const initializationAttempts = useRef(0)
  const isInitializing = useRef(false)
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true'

  // Inicialização otimizada
  const initialize = useCallback(async () => {
    // Evitar múltiplas inicializações simultâneas
    if (isInitializing.current) {
      console.log('[AuthProvider] 🔄 Inicialização já em progresso - aguardando...')
      return
    }

    // Limite de tentativas
    if (initializationAttempts.current >= 3) {
      console.log('[AuthProvider] ❌ Limite de tentativas de inicialização excedido')
      setError('Erro ao inicializar sistema de autenticação')
      setIsLoading(false)
      setIsInitialized(true)
      return
    }

    isInitializing.current = true
    initializationAttempts.current++

    try {
      console.log(`[AuthProvider] 🚀 Inicializando sistema de auth (tentativa ${initializationAttempts.current})`)
      setError(null)
      
      if (isDemoMode) {
        console.log('[AuthProvider] 🎭 Modo demo detectado - configurando usuário demo')
        await initializeDemoMode()
      } else {
        console.log('[AuthProvider] 🔐 Modo produção - verificando sessão Supabase')
        await initializeProductionMode()
      }
      
      setIsInitialized(true)
      console.log('[AuthProvider] ✅ Sistema de auth inicializado com sucesso')
    } catch (error) {
      console.error('[AuthProvider] ❌ Erro na inicialização:', error)
      setError(`Erro ao inicializar autenticação (tentativa ${initializationAttempts.current})`)
      
      // Em caso de erro, tentar modo demo como fallback
      if (!isDemoMode && initializationAttempts.current < 3) {
        console.log('[AuthProvider] 🔄 Tentando fallback para modo demo...')
        await initializeDemoMode()
        setIsInitialized(true)
      } else {
        setIsInitialized(true)
      }
    } finally {
      setIsLoading(false)
      isInitializing.current = false
    }
  }, [isDemoMode])

  // Inicialização em modo demo
  const initializeDemoMode = useCallback(async () => {
    console.log('[AuthProvider] 🎭 Configurando modo demo...')
    
    try {
      // Buscar usuário demo do Supabase (se disponível) ou usar fallback
      const demoUser = await supabaseAuthService.getCurrentUser()
      
      if (demoUser) {
        console.log('[AuthProvider] 👤 Usuário demo carregado:', demoUser.email)
        setUser(demoUser)
      } else {
        console.log('[AuthProvider] ⚠️ Nenhum usuário demo - estado limpo')
        setUser(null)
      }
    } catch (error) {
      console.error('[AuthProvider] ❌ Erro ao configurar modo demo:', error)
      setUser(null)
    }
  }, [])

  // Inicialização em modo produção
  const initializeProductionMode = useCallback(async () => {
    console.log('[AuthProvider] 🔐 Verificando sessão existente...')
    
    try {
      const currentUser = await supabaseAuthService.getCurrentUser()
      
      if (currentUser) {
        console.log('[AuthProvider] 👤 Usuário logado encontrado:', currentUser.email)
        setUser(currentUser)
      } else {
        console.log('[AuthProvider] ℹ️ Nenhum usuário logado')
        setUser(null)
      }
    } catch (error) {
      console.error('[AuthProvider] ❌ Erro ao verificar sessão:', error)
      setUser(null)
      throw error
    }
  }, [])

  // Login
  const login = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    console.log('[AuthProvider] 🔐 Iniciando processo de login...', email)
    
    try {
      setError(null)
      setIsLoading(true)

      const result = await supabaseAuthService.signIn({ email, password })
      
      if (result.success && result.user) {
        console.log('[AuthProvider] ✅ Login realizado com sucesso')
        setUser(result.user)
      } else {
        console.log('[AuthProvider] ❌ Falha no login:', result.error)
        setError(result.error || 'Erro no login')
      }
      
      return result
    } catch (error) {
      console.error('[AuthProvider] ❌ Erro inesperado no login:', error)
      const errorMessage = 'Erro interno no sistema de login'
      setError(errorMessage)
      return { success: false, error: errorMessage, user: null }
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Logout
  const logout = useCallback(async (): Promise<boolean> => {
    console.log('[AuthProvider] 👋 Iniciando processo de logout...')
    
    try {
      setError(null)
      const success = await supabaseAuthService.signOut()
      
      if (success) {
        console.log('[AuthProvider] ✅ Logout realizado com sucesso')
        setUser(null)
      } else {
        console.log('[AuthProvider] ⚠️ Problema no logout')
      }
      
      return success
    } catch (error) {
      console.error('[AuthProvider] ❌ Erro no logout:', error)
      // Mesmo com erro, limpar estado local
      setUser(null)
      return false
    }
  }, [])

  // Retry - refaz inicialização
  const retry = useCallback(() => {
    console.log('[AuthProvider] 🔄 Reinicializando sistema...')
    
    // Reset dos states e refs
    setIsLoading(true)
    setIsInitialized(false)
    setError(null)
    initializationAttempts.current = 0
    isInitializing.current = false
    
    // Inicializar novamente
    initialize()
  }, [initialize])

  // Efeito de inicialização (executa APENAS uma vez)
  useEffect(() => {
    // Evitar execução dupla em React.StrictMode
    if (isInitialized) return

    console.log('[AuthProvider] 🏁 Componente montado - iniciando inicialização')
    initialize()

    // Cleanup function
    return () => {
      console.log('[AuthProvider] 🧹 Componente desmontado - limpeza')
      isInitializing.current = false
    }
  }, []) // Array vazio - executa APENAS na montagem

  // Efeito para listener de mudanças de auth (apenas modo produção)
  useEffect(() => {
    // Só configurar listener se:
    // 1. Não está em modo demo
    // 2. Sistema foi inicializado
    // 3. Não há erro crítico
    if (isDemoMode || !isInitialized || error) {
      console.log('[AuthProvider] ⏭️ Pulando configuração de listener:', { isDemoMode, isInitialized, hasError: !!error })
      return
    }

    console.log('[AuthProvider] 📡 Configurando listener de mudanças de auth...')
    
    const authListener = supabaseAuthService.onAuthStateChange((newUser) => {
      console.log('[AuthProvider] 🔄 Auth state changed:', newUser?.email || 'signed out')
      
      // Atualizar apenas se o usuário realmente mudou
      setUser(currentUser => {
        if (currentUser?.id !== newUser?.id) {
          return newUser
        }
        return currentUser
      })
    })

    return () => {
      console.log('[AuthProvider] 🚫 Removendo listener de auth state')
      if (authListener?.data?.subscription) {
        authListener.data.subscription.unsubscribe()
      }
    }
  }, [isDemoMode, isInitialized, error]) // Dependências específicas

  // Computed values
  const isAuthenticated = !!user

  // Context value
  const contextValue: AuthContextValue = {
    user,
    isAuthenticated,
    isLoading,
    isInitialized,
    error,
    login,
    logout,
    retry
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook para usar o contexto
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider')
  }
  
  return context
}

// Hook para verificar se está carregando
export function useAuthLoading(): boolean {
  const { isLoading, isInitialized } = useAuth()
  return isLoading || !isInitialized
}

// Hook para verificar se está autenticado
export function useIsAuthenticated(): boolean {
  const { isAuthenticated } = useAuth()
  return isAuthenticated
}

// Hook para obter usuário atual (com tipo seguro)
export function useCurrentUser(): Usuario | null {
  const { user } = useAuth()
  return user
}

// Hook para obter papel do usuário
export function useUserRole(): string | null {
  const { user } = useAuth()
  return user?.papel || null
}

// Hook para verificar permissões
export function usePermissions() {
  const { user } = useAuth()
  
  return {
    canAccessBuyerArea: user ? ['comprador', 'admin', 'aprovador'].includes(user.papel) : false,
    canAccessAdminArea: user?.papel === 'admin',
    canApprove: user ? ['aprovador', 'admin'].includes(user.papel) : false,
    canManageUsers: user?.papel === 'admin',
    isAdmin: user?.papel === 'admin',
    isComprador: user?.papel === 'comprador',
    isAprovador: user?.papel === 'aprovador',
    isSolicitante: user?.papel === 'solicitante'
  }
}