/**
 * Buyer Dashboard Components - Exports
 * Componentes de alta densidade para dashboard corporativo
 */

// Layout components
export { BuyerDashboardLayout } from './layout/BuyerDashboardLayout'

// KPI components
export { KPICard } from './kpis/KPICard'
export { KPIGrid, commonBuyerKPIs } from './kpis/KPIGrid'

// Table components  
export { DataTable } from './tables/DataTable'

// Filter components
export { FilterPanel, solicitationFilterFields } from './filters/FilterPanel'

// Card components
export { 
  DashboardCard, 
  RecentSolicitationsCard, 
  QuickActionsCard 
} from './cards/DashboardCard'

// Types exports
export type { KPIValue, KPICardProps } from './kpis/KPICard'
export type { KPIGridProps } from './kpis/KPIGrid'
export type { 
  TableColumn, 
  TableAction, 
  DataTableProps 
} from './tables/DataTable'
export type { 
  FilterField, 
  FilterValues, 
  FilterPanelProps 
} from './filters/FilterPanel'
export type { 
  DashboardCardProps, 
  RecentSolicitationsCardProps, 
  QuickActionsCardProps 
} from './cards/DashboardCard'