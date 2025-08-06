import React, { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks'

/**
 * Chaves para localStorage
 */
const STORAGE_KEYS = {
  INTENDED_PATH: 'auth_intended_path',
  LAST_VISIT: 'auth_last_visit',
  LOGIN_ATTEMPTS: 'auth_login_attempts'
} as const

/**
 * Interface para dados de redirecionamento
 */
interface RedirectData {
  from?: string
  reason?: 'authentication_required' | 'insufficient_permissions' | 'session_expired'
  timestamp?: number
  attempts?: number
}

/**
 * Component para gerenciar redirecionamentos após login/logout
 */
export const AuthRedirect: React.FC = () => {
  const { isLoggedIn, isLoading, isInitialized } = useAuth()
  const location = useLocation()

  // Aguardar inicialização
  if (!isInitialized || isLoading) {
    return null
  }

  // Se logado, redirecionar para página pretendida ou dashboard
  if (isLoggedIn) {
    const intendedPath = getIntendedPath()
    clearIntendedPath() // Limpar após usar
    
    return <Navigate to={intendedPath || '/dashboard'} replace />
  }

  // Se não logado, ir para login
  return <Navigate to="/login" replace />
}

/**
 * Component para salvar caminho pretendido
 */
export const SaveIntendedPath: React.FC<{ 
  children: React.ReactNode 
  fallbackPath?: string 
}> = ({ children, fallbackPath = '/login' }) => {
  const location = useLocation()
  const { isLoggedIn } = useAuth()

  useEffect(() => {
    // Salvar caminho apenas se não estiver logado e não for página de auth
    if (!isLoggedIn && !isAuthPage(location.pathname)) {
      saveIntendedPath(location.pathname + location.search)
    }
  }, [location, isLoggedIn])

  return <>{children}</>
}

/**
 * Hook para gerenciar redirecionamentos
 */
export const useAuthRedirect = () => {
  const location = useLocation()
  
  return {
    // Salvar caminho atual como pretendido
    saveCurrentPath: () => {
      saveIntendedPath(location.pathname + location.search)
    },
    
    // Obter caminho pretendido
    getIntendedPath: () => {
      return getIntendedPath()
    },
    
    // Limpar caminho pretendido
    clearIntendedPath: () => {
      clearIntendedPath()
    },
    
    // Redirecionar para caminho pretendido ou fallback
    redirectToIntended: (fallback: string = '/dashboard') => {
      const intended = getIntendedPath()
      clearIntendedPath()
      window.location.href = intended || fallback
    },
    
    // Verificar se é página de autenticação
    isAuthPage: (path?: string) => {
      return isAuthPage(path || location.pathname)
    },
    
    // Registrar tentativa de login
    recordLoginAttempt: () => {
      recordLoginAttempt()
    },
    
    // Obter número de tentativas
    getLoginAttempts: () => {
      return getLoginAttempts()
    },
    
    // Limpar tentativas
    clearLoginAttempts: () => {
      clearLoginAttempts()
    }
  }
}

/**
 * Component para redirrecionamento baseado em permissão
 */
export const PermissionRedirect: React.FC<{
  hasPermission: boolean
  fallbackPath?: string
  children?: React.ReactNode
}> = ({ 
  hasPermission, 
  fallbackPath = '/dashboard',
  children 
}) => {
  if (!hasPermission) {
    return <Navigate to={fallbackPath} replace />
  }
  
  return <>{children}</>
}

/**
 * Component para redirecionamento baseado em papel
 */
export const RoleRedirect: React.FC<{
  userRole?: string | null
  allowedRoles: string[]
  fallbackPath?: string
  children?: React.ReactNode
}> = ({ 
  userRole, 
  allowedRoles, 
  fallbackPath = '/dashboard',
  children 
}) => {
  const hasRole = userRole && allowedRoles.includes(userRole)
  
  if (!hasRole) {
    return <Navigate to={fallbackPath} replace />
  }
  
  return <>{children}</>
}

/**
 * Component para redirecionamento de primeira visita
 */
export const FirstVisitRedirect: React.FC<{
  onFirstVisit: string
  onReturning: string
}> = ({ onFirstVisit, onReturning }) => {
  const isFirstVisit = !localStorage.getItem(STORAGE_KEYS.LAST_VISIT)
  
  // Marcar visita
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LAST_VISIT, new Date().toISOString())
  }, [])
  
  const redirectTo = isFirstVisit ? onFirstVisit : onReturning
  
  return <Navigate to={redirectTo} replace />
}

// Funções utilitárias

