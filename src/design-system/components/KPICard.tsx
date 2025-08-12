/**
 * KPI Card Component - Design System
 * Componente profissional para exibir métricas e indicadores de performance
 */

import React, { forwardRef, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Card } from './Card'

// ===== TYPES =====

export type TrendDirection = 'up' | 'down' | 'neutral'
export type KPIStatus = 'default' | 'success' | 'warning' | 'error' | 'info'

export interface KPITrend {
  value: number
  direction: TrendDirection
  period?: string
  isPercentage?: boolean
}

export interface KPITarget {
  value: number
  label?: string
  isPercentage?: boolean
}

// ===== KPI VARIANTS =====

const kpiVariants = cva(
  [
    'transition-all duration-200 ease-out',
    'hover:shadow-lg hover:-translate-y-0.5',
    'focus-within:ring-2 focus-within:ring-offset-2',
  ],
  {
    variants: {
      status: {
        default: [
          'bg-white border-neutral-200',
          'focus-within:ring-indigo-500',
        ],
        success: [
          'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200',
          'focus-within:ring-green-500',
        ],
        warning: [
          'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200',
          'focus-within:ring-amber-500',
        ],
        error: [
          'bg-gradient-to-br from-red-50 to-rose-50 border-red-200',
          'focus-within:ring-red-500',
        ],
        info: [
          'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200',
          'focus-within:ring-blue-500',
        ],
      },
      
      size: {
        sm: 'min-h-[100px]',
        md: 'min-h-[120px]',
        lg: 'min-h-[140px]',
        xl: 'min-h-[160px]',
      },
      
      density: {
        compact: 'p-4 space-y-2',
        comfortable: 'p-6 space-y-3',
        spacious: 'p-8 space-y-4',
      },
      
      interactive: {
        true: 'cursor-pointer hover:border-indigo-300',
        false: '',
      },
    },
    
    defaultVariants: {
      status: 'default',
      size: 'md',
      density: 'comfortable',
      interactive: false,
    },
  }
)

// ===== KPI PROPS =====

export interface KPICardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof kpiVariants> {
  
  // Dados principais
  title: string
  value: string | number
  subtitle?: string
  description?: string
  
  // Formatação de valor
  prefix?: string
  suffix?: string
  formatter?: (value: string | number) => string
  
  // Indicadores de tendência
  trend?: KPITrend
  target?: KPITarget
  
  // Visual
  icon?: ReactNode
  color?: string
  
  // Interatividade
  onClick?: () => void
  loading?: boolean
  
  // Acessibilidade
  'aria-label'?: string
  'aria-describedby'?: string
}

// ===== TREND ICON =====

