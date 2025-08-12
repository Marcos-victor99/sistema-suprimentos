/**
 * Centro de notificações com dropdown e histórico
 */

import React, { useState, useMemo } from 'react'
import { cn } from '@/shared/lib/utils'
import { useNotifications, type Notification } from '@/shared/contexts/NotificationContext'
import { Button } from '@/shared/components/atoms/Button'
import { Badge } from '@/shared/components/atoms/Badge'
import { Input } from '@/shared/components/atoms/Input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/atoms/Tabs'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuHeader,
  DropdownMenuTrigger,
} from '@/shared/components/atoms/DropdownMenu'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/atoms/Dialog'
import { 
  Bell, 
  BellRing,
  Check, 
  CheckAll,
  X,
  Settings,
  Search,
  Filter,
  Trash2,
  ExternalLink,
  Clock,
  AlertTriangle,
  Info,
  CheckCircle2,
  XCircle,
  RotateCcw
} from 'lucide-react'

interface NotificationCenterProps {
  mode?: 'dropdown' | 'modal'
  maxHeight?: string
  className?: string
}

interface NotificationItemProps {
  notification: Notification
  onRead: (id: string) => void
  onDelete: (id: string) => void
  onClick?: (notification: Notification) => void
  compact?: boolean
}

interface NotificationFiltersProps {
  activeFilter: string
  onFilterChange: (filter: string) => void
  searchTerm: string
  onSearchChange: (term: string) => void
  counts: Record<string, number>
}

// Configuração visual dos tipos de notificação
const notificationTypeConfig = {
  approval_request: {
    icon: Bell,
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    label: 'Solicitação de Aprovação'
  },
  approval_approved: {
    icon: CheckCircle2,
    iconColor: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    label: 'Aprovação Confirmada'
  },
  approval_rejected: {
    icon: XCircle,
    iconColor: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    label: 'Aprovação Rejeitada'
  },
  approval_delegated: {
    icon: RotateCcw,
    iconColor: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    label: 'Aprovação Delegada'
  },
  system_alert: {
    icon: AlertTriangle,
    iconColor: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    label: 'Alerta do Sistema'
  },
  deadline_approaching: {
    icon: Clock,
    iconColor: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    label: 'Prazo Aproximando'
  },
  workflow_completed: {
    icon: CheckCircle2,
    iconColor: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    label: 'Workflow Concluído'
  },
  info: {
    icon: Info,
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    label: 'Informação'
  }
}

// Filtros das notificações
function NotificationFilters({ 
  activeFilter, 
  onFilterChange, 
  searchTerm, 
  onSearchChange, 
  counts 
}: NotificationFiltersProps) {
  const filters = [
    { key: 'all', label: 'Todas', count: counts.all },
    { key: 'unread', label: 'Não lidas', count: counts.unread },
    { key: 'approval', label: 'Aprovações', count: counts.approval },
    { key: 'system', label: 'Sistema', count: counts.system },
    { key: 'important', label: 'Importantes', count: counts.important }
  ]

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Buscar notificações..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <Button
            key={filter.key}
            variant={activeFilter === filter.key ? 'default' : 'outline'}
            size="sm"
            onClick={() => onFilterChange(filter.key)}
            className="gap-2"
          >
            {filter.label}
            {filter.count > 0 && (
              <Badge 
                variant={activeFilter === filter.key ? 'secondary' : 'default'} 
                className="text-xs"
              >
                {filter.count}
              </Badge>
            )}
          </Button>
        ))}
      </div>
    </div>
  )
}

