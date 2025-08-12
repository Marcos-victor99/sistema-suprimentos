/**
 * Component para exibir métricas e KPIs
 */

import React from 'react'
import { cn } from '@/shared/lib/utils'
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  previousValue?: string | number
  change?: number
  changeType?: 'increase' | 'decrease' | 'neutral'
  icon?: LucideIcon
  iconColor?: string
  format?: 'number' | 'currency' | 'percentage' | 'days' | 'hours'
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'compact' | 'detailed'
  loading?: boolean
  className?: string
  onClick?: () => void
}

interface MetricGridProps {
  children: React.ReactNode
  columns?: 1 | 2 | 3 | 4
  gap?: 'sm' | 'md' | 'lg'
  className?: string
}

// Formatação de valores
const formatValue = (value: string | number, format: string = 'number'): string => {
  if (typeof value === 'string') return value

  switch (format) {
    case 'currency':
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(value)
    
    case 'percentage':
      return `${value.toFixed(1)}%`
    
    case 'days':
      return `${value} ${value === 1 ? 'dia' : 'dias'}`
    
    case 'hours':
      return `${value}h`
    
    default:
      return new Intl.NumberFormat('pt-BR').format(value)
  }
}

// Component de tendência
function TrendIndicator({ 
  change, 
  changeType 
}: { 
  change?: number 
  changeType?: 'increase' | 'decrease' | 'neutral' 
}) {
  if (change === undefined || change === 0) {
    return (
      <div className="flex items-center text-gray-500">
        <Minus className="w-3 h-3 mr-1" />
        <span className="text-xs">--</span>
      </div>
    )
  }

  const isPositive = change > 0
  const color = changeType === 'increase' 
    ? (isPositive ? 'text-green-600' : 'text-red-600')
    : changeType === 'decrease'
    ? (isPositive ? 'text-red-600' : 'text-green-600')
    : 'text-gray-600'

  const Icon = isPositive ? TrendingUp : TrendingDown

  return (
    <div className={cn('flex items-center', color)}>
      <Icon className="w-3 h-3 mr-1" />
      <span className="text-xs font-medium">
        {Math.abs(change).toFixed(1)}%
      </span>
    </div>
  )
}

// Component principal
export function MetricCard({
  title,
  value,
  previousValue,
  change,
  changeType = 'increase',
  icon: Icon,
  iconColor = 'text-blue-600',
  format = 'number',
  size = 'md',
  variant = 'default',
  loading = false,
  className,
  onClick
}: MetricCardProps) {
  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }

  const titleSizeClasses = {
    sm: 'text-sm',
    md: 'text-sm',
    lg: 'text-base'
  }

  const valueSizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl'
  }

  const iconSizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  }

  if (loading) {
    return (
      <div className={cn(
        'bg-white rounded-lg border border-gray-200 shadow-sm',
        sizeClasses[size],
        className
      )}>
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded mb-2"></div>
          <div className="h-8 bg-gray-200 rounded mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  const formattedValue = formatValue(value, format)
  const formattedPreviousValue = previousValue 
    ? formatValue(previousValue, format) 
    : undefined

  return (
    <div 
      className={cn(
        'bg-white rounded-lg border border-gray-200 shadow-sm transition-all duration-200',
        onClick && 'cursor-pointer hover:shadow-md hover:border-gray-300',
        sizeClasses[size],
        className
      )}
      onClick={onClick}
    >
      {variant === 'compact' ? (
        // Layout compacto
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className={cn('text-gray-600 font-medium', titleSizeClasses[size])}>
              {title}
            </p>
            <p className={cn('font-bold text-gray-900', valueSizeClasses[size])}>
              {formattedValue}
            </p>
          </div>
          {Icon && (
            <div className={cn('flex-shrink-0', iconColor)}>
              <Icon className={iconSizeClasses[size]} />
            </div>
          )}
        </div>
      ) : (
        // Layout padrão e detalhado
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <p className={cn('text-gray-600 font-medium', titleSizeClasses[size])}>
              {title}
            </p>
            {Icon && (
              <div className={cn('flex-shrink-0', iconColor)}>
                <Icon className={iconSizeClasses[size]} />
              </div>
            )}
          </div>

          {/* Value */}
          <p className={cn('font-bold text-gray-900 mb-1', valueSizeClasses[size])}>
            {formattedValue}
          </p>

          {/* Change indicator */}
          {variant === 'detailed' && (change !== undefined || formattedPreviousValue) && (
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div>
                {formattedPreviousValue && (
                  <span>Anterior: {formattedPreviousValue}</span>
                )}
              </div>
              <TrendIndicator change={change} changeType={changeType} />
            </div>
          )}

          {variant === 'default' && change !== undefined && (
            <TrendIndicator change={change} changeType={changeType} />
          )}
        </div>
      )}
    </div>
  )
}

// Grid para organizar métricas
export function MetricGrid({ 
  children, 
  columns = 4, 
  gap = 'md',
  className 
}: MetricGridProps) {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
  }

  const gapClasses = {
    sm: 'gap-3',
    md: 'gap-4',
    lg: 'gap-6'
  }

  return (
    <div className={cn(
      'grid',
      gridClasses[columns],
      gapClasses[gap],
      className
    )}>
      {children}
    </div>
  )
}

