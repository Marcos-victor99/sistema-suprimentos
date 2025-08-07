/**
 * Context para gerenciamento de notificações real-time
 */

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import { toast } from 'sonner'
import { useQueryClient } from '@tanstack/react-query'

export interface Notification {
  id: string
  tipo: 'approval_request' | 'approval_approved' | 'approval_rejected' | 'approval_delegated' | 
        'system_alert' | 'deadline_approaching' | 'workflow_completed' | 'info'
  titulo: string
  mensagem: string
  dados?: Record<string, any>
  lida: boolean
  importante: boolean
  data_criacao: string
  data_expiracao?: string
  acao_principal?: {
    label: string
    url?: string
    callback?: () => void
  }
  acao_secundaria?: {
    label: string
    url?: string
    callback?: () => void
  }
  usuario_id: string
  origem_modulo?: 'approval' | 'orders' | 'solicitation' | 'registry' | 'system'
}

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  isConnected: boolean
  
  // Ações básicas
  markAsRead: (notificationId: string) => Promise<void>
  markAllAsRead: () => Promise<void>
  deleteNotification: (notificationId: string) => Promise<void>
  clearAll: () => Promise<void>
  
  // Configurações
  preferences: NotificationPreferences
  updatePreferences: (prefs: Partial<NotificationPreferences>) => Promise<void>
  
  // Real-time
  connect: () => void
  disconnect: () => void
  
  // Criar notificação local (para testes)
  createLocalNotification: (notification: Omit<Notification, 'id' | 'data_criacao' | 'usuario_id'>) => void
}

interface NotificationPreferences {
  email_enabled: boolean
  push_enabled: boolean
  sound_enabled: boolean
  approval_requests: boolean
  approval_responses: boolean
  deadline_alerts: boolean
  system_alerts: boolean
  quiet_hours_enabled: boolean
  quiet_hours_start: string
  quiet_hours_end: string
}

