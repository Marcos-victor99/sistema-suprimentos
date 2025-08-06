/**
 * KPICard - Card de KPI otimizado para alta densidade
 * Design corporativo com métricas em destaque
 */

import React from 'react'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'

export interface KPIValue {
  current: number
  previous?: number
  target?: number
  format?: 'number' | 'currency' | 'percentage' | 'days'
  prefix?: string
  suffix?: string
}

export interface KPICardProps {
  title: string
  value: KPIValue
  icon?: React.ReactNode
  trend?: {
    direction: 'up' | 'down' | 'stable'
    value: number
    label?: string
  }
  status?: 'success' | 'warning' | 'danger' | 'neutral'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
}

// Helper para formatar valores
function formatValue(value: number, format: KPIValue['format'] = 'number', prefix = '', suffix = '') {
  let formatted: string
  
  switch (format) {
    case 'currency':
      formatted = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(value)
      break
    case 'percentage':
      formatted = `${value.toFixed(1)}%`
      break
    case 'days':
      formatted = `${value} ${value === 1 ? 'dia' : 'dias'}`
      break
    default:
      formatted = value.toLocaleString('pt-BR')
  }
  
  return `${prefix}${formatted}${suffix}`
}

// Helper para calcular tendência
function calculateTrend(current: number, previous: number): { direction: 'up' | 'down' | 'stable', value: number } {
  if (previous === 0) return { direction: 'stable', value: 0 }
  
  const change = ((current - previous) / previous) * 100
  
  if (Math.abs(change) < 1) return { direction: 'stable', value: 0 }
  
  return {
    direction: change > 0 ? 'up' : 'down',
    value: Math.abs(change)
  }
}

export function KPICard({
  title,
  value,
  icon,
  trend: propTrend,
  status = 'neutral',
  size = 'md',
  className = '',
  onClick
}: KPICardProps) {
  const classes = useThemeClasses()
  
  // Calcular tendência automaticamente se não fornecida
  const trend = propTrend || (
    value.previous !== undefined 
      ? calculateTrend(value.current, value.previous)
      : undefined
  )
  
  // Determinar cor da tendência baseada no status
  const getTrendColor = (direction: 'up' | 'down' | 'stable') => {
    if (status === 'neutral') {
      return direction === 'up' ? 'text-green-600' : direction === 'down' ? 'text-red-600' : 'text-gray-500'
    }
    
    // Para KPIs específicos, up pode ser bom ou ruim dependendo do contexto
    switch (status) {
      case 'success':
        return direction === 'up' ? 'text-green-600' : 'text-red-600'
      case 'warning':
        return 'text-amber-600'
      case 'danger':
        return 'text-red-600'
      default:
        return 'text-gray-500'
    }
  }
  
  // Ícones de tendência
  const TrendIcon = ({ direction }: { direction: 'up' | 'down' | 'stable' }) => {
    if (direction === 'stable') {
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
        </svg>
      )
    }
    
    return (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d={direction === 'up' ? "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" : "M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"} 
        />
      </svg>
    )
  }
  
  // Classes de tamanho
  const sizeClasses = {
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6'
  }
  
  const valueSizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl'
  }
  
  const titleSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  }

  return (
    <div 
      className={`
        card-theme bg-white border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200
        ${sizeClasses[size]}
        ${onClick ? 'cursor-pointer hover:border-gray-300' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {/* Header com título e ícone */}
      <div className="flex items-center justify-between mb-3">
        <h3 className={`font-medium text-gray-700 ${titleSizeClasses[size]}`}>
          {title}
        </h3>
        {icon && (
          <div className="text-gray-400 flex-shrink-0">
            {icon}
          </div>
        )}
      </div>
      
      {/* Valor principal */}
      <div className="mb-2">
        <div className={`font-bold text-gray-900 ${valueSizeClasses[size]}`}>
          {formatValue(value.current, value.format, value.prefix, value.suffix)}
        </div>
      </div>
      
      {/* Informações adicionais */}
      <div className="flex items-center justify-between text-xs">
        {/* Tendência */}
        {trend && (
          <div className={`flex items-center space-x-1 ${getTrendColor(trend.direction)}`}>
            <TrendIcon direction={trend.direction} />
            <span className="font-medium">
              {trend.value.toFixed(1)}%
            </span>
            {trend.label && (
              <span className="text-gray-500">
                {trend.label}
              </span>
            )}
          </div>
        )}
        
        {/* Meta (se disponível) */}
        {value.target && (
          <div className="text-gray-500">
            Meta: {formatValue(value.target, value.format, value.prefix, value.suffix)}
          </div>
        )}
      </div>
      
      {/* Barra de progresso para meta */}
      {value.target && (
        <div className="mt-3">
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div 
              className={`h-1.5 rounded-full transition-all duration-500 ${
                value.current >= value.target 
                  ? 'bg-green-500' 
                  : value.current >= value.target * 0.8 
                    ? 'bg-amber-500' 
                    : 'bg-red-500'
              }`}
              style={{ 
                width: `${Math.min((value.current / value.target) * 100, 100)}%` 
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default KPICard