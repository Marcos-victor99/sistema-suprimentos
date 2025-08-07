/**
 * Widget System - Componentes especializados para dashboards
 * Sistema completo de widgets reutilizáveis
 */

// Widgets base
export { default as WidgetShell } from './WidgetShell'
export type { WidgetShellProps, WidgetAction } from './WidgetShell'

// Chart widgets
export { default as ChartWidget } from './ChartWidget'
export type { 
  ChartWidgetProps, 
  ChartDataPoint, 
  ChartConfig 
} from './ChartWidget'

// List widgets  
export { default as ListWidget } from './ListWidget'
export type { 
  ListWidgetProps, 
  ListItem, 
  ListColumn 
} from './ListWidget'

// Timeline widgets
export { default as TimelineWidget } from './TimelineWidget'
export type { 
  TimelineWidgetProps, 
  TimelineItem 
} from './TimelineWidget'

// Quick action widgets
export { default as QuickActionWidget } from './QuickActionWidget'
export type { 
  QuickActionWidgetProps, 
  QuickAction 
} from './QuickActionWidget'

// Re-export KPI components from existing location
export { default as KPICard } from '@/domains/buyer-dashboard/components/kpis/KPICard'
export type { 
  KPICardProps, 
  KPIValue 
} from '@/domains/buyer-dashboard/components/kpis/KPICard'

// Widget presets para diferentes tipos de dados
export const CHART_PRESETS = {
  // Preset para gráficos de faturamento
  revenue: {
    type: 'area' as const,
    colors: ['#3B82F6', '#10B981'],
    showGrid: true,
    showLegend: true,
  },
  
  // Preset para status de pedidos
  orderStatus: {
    type: 'pie' as const,
    colors: ['#10B981', '#F59E0B', '#EF4444', '#6B7280'],
    showLegend: true,
  },
  
  // Preset para tendências temporais
  trends: {
    type: 'line' as const,
    colors: ['#8B5CF6', '#06B6D4'],
    showGrid: true,
    strokeWidth: 3,
  }
} as const

// Quick Actions presets por perfil de usuário
export const QUICK_ACTION_PRESETS = {
  admin: [
    {
      id: 'system-config',
      label: 'Configurações do Sistema',
      icon: '⚙️',
      variant: 'primary' as const
    },
    {
      id: 'user-management',
      label: 'Gerenciar Usuários',
      icon: '👥',
      variant: 'secondary' as const
    },
    {
      id: 'reports',
      label: 'Relatórios Executivos',
      icon: '📊',
      variant: 'default' as const
    }
  ],
  
  comprador: [
    {
      id: 'new-order',
      label: 'Nova Cotação',
      icon: '📝',
      variant: 'primary' as const
    },
    {
      id: 'approve-invoices',
      label: 'Aprovar Faturas',
      icon: '✅',
      variant: 'success' as const
    },
    {
      id: 'supplier-contact',
      label: 'Contatar Fornecedor',
      icon: '📞',
      variant: 'secondary' as const
    }
  ],
  
  aprovador: [
    {
      id: 'approve-batch',
      label: 'Aprovar em Lote',
      icon: '✅',
      variant: 'success' as const
    },
    {
      id: 'review-high-value',
      label: 'Revisar Alto Valor',
      icon: '💰',
      variant: 'warning' as const
    },
    {
      id: 'request-info',
      label: 'Solicitar Informações',
      icon: '❓',
      variant: 'secondary' as const
    }
  ],
  
  solicitante: [
    {
      id: 'new-request',
      label: 'Nova Solicitação',
      icon: '➕',
      variant: 'primary' as const
    },
    {
      id: 'track-requests',
      label: 'Acompanhar Status',
      icon: '📋',
      variant: 'secondary' as const
    },
    {
      id: 'edit-draft',
      label: 'Editar Rascunho',
      icon: '✏️',
      variant: 'default' as const
    }
  ]
} as const

// Utility functions para widgets
export const widgetUtils = {
  /**
   * Formata valores monetários para exibição
   */
  formatCurrency: (value: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  },

  /**
   * Formata percentuais para exibição
   */
  formatPercentage: (value: number, decimals: number = 1): string => {
    return `${value.toFixed(decimals)}%`
  },

  /**
   * Calcula tendência entre dois valores
   */
  calculateTrend: (current: number, previous: number): { 
    direction: 'up' | 'down' | 'stable';
    value: number;
    isPositive: boolean;
  } => {
    if (previous === 0) return { direction: 'stable', value: 0, isPositive: true }
    
    const change = ((current - previous) / previous) * 100
    
    if (Math.abs(change) < 1) {
      return { direction: 'stable', value: 0, isPositive: true }
    }
    
    return {
      direction: change > 0 ? 'up' : 'down',
      value: Math.abs(change),
      isPositive: change > 0
    }
  },

  /**
   * Gera cores aleatórias para gráficos
   */
  generateColors: (count: number): string[] => {
    const colors = [
      '#3B82F6', '#EF4444', '#10B981', '#F59E0B',
      '#8B5CF6', '#06B6D4', '#84CC16', '#F97316',
      '#EC4899', '#6366F1', '#14B8A6', '#F97316'
    ]
    
    if (count <= colors.length) {
      return colors.slice(0, count)
    }
    
    // Se precisar de mais cores, gerar automaticamente
    const extraColors = []
    for (let i = colors.length; i < count; i++) {
      const hue = (i * 137.508) % 360 // Golden angle approximation
      extraColors.push(`hsl(${hue}, 70%, 50%)`)
    }
    
    return [...colors, ...extraColors]
  },

  /**
   * Converte dados para formato de timeline
   */
  formatTimelineData: (data: any[], config: {
    titleField: string;
    timestampField: string;
    statusField?: string;
    descriptionField?: string;
  }): TimelineItem[] => {
    return data.map((item, index) => ({
      id: item.id || index,
      title: item[config.titleField],
      description: config.descriptionField ? item[config.descriptionField] : undefined,
      timestamp: item[config.timestampField],
      status: config.statusField ? item[config.statusField] : 'completed'
    }))
  }
}

// Types utilitários
export type WidgetType = 
  | 'kpi' 
  | 'chart' 
  | 'list' 
  | 'timeline' 
  | 'quickAction'

export interface WidgetConfig {
  id: string
  type: WidgetType
  title: string
  size: 'sm' | 'md' | 'lg' | 'xl'
  position: { x: number; y: number }
  props: Record<string, any>
}

export interface DashboardLayout {
  id: string
  name: string
  widgets: WidgetConfig[]
  columns: number
  gap: 'sm' | 'md' | 'lg'
}

// Re-export all widget components for convenience
export * from './WidgetShell'
export * from './ChartWidget' 
export * from './ListWidget'
export * from './TimelineWidget'
export * from './QuickActionWidget'