// Componentes especializados para métricas comuns do sistema

interface ApprovalMetricProps {
  total: number
  pending: number
  approved: number
  rejected: number
  loading?: boolean
  onPendingClick?: () => void
}

export function ApprovalMetrics({ 
  total, 
  pending, 
  approved, 
  rejected, 
  loading,
  onPendingClick 
}: ApprovalMetricProps) {
  const approvalRate = total > 0 ? (approved / total) * 100 : 0

  return (
    <MetricGrid columns={4}>
      <MetricCard
        title="Total de Solicitações"
        value={total}
        loading={loading}
      />
      <MetricCard
        title="Pendentes de Aprovação"
        value={pending}
        loading={loading}
        onClick={onPendingClick}
        className={pending > 0 ? 'ring-2 ring-yellow-200' : undefined}
      />
      <MetricCard
        title="Taxa de Aprovação"
        value={approvalRate}
        format="percentage"
        changeType="increase"
        loading={loading}
      />
      <MetricCard
        title="Rejeitadas"
        value={rejected}
        changeType="decrease"
        loading={loading}
      />
    </MetricGrid>
  )
}

interface FinancialMetricProps {
  totalRequested: number
  totalApproved: number
  totalSpent: number
  savings: number
  loading?: boolean
}

export function FinancialMetrics({ 
  totalRequested, 
  totalApproved, 
  totalSpent, 
  savings,
  loading 
}: FinancialMetricProps) {
  const savingsPercentage = totalRequested > 0 ? (savings / totalRequested) * 100 : 0

  return (
    <MetricGrid columns={4}>
      <MetricCard
        title="Valor Solicitado"
        value={totalRequested}
        format="currency"
        loading={loading}
      />
      <MetricCard
        title="Valor Aprovado"
        value={totalApproved}
        format="currency"
        loading={loading}
      />
      <MetricCard
        title="Valor Gasto"
        value={totalSpent}
        format="currency"
        loading={loading}
      />
      <MetricCard
        title="Economia Obtida"
        value={savings}
        format="currency"
        change={savingsPercentage}
        changeType="increase"
        loading={loading}
        variant="detailed"
      />
    </MetricGrid>
  )
}

interface TimeMetricProps {
  averageApprovalTime: number
  averageDeliveryTime: number
  overdueCount: number
  onTimeRate: number
  loading?: boolean
}

export function TimeMetrics({ 
  averageApprovalTime, 
  averageDeliveryTime, 
  overdueCount, 
  onTimeRate,
  loading 
}: TimeMetricProps) {
  return (
    <MetricGrid columns={4}>
      <MetricCard
        title="Tempo Médio Aprovação"
        value={averageApprovalTime}
        format="hours"
        changeType="decrease"
        loading={loading}
      />
      <MetricCard
        title="Tempo Médio Entrega"
        value={averageDeliveryTime}
        format="days"
        changeType="decrease"
        loading={loading}
      />
      <MetricCard
        title="Pedidos Atrasados"
        value={overdueCount}
        changeType="decrease"
        loading={loading}
        className={overdueCount > 0 ? 'ring-2 ring-red-200' : undefined}
      />
      <MetricCard
        title="Taxa Entrega no Prazo"
        value={onTimeRate}
        format="percentage"
        changeType="increase"
        loading={loading}
      />
    </MetricGrid>
  )
}