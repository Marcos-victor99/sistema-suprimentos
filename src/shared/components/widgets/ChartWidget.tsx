/**
 * ChartWidget - Widget para exibição de gráficos
 * Suporta múltiplos tipos de gráficos usando Recharts
 */

import React from 'react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import WidgetShell, { WidgetShellProps } from './WidgetShell'

export interface ChartDataPoint {
  [key: string]: any
  name?: string
  value?: number
}

export interface ChartConfig {
  type: 'line' | 'area' | 'bar' | 'pie'
  dataKey: string
  name?: string
  color?: string
  colors?: string[] // Para gráficos de múltiplas séries ou pie
}

export interface ChartWidgetProps extends Omit<WidgetShellProps, 'children'> {
  data: ChartDataPoint[]
  config: ChartConfig | ChartConfig[]
  
  // Configurações específicas do gráfico
  xAxisKey?: string
  showGrid?: boolean
  showLegend?: boolean
  showTooltip?: boolean
  height?: number
  
  // Formatadores
  valueFormatter?: (value: any) => string
  labelFormatter?: (label: string) => string
  
  // Configurações de estilo
  colors?: string[]
  strokeWidth?: number
  fillOpacity?: number
}

// Cores padrão do sistema
const DEFAULT_COLORS = [
  '#3B82F6', // blue-500
  '#EF4444', // red-500
  '#10B981', // emerald-500
  '#F59E0B', // amber-500
  '#8B5CF6', // violet-500
  '#06B6D4', // cyan-500
  '#84CC16', // lime-500
  '#F97316', // orange-500
]

// Formatador padrão para valores monetários
const defaultValueFormatter = (value: any) => {
  if (typeof value === 'number') {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }
  return value
}

// Formatador padrão para labels
const defaultLabelFormatter = (label: string) => {
  return label
}

export function ChartWidget({
  data,
  config,
  xAxisKey = 'name',
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  height = 300,
  valueFormatter = defaultValueFormatter,
  labelFormatter = defaultLabelFormatter,
  colors = DEFAULT_COLORS,
  strokeWidth = 2,
  fillOpacity = 0.6,
  ...shellProps
}: ChartWidgetProps) {
  
  const configs = Array.isArray(config) ? config : [config]
  
  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 5, right: 30, left: 20, bottom: 5 }
    }

    switch (configs[0].type) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />}
            <XAxis dataKey={xAxisKey} tick={{ fontSize: 12 }} stroke="#6B7280" />
            <YAxis tick={{ fontSize: 12 }} stroke="#6B7280" />
            {showTooltip && (
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
                labelFormatter={labelFormatter}
                formatter={(value: any) => [valueFormatter(value), '']}
              />
            )}
            {showLegend && <Legend />}
            {configs.map((cfg, index) => (
              <Line
                key={cfg.dataKey}
                type="monotone"
                dataKey={cfg.dataKey}
                stroke={cfg.color || colors[index % colors.length]}
                strokeWidth={strokeWidth}
                name={cfg.name}
                dot={{ r: 4 }}
              />
            ))}
          </LineChart>
        )

      case 'area':
        return (
          <AreaChart {...commonProps}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />}
            <XAxis dataKey={xAxisKey} tick={{ fontSize: 12 }} stroke="#6B7280" />
            <YAxis tick={{ fontSize: 12 }} stroke="#6B7280" />
            {showTooltip && (
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
                labelFormatter={labelFormatter}
                formatter={(value: any) => [valueFormatter(value), '']}
              />
            )}
            {showLegend && <Legend />}
            {configs.map((cfg, index) => (
              <Area
                key={cfg.dataKey}
                type="monotone"
                dataKey={cfg.dataKey}
                stroke={cfg.color || colors[index % colors.length]}
                fill={cfg.color || colors[index % colors.length]}
                fillOpacity={fillOpacity}
                name={cfg.name}
              />
            ))}
          </AreaChart>
        )

      case 'bar':
        return (
          <BarChart {...commonProps}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />}
            <XAxis dataKey={xAxisKey} tick={{ fontSize: 12 }} stroke="#6B7280" />
            <YAxis tick={{ fontSize: 12 }} stroke="#6B7280" />
            {showTooltip && (
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
                labelFormatter={labelFormatter}
                formatter={(value: any) => [valueFormatter(value), '']}
              />
            )}
            {showLegend && <Legend />}
            {configs.map((cfg, index) => (
              <Bar
                key={cfg.dataKey}
                dataKey={cfg.dataKey}
                fill={cfg.color || colors[index % colors.length]}
                name={cfg.name}
                radius={[2, 2, 0, 0]}
              />
            ))}
          </BarChart>
        )

      case 'pie':
        const pieColors = configs[0].colors || colors
        return (
          <PieChart {...commonProps} style={{ width: '100%', height: '100%' }}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={0}
              outerRadius={80}
              paddingAngle={2}
              dataKey={configs[0].dataKey}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={pieColors[index % pieColors.length]} 
                />
              ))}
            </Pie>
            {showTooltip && (
              <Tooltip
                formatter={(value: any) => [valueFormatter(value), '']}
              />
            )}
            {showLegend && <Legend />}
          </PieChart>
        )

      default:
        return (
          <div className="flex items-center justify-center h-full text-gray-500">
            Tipo de gráfico não suportado
          </div>
        )
    }
  }

  // Ações específicas do gráfico
  const chartActions = [
    {
      id: 'export',
      label: 'Exportar',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      onClick: () => {
        // Implementar exportação (PNG, PDF, etc)
        console.log('Exportar gráfico')
      }
    }
  ]

  return (
    <WidgetShell
      {...shellProps}
      actions={[...chartActions, ...(shellProps.actions || [])]}
    >
      <div style={{ height: `${height}px` }}>
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </WidgetShell>
  )
}

export default ChartWidget