// Item individual da notificação
function NotificationItem({ 
  notification, 
  onRead, 
  onDelete, 
  onClick, 
  compact = false 
}: NotificationItemProps) {
  const config = notificationTypeConfig[notification.tipo] || notificationTypeConfig.info
  const Icon = config.icon
  
  const timeAgo = useMemo(() => {
    const now = new Date()
    const created = new Date(notification.data_criacao)
    const diffMinutes = Math.floor((now.getTime() - created.getTime()) / (1000 * 60))
    
    if (diffMinutes < 1) return 'Agora'
    if (diffMinutes < 60) return `${diffMinutes}m`
    
    const diffHours = Math.floor(diffMinutes / 60)
    if (diffHours < 24) return `${diffHours}h`
    
    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d`
  }, [notification.data_criacao])

  const handleClick = () => {
    if (!notification.lida) {
      onRead(notification.id)
    }
    onClick?.(notification)
  }

  const handleAction = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation()
    action()
  }

  return (
    <div
      className={cn(
        'relative p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors',
        !notification.lida && 'bg-blue-50/50 border-l-4 border-l-blue-500',
        notification.importante && 'ring-1 ring-amber-200 bg-amber-50/30',
        compact && 'p-2'
      )}
      onClick={handleClick}
    >
      <div className="flex items-start gap-3">
        <div className={cn(
          'flex-shrink-0 p-2 rounded-full',
          config.bgColor,
          config.borderColor,
          'border'
        )}>
          <Icon className={cn('w-4 h-4', config.iconColor)} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className={cn(
                  'text-sm font-medium text-gray-900 truncate',
                  !notification.lida && 'font-semibold'
                )}>
                  {notification.titulo}
                </h4>
                {notification.importante && (
                  <AlertTriangle className="w-3 h-3 text-amber-500 flex-shrink-0" />
                )}
              </div>
              
              <p className={cn(
                'text-sm text-gray-600 mt-1',
                compact && 'line-clamp-1',
                !compact && 'line-clamp-2'
              )}>
                {notification.mensagem}
              </p>
              
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-gray-500">{timeAgo}</span>
                <Badge variant="outline" size="sm" className="text-xs">
                  {config.label}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-1 flex-shrink-0">
              <span className="text-xs text-gray-400">{timeAgo}</span>
              {!notification.lida && (
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              )}
            </div>
          </div>

          {/* Ações da notificação */}
          {(notification.acao_principal || notification.acao_secundaria) && (
            <div className="flex items-center gap-2 mt-3">
              {notification.acao_principal && (
                <Button
                  size="sm"
                  onClick={(e) => handleAction(e, () => {
                    if (notification.acao_principal?.callback) {
                      notification.acao_principal.callback()
                    } else if (notification.acao_principal?.url) {
                      window.open(notification.acao_principal.url, '_blank')
                    }
                  })}
                  className="gap-1"
                >
                  {notification.acao_principal.label}
                  {notification.acao_principal.url && (
                    <ExternalLink className="w-3 h-3" />
                  )}
                </Button>
              )}
              
              {notification.acao_secundaria && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => handleAction(e, () => {
                    if (notification.acao_secundaria?.callback) {
                      notification.acao_secundaria.callback()
                    } else if (notification.acao_secundaria?.url) {
                      window.open(notification.acao_secundaria.url, '_blank')
                    }
                  })}
                  className="gap-1"
                >
                  {notification.acao_secundaria.label}
                  {notification.acao_secundaria.url && (
                    <ExternalLink className="w-3 h-3" />
                  )}
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Ações de gerenciamento */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {!notification.lida && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => handleAction(e, () => onRead(notification.id))}
              title="Marcar como lida"
            >
              <Check className="w-3 h-3" />
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => handleAction(e, () => onDelete(notification.id))}
            title="Excluir notificação"
            className="text-red-600 hover:text-red-700"
          >
            <X className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </div>
  )
}

// Componente principal
export function NotificationCenter({ 
  mode = 'dropdown', 
  maxHeight = '500px',
  className 
}: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  
  const {
    notifications,
    unreadCount,
    isConnected,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll
  } = useNotifications()

  // Filtrar notificações
  const filteredNotifications = useMemo(() => {
    let filtered = [...notifications]

    // Filtro por busca
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(n => 
        n.titulo.toLowerCase().includes(term) || 
        n.mensagem.toLowerCase().includes(term)
      )
    }

    // Filtro por categoria
    switch (activeFilter) {
      case 'unread':
        filtered = filtered.filter(n => !n.lida)
        break
      case 'approval':
        filtered = filtered.filter(n => n.tipo.startsWith('approval_'))
        break
      case 'system':
        filtered = filtered.filter(n => ['system_alert', 'info'].includes(n.tipo))
        break
      case 'important':
        filtered = filtered.filter(n => n.importante)
        break
    }

    return filtered
  }, [notifications, searchTerm, activeFilter])

  // Contadores para filtros
  const filterCounts = useMemo(() => ({
    all: notifications.length,
    unread: notifications.filter(n => !n.lida).length,
    approval: notifications.filter(n => n.tipo.startsWith('approval_')).length,
    system: notifications.filter(n => ['system_alert', 'info'].includes(n.tipo)).length,
    important: notifications.filter(n => n.importante).length
  }), [notifications])

  // Ícone do sino com badge
  const bellIcon = unreadCount > 0 ? (
    <div className="relative">
      <BellRing className="w-5 h-5" />
      <Badge 
        className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center p-0 text-xs"
        variant="destructive"
      >
        {unreadCount > 99 ? '99+' : unreadCount}
      </Badge>
    </div>
  ) : (
    <Bell className="w-5 h-5" />
  )

  // Status de conexão
  const connectionStatus = (
    <div className={cn(
      'flex items-center gap-2 text-xs',
      isConnected ? 'text-green-600' : 'text-red-600'
    )}>
      <div className={cn(
        'w-2 h-2 rounded-full',
        isConnected ? 'bg-green-500' : 'bg-red-500'
      )} />
      {isConnected ? 'Conectado' : 'Desconectado'}
    </div>
  )

  // Conteúdo das notificações
  const notificationContent = (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-900">Notificações</h3>
          {connectionStatus}
        </div>
        
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={markAllAsRead}
              className="gap-2 text-blue-600"
            >
              <CheckAll className="w-4 h-4" />
              Marcar todas como lidas
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            title="Configurações"
          >
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Filtros */}
      <NotificationFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        counts={filterCounts}
      />

      {/* Lista de notificações */}
      <div className={cn('overflow-y-auto', `max-h-[${maxHeight}]`)}>
        {filteredNotifications.length > 0 ? (
          <div className="space-y-0">
            {filteredNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onRead={markAsRead}
                onDelete={deleteNotification}
                onClick={() => {
                  // Fechar dropdown/modal ao clicar
                  if (mode === 'dropdown') setIsOpen(false)
                }}
                compact={mode === 'dropdown'}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Bell className="w-8 h-8 mx-auto mb-2 text-gray-300" />
            <p>Nenhuma notificação encontrada</p>
            {searchTerm || activeFilter !== 'all' ? (
              <Button
                variant="link"
                size="sm"
                onClick={() => {
                  setSearchTerm('')
                  setActiveFilter('all')
                }}
              >
                Limpar filtros
              </Button>
            ) : null}
          </div>
        )}
      </div>

      {/* Footer com ações */}
      {notifications.length > 0 && (
        <div className="border-t pt-4 flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={clearAll}
            className="gap-2 text-red-600"
          >
            <Trash2 className="w-4 h-4" />
            Limpar todas
          </Button>
          
          <span className="text-xs text-gray-500">
            {filteredNotifications.length} de {notifications.length} notificações
          </span>
        </div>
      )}
    </div>
  )

  // Renderizar baseado no modo
  if (mode === 'modal') {
    return (
      <>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(true)}
          className={cn('relative', className)}
        >
          {bellIcon}
        </Button>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
            <DialogHeader>
              <DialogTitle>Central de Notificações</DialogTitle>
            </DialogHeader>
            <div className="overflow-y-auto">
              {notificationContent}
            </div>
          </DialogContent>
        </Dialog>
      </>
    )
  }

  // Modo dropdown (padrão)
  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn('relative', className)}
        >
          {bellIcon}
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        align="end" 
        className="w-96 p-0"
        style={{ maxHeight }}
      >
        <div className="p-4">
          {notificationContent}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default NotificationCenter