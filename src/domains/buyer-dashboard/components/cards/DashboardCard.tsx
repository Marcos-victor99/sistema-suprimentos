/**
 * DashboardCard - Card versátil para dashboard corporativo
 * Suporta diferentes layouts e tipos de conteúdo
 */

import React from 'react'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'

export interface DashboardCardProps {
  title?: string
  subtitle?: string
  icon?: React.ReactNode
  children?: React.ReactNode
  actions?: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'bordered' | 'elevated' | 'flat'
  clickable?: boolean
  loading?: boolean
  className?: string
  headerClassName?: string
  bodyClassName?: string
  onClick?: () => void
}

export function DashboardCard({
  title,
  subtitle,
  icon,
  children,
  actions,
  size = 'md',
  variant = 'default',
  clickable = false,
  loading = false,
  className = '',
  headerClassName = '',
  bodyClassName = '',
  onClick
}: DashboardCardProps) {
  const classes = useThemeClasses()

  // Classes de tamanho
  const sizeClasses = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-5',
    xl: 'p-6'
  }

  const headerSizeClasses = {
    sm: 'mb-2',
    md: 'mb-3',
    lg: 'mb-4',
    xl: 'mb-5'
  }

  // Classes de variante
  const variantClasses = {
    default: 'bg-white border border-gray-200 shadow-sm',
    bordered: 'bg-white border-2 border-gray-200',
    elevated: 'bg-white border border-gray-100 shadow-md',
    flat: 'bg-gray-50'
  }

  return (
    <div
      className={`
        rounded-lg transition-all duration-200
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${clickable || onClick ? 'cursor-pointer hover:shadow-md hover:border-gray-300' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {/* Loading overlay */}
      {loading && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg z-10">
          <div className="flex items-center space-x-2 text-gray-600">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm">Carregando...</span>
          </div>
        </div>
      )}

      {/* Header */}
      {(title || subtitle || icon || actions) && (
        <div className={`flex items-start justify-between ${headerSizeClasses[size]} ${headerClassName}`}>
          <div className="flex items-start space-x-3 min-w-0 flex-1">
            {icon && (
              <div className="flex-shrink-0 text-gray-500">
                {icon}
              </div>
            )}
            
            {(title || subtitle) && (
              <div className="min-w-0 flex-1">
                {title && (
                  <h3 className="text-base font-semibold text-gray-900 truncate">
                    {title}
                  </h3>
                )}
                {subtitle && (
                  <p className="text-sm text-gray-600 mt-1">
                    {subtitle}
                  </p>
                )}
              </div>
            )}
          </div>

          {actions && (
            <div className="flex-shrink-0 ml-3">
              {actions}
            </div>
          )}
        </div>
      )}

      {/* Body */}
      {children && (
        <div className={bodyClassName}>
          {children}
        </div>
      )}
    </div>
  )
}

// Card específico para lista de solicitações recentes
export interface RecentSolicitationsCardProps {
  solicitations: Array<{
    id: string
    titulo: string
    solicitante: string
    valor?: number
    status: string
    data: Date
  }>
  onViewAll?: () => void
  onViewSolicitation?: (id: string) => void
  loading?: boolean
}

export function RecentSolicitationsCard({
  solicitations,
  onViewAll,
  onViewSolicitation,
  loading = false
}: RecentSolicitationsCardProps) {
  const getStatusColor = (status: string) => {
    const colors = {
      'pendente': 'bg-yellow-100 text-yellow-800',
      'em_analise': 'bg-blue-100 text-blue-800',
      'aprovado': 'bg-green-100 text-green-800',
      'reprovado': 'bg-red-100 text-red-800',
      'concluido': 'bg-gray-100 text-gray-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getStatusLabel = (status: string) => {
    const labels = {
      'pendente': 'Pendente',
      'em_analise': 'Em Análise',
      'aprovado': 'Aprovado',
      'reprovado': 'Reprovado',
      'concluido': 'Concluído'
    }
    return labels[status] || status
  }

  return (
    <DashboardCard
      title="Solicitações Recentes"
      icon={
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      }
      actions={
        onViewAll && (
          <button
            onClick={onViewAll}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Ver todas
          </button>
        )
      }
      loading={loading}
    >
      {solicitations.length === 0 ? (
        <div className="text-center py-6 text-gray-500">
          <p className="text-sm">Nenhuma solicitação recente</p>
        </div>
      ) : (
        <div className="space-y-3">
          {solicitations.slice(0, 5).map((solicitation) => (
            <div
              key={solicitation.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
              onClick={() => onViewSolicitation?.(solicitation.id)}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="text-sm font-medium text-gray-900 truncate">
                    {solicitation.titulo}
                  </h4>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(solicitation.status)}`}>
                    {getStatusLabel(solicitation.status)}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-xs text-gray-600">
                  <span>{solicitation.solicitante}</span>
                  <span>{solicitation.data.toLocaleDateString('pt-BR')}</span>
                  {solicitation.valor && (
                    <span className="font-medium">
                      {solicitation.valor.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                      })}
                    </span>
                  )}
                </div>
              </div>
              <svg className="w-4 h-4 text-gray-400 flex-shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          ))}
        </div>
      )}
    </DashboardCard>
  )
}

// Card para ações rápidas
export interface QuickActionsCardProps {
  actions: Array<{
    id: string
    label: string
    icon: React.ReactNode
    onClick: () => void
    disabled?: boolean
    badge?: number
  }>
}

export function QuickActionsCard({ actions }: QuickActionsCardProps) {
  return (
    <DashboardCard
      title="Ações Rápidas"
      icon={
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      }
    >
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={action.onClick}
            disabled={action.disabled}
            className="relative flex flex-col items-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="text-gray-600 mb-2">
              {action.icon}
            </div>
            <span className="text-xs font-medium text-gray-900 text-center">
              {action.label}
            </span>
            {action.badge && action.badge > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                {action.badge > 99 ? '99+' : action.badge}
              </span>
            )}
          </button>
        ))}
      </div>
    </DashboardCard>
  )
}

export default DashboardCard