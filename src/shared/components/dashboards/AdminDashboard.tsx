/**
 * AdminDashboard - Dashboard personalizado para Administradores
 * Visão geral completa do sistema com métricas globais e controles administrativos
 */

import React, { useState, useEffect } from 'react'
import { 
  KPICard,
  ChartWidget, 
  ListWidget, 
  TimelineWidget, 
  QuickActionWidget,
  widgetUtils,
  CHART_PRESETS,
  QUICK_ACTION_PRESETS
} from '@/shared/components/widgets'
import type { ChartDataPoint, TimelineItem, ListItem, QuickAction } from '@/shared/components/widgets'

interface AdminDashboardProps {
  className?: string
  onNavigate?: (path: string) => void
}

// Mock data - será substituído por dados reais da API
const mockKPIData = {
  totalSolicitations: { current: 1247, previous: 1180, format: 'number' as const },
  totalValue: { current: 2350000, previous: 2180000, format: 'currency' as const },
  systemEfficiency: { current: 87.5, previous: 84.2, format: 'percentage' as const, target: 90 },
  activeUsers: { current: 156, previous: 148, format: 'number' as const }
}

const mockChartData: ChartDataPoint[] = [
  { name: 'Jan', solicitacoes: 120, valor: 280000, aprovadas: 95 },
  { name: 'Fev', solicitacoes: 135, valor: 320000, aprovadas: 108 },
  { name: 'Mar', solicitacoes: 150, valor: 380000, aprovadas: 125 },
  { name: 'Abr', solicitacoes: 142, valor: 360000, aprovadas: 118 },
  { name: 'Mai', solicitacoes: 168, valor: 420000, aprovadas: 142 },
  { name: 'Jun', solicitacoes: 175, valor: 450000, aprovadas: 156 }
]

const mockDepartmentData: ChartDataPoint[] = [
  { name: 'TI', value: 35, total: 420000 },
  { name: 'Compras', value: 28, total: 380000 },
  { name: 'Administrativo', value: 20, total: 290000 },
  { name: 'Operações', value: 17, total: 210000 }
]

const mockRecentActivity: TimelineItem[] = [
  {
    id: '1',
    title: 'Sistema atualizado para v2.1.3',
    description: 'Correções de segurança e melhorias de performance',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2h atrás
    status: 'completed',
    user: { name: 'Admin Sistema' }
  },
  {
    id: '2', 
    title: 'Novo usuário cadastrado',
    description: 'Maria Silva - Departamento de Compras',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4h atrás
    status: 'completed',
    user: { name: 'João Admin' }
  },
  {
    id: '3',
    title: 'Backup automático concluído',
    description: 'Backup semanal realizado com sucesso',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8h atrás
    status: 'completed'
  },
  {
    id: '4',
    title: 'Alerta: Limite de usuários atingido',
    description: 'Considere upgrade do plano para mais usuários',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1d atrás
    status: 'warning',
    user: { name: 'Sistema' }
  }
]

const mockSystemAlerts: ListItem[] = [
  {
    id: '1',
    type: 'warning',
    message: 'Espaço em disco baixo (85% usado)',
    severity: 'Média',
    timestamp: new Date(Date.now() - 30 * 60 * 1000) // 30min atrás
  },
  {
    id: '2', 
    type: 'info',
    message: 'Atualização disponível: v2.1.4',
    severity: 'Baixa',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2h atrás
  },
  {
    id: '3',
    type: 'success',
    message: 'Integração com sistema financeiro sincronizada',
    severity: 'Baixa',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6h atrás
  }
]

const mockTopUsers: ListItem[] = [
  {
    id: '1',
    name: 'Carlos Silva',
    department: 'TI',
    requests: 23,
    approvalRate: 95.2,
    lastActivity: '2 horas atrás'
  },
  {
    id: '2',
    name: 'Ana Santos',
    department: 'Compras',
    requests: 19,
    approvalRate: 89.1,
    lastActivity: '4 horas atrás'
  },
  {
    id: '3',
    name: 'João Costa',
    department: 'Administrativo',
    requests: 15,
    approvalRate: 93.8,
    lastActivity: '1 dia atrás'
  }
]

