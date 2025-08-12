/**
 * WidgetShell - Container base para todos os widgets do dashboard
 * Fornece layout, carregamento e interações padrão
 */

import React from 'react'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'

export interface WidgetAction {
  id: string
  label: string
  icon?: React.ReactNode
  onClick: () => void
  variant?: 'default' | 'primary' | 'secondary' | 'danger'
}

export interface WidgetShellProps {
  title: string
  subtitle?: string
  icon?: React.ReactNode
  actions?: WidgetAction[]
  children: React.ReactNode
  
  // Estados
  loading?: boolean
  error?: string | null
  
  // Layout
  size?: 'sm' | 'md' | 'lg' | 'xl'
  height?: 'auto' | 'fixed' | 'full'
  className?: string
  
  // Interações
  onRefresh?: () => void
  refreshing?: boolean
  collapsible?: boolean
  collapsed?: boolean
  onToggleCollapse?: () => void
  
  // Personalização
  headerActions?: React.ReactNode
  footerContent?: React.ReactNode
}

const sizeClasses = {
  sm: 'p-4',
  md: 'p-5', 
  lg: 'p-6',
  xl: 'p-8'
}

const heightClasses = {
  auto: 'h-auto',
  fixed: 'h-80',
  full: 'h-full'
}

export function WidgetShell({
  title,
  subtitle,
  icon,
  actions = [],
  children,
  loading = false,
  error = null,
  size = 'md',
  height = 'auto',
  className = '',
  onRefresh,
  refreshing = false,
  collapsible = false,
  collapsed = false,
  onToggleCollapse,
  headerActions,
  footerContent
}: WidgetShellProps) {
  const classes = useThemeClasses()

  const LoadingSpinner = () => (
    <div className="flex items-center justify-center py-8">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  )

  const ErrorState = ({ message }: { message: string }) => (
    <div className="flex items-center justify-center py-8">
      <div className="text-center">
        <div className="text-red-500 mb-2">
          <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <p className="text-sm text-gray-600">{message}</p>
        {onRefresh && (
          <button
            onClick={onRefresh}
            className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Tentar novamente
          </button>
        )}
      </div>
    </div>
  )

  const RefreshButton = () => (
    <button
      onClick={onRefresh}
      disabled={refreshing}
      className={`p-1 rounded-md transition-colors ${
        refreshing 
          ? 'text-gray-400 cursor-not-allowed' 
          : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
      }`}
      title="Atualizar dados"
    >
      <svg 
        className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    </button>
  )

  const CollapseButton = () => (
    <button
      onClick={onToggleCollapse}
      className="p-1 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
      title={collapsed ? "Expandir" : "Recolher"}
    >
      <svg 
        className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`}
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  )

  return (
    <div className={`
      bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200
      ${heightClasses[height]}
      ${className}
    `}>
      {/* Header */}
      <div className={`border-b border-gray-100 ${sizeClasses[size]} pb-4`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            {icon && (
              <div className="text-gray-400 flex-shrink-0">
                {icon}
              </div>
            )}
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">
                {title}
              </h3>
              {subtitle && (
                <p className="text-sm text-gray-600 mt-1">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            {headerActions}
            {onRefresh && <RefreshButton />}
            {collapsible && <CollapseButton />}
          </div>
        </div>

        {/* Actions */}
        {actions.length > 0 && (
          <div className="flex items-center space-x-2 mt-4">
            {actions.map((action) => {
              const baseClasses = "px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
              const variantClasses = {
                default: "text-gray-700 bg-gray-100 hover:bg-gray-200",
                primary: "text-white bg-blue-600 hover:bg-blue-700",
                secondary: "text-blue-700 bg-blue-100 hover:bg-blue-200",
                danger: "text-red-700 bg-red-100 hover:bg-red-200"
              }
              
              return (
                <button
                  key={action.id}
                  onClick={action.onClick}
                  className={`${baseClasses} ${variantClasses[action.variant || 'default']}`}
                >
                  {action.icon && (
                    <span className="mr-2">{action.icon}</span>
                  )}
                  {action.label}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`${sizeClasses[size]} ${collapsed ? 'hidden' : ''}`}>
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <ErrorState message={error} />
        ) : (
          children
        )}
      </div>

      {/* Footer */}
      {footerContent && !collapsed && (
        <div className={`border-t border-gray-100 ${sizeClasses[size]} pt-4`}>
          {footerContent}
        </div>
      )}
    </div>
  )
}

export default WidgetShell