/**
 * Salvar caminho pretendido no localStorage
 */
export const saveIntendedPath = (path: string): void => {
  try {
    // Não salvar páginas de auth como pretendidas
    if (isAuthPage(path)) return
    
    const data: RedirectData = {
      from: path,
      timestamp: Date.now(),
      reason: 'authentication_required'
    }
    
    localStorage.setItem(STORAGE_KEYS.INTENDED_PATH, JSON.stringify(data))
  } catch (error) {
    console.warn('Erro ao salvar caminho pretendido:', error)
  }
}

/**
 * Obter caminho pretendido do localStorage
 */
export const getIntendedPath = (): string | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.INTENDED_PATH)
    if (!stored) return null
    
    const data: RedirectData = JSON.parse(stored)
    
    // Verificar se não expirou (2 horas)
    const twoHoursAgo = Date.now() - (2 * 60 * 60 * 1000)
    if (data.timestamp && data.timestamp < twoHoursAgo) {
      clearIntendedPath()
      return null
    }
    
    return data.from || null
  } catch (error) {
    console.warn('Erro ao obter caminho pretendido:', error)
    clearIntendedPath()
    return null
  }
}

/**
 * Limpar caminho pretendido do localStorage
 */
export const clearIntendedPath = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.INTENDED_PATH)
  } catch (error) {
    console.warn('Erro ao limpar caminho pretendido:', error)
  }
}

/**
 * Verificar se é página de autenticação
 */
export const isAuthPage = (path: string): boolean => {
  const authPaths = [
    '/login',
    '/signup', 
    '/forgot-password',
    '/reset-password',
    '/verify-email',
    '/auth'
  ]
  
  return authPaths.some(authPath => path.startsWith(authPath))
}

/**
 * Registrar tentativa de login
 */
export const recordLoginAttempt = (): void => {
  try {
    const attempts = getLoginAttempts()
    const newAttempts = {
      count: attempts.count + 1,
      lastAttempt: Date.now(),
      firstAttempt: attempts.firstAttempt || Date.now()
    }
    
    localStorage.setItem(STORAGE_KEYS.LOGIN_ATTEMPTS, JSON.stringify(newAttempts))
  } catch (error) {
    console.warn('Erro ao registrar tentativa de login:', error)
  }
}

/**
 * Obter número de tentativas de login
 */
export const getLoginAttempts = (): {
  count: number
  lastAttempt?: number
  firstAttempt?: number
} => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.LOGIN_ATTEMPTS)
    if (!stored) return { count: 0 }
    
    const attempts = JSON.parse(stored)
    
    // Limpar tentativas antigas (mais de 30 minutos)
    const thirtyMinutesAgo = Date.now() - (30 * 60 * 1000)
    if (attempts.firstAttempt && attempts.firstAttempt < thirtyMinutesAgo) {
      clearLoginAttempts()
      return { count: 0 }
    }
    
    return attempts
  } catch (error) {
    console.warn('Erro ao obter tentativas de login:', error)
    clearLoginAttempts()
    return { count: 0 }
  }
}

/**
 * Limpar tentativas de login
 */
export const clearLoginAttempts = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.LOGIN_ATTEMPTS)
  } catch (error) {
    console.warn('Erro ao limpar tentativas de login:', error)
  }
}

/**
 * Verificar se há muitas tentativas de login
 */
export const hasTooManyAttempts = (maxAttempts: number = 5): boolean => {
  const attempts = getLoginAttempts()
  return attempts.count >= maxAttempts
}

/**
 * Obter tempo restante para próxima tentativa (se limitado)
 */
export const getTimeUntilNextAttempt = (
  maxAttempts: number = 5,
  cooldownMinutes: number = 30
): number | null => {
  if (!hasTooManyAttempts(maxAttempts)) return null
  
  const attempts = getLoginAttempts()
  if (!attempts.lastAttempt) return null
  
  const cooldownMs = cooldownMinutes * 60 * 1000
  const timeElapsed = Date.now() - attempts.lastAttempt
  const timeRemaining = cooldownMs - timeElapsed
  
  return timeRemaining > 0 ? timeRemaining : null
}

/**
 * Formatar tempo restante para exibição
 */
export const formatTimeRemaining = (timeMs: number): string => {
  const minutes = Math.ceil(timeMs / (60 * 1000))
  
  if (minutes < 60) {
    return `${minutes} minuto${minutes !== 1 ? 's' : ''}`
  }
  
  const hours = Math.ceil(minutes / 60)
  return `${hours} hora${hours !== 1 ? 's' : ''}`
}