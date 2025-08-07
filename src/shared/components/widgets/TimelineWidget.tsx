/**
 * TimelineWidget - Widget para exibição de timeline/linha do tempo
 * Ideal para mostrar histórico de ações, status de processos, etc.
 */

import React from 'react'
import WidgetShell, { WidgetShellProps } from './WidgetShell'

export interface TimelineItem {
  id: string | number
  title: string
  description?: string
  timestamp: Date | string
  status?: 'completed' | 'current' | 'pending' | 'cancelled' | 'warning'
  icon?: React.ReactNode
  details?: React.ReactNode
  user?: {
    name: string
    avatar?: string
  }
  metadata?: {
    duration?: string
    location?: string
    [key: string]: any
  }
}

export interface TimelineWidgetProps extends Omit<WidgetShellProps, 'children'> {
  items: TimelineItem[]
  
  // Configurações visuais
  variant?: 'default' | 'compact' | 'detailed'
  showConnector?: boolean
  showTimestamps?: boolean
  showUsers?: boolean
  maxHeight?: string | number
  
  // Interações
  onItemClick?: (item: TimelineItem) => void
  
  // Customização
  emptyMessage?: string
  timestampFormat?: 'relative' | 'absolute' | 'both'
}

const statusConfig = {
  completed: {
    color: 'bg-green-500',
    textColor: 'text-green-700',
    borderColor: 'border-green-200',
    bgColor: 'bg-green-50'
  },
  current: {
    color: 'bg-blue-500',
    textColor: 'text-blue-700', 
    borderColor: 'border-blue-200',
    bgColor: 'bg-blue-50'
  },
  pending: {
    color: 'bg-gray-300',
    textColor: 'text-gray-600',
    borderColor: 'border-gray-200',
    bgColor: 'bg-gray-50'
  },
  cancelled: {
    color: 'bg-red-500',
    textColor: 'text-red-700',
    borderColor: 'border-red-200',
    bgColor: 'bg-red-50'
  },
  warning: {
    color: 'bg-amber-500',
    textColor: 'text-amber-700',
    borderColor: 'border-amber-200',
    bgColor: 'bg-amber-50'
  }
}

function formatTimestamp(
  timestamp: Date | string, 
  format: 'relative' | 'absolute' | 'both' = 'relative'
): string {
  const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp
  const now = new Date()
  const diffInMs = now.getTime() - date.getTime()
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60))
  const diffInHours = Math.floor(diffInMinutes / 60)
  const diffInDays = Math.floor(diffInHours / 24)

  const absoluteFormat = date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })

  let relativeFormat = ''
  if (diffInMinutes < 1) {
    relativeFormat = 'agora'
  } else if (diffInMinutes < 60) {
    relativeFormat = `${diffInMinutes}m atrás`
  } else if (diffInHours < 24) {
    relativeFormat = `${diffInHours}h atrás`
  } else if (diffInDays < 7) {
    relativeFormat = `${diffInDays}d atrás`
  } else {
    relativeFormat = absoluteFormat
  }

  switch (format) {
    case 'relative':
      return relativeFormat
    case 'absolute':
      return absoluteFormat
    case 'both':
      return diffInDays < 7 ? `${relativeFormat} • ${absoluteFormat}` : absoluteFormat
    default:
      return relativeFormat
  }
}

function DefaultIcon({ status }: { status: TimelineItem['status'] }) {
  const iconClass = "w-5 h-5"
  
  switch (status) {
    case 'completed':
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      )
    case 'current':
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
        </svg>
      )
    case 'pending':
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
        </svg>
      )
    case 'cancelled':
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      )
    case 'warning':
      return (
        <svg className={iconClass} fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      )
    default:
      return (
        <div className={`w-3 h-3 rounded-full ${statusConfig[status || 'pending'].color}`} />
      )
  }
}

export function TimelineWidget({
  items,
  variant = 'default',
  showConnector = true,
  showTimestamps = true,
  showUsers = true,
  maxHeight,
  onItemClick,
  emptyMessage = "Nenhum item na timeline",
  timestampFormat = 'relative',
  ...shellProps
}: TimelineWidgetProps) {
  
  if (items.length === 0) {
    return (
      <WidgetShell {...shellProps}>
        <div className="text-center py-8 text-gray-500">
          {emptyMessage}
        </div>
      </WidgetShell>
    )
  }

  return (
    <WidgetShell {...shellProps}>
      <div 
        className="overflow-auto"
        style={{ maxHeight: maxHeight }}
      >
        <div className="relative">
          {/* Linha conectora vertical */}
          {showConnector && items.length > 1 && (
            <div 
              className="absolute left-6 top-0 w-0.5 bg-gray-200"
              style={{ height: 'calc(100% - 3rem)' }}
            />
          )}
          
          <div className="space-y-6">
            {items.map((item, index) => {
              const config = statusConfig[item.status || 'pending']
              const isLast = index === items.length - 1
              
              return (
                <div key={item.id} className="relative flex">
                  {/* Ícone */}
                  <div className="flex-shrink-0">
                    <div 
                      className={`
                        relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center
                        ${config.color} ${config.borderColor} bg-white text-white
                        ${onItemClick ? 'cursor-pointer hover:scale-105' : ''}
                        transition-transform duration-200
                      `}
                      onClick={() => onItemClick?.(item)}
                    >
                      {item.icon || <DefaultIcon status={item.status} />}
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <div className="ml-4 flex-1 min-w-0">
                    <div 
                      className={`
                        rounded-lg border p-4 bg-white hover:shadow-sm transition-shadow
                        ${config.borderColor}
                        ${onItemClick ? 'cursor-pointer' : ''}
                      `}
                      onClick={() => onItemClick?.(item)}
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 text-sm">
                            {item.title}
                          </h4>
                          {item.description && (
                            <p className="text-sm text-gray-600 mt-1">
                              {item.description}
                            </p>
                          )}
                        </div>
                        
                        {showTimestamps && (
                          <time 
                            className="text-xs text-gray-500 flex-shrink-0 ml-4"
                            dateTime={typeof item.timestamp === 'string' ? item.timestamp : item.timestamp.toISOString()}
                          >
                            {formatTimestamp(item.timestamp, timestampFormat)}
                          </time>
                        )}
                      </div>

                      {/* Details */}
                      {item.details && variant !== 'compact' && (
                        <div className="mt-3">
                          {item.details}
                        </div>
                      )}

                      {/* Metadata and User */}
                      {(item.metadata || (item.user && showUsers)) && variant === 'detailed' && (
                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            {/* Metadata */}
                            {item.metadata && (
                              <div className="flex items-center space-x-4">
                                {item.metadata.duration && (
                                  <span>⏱ {item.metadata.duration}</span>
                                )}
                                {item.metadata.location && (
                                  <span>📍 {item.metadata.location}</span>
                                )}
                              </div>
                            )}
                            
                            {/* User */}
                            {item.user && showUsers && (
                              <div className="flex items-center space-x-2">
                                {item.user.avatar ? (
                                  <img 
                                    src={item.user.avatar} 
                                    alt={item.user.name}
                                    className="w-5 h-5 rounded-full"
                                  />
                                ) : (
                                  <div className="w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center">
                                    <span className="text-xs font-medium text-gray-600">
                                      {item.user.name.charAt(0).toUpperCase()}
                                    </span>
                                  </div>
                                )}
                                <span>{item.user.name}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </WidgetShell>
  )
}

export default TimelineWidget