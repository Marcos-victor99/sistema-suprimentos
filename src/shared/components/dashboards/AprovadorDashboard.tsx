/**
 * AprovadorDashboard - Dashboard personalizado para Aprovadores
 * Focado em fluxo de aprovações, solicitações pendentes e métricas de aprovação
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

interface AprovadorDashboardProps {
  className?: string
  onNavigate?: (path: string) => void
}

// Mock data - será substituído por dados reais da API
const mockKPIData = {
  pendingApprovals: { current: 28, previous: 35, format: 'number' as const },
  avgApprovalTime: { current: 2.4, previous: 3.1, format: 'number' as const, suffix: ' horas' },
  approvalRate: { current: 94.2, previous: 91.8, format: 'percentage' as const },
  highValuePending: { current: 1250000, previous: 980000, format: 'currency' as const }
}

const mockApprovalTrendData: ChartDataPoint[] = [
  { name: 'Jan', aprovadas: 145, rejeitadas: 12, pendentes: 8 },
  { name: 'Fev', aprovadas: 162, rejeitadas: 15, pendentes: 12 },
  { name: 'Mar', aprovadas: 178, rejeitadas: 9, pendentes: 15 },
  { name: 'Abr', aprovadas: 156, rejeitadas: 18, pendentes: 11 },
  { name: 'Mai', aprovadas: 189, rejeitadas: 14, pendentes: 18 },
  { name: 'Jun', aprovadas: 192, rejeitadas: 11, pendentes: 28 }
]

const mockValueDistribution: ChartDataPoint[] = [
  { name: 'Até R$ 10k', value: 45, color: '#10B981' },
  { name: 'R$ 10k - 50k', value: 28, color: '#3B82F6' },
  { name: 'R$ 50k - 100k', value: 15, color: '#F59E0B' },
  { name: 'Acima R$ 100k', value: 12, color: '#EF4444' }
]

const mockPendingApprovals: ListItem[] = [
  {
    id: 'SOL-2024-157',
    title: 'Equipamentos de TI - Notebooks',
    requester: 'Carlos Silva',
    department: 'Tecnologia',
    value: 125400,
    priority: 'Alta',
    daysWaiting: 2,
    approvalLevel: 'Diretoria',
    items: 12
  },
  {
    id: 'SOL-2024-158',
    title: 'Material de Escritório',
    requester: 'Ana Santos',
    department: 'Administrativo',
    value: 8750,
    priority: 'Média',
    daysWaiting: 1,
    approvalLevel: 'Gerência',
    items: 25
  },
  {
    id: 'SOL-2024-159',
    title: 'Peças para Manutenção',
    requester: 'João Costa',
    department: 'Operações',
    value: 45600,
    priority: 'Urgente',
    daysWaiting: 5,
    approvalLevel: 'Diretoria',
    items: 8
  },
  {
    id: 'SOL-2024-160',
    title: 'Software de Gestão',
    requester: 'Maria Oliveira',
    department: 'Tecnologia',
    value: 87300,
    priority: 'Alta',
    daysWaiting: 3,
    approvalLevel: 'Diretoria',
    items: 3
  }
]

const mockRecentDecisions: ListItem[] = [
  {
    id: 'SOL-2024-154',
    title: 'Móveis para Escritório',
    requester: 'Pedro Lima',
    value: 28900,
    decision: 'Aprovada',
    timestamp: '2 horas atrás',
    comments: 'Aprovado conforme orçamento disponível'
  },
  {
    id: 'SOL-2024-153',
    title: 'Equipamentos de Segurança',
    requester: 'Lucia Moreira',
    value: 15600,
    decision: 'Aprovada',
    timestamp: '4 horas atrás',
    comments: 'Aprovação automática - valor dentro do limite'
  },
  {
    id: 'SOL-2024-152',
    title: 'Consultoria Externa',
    requester: 'Rafael Santos',
    value: 156000,
    decision: 'Rejeitada',
    timestamp: '1 dia atrás',
    comments: 'Solicitação de mais informações sobre ROI'
  }
]

const mockRecentActivity: TimelineItem[] = [
  {
    id: '1',
    title: 'Aprovação em lote realizada',
    description: '8 solicitações aprovadas simultaneamente',
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30min atrás
    status: 'completed',
    user: { name: 'João Aprovador' }
  },
  {
    id: '2',
    title: 'Solicitação de alto valor rejeitada',
    description: 'SOL-2024-152 - R$ 156.000,00 - Mais informações necessárias',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2h atrás
    status: 'cancelled',
    user: { name: 'João Aprovador' }
  },
  {
    id: '3',
    title: 'Delegação de aprovação',
    description: 'Aprovações < R$ 25k delegadas para Gerência',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4h atrás
    status: 'completed',
    user: { name: 'João Aprovador' }
  },
  {
    id: '4',
    title: 'Alerta: SLA próximo do vencimento',
    description: 'SOL-2024-159 - 5 dias aguardando aprovação',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6h atrás
    status: 'warning',
    user: { name: 'Sistema' }
  }
]

export function AprovadorDashboard({ className = '', onNavigate }: AprovadorDashboardProps) {
  const [refreshing, setRefreshing] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  // Simular refresh de dados
  const handleRefresh = async () => {
    setRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setLastUpdate(new Date())
    setRefreshing(false)
  }

  // Quick actions específicas do aprovador
  const aprovadorQuickActions: QuickAction[] = [
    {
      id: 'batch-approve',
      label: 'Aprovação em Lote',
      description: 'Aprovar múltiplas solicitações',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      variant: 'success',
      badge: { count: 12, variant: 'success' },
      onClick: () => onNavigate?.('/aprovador/batch-approval')
    },
    {
      id: 'high-value-review',
      label: 'Revisar Alto Valor',
      description: 'Solicitações acima de R$ 50k',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      ),
      variant: 'warning',
      badge: { count: 5, variant: 'warning', pulse: true },
      onClick: () => onNavigate?.('/aprovador/high-value')
    },
    {
      id: 'delegation-rules',
      label: 'Regras de Delegação',
      description: 'Configurar aprovações automáticas',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      variant: 'secondary',
      onClick: () => onNavigate?.('/aprovador/delegation')
    },
    {
      id: 'approval-reports',
      label: 'Relatório de Aprovações',
      description: 'Análise detalhada de decisões',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      variant: 'default',
      onClick: () => onNavigate?.('/aprovador/reports')
    }
  ]

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard - Aprovações</h1>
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
          title="Aprovações Pendentes"
          value={mockKPIData.pendingApprovals}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          status="warning"
          onClick={() => onNavigate?.('/aprovador/pending')}
        />
        
        <KPICard
          title="Tempo Médio Aprovação"
          value={mockKPIData.avgApprovalTime}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          }
          status="success"
        />
        
        <KPICard
          title="Taxa de Aprovação"
          value={mockKPIData.approvalRate}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          status="success"
        />
        
        <KPICard
          title="Alto Valor Pendente"
          value={mockKPIData.highValuePending}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          status="danger"
          onClick={() => onNavigate?.('/aprovador/high-value')}
        />
      </div>

      {/* Grid de gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de tendência de aprovações */}
        <ChartWidget
          title="Tendência de Aprovações"
          subtitle="Aprovadas, rejeitadas e pendentes por mês"
          data={mockApprovalTrendData}
          config={[
            { type: 'bar', dataKey: 'aprovadas', name: 'Aprovadas', color: '#10B981' },
            { type: 'bar', dataKey: 'rejeitadas', name: 'Rejeitadas', color: '#EF4444' },
            { type: 'line', dataKey: 'pendentes', name: 'Pendentes', color: '#F59E0B' }
          ]}
          height={300}
          showLegend={true}
          refreshing={refreshing}
          onRefresh={handleRefresh}
        />
        
        {/* Gráfico de distribuição por valor */}
        <ChartWidget
          title="Distribuição por Valor"
          subtitle="Solicitações por faixa de valor"
          data={mockValueDistribution}
          config={{ type: 'pie', dataKey: 'value', colors: ['#10B981', '#3B82F6', '#F59E0B', '#EF4444'] }}
          height={300}
          showLegend={true}
        />
      </div>

      {/* Grid de listas e ações */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <QuickActionWidget
          title="Ações de Aprovação"
          subtitle="Comandos rápidos para aprovadores"
          actions={aprovadorQuickActions}
          layout="grid"
          columns={1}
          showDescriptions={false}
          size="md"
        />
        
        {/* Aprovações pendentes */}
        <ListWidget
          title="Fila de Aprovação"
          subtitle={`${mockPendingApprovals.length} solicitações aguardando`}
          data={mockPendingApprovals}
          columns={[
            {
              key: 'id',
              label: 'Solicitação',
              width: 100,
              render: (value) => (
                <span className="font-mono text-sm">{value}</span>
              )
            },
            {
              key: 'title',
              label: 'Descrição',
              render: (value, item) => (
                <div>
                  <div className="text-sm font-medium">{value}</div>
                  <div className="text-xs text-gray-500">
                    {item.requester} • {item.department}
                  </div>
                </div>
              )
            },
            {
              key: 'value',
              label: 'Valor',
              width: 90,
              render: (value) => (
                <div className="text-right">
                  <div className="text-sm font-medium">
                    {widgetUtils.formatCurrency(value)}
                  </div>
                </div>
              ),
              align: 'right'
            },
            {
              key: 'daysWaiting',
              label: 'Dias',
              width: 50,
              render: (value) => (
                <span className={`px-2 py-1 text-xs rounded-full ${
                  value >= 5 ? 'bg-red-100 text-red-800' :
                  value >= 3 ? 'bg-amber-100 text-amber-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {value}d
                </span>
              ),
              align: 'center'
            }
          ]}
          compact={true}
          maxHeight="300px"
          showHeader={false}
          onRowClick={(item) => onNavigate?.(`/aprovador/review/${item.id}`)}
        />
        
        {/* Decisões recentes */}
        <ListWidget
          title="Decisões Recentes"
          subtitle="Últimas aprovações e rejeições"
          data={mockRecentDecisions}
          columns={[
            {
              key: 'id',
              label: 'ID',
              width: 100,
              render: (value) => (
                <span className="font-mono text-sm">{value}</span>
              )
            },
            {
              key: 'title',
              label: 'Descrição',
              render: (value, item) => (
                <div>
                  <div className="text-sm font-medium">{value}</div>
                  <div className="text-xs text-gray-500">
                    {item.requester} • {widgetUtils.formatCurrency(item.value)}
                  </div>
                </div>
              )
            },
            {
              key: 'decision',
              label: 'Decisão',
              width: 80,
              render: (value) => (
                <span className={`px-2 py-1 text-xs rounded-full ${
                  value === 'Aprovada' ? 'bg-green-100 text-green-800' :
                  value === 'Rejeitada' ? 'bg-red-100 text-red-800' :
                  'bg-amber-100 text-amber-800'
                }`}>
                  {value}
                </span>
              )
            }
          ]}
          compact={true}
          maxHeight="300px"
          showHeader={false}
          onRowClick={(decision) => onNavigate?.(`/aprovador/decisions/${decision.id}`)}
        />
      </div>

      {/* Timeline de atividades recentes */}
      <TimelineWidget
        title="Atividades de Aprovação"
        subtitle="Histórico recente de decisões e ações"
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

export default AprovadorDashboard