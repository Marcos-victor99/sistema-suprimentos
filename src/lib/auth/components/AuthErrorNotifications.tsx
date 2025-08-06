/**
 * AuthErrorNotifications - Sistema de notificações de erro em tempo real
 * Componente para mostrar alertas e notificações de erros de autenticação
 */

import React, { useState, useEffect, useCallback } from 'react'
import { useAuthErrorTracking } from '@/lib/auth/hooks/useAuthErrorTracking'
import type { StandardAuthError } from '@/lib/auth'

// Interface para notificação
interface ErrorNotification {
  id: string
  type: 'toast' | 'badge' | 'alert'
  severity: 'low' | 'medium' | 'high' | 'critical'
  title: string
  message: string
  timestamp: Date
  autoClose?: boolean
  duration?: number
  actions?: Array<{
    label: string
    action: () => void
    variant?: 'primary' | 'secondary' | 'danger'
  }>
}

// Props para o componente principal
interface AuthErrorNotificationsProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center'
  maxNotifications?: number
  enableToasts?: boolean
  enableBadge?: boolean
  enableCriticalAlerts?: boolean
  autoCloseDelay?: number
  onErrorClick?: (errorId: string) => void
  className?: string
}

// Props para toast individual
interface ErrorToastProps {
  notification: ErrorNotification
  onClose: (id: string) => void
  onAction?: (actionIndex: number) => void
}

// Props para badge de erro
interface ErrorBadgeProps {
  count: number
  hasCritical: boolean
  onClick?: () => void
  className?: string
}

