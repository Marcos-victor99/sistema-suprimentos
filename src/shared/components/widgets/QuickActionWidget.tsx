/**
 * QuickActionWidget - Widget para ações rápidas e botões de comando
 * Ideal para comandos frequentes e shortcuts do sistema
 */

import React from 'react'
import WidgetShell, { WidgetShellProps } from './WidgetShell'

export interface QuickAction {
  id: string
  label: string
  description?: string
  icon: React.ReactNode
  onClick: () => void
  
  // Configurações visuais
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  
  // Contador/badge
  badge?: {
    count: number
    variant?: 'default' | 'success' | 'warning' | 'danger'
    pulse?: boolean
  }
  
  // Keyboard shortcut
  shortcut?: string
  
  // Tooltip adicional
  tooltip?: string
}

export interface QuickActionWidgetProps extends Omit<WidgetShellProps, 'children'> {
  actions: QuickAction[]
  
  // Layout
  layout?: 'grid' | 'list' | 'horizontal'
  columns?: 1 | 2 | 3 | 4
  gap?: 'sm' | 'md' | 'lg'
  
  // Configurações
  showLabels?: boolean
  showDescriptions?: boolean
  showShortcuts?: boolean
  
  // Agrupamento
  groups?: {
    id: string
    label: string
    actionIds: string[]
  }[]
}

const variantClasses = {
  default: {
    base: 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50',
    icon: 'text-gray-400',
    badge: 'bg-gray-100 text-gray-800'
  },
  primary: {
    base: 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100',
    icon: 'text-blue-500',
    badge: 'bg-blue-100 text-blue-800'
  },
  secondary: {
    base: 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100',
    icon: 'text-indigo-500',
    badge: 'bg-indigo-100 text-indigo-800'
  },
  success: {
    base: 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100',
    icon: 'text-green-500',
    badge: 'bg-green-100 text-green-800'
  },
  warning: {
    base: 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100',
    icon: 'text-amber-500',
    badge: 'bg-amber-100 text-amber-800'
  },
  danger: {
    base: 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100',
    icon: 'text-red-500',
    badge: 'bg-red-100 text-red-800'
  }
}

const sizeClasses = {
  sm: {
    container: 'p-3',
    icon: 'w-4 h-4',
    text: 'text-xs',
    description: 'text-xs'
  },
  md: {
    container: 'p-4',
    icon: 'w-5 h-5',
    text: 'text-sm',
    description: 'text-xs'
  },
  lg: {
    container: 'p-6',
    icon: 'w-6 h-6',
    text: 'text-base',
    description: 'text-sm'
  }
}

const gapClasses = {
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6'
}

function LoadingSpinner({ size = 'sm' }: { size?: 'sm' | 'md' | 'lg' }) {
  const spinnerSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }

  return (
    <svg 
      className={`animate-spin ${spinnerSizes[size]}`}
      fill="none" 
      viewBox="0 0 24 24"
    >
      <circle 
        className="opacity-25" 
        cx="12" 
        cy="12" 
        r="10" 
        stroke="currentColor" 
        strokeWidth="4"
      />
      <path 
        className="opacity-75" 
        fill="currentColor" 
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}

function ActionBadge({ badge }: { badge: QuickAction['badge'] }) {
  if (!badge || badge.count === 0) return null

  const badgeVariants = {
    default: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-amber-100 text-amber-800',
    danger: 'bg-red-100 text-red-800'
  }

  return (
    <span 
      className={`
        absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 
        text-xs font-medium rounded-full min-w-[20px] h-5
        ${badgeVariants[badge.variant || 'default']}
        ${badge.pulse ? 'animate-pulse' : ''}
      `}
    >
      {badge.count > 99 ? '99+' : badge.count}
    </span>
  )
}

function ActionButton({ 
  action, 
  showLabels, 
  showDescriptions, 
  showShortcuts 
}: { 
  action: QuickAction
  showLabels?: boolean
  showDescriptions?: boolean
  showShortcuts?: boolean
}) {
  const variant = variantClasses[action.variant || 'default']
  const size = sizeClasses[action.size || 'md']

  return (
    <button
      onClick={action.onClick}
      disabled={action.disabled || action.loading}
      className={`
        relative group border rounded-lg transition-all duration-200
        ${variant.base}
        ${size.container}
        ${action.disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-sm active:scale-95'}
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
        text-left w-full
      `}
      title={action.tooltip || action.description}
    >
      {/* Badge */}
      <ActionBadge badge={action.badge} />
      
      <div className="flex items-start space-x-3">
        {/* Icon */}
        <div className={`flex-shrink-0 ${variant.icon}`}>
          {action.loading ? (
            <LoadingSpinner size={action.size} />
          ) : (
            <div className={size.icon}>
              {action.icon}
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          {showLabels !== false && (
            <div className="flex items-center justify-between">
              <span className={`font-medium ${size.text} truncate`}>
                {action.label}
              </span>
              {showShortcuts && action.shortcut && (
                <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                  {action.shortcut}
                </span>
              )}
            </div>
          )}
          
          {showDescriptions && action.description && (
            <p className={`text-gray-500 ${size.description} mt-1 line-clamp-2`}>
              {action.description}
            </p>
          )}
        </div>
      </div>
    </button>
  )
}

export function QuickActionWidget({
  actions,
  layout = 'grid',
  columns = 2,
  gap = 'md',
  showLabels = true,
  showDescriptions = true,
  showShortcuts = false,
  groups = [],
  ...shellProps
}: QuickActionWidgetProps) {

  const getLayoutClasses = () => {
    switch (layout) {
      case 'grid':
        return `grid grid-cols-${columns} ${gapClasses[gap]}`
      case 'list':
        return `space-y-${gap === 'sm' ? '2' : gap === 'lg' ? '4' : '3'}`
      case 'horizontal':
        return `flex flex-wrap ${gapClasses[gap]}`
      default:
        return `grid grid-cols-${columns} ${gapClasses[gap]}`
    }
  }

  const renderActions = (actionList: QuickAction[]) => (
    <div className={getLayoutClasses()}>
      {actionList.map(action => (
        <ActionButton
          key={action.id}
          action={action}
          showLabels={showLabels}
          showDescriptions={showDescriptions}
          showShortcuts={showShortcuts}
        />
      ))}
    </div>
  )

  const renderGroupedActions = () => {
    if (groups.length === 0) {
      return renderActions(actions)
    }

    return (
      <div className="space-y-6">
        {groups.map(group => {
          const groupActions = actions.filter(action => group.actionIds.includes(action.id))
          if (groupActions.length === 0) return null

          return (
            <div key={group.id}>
              <h4 className="text-sm font-medium text-gray-700 mb-3">
                {group.label}
              </h4>
              {renderActions(groupActions)}
            </div>
          )
        })}

        {/* Ações não agrupadas */}
        {(() => {
          const ungroupedActions = actions.filter(
            action => !groups.some(group => group.actionIds.includes(action.id))
          )
          return ungroupedActions.length > 0 ? (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-3">
                Outras Ações
              </h4>
              {renderActions(ungroupedActions)}
            </div>
          ) : null
        })()}
      </div>
    )
  }

  if (actions.length === 0) {
    return (
      <WidgetShell {...shellProps}>
        <div className="text-center py-8 text-gray-500">
          Nenhuma ação disponível
        </div>
      </WidgetShell>
    )
  }

  return (
    <WidgetShell {...shellProps}>
      {renderGroupedActions()}
    </WidgetShell>
  )
}

export default QuickActionWidget