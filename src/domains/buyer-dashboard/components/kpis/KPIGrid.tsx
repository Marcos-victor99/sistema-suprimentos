/**
 * KPIGrid - Grid responsivo para KPIs do dashboard
 * Layout otimizado para diferentes tamanhos de tela
 */

import React from 'react'
import { KPICard, KPICardProps } from './KPICard'

export interface KPIGridProps {
  kpis: KPICardProps[]
  columns?: 1 | 2 | 3 | 4 | 5 | 6
  gap?: 'sm' | 'md' | 'lg'
  className?: string
}

export function KPIGrid({ 
  kpis, 
  columns = 4, 
  gap = 'md',
  className = '' 
}: KPIGridProps) {
  // Classes de grid baseadas no número de colunas
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
    6: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6'
  }
  
  // Classes de espaçamento
  const gapClasses = {
    sm: 'gap-3',
    md: 'gap-4',
    lg: 'gap-6'
  }

  if (kpis.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-400 text-sm">
          Nenhum KPI disponível
        </div>
      </div>
    )
  }

  return (
    <div className={`
      grid ${gridClasses[columns]} ${gapClasses[gap]}
      ${className}
    `}>
      {kpis.map((kpi, index) => (
        <KPICard
          key={kpi.title || index}
          {...kpi}
        />
      ))}
    </div>
  )
}

// KPIs pré-configurados comuns para dashboard de compras
export const commonBuyerKPIs: KPICardProps[] = [
  {
    title: 'Solicitações Pendentes',
    value: {
      current: 48,
      previous: 52,
      target: 40,
      format: 'number'
    },
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    status: 'success'
  },
  {
    title: 'Valor em Análise',
    value: {
      current: 245000,
      previous: 198000,
      format: 'currency'
    },
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
      </svg>
    ),
    status: 'neutral'
  },
  {
    title: 'Tempo Médio Aprovação',
    value: {
      current: 3.2,
      previous: 4.1,
      target: 2.5,
      format: 'days'
    },
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    status: 'success'
  },
  {
    title: 'Taxa de Aprovação',
    value: {
      current: 87.5,
      previous: 84.2,
      target: 90,
      format: 'percentage'
    },
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    status: 'warning'
  },
  {
    title: 'Pedidos Concluídos',
    value: {
      current: 156,
      previous: 142,
      format: 'number'
    },
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    status: 'success'
  },
  {
    title: 'Economia Gerada',
    value: {
      current: 89500,
      previous: 67200,
      format: 'currency'
    },
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    status: 'success'
  }
]

export default KPIGrid