const defaultPreferences: NotificationPreferences = {
  email_enabled: true,
  push_enabled: true,
  sound_enabled: true,
  approval_requests: true,
  approval_responses: true,
  deadline_alerts: true,
  system_alerts: true,
  quiet_hours_enabled: false,
  quiet_hours_start: '22:00',
  quiet_hours_end: '07:00'
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

interface NotificationProviderProps {
  children: ReactNode
  userId: string
  wsUrl?: string
}

export function NotificationProvider({ 
  children, 
  userId, 
  wsUrl = process.env.VITE_WS_URL || 'ws://localhost:3001' 
}: NotificationProviderProps) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [preferences, setPreferences] = useState<NotificationPreferences>(defaultPreferences)
  const [isConnected, setIsConnected] = useState(false)
  const [ws, setWs] = useState<WebSocket | null>(null)
  const queryClient = useQueryClient()

  // Calcular notificações não lidas
  const unreadCount = notifications.filter(n => !n.lida).length

  // Configuração de tipos de notificação
  const notificationConfig = {
    approval_request: {
      icon: '👥',
      color: 'blue',
      sound: '/sounds/approval-request.mp3',
      priority: 'high'
    },
    approval_approved: {
      icon: '✅',
      color: 'green',
      sound: '/sounds/success.mp3',
      priority: 'medium'
    },
    approval_rejected: {
      icon: '❌',
      color: 'red',
      sound: '/sounds/error.mp3',
      priority: 'medium'
    },
    approval_delegated: {
      icon: '🔄',
      color: 'amber',
      sound: '/sounds/notification.mp3',
      priority: 'medium'
    },
    system_alert: {
      icon: '⚠️',
      color: 'red',
      sound: '/sounds/alert.mp3',
      priority: 'high'
    },
    deadline_approaching: {
      icon: '⏰',
      color: 'amber',
      sound: '/sounds/reminder.mp3',
      priority: 'high'
    },
    workflow_completed: {
      icon: '🎉',
      color: 'green',
      sound: '/sounds/completion.mp3',
      priority: 'low'
    },
    info: {
      icon: 'ℹ️',
      color: 'blue',
      sound: '/sounds/info.mp3',
      priority: 'low'
    }
  }

  // Verificar se estamos em horário silencioso
  const isInQuietHours = useCallback(() => {
    if (!preferences.quiet_hours_enabled) return false
    
    const now = new Date()
    const currentTime = now.getHours() * 100 + now.getMinutes()
    const startTime = parseInt(preferences.quiet_hours_start.replace(':', ''))
    const endTime = parseInt(preferences.quiet_hours_end.replace(':', ''))
    
    if (startTime <= endTime) {
      return currentTime >= startTime && currentTime <= endTime
    } else {
      return currentTime >= startTime || currentTime <= endTime
    }
  }, [preferences])

  // Reproduzir som de notificação
  const playNotificationSound = useCallback((tipo: Notification['tipo']) => {
    if (!preferences.sound_enabled || isInQuietHours()) return
    
    const config = notificationConfig[tipo]
    if (config.sound) {
      const audio = new Audio(config.sound)
      audio.volume = 0.5
      audio.play().catch(console.error)
    }
  }, [preferences.sound_enabled, isInQuietHours])

  // Mostrar toast da notificação
  const showNotificationToast = useCallback((notification: Notification) => {
    const config = notificationConfig[notification.tipo]
    
    if (isInQuietHours() && !notification.importante) return

    const toastOptions = {
      duration: notification.importante ? 10000 : 5000,
      action: notification.acao_principal ? {
        label: notification.acao_principal.label,
        onClick: () => {
          if (notification.acao_principal?.callback) {
            notification.acao_principal.callback()
          } else if (notification.acao_principal?.url) {
            window.location.href = notification.acao_principal.url
          }
        }
      } : undefined
    }

    switch (config.color) {
      case 'green':
        toast.success(`${config.icon} ${notification.titulo}`, {
          description: notification.mensagem,
          ...toastOptions
        })
        break
      case 'red':
        toast.error(`${config.icon} ${notification.titulo}`, {
          description: notification.mensagem,
          ...toastOptions
        })
        break
      case 'amber':
        toast.warning(`${config.icon} ${notification.titulo}`, {
          description: notification.mensagem,
          ...toastOptions
        })
        break
      default:
        toast.info(`${config.icon} ${notification.titulo}`, {
          description: notification.mensagem,
          ...toastOptions
        })
    }
  }, [isInQuietHours])

  // Conectar ao WebSocket
  const connect = useCallback(() => {
    if (ws?.readyState === WebSocket.OPEN) return

    const websocket = new WebSocket(`${wsUrl}/notifications?userId=${userId}`)
    
    websocket.onopen = () => {
      setIsConnected(true)
      console.log('🔌 Conectado ao sistema de notificações')
    }

    websocket.onmessage = (event) => {
      try {
        const notification: Notification = JSON.parse(event.data)
        
        // Adicionar à lista local
        setNotifications(prev => [notification, ...prev].slice(0, 100)) // Manter apenas 100 mais recentes
        
        // Mostrar toast
        showNotificationToast(notification)
        
        // Reproduzir som
        playNotificationSound(notification.tipo)
        
        // Invalidar queries relacionadas se necessário
        if (notification.origem_modulo === 'approval') {
          queryClient.invalidateQueries({ queryKey: ['approval'] })
        }
        
      } catch (error) {
        console.error('Erro ao processar notificação:', error)
      }
    }

    websocket.onclose = () => {
      setIsConnected(false)
      // Reconectar após 3 segundos
      setTimeout(connect, 3000)
    }

    websocket.onerror = (error) => {
      console.error('Erro no WebSocket:', error)
      setIsConnected(false)
    }

    setWs(websocket)
  }, [wsUrl, userId, showNotificationToast, playNotificationSound, queryClient])

  // Desconectar WebSocket
  const disconnect = useCallback(() => {
    if (ws) {
      ws.close()
      setWs(null)
      setIsConnected(false)
    }
  }, [ws])

  // Marcar como lida
  const markAsRead = useCallback(async (notificationId: string) => {
    try {
      // TODO: Chamar API para marcar como lida
      // await NotificationService.markAsRead(notificationId)
      
      setNotifications(prev =>
        prev.map(n => n.id === notificationId ? { ...n, lida: true } : n)
      )
    } catch (error) {
      console.error('Erro ao marcar notificação como lida:', error)
    }
  }, [])

  // Marcar todas como lidas
  const markAllAsRead = useCallback(async () => {
    try {
      // TODO: Chamar API para marcar todas como lidas
      // await NotificationService.markAllAsRead(userId)
      
      setNotifications(prev => prev.map(n => ({ ...n, lida: true })))
    } catch (error) {
      console.error('Erro ao marcar todas notificações como lidas:', error)
    }
  }, [userId])

  // Deletar notificação
  const deleteNotification = useCallback(async (notificationId: string) => {
    try {
      // TODO: Chamar API para deletar
      // await NotificationService.delete(notificationId)
      
      setNotifications(prev => prev.filter(n => n.id !== notificationId))
    } catch (error) {
      console.error('Erro ao deletar notificação:', error)
    }
  }, [])

  // Limpar todas
  const clearAll = useCallback(async () => {
    try {
      // TODO: Chamar API para limpar todas
      // await NotificationService.clearAll(userId)
      
      setNotifications([])
    } catch (error) {
      console.error('Erro ao limpar notificações:', error)
    }
  }, [userId])

  // Atualizar preferências
  const updatePreferences = useCallback(async (prefs: Partial<NotificationPreferences>) => {
    try {
      const newPrefs = { ...preferences, ...prefs }
      
      // TODO: Chamar API para salvar preferências
      // await NotificationService.updatePreferences(userId, newPrefs)
      
      setPreferences(newPrefs)
      
      // Salvar localmente também
      localStorage.setItem(
        `notification-preferences-${userId}`, 
        JSON.stringify(newPrefs)
      )
    } catch (error) {
      console.error('Erro ao atualizar preferências:', error)
    }
  }, [preferences, userId])

  // Criar notificação local (para testes)
  const createLocalNotification = useCallback((notificationData: Omit<Notification, 'id' | 'data_criacao' | 'usuario_id'>) => {
    const notification: Notification = {
      ...notificationData,
      id: `local-${Date.now()}`,
      data_criacao: new Date().toISOString(),
      usuario_id: userId
    }
    
    setNotifications(prev => [notification, ...prev])
    showNotificationToast(notification)
    playNotificationSound(notification.tipo)
  }, [userId, showNotificationToast, playNotificationSound])

  // Carregar preferências salvas
  useEffect(() => {
    const savedPrefs = localStorage.getItem(`notification-preferences-${userId}`)
    if (savedPrefs) {
      try {
        setPreferences(JSON.parse(savedPrefs))
      } catch (error) {
        console.error('Erro ao carregar preferências:', error)
      }
    }
  }, [userId])

  // Conectar ao montar
  useEffect(() => {
    connect()
    return disconnect
  }, [connect, disconnect])

  // Solicitar permissão para notificações do navegador
  useEffect(() => {
    if (preferences.push_enabled && 'Notification' in window) {
      Notification.requestPermission()
    }
  }, [preferences.push_enabled])

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    isConnected,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
    preferences,
    updatePreferences,
    connect,
    disconnect,
    createLocalNotification
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error('useNotifications deve ser usado dentro de um NotificationProvider')
  }
  return context
}