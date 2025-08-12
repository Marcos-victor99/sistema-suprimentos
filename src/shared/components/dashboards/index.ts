/**
 * Dashboards - Sistema completo de dashboards personalizados por perfil
 * Exportações centralizadas para todas as dashboards do sistema
 */

// Dashboard Administrativo
export { default as AdminDashboard } from './AdminDashboard'
export type { AdminDashboardProps } from './AdminDashboard'

// Dashboard de Compras
export { default as CompradoresDashboard } from './CompradoresDashboard'
export type { CompradoresDashboardProps } from './CompradoresDashboard'

// Dashboard de Aprovação
export { default as AprovadorDashboard } from './AprovadorDashboard'
export type { AprovadorDashboardProps } from './AprovadorDashboard'

// Dashboard do Solicitante
export { default as SolicitanteDashboard } from './SolicitanteDashboard'
export type { SolicitanteDashboardProps } from './SolicitanteDashboard'

// Mapa de dashboards por perfil de usuário
export const DASHBOARD_MAP = {
  admin: 'AdminDashboard',
  comprador: 'CompradoresDashboard',
  aprovador: 'AprovadorDashboard',
  solicitante: 'SolicitanteDashboard'
} as const

// Tipo para perfis válidos
export type UserRole = keyof typeof DASHBOARD_MAP

// Função utilitária para obter dashboard por perfil
export function getDashboardByRole(role: UserRole) {
  const dashboards = {
    admin: AdminDashboard,
    comprador: CompradoresDashboard,
    aprovador: AprovadorDashboard,
    solicitante: SolicitanteDashboard
  }
  
  return dashboards[role]
}

// Metadados das dashboards
export const DASHBOARD_METADATA = {
  admin: {
    title: 'Dashboard Administrativo',
    description: 'Visão geral completa do sistema com métricas globais',
    icon: '⚙️',
    color: '#3B82F6'
  },
  comprador: {
    title: 'Dashboard de Compras',
    description: 'Gestão de pedidos, fornecedores e processos de compra',
    icon: '🛒',
    color: '#10B981'
  },
  aprovador: {
    title: 'Dashboard de Aprovações',
    description: 'Fluxo de aprovações e solicitações pendentes',
    icon: '✅',
    color: '#F59E0B'
  },
  solicitante: {
    title: 'Minhas Solicitações',
    description: 'Criação e acompanhamento de solicitações próprias',
    icon: '📝',
    color: '#8B5CF6'
  }
} as const