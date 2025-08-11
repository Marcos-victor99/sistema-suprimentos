// Hooks de Autenticação Otimizados
// Arquivo: src/hooks/useAuthOptimized.ts

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '@/providers/auth/AuthProvider'
import { supabaseAuthService } from '@/services/auth/SupabaseAuthService'
import type { Usuario, PermissionCheck } from '@/services/auth/AuthTypes'

/**
 * Hook para gerenciar estado de loading de auth
 * Fornece estados mais granulares de loading
 */
export function useAuthLoadingState() {
  const { isLoading, isInitialized, error } = useAuth()
  
  return useMemo(() => ({
    isInitializing: isLoading && !isInitialized,
    isReady: !isLoading && isInitialized,
    hasError: !!error,
    canShowContent: !isLoading && isInitialized && !error
  }), [isLoading, isInitialized, error])
}

/**
 * Hook para informações detalhadas do usuário
 * Memoriza informações computadas para evitar recálculos
 */
export function useUserInfo() {
  const { user } = useAuth()
  
  return useMemo(() => {
    if (!user) {
      return {
        user: null,
        isLoggedIn: false,
        displayName: 'Usuário não logado',
        initials: '?',
        roleLabel: 'Sem papel',
        departmentLabel: 'Sem departamento'
      }
    }

    const initials = user.nome
      .split(' ')
      .map(name => name.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase()

    const roleLabels = {
      admin: 'Administrador',
      comprador: 'Comprador',
      aprovador: 'Aprovador', 
      solicitante: 'Solicitante'
    }

    return {
      user,
      isLoggedIn: true,
      displayName: user.nome,
      initials,
      roleLabel: roleLabels[user.papel] || user.papel,
      departmentLabel: user.departamento || 'Sem departamento'
    }
  }, [user])
}

/**
 * Hook para verificações de permissão em tempo real
 * Usa cache para evitar chamadas desnecessárias
 */
export function usePermissionCheck() {
  const { user } = useAuth()
  const [permissions, setPermissions] = useState<PermissionCheck | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const checkPermissions = useCallback(async () => {
    if (!user || isLoading) return

    setIsLoading(true)
    try {
      const perms = await supabaseAuthService.checkPermissions(user)
      setPermissions(perms)
    } catch (error) {
      console.error('[usePermissionCheck] Erro ao verificar permissões:', error)
    } finally {
      setIsLoading(false)
    }
  }, [user, isLoading])

  // Atualizar permissões quando usuário mudar
  useEffect(() => {
    checkPermissions()
  }, [checkPermissions])

  return useMemo(() => ({
    permissions,
    isLoading,
    refresh: checkPermissions,
    // Funções de conveniência
    canAccessBuyerArea: permissions?.canAccessBuyerArea ?? false,
    canAccessAdminArea: permissions?.canAccessAdminArea ?? false,
    canApprove: permissions?.canApprove ?? false,
    canManageUsers: permissions?.canManageUsers ?? false
  }), [permissions, isLoading, checkPermissions])
}

/**
 * Hook para sessão e token management
 */
export function useSessionManager() {
  const [hasActiveSession, setHasActiveSession] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const checkSession = useCallback(async () => {
    try {
      const hasSession = await supabaseAuthService.hasActiveSession()
      setHasActiveSession(hasSession)
      return hasSession
    } catch (error) {
      console.error('[useSessionManager] Erro ao verificar sessão:', error)
      return false
    }
  }, [])

  const refreshSession = useCallback(async () => {
    if (isRefreshing) return false

    setIsRefreshing(true)
    try {
      const success = await supabaseAuthService.refreshSession()
      if (success) {
        await checkSession()
      }
      return success
    } catch (error) {
      console.error('[useSessionManager] Erro ao renovar sessão:', error)
      return false
    } finally {
      setIsRefreshing(false)
    }
  }, [isRefreshing, checkSession])

  // Verificar sessão na inicialização
  useEffect(() => {
    checkSession()
  }, [checkSession])

  return {
    hasActiveSession,
    isRefreshing,
    checkSession,
    refreshSession
  }
}

/**
 * Hook para gestão de erros de auth
 */
export function useAuthErrors() {
  const { error } = useAuth()
  
  return useMemo(() => {
    if (!error) {
      return {
        hasError: false,
        errorMessage: null,
        errorType: null,
        isRecoverable: false,
        suggestions: []
      }
    }

    // Analisar tipo de erro e sugerir soluções
    const errorAnalysis = {
      hasError: true,
      errorMessage: error,
      errorType: 'unknown',
      isRecoverable: true,
      suggestions: ['Tente novamente', 'Verifique sua conexão']
    }

    if (error.includes('Email ou senha')) {
      errorAnalysis.errorType = 'credentials'
      errorAnalysis.suggestions = [
        'Verifique se o email está correto',
        'Confirme se a senha está correta',
        'Use uma das contas demo disponíveis'
      ]
    } else if (error.includes('conexão') || error.includes('rede')) {
      errorAnalysis.errorType = 'network'
      errorAnalysis.suggestions = [
        'Verifique sua conexão com a internet',
        'Tente novamente em alguns instantes',
        'Entre em contato com o suporte se o problema persistir'
      ]
    } else if (error.includes('sistema') || error.includes('interno')) {
      errorAnalysis.errorType = 'system'
      errorAnalysis.suggestions = [
        'Problema temporário no sistema',
        'Tente novamente em alguns minutos',
        'Se o erro persistir, contacte o administrador'
      ]
    }

    return errorAnalysis
  }, [error])
}

/**
 * Hook para analytics de auth
 * Coleta métricas de uso da autenticação
 */
export function useAuthAnalytics() {
  const { user } = useAuth()
  const [metrics, setMetrics] = useState({
    loginCount: 0,
    lastLogin: null as string | null,
    sessionDuration: 0,
    failedAttempts: 0
  })

  const trackLoginSuccess = useCallback(() => {
    setMetrics(prev => ({
      ...prev,
      loginCount: prev.loginCount + 1,
      lastLogin: new Date().toISOString()
    }))
  }, [])

  const trackLoginFailure = useCallback(() => {
    setMetrics(prev => ({
      ...prev,
      failedAttempts: prev.failedAttempts + 1
    }))
  }, [])

  const resetMetrics = useCallback(() => {
    setMetrics({
      loginCount: 0,
      lastLogin: null,
      sessionDuration: 0,
      failedAttempts: 0
    })
  }, [])

  return {
    metrics,
    trackLoginSuccess,
    trackLoginFailure,
    resetMetrics
  }
}

/**
 * Hook utilitário para formatar dados do usuário
 */
export function useUserFormatter() {
  const { user } = useAuth()

  return useMemo(() => {
    if (!user) return null

    return {
      // Informações básicas formatadas
      fullName: user.nome,
      email: user.email,
      role: user.papel,
      department: user.departamento || 'Não informado',
      position: user.cargo || 'Não informado',
      
      // Informações de status
      isActive: user.ativo,
      lastLoginFormatted: user.ultimo_login 
        ? new Date(user.ultimo_login).toLocaleDateString('pt-BR')
        : 'Nunca logado',
      
      // Informações para exibição
      initials: user.nome
        .split(' ')
        .map(name => name.charAt(0))
        .slice(0, 2)
        .join('')
        .toUpperCase(),
      
      shortName: user.nome.split(' ').slice(0, 2).join(' '),
      
      // Badge de papel
      roleBadge: {
        admin: { color: 'purple', label: 'Admin' },
        comprador: { color: 'blue', label: 'Comprador' },
        aprovador: { color: 'green', label: 'Aprovador' },
        solicitante: { color: 'gray', label: 'Solicitante' }
      }[user.papel] || { color: 'gray', label: 'Usuário' }
    }
  }, [user])
}

/**
 * Hook para debug de auth (apenas desenvolvimento)
 */
export function useAuthDebug() {
  const auth = useAuth()
  const isDev = import.meta.env.NODE_ENV === 'development'
  
  useEffect(() => {
    if (!isDev) return
    
    console.group('[AUTH DEBUG]')
    console.log('Estado atual:', {
      user: auth.user?.email,
      isAuthenticated: auth.isAuthenticated,
      isLoading: auth.isLoading,
      isInitialized: auth.isInitialized,
      error: auth.error
    })
    console.groupEnd()
  }, [auth, isDev])

  return isDev ? {
    dumpState: () => console.log('[AUTH STATE]', auth),
    logUser: () => console.log('[USER]', auth.user),
    simulateError: () => console.error('[SIMULATED ERROR]', 'Teste de erro'),
    getDebugInfo: () => ({
      timestamp: new Date().toISOString(),
      state: auth,
      env: {
        isDemoMode: import.meta.env.VITE_DEMO_MODE,
        supabaseUrl: import.meta.env.VITE_SUPABASE_URL?.slice(0, 20) + '...',
        nodeEnv: import.meta.env.NODE_ENV
      }
    })
  } : null
}