export function AdminDashboard({ className = '', onNavigate }: AdminDashboardProps) {
  const [refreshing, setRefreshing] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  // Simular refresh de dados
  const handleRefresh = async () => {
    setRefreshing(true)
    // Simular delay da API
    await new Promise(resolve => setTimeout(resolve, 1500))
    setLastUpdate(new Date())
    setRefreshing(false)
  }

  // Quick actions específicas do admin
  const adminQuickActions: QuickAction[] = [
    {
      id: 'system-config',
      label: 'Configurações do Sistema',
      description: 'Configurar parâmetros globais',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      variant: 'primary',
      onClick: () => onNavigate?.('/admin/settings')
    },
    {
      id: 'user-management',
      label: 'Gerenciar Usuários',
      description: 'Criar, editar e desativar usuários',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      ),
      variant: 'secondary',
      badge: { count: 3, variant: 'warning', pulse: true },
      onClick: () => onNavigate?.('/admin/users')
    },
    {
      id: 'reports',
      label: 'Relatórios Executivos',
      description: 'Gerar relatórios detalhados',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      variant: 'default',
      onClick: () => onNavigate?.('/admin/reports')
    },
    {
      id: 'backup',
      label: 'Backup do Sistema',
      description: 'Executar backup manual',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
        </svg>
      ),
      variant: 'warning',
      onClick: () => console.log('Executar backup')
    }
  ]

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header com informações de atualização */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Administrativo</h1>
          <p className="text-sm text-gray-600">
            Última atualização: {lastUpdate.toLocaleTimeString('pt-BR')}
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center space-x-2"
        >
          <svg 
            className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>{refreshing ? 'Atualizando...' : 'Atualizar'}</span>
        </button>
      </div>

      {/* Grid principal de KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total de Solicitações"
          value={mockKPIData.totalSolicitations}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          }
          status="success"
          onClick={() => onNavigate?.('/admin/solicitations')}
        />
        
        <KPICard
          title="Valor Total"
          value={mockKPIData.totalValue}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          }
          status="success"
          onClick={() => onNavigate?.('/admin/financial')}
        />
        
        <KPICard
          title="Eficiência do Sistema"
          value={mockKPIData.systemEfficiency}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
          status="warning"
        />
        
        <KPICard
          title="Usuários Ativos"
          value={mockKPIData.activeUsers}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
          }
          status="success"
          onClick={() => onNavigate?.('/admin/users')}
        />
      </div>

      {/* Grid de gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de tendências */}
        <ChartWidget
          title="Tendências Mensais"
          subtitle="Solicitações e aprovações por mês"
          data={mockChartData}
          config={[
            { type: 'line', dataKey: 'solicitacoes', name: 'Solicitações', color: '#3B82F6' },
            { type: 'line', dataKey: 'aprovadas', name: 'Aprovadas', color: '#10B981' }
          ]}
          height={300}
          refreshing={refreshing}
          onRefresh={handleRefresh}
        />
        
        {/* Gráfico por departamento */}
        <ChartWidget
          title="Solicitações por Departamento"
          subtitle="Distribuição por área"
          data={mockDepartmentData}
          config={{ type: 'pie', dataKey: 'value', colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'] }}
          height={300}
          showLegend={true}
        />
      </div>

      {/* Grid de listas e ações */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <QuickActionWidget
          title="Ações Administrativas"
          subtitle="Comandos rápidos do sistema"
          actions={adminQuickActions}
          layout="grid"
          columns={1}
          showDescriptions={false}
          size="md"
        />
        
        {/* Alertas do sistema */}
        <ListWidget
          title="Alertas do Sistema"
          subtitle={`${mockSystemAlerts.length} alertas ativos`}
          data={mockSystemAlerts}
          columns={[
            {
              key: 'type',
              label: 'Tipo',
              width: 60,
              render: (value) => (
                <div className={`w-3 h-3 rounded-full ${
                  value === 'warning' ? 'bg-amber-500' : 
                  value === 'info' ? 'bg-blue-500' : 'bg-green-500'
                }`} />
              )
            },
            {
              key: 'message',
              label: 'Mensagem',
              render: (value, item) => (
                <div>
                  <div className="text-sm font-medium">{value}</div>
                  <div className="text-xs text-gray-500">
                    Severidade: {item.severity}
                  </div>
                </div>
              )
            }
          ]}
          compact={true}
          maxHeight="300px"
          showHeader={false}
          onRowClick={(item) => console.log('Ver alerta:', item)}
        />
        
        {/* Usuários mais ativos */}
        <ListWidget
          title="Top Usuários"
          subtitle="Usuários mais ativos do sistema"
          data={mockTopUsers}
          columns={[
            {
              key: 'name',
              label: 'Nome',
              render: (value, item) => (
                <div>
                  <div className="text-sm font-medium">{value}</div>
                  <div className="text-xs text-gray-500">{item.department}</div>
                </div>
              )
            },
            {
              key: 'requests',
              label: 'Req.',
              width: 50,
              align: 'center'
            },
            {
              key: 'approvalRate',
              label: 'Taxa',
              width: 60,
              render: (value) => `${value}%`,
              align: 'right'
            }
          ]}
          compact={true}
          maxHeight="300px"
          showHeader={false}
          onRowClick={(user) => onNavigate?.(`/admin/users/${user.id}`)}
        />
      </div>

      {/* Timeline de atividades recentes */}
      <TimelineWidget
        title="Atividades Recentes do Sistema"
        subtitle="Últimas ações administrativas"
        items={mockRecentActivity}
        variant="detailed"
        showUsers={true}
        showTimestamps={true}
        timestampFormat="both"
        maxHeight="400px"
        onItemClick={(item) => console.log('Ver detalhes:', item)}
        size="lg"
      />
    </div>
  )
}

export default AdminDashboard