// Componente de Toast de Erro
function ErrorToast({ notification, onClose, onAction }: ErrorToastProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [isExiting, setIsExiting] = useState(false)
  
  const severityStyles = {
    low: 'border-blue-200 bg-blue-50 text-blue-800',
    medium: 'border-yellow-200 bg-yellow-50 text-yellow-800',
    high: 'border-orange-200 bg-orange-50 text-orange-800',
    critical: 'border-red-200 bg-red-50 text-red-800'
  }
  
  const iconMap = {
    low: 'ℹ️',
    medium: '⚠️',
    high: '🚨',
    critical: '🔴'
  }
  
  const handleClose = useCallback(() => {
    setIsExiting(true)
    setTimeout(() => {
      setIsVisible(false)
      onClose(notification.id)
    }, 300) // Duração da animação de saída
  }, [notification.id, onClose])
  
  // Auto close
  useEffect(() => {
    if (notification.autoClose && notification.duration) {
      const timer = setTimeout(handleClose, notification.duration)
      return () => clearTimeout(timer)
    }
  }, [notification.autoClose, notification.duration, handleClose])
  
  if (!isVisible) return null
  
  return (
    <div 
      className={`
        transform transition-all duration-300 ease-in-out mb-3
        ${isExiting ? 'translate-x-full opacity-0' : 'translate-x-0 opacity-100'}
        ${severityStyles[notification.severity]}
        border rounded-lg shadow-lg p-4 min-w-72 max-w-md
      `}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center flex-1">
          <span className="text-xl mr-2">{iconMap[notification.severity]}</span>
          <div className="flex-1">
            <h4 className="font-bold text-sm mb-1">{notification.title}</h4>
            <p className="text-xs opacity-90">{notification.message}</p>
            <p className="text-xs opacity-70 mt-1">
              {notification.timestamp.toLocaleTimeString()}
            </p>
          </div>
        </div>
        <button 
          onClick={handleClose}
          className="text-lg leading-none opacity-70 hover:opacity-100 transition-opacity ml-2"
          aria-label="Fechar notificação"
        >
          ×
        </button>
      </div>
      
      {notification.actions && notification.actions.length > 0 && (
        <div className="flex gap-2 mt-3 pt-2 border-t border-current border-opacity-20">
          {notification.actions.map((action, index) => (
            <button
              key={index}
              onClick={() => {
                action.action()
                if (onAction) onAction(index)
              }}
              className={`
                px-3 py-1 rounded text-xs font-medium transition-colors
                ${action.variant === 'danger' 
                  ? 'bg-red-600 hover:bg-red-700 text-white' 
                  : action.variant === 'primary'
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                }
              `}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Componente de Badge de Erro
function ErrorBadge({ count, hasCritical, onClick, className = '' }: ErrorBadgeProps) {
  if (count === 0) return null
  
  const badgeColor = hasCritical 
    ? 'bg-red-500 text-white animate-pulse' 
    : count > 10 
    ? 'bg-orange-500 text-white'
    : 'bg-yellow-500 text-white'
  
  return (
    <button
      onClick={onClick}
      className={`
        relative inline-flex items-center justify-center
        w-8 h-8 rounded-full ${badgeColor}
        font-bold text-xs transition-all duration-200
        hover:scale-110 hover:shadow-lg
        ${className}
      `}
      title={`${count} erro${count !== 1 ? 's' : ''} de autenticação${hasCritical ? ' (crítico!)' : ''}`}
    >
      {count > 99 ? '99+' : count}
      {hasCritical && (
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full animate-ping"></span>
      )}
    </button>
  )
}

// Componente principal de notificações
export function AuthErrorNotifications({
  position = 'top-right',
  maxNotifications = 5,
  enableToasts = true,
  enableBadge = true,
  enableCriticalAlerts = true,
  autoCloseDelay = 5000,
  onErrorClick,
  className = ''
}: AuthErrorNotificationsProps) {
  const [notifications, setNotifications] = useState<ErrorNotification[]>([])
  const [showCriticalAlert, setShowCriticalAlert] = useState(false)
  
  const {
    trackedErrors,
    unreadCount,
    stats,
    hasUnresolvedErrors,
    hasCriticalErrors,
    markAsRead,
    resolveError
  } = useAuthErrorTracking({
    enableNotifications: false, // Controlamos as notificações aqui
    enableConsoleLog: true,
    criticalErrorCallback: (error) => {
      if (enableCriticalAlerts) {
        setShowCriticalAlert(true)
        // Auto-hide após 10 segundos
        setTimeout(() => setShowCriticalAlert(false), 10000)
      }
    }
  })
  
  // Converter erros trackados em notificações
  useEffect(() => {
    const newNotifications: ErrorNotification[] = trackedErrors
      .filter(error => !error.resolved)
      .slice(0, maxNotifications)
      .map(error => ({
        id: error.id,
        type: 'toast' as const,
        severity: error.severity,
        title: getErrorTitle(error.error),
        message: error.error.userMessage,
        timestamp: error.lastSeen,
        autoClose: error.severity !== 'critical',
        duration: error.severity === 'critical' ? undefined : autoCloseDelay,
        actions: [
          {
            label: 'Resolver',
            action: () => resolveError(error.id),
            variant: 'primary' as const
          },
          ...(onErrorClick ? [{
            label: 'Detalhes',
            action: () => onErrorClick(error.id),
            variant: 'secondary' as const
          }] : [])
        ]
      }))
    
    setNotifications(newNotifications)
  }, [trackedErrors, maxNotifications, autoCloseDelay, resolveError, onErrorClick])
  
  // Função para obter título do erro
  const getErrorTitle = useCallback((error: StandardAuthError): string => {
    const titleMap: Record<string, string> = {
      'AUTH_INVALID_CREDENTIALS': 'Credenciais Inválidas',
      'AUTH_SESSION_EXPIRED': 'Sessão Expirada',
      'AUTH_NETWORK_ERROR': 'Erro de Conexão',
      'AUTH_TIMEOUT': 'Timeout de Autenticação',
      'AUTH_SERVICE_UNAVAILABLE': 'Serviço Indisponível',
      'AUTH_SUPABASE_CONNECTION_ERROR': 'Erro do Supabase',
      'AUTH_UNKNOWN_ERROR': 'Erro Desconhecido'
    }
    
    return titleMap[error.code] || 'Erro de Autenticação'
  }, [])
  
  // Handler para fechar notificação
  const handleCloseNotification = useCallback((notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId))
  }, [])
  
  // Handler para clicar no badge
  const handleBadgeClick = useCallback(() => {
    markAsRead()
    if (onErrorClick && trackedErrors.length > 0) {
      onErrorClick(trackedErrors[0].id)
    }
  }, [markAsRead, onErrorClick, trackedErrors])
  
  // Estilos de posicionamento
  const positionStyles = {
    'top-right': 'fixed top-4 right-4 z-50',
    'top-left': 'fixed top-4 left-4 z-50',
    'bottom-right': 'fixed bottom-4 right-4 z-50',
    'bottom-left': 'fixed bottom-4 left-4 z-50',
    'top-center': 'fixed top-4 left-1/2 transform -translate-x-1/2 z-50'
  }
  
  return (
    <>
      {/* Badge de Erros */}
      {enableBadge && hasUnresolvedErrors && (
        <div className="fixed top-4 right-20 z-50">
          <ErrorBadge 
            count={unreadCount}
            hasCritical={hasCriticalErrors}
            onClick={handleBadgeClick}
            className={className}
          />
        </div>
      )}
      
      {/* Alerta Crítico */}
      {enableCriticalAlerts && showCriticalAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl p-6 max-w-md w-full border-4 border-red-500">
            <div className="text-center">
              <div className="text-6xl mb-4">🚨</div>
              <h2 className="text-xl font-bold text-red-800 mb-2">Erro Crítico de Autenticação</h2>
              <p className="text-red-700 mb-4">
                Um erro crítico foi detectado no sistema de autenticação. 
                Verifique sua conexão e configurações.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setShowCriticalAlert(false)}
                  className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
                >
                  Fechar
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                >
                  Recarregar Página
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Container de Toasts */}
      {enableToasts && notifications.length > 0 && (
        <div className={positionStyles[position]}>
          <div className="space-y-2">
            {notifications.map(notification => (
              <ErrorToast
                key={notification.id}
                notification={notification}
                onClose={handleCloseNotification}
                onAction={() => handleCloseNotification(notification.id)}
              />
            ))}
          </div>
        </div>
      )}
    </>
  )
}

// Componente simplificado apenas para badge
export function AuthErrorBadge({ 
  onClick, 
  className = '',
  showCount = true 
}: { 
  onClick?: () => void
  className?: string
  showCount?: boolean 
}) {
  const {
    unreadCount,
    hasUnresolvedErrors,
    hasCriticalErrors
  } = useAuthErrorTracking({
    maxErrors: 20,
    enableNotifications: false,
    enableConsoleLog: false,
    enableLocalStorage: false
  })
  
  if (!hasUnresolvedErrors) return null
  
  return (
    <ErrorBadge 
      count={showCount ? unreadCount : 1}
      hasCritical={hasCriticalErrors}
      onClick={onClick}
      className={className}
    />
  )
}

// Export dos hooks para uso externo
export { useAuthErrorTracking } from '@/lib/auth/hooks/useAuthErrorTracking'

export default AuthErrorNotifications