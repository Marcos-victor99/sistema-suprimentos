/**
 * useAuthErrorTracking - Hook para monitoramento de erros em tempo real
 * Sistema avançado de tracking e notificação de erros de autenticação
 */

import { useState, useEffect, useCallback, useRef } from 'react'
import { AuthErrorHandler } from '@/lib/auth'
import type { StandardAuthError } from '@/lib/auth'

// Interface para erro trackado
interface TrackedError {
  id: string
  error: StandardAuthError
  timestamp: Date
  count: number
  lastSeen: Date
  context: {
    operation: string
    userId?: string
    metadata?: Record<string, any>
  }
  resolved: boolean
  severity: 'low' | 'medium' | 'high' | 'critical'
}

// Interface para configuração do tracking
interface ErrorTrackingConfig {
  maxErrors?: number // Máximo de erros a manter em memória
  debounceMs?: number // Tempo para debounce de notificações
  enableNotifications?: boolean // Se deve mostrar notificações
  enableConsoleLog?: boolean // Se deve logar no console
  enableLocalStorage?: boolean // Se deve persistir no localStorage
  criticalErrorCallback?: (error: TrackedError) => void // Callback para erros críticos
}

// Interface para estatísticas
interface ErrorTrackingStats {
  totalErrors: number
  uniqueErrors: number
  resolvedErrors: number
  errorsByType: Record<string, number>
  errorsBySeverity: Record<string, number>
  averageErrorsPerHour: number
  mostCommonError: string | null
  recentErrorTrend: 'increasing' | 'decreasing' | 'stable'
}

// Configuração padrão
const DEFAULT_CONFIG: Required<ErrorTrackingConfig> = {
  maxErrors: 100,
  debounceMs: 1000,
  enableNotifications: true,
  enableConsoleLog: true,
  enableLocalStorage: false,
  criticalErrorCallback: () => {}
}

/**
 * Hook para tracking avançado de erros de autenticação
 */