const TrendIcon = ({ direction, className }: { direction: TrendDirection; className?: string }) => {
  const icons = {
    up: (
      <svg className={cn('w-4 h-4', className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    down: (
      <svg className={cn('w-4 h-4', className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
      </svg>
    ),
    neutral: (
      <svg className={cn('w-4 h-4', className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h8" />
      </svg>
    ),
  }
  
  return icons[direction]
}

// ===== TARGET PROGRESS =====

const TargetProgress = ({ value, target, className }: { 
  value: number; 
  target: KPITarget; 
  className?: string;
}) => {
  const percentage = Math.min((value / target.value) * 100, 100)
  const isComplete = percentage >= 100
  
  return (
    <div className={cn('space-y-1', className)}>
      <div className="flex items-center justify-between text-xs text-neutral-600">
        <span>Meta</span>
        <span className="font-medium">
          {target.isPercentage ? `${target.value}%` : target.value.toLocaleString()}
        </span>
      </div>
      <div className="w-full bg-neutral-200 rounded-full h-1.5 overflow-hidden">
        <div
          className={cn(
            'h-full rounded-full transition-all duration-300 ease-out',
            isComplete ? 'bg-green-500' : 'bg-indigo-500'
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="text-xs text-neutral-500">
        {percentage.toFixed(0)}% da meta
      </div>
    </div>
  )
}

// ===== LOADING SKELETON =====

const KPILoadingSkeleton = () => (
  <div className="animate-pulse space-y-3">
    <div className="flex items-center justify-between">
      <div className="h-4 bg-neutral-200 rounded w-2/3"></div>
      <div className="h-6 w-6 bg-neutral-200 rounded"></div>
    </div>
    <div className="h-8 bg-neutral-200 rounded w-1/2"></div>
    <div className="h-3 bg-neutral-200 rounded w-3/4"></div>
  </div>
)

// ===== KPI CARD COMPONENT =====

/**
 * KPI Card Component
 * 
 * @example
 * ```tsx
 * // KPI básico
 * <KPICard
 *   title="Vendas Mensais"
 *   value={125000}
 *   prefix="R$"
 *   formatter={(value) => value.toLocaleString()}
 * />
 * 
 * // KPI com tendência
 * <KPICard
 *   title="Taxa de Conversão"
 *   value="12.5"
 *   suffix="%"
 *   trend={{
 *     value: 2.3,
 *     direction: 'up',
 *     period: 'vs mês anterior',
 *     isPercentage: true
 *   }}
 *   status="success"
 * />
 * 
 * // KPI com meta
 * <KPICard
 *   title="Pedidos Processados"
 *   value={847}
 *   target={{
 *     value: 1000,
 *     label: 'Meta mensal'
 *   }}
 *   icon={<ShoppingCartIcon />}
 * />
 * ```
 */
export const KPICard = forwardRef<HTMLDivElement, KPICardProps>(
  (
    {
      title,
      value,
      subtitle,
      description,
      prefix,
      suffix,
      formatter,
      trend,
      target,
      icon,
      status,
      size,
      density,
      interactive,
      onClick,
      loading = false,
      className,
      ...props
    },
    ref
  ) => {
    // Formatar valor
    const formatValue = (val: string | number) => {
      if (formatter) return formatter(val)
      if (typeof val === 'number') return val.toLocaleString()
      return val
    }
    
    // Determinar cor da tendência
    const getTrendColor = (direction: TrendDirection) => {
      switch (direction) {
        case 'up': return 'text-green-600'
        case 'down': return 'text-red-600'
        case 'neutral': return 'text-neutral-600'
      }
    }
    
    // Determinar status baseado na tendência (se não especificado)
    const getStatusFromTrend = (): KPIStatus => {
      if (status) return status
      if (trend) {
        switch (trend.direction) {
          case 'up': return 'success'
          case 'down': return 'error'
          case 'neutral': return 'default'
        }
      }
      return 'default'
    }
    
    const finalStatus = getStatusFromTrend()
    
    return (
      <Card
        ref={ref}
        className={cn(
          kpiVariants({ 
            status: finalStatus, 
            size, 
            density, 
            interactive: !!onClick 
          }),
          className
        )}
        onClick={onClick}
        variant="elevated"
        size="none"
        {...props}
      >
        {loading ? (
          <KPILoadingSkeleton />
        ) : (
          <div className="space-y-3">
            {/* Header com título e ícone */}
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-neutral-600 truncate">
                  {title}
                </h3>
                {subtitle && (
                  <p className="text-xs text-neutral-500 mt-0.5 truncate">
                    {subtitle}
                  </p>
                )}
              </div>
              {icon && (
                <div className="flex-shrink-0 ml-3 text-neutral-400">
                  {icon}
                </div>
              )}
            </div>
            
            {/* Valor principal */}
            <div className="flex items-baseline gap-1">
              {prefix && (
                <span className="text-lg font-medium text-neutral-600">
                  {prefix}
                </span>
              )}
              <span className="text-3xl font-bold text-neutral-900 tracking-tight">
                {formatValue(value)}
              </span>
              {suffix && (
                <span className="text-lg font-medium text-neutral-600">
                  {suffix}
                </span>
              )}
            </div>
            
            {/* Tendência */}
            {trend && (
              <div className={cn(
                'flex items-center gap-2 text-sm',
                getTrendColor(trend.direction)
              )}>
                <TrendIcon direction={trend.direction} />
                <span className="font-medium">
                  {trend.isPercentage ? `${trend.value}%` : trend.value}
                  {trend.period && (
                    <span className="text-neutral-500 font-normal ml-1">
                      {trend.period}
                    </span>
                  )}
                </span>
              </div>
            )}
            
            {/* Meta/Progresso */}
            {target && typeof value === 'number' && (
              <TargetProgress value={value} target={target} />
            )}
            
            {/* Descrição */}
            {description && (
              <p className="text-xs text-neutral-500 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}
      </Card>
    )
  }
)

KPICard.displayName = 'KPICard'

// ===== KPI GRID =====

export interface KPIGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  columns?: 1 | 2 | 3 | 4 | 5 | 6
  gap?: 'sm' | 'md' | 'lg'
  responsive?: boolean
}

export const KPIGrid = forwardRef<HTMLDivElement, KPIGridProps>(
  ({ 
    children, 
    columns = 4, 
    gap = 'md', 
    responsive = true, 
    className, 
    ...props 
  }, ref) => {
    const gridCols = {
      1: 'grid-cols-1',
      2: 'grid-cols-2',
      3: 'grid-cols-3',
      4: 'grid-cols-4',
      5: 'grid-cols-5',
      6: 'grid-cols-6',
    }
    
    const gridGap = {
      sm: 'gap-3',
      md: 'gap-4',
      lg: 'gap-6',
    }
    
    const responsiveClasses = responsive 
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
      : gridCols[columns]
    
    return (
      <div
        ref={ref}
        className={cn(
          'grid',
          responsive ? responsiveClasses : gridCols[columns],
          gridGap[gap],
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

KPIGrid.displayName = 'KPIGrid'

// ===== EXPORT =====

export { kpiVariants }
export type { 
  KPICardProps, 
  KPIGridProps, 
  TrendDirection, 
  KPIStatus, 
  KPITrend, 
  KPITarget 
}

export default KPICard