export function useAuthErrorTracking(config: ErrorTrackingConfig = {}) {
  const [trackedErrors, setTrackedErrors] = useState<TrackedError[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const configRef = useRef({ ...DEFAULT_CONFIG, ...config })
  const debounceTimerRef = useRef<NodeJS.Timeout>()
  
  // Função para determinar severidade do erro
  const getSeverity = useCallback((error: StandardAuthError): TrackedError['severity'] => {
    switch (error.code) {
      case 'AUTH_SESSION_EXPIRED':
      case 'AUTH_INVALID_CREDENTIALS':
        return 'medium'
      
      case 'AUTH_NETWORK_ERROR':
      case 'AUTH_TIMEOUT':
        return 'high'
      
      case 'AUTH_SERVICE_UNAVAILABLE':
      case 'AUTH_SUPABASE_CONNECTION_ERROR':
        return 'critical'
      
      default:
        return 'low'
    }
  }, [])
  
  // Função para gerar ID único do erro
  const generateErrorId = useCallback((error: StandardAuthError, operation: string): string => {
    const errorKey = `${error.code}_${operation}_${error.statusCode || 'no_status'}`
    return btoa(errorKey).replace(/[^a-zA-Z0-9]/g, '').substring(0, 16)
  }, [])
  
  // Função para adicionar erro ao tracking
  const trackError = useCallback((error: StandardAuthError, operation: string, metadata?: Record<string, any>) => {
    const now = new Date()
    const errorId = generateErrorId(error, operation)
    const severity = getSeverity(error)
    
    setTrackedErrors(prev => {
      const existingErrorIndex = prev.findIndex(e => e.id === errorId)
      
      let updatedErrors: TrackedError[]
      
      if (existingErrorIndex >= 0) {
        // Erro já existe, incrementar contador
        updatedErrors = prev.map((e, index) => 
          index === existingErrorIndex 
            ? { 
                ...e, 
                count: e.count + 1, 
                lastSeen: now,
                context: { ...e.context, metadata: { ...e.context.metadata, ...metadata } }
              }
            : e
        )
      } else {
        // Novo erro
        const newError: TrackedError = {
          id: errorId,
          error,
          timestamp: now,
          count: 1,
          lastSeen: now,
          context: {
            operation,
            metadata
          },
          resolved: false,
          severity
        }
        
        updatedErrors = [...prev, newError]
        setUnreadCount(prev => prev + 1)
      }
      
      // Limitar número de erros mantidos
      if (updatedErrors.length > configRef.current.maxErrors) {
        updatedErrors = updatedErrors
          .sort((a, b) => b.lastSeen.getTime() - a.lastSeen.getTime())
          .slice(0, configRef.current.maxErrors)
      }
      
      return updatedErrors
    })
    
    // Debounce para notificações
    if (configRef.current.enableNotifications) {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
      
      debounceTimerRef.current = setTimeout(() => {
        // Mostrar notificação ou toast
        if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
          new Notification(`Erro de Autenticação: ${error.code}`, {
            body: error.userMessage,
            icon: '/favicon.ico',
            tag: errorId
          })
        }
      }, configRef.current.debounceMs)
    }
    
    // Log no console se habilitado
    if (configRef.current.enableConsoleLog) {
      console.error(`[AuthErrorTracking] ${operation}:`, error)
    }
    
    // Callback para erros críticos
    if (severity === 'critical') {
      const trackedError: TrackedError = {
        id: errorId,
        error,
        timestamp: now,
        count: 1,
        lastSeen: now,
        context: { operation, metadata },
        resolved: false,
        severity
      }
      
      configRef.current.criticalErrorCallback(trackedError)
    }
    
    // Persistir no localStorage se habilitado
    if (configRef.current.enableLocalStorage) {
      try {
        const persistedErrors = trackedErrors.slice(-10) // Manter apenas os últimos 10
        localStorage.setItem('auth_error_tracking', JSON.stringify(persistedErrors))
      } catch (error) {
        console.warn('Erro ao persistir erros no localStorage:', error)
      }
    }
  }, [generateErrorId, getSeverity, trackedErrors])
  
  // Função para marcar erro como resolvido
  const resolveError = useCallback((errorId: string) => {
    setTrackedErrors(prev => 
      prev.map(error => 
        error.id === errorId 
          ? { ...error, resolved: true }
          : error
      )
    )
  }, [])
  
  // Função para marcar todos os erros como resolvidos
  const resolveAllErrors = useCallback(() => {
    setTrackedErrors(prev => prev.map(error => ({ ...error, resolved: true })))
    setUnreadCount(0)
  }, [])
  
  // Função para limpar erros antigos
  const clearOldErrors = useCallback((olderThanHours: number = 24) => {
    const cutoffTime = new Date(Date.now() - (olderThanHours * 60 * 60 * 1000))
    
    setTrackedErrors(prev => 
      prev.filter(error => error.lastSeen > cutoffTime)
    )
  }, [])
  
  // Função para limpar todos os erros
  const clearAllErrors = useCallback(() => {
    setTrackedErrors([])
    setUnreadCount(0)
    
    if (configRef.current.enableLocalStorage) {
      localStorage.removeItem('auth_error_tracking')
    }
  }, [])
  
  // Função para marcar erros como lidos
  const markAsRead = useCallback(() => {
    setUnreadCount(0)
  }, [])
  
  // Calcular estatísticas
  const stats: ErrorTrackingStats = useCallback(() => {
    const totalErrors = trackedErrors.reduce((sum, error) => sum + error.count, 0)
    const uniqueErrors = trackedErrors.length
    const resolvedErrors = trackedErrors.filter(e => e.resolved).length
    
    const errorsByType: Record<string, number> = {}
    const errorsBySeverity: Record<string, number> = {}
    
    trackedErrors.forEach(error => {
      errorsByType[error.error.code] = (errorsByType[error.error.code] || 0) + error.count
      errorsBySeverity[error.severity] = (errorsBySeverity[error.severity] || 0) + error.count
    })
    
    // Encontrar erro mais comum
    let mostCommonError: string | null = null
    let maxCount = 0
    Object.entries(errorsByType).forEach(([errorCode, count]) => {
      if (count > maxCount) {
        maxCount = count
        mostCommonError = errorCode
      }
    })
    
    // Calcular média de erros por hora (últimas 24h)
    const last24Hours = trackedErrors.filter(error => 
      error.lastSeen > new Date(Date.now() - 24 * 60 * 60 * 1000)
    )
    const averageErrorsPerHour = last24Hours.length / 24
    
    // Tendência de erros (simples comparação das últimas 2 horas vs. 2 horas anteriores)
    const now = new Date()
    const last2Hours = trackedErrors.filter(error => 
      error.lastSeen > new Date(now.getTime() - 2 * 60 * 60 * 1000)
    ).length
    
    const previous2Hours = trackedErrors.filter(error => {
      const time = error.lastSeen.getTime()
      return time > (now.getTime() - 4 * 60 * 60 * 1000) && 
             time <= (now.getTime() - 2 * 60 * 60 * 1000)
    }).length
    
    let recentErrorTrend: 'increasing' | 'decreasing' | 'stable' = 'stable'
    if (last2Hours > previous2Hours * 1.2) {
      recentErrorTrend = 'increasing'
    } else if (last2Hours < previous2Hours * 0.8) {
      recentErrorTrend = 'decreasing'
    }
    
    return {
      totalErrors,
      uniqueErrors,
      resolvedErrors,
      errorsByType,
      errorsBySeverity,
      averageErrorsPerHour,
      mostCommonError,
      recentErrorTrend
    }
  }, [trackedErrors])()
  
  // Efeito para carregar erros persistidos
  useEffect(() => {
    if (configRef.current.enableLocalStorage) {
      try {
        const persistedErrors = localStorage.getItem('auth_error_tracking')
        if (persistedErrors) {
          const errors = JSON.parse(persistedErrors) as TrackedError[]
          setTrackedErrors(errors.map(error => ({
            ...error,
            timestamp: new Date(error.timestamp),
            lastSeen: new Date(error.lastSeen)
          })))
        }
      } catch (error) {
        console.warn('Erro ao carregar erros do localStorage:', error)
      }
    }
  }, [])
  
  // Efeito para integrar com AuthErrorHandler
  useEffect(() => {
    const handleError = (error: any, context: any) => {
      if (error && context) {
        const standardError = AuthErrorHandler.normalize(error, context)
        trackError(standardError, context.operation, context.metadata)
      }
    }
    
    // Se AuthErrorHandler tiver um sistema de eventos, registrar listener
    // Por enquanto, isso seria implementado como extensão do AuthErrorHandler
    
    return () => {
      // Cleanup
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [trackError])
  
  return {
    // Estado
    trackedErrors: trackedErrors.sort((a, b) => b.lastSeen.getTime() - a.lastSeen.getTime()),
    unreadCount,
    stats,
    
    // Filtros
    unresolvedErrors: trackedErrors.filter(e => !e.resolved),
    criticalErrors: trackedErrors.filter(e => e.severity === 'critical'),
    recentErrors: trackedErrors.filter(e => 
      e.lastSeen > new Date(Date.now() - 60 * 60 * 1000) // Última hora
    ),
    
    // Ações
    trackError,
    resolveError,
    resolveAllErrors,
    clearOldErrors,
    clearAllErrors,
    markAsRead,
    
    // Utilitários
    getErrorsByType: (type: string) => trackedErrors.filter(e => e.error.code === type),
    getErrorsBySeverity: (severity: TrackedError['severity']) => trackedErrors.filter(e => e.severity === severity),
    hasUnresolvedErrors: trackedErrors.some(e => !e.resolved),
    hasCriticalErrors: trackedErrors.some(e => e.severity === 'critical' && !e.resolved),
  }
}

// Hook simplificado para apenas contadores
export function useAuthErrorCounts() {
  const { stats, unreadCount, hasUnresolvedErrors, hasCriticalErrors } = useAuthErrorTracking({
    maxErrors: 50,
    enableNotifications: false,
    enableConsoleLog: false,
    enableLocalStorage: false
  })
  
  return {
    totalErrors: stats.totalErrors,
    unreadCount,
    hasUnresolvedErrors,
    hasCriticalErrors,
    mostCommonError: stats.mostCommonError,
    recentTrend: stats.recentErrorTrend
  }
}