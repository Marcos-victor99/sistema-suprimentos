/**
 * SolicitanteDashboard - Dashboard personalizado para Solicitantes
 * Focado em criação e acompanhamento de solicitações próprias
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

interface SolicitanteDashboardProps {
  className?: string
  onNavigate?: (path: string) => void
}

// Mock data - será substituído por dados reais da API
const mockKPIData = {
  totalRequests: { current: 23, previous: 18, format: 'number' as const },
  approvedRequests: { current: 19, previous: 15, format: 'number' as const },
  avgResponseTime: { current: 3.2, previous: 4.1, format: 'number' as const, suffix: ' dias' },
  totalValue: { current: 145600, previous: 98400, format: 'currency' as const }
}

const mockStatusDistribution: ChartDataPoint[] = [
  { name: 'Aprovadas', value: 19, color: '#10B981' },
  { name: 'Pendentes', value: 3, color: '#F59E0B' },
  { name: 'Em Análise', value: 1, color: '#3B82F6' },
  { name: 'Rejeitadas', value: 0, color: '#EF4444' }
]

const mockMonthlyRequests: ChartDataPoint[] = [
  { name: 'Jan', solicitacoes: 3, valor: 28000, aprovadas: 3 },
  { name: 'Fev', solicitacoes: 2, valor: 15600, aprovadas: 2 },
  { name: 'Mar', solicitacoes: 4, valor: 34800, aprovadas: 3 },
  { name: 'Abr', solicitacoes: 6, valor: 42300, aprovadas: 5 },
  { name: 'Mai', solicitacoes: 5, valor: 38900, aprovadas: 4 },
  { name: 'Jun', solicitacoes: 3, valor: 25000, aprovadas: 2 }
]

const mockActiveRequests: ListItem[] = [
  {
    id: 'SOL-2024-157',
    title: 'Notebooks para equipe de desenvolvimento',
    category: 'Tecnologia',
    value: 84500,
    status: 'Em Análise - Diretoria',
    createdDate: '08/01/2024',
    daysInProcess: 3,
    approver: 'João Diretor',
    priority: 'Alta',
    items: 8
  },
  {
    id: 'SOL-2024-158',
    title: 'Material de escritório - trimestre',
    category: 'Administrativo',
    value: 2840,
    status: 'Aguardando Cotação',
    createdDate: '10/01/2024',
    daysInProcess: 1,
    approver: 'Maria Gerente',
    priority: 'Baixa',
    items: 15
  },
  {
    id: 'SOL-2024-159',
    title: 'Software de análise de dados',
    category: 'Tecnologia',
    value: 12600,
    status: 'Cotação Ganhadora',
    createdDate: '05/01/2024',
    daysInProcess: 6,
    approver: 'Carlos Comprador',
    priority: 'Média',
    items: 2
  }
]

const mockDraftRequests: ListItem[] = [
  {
    id: 'DRAFT-001',
    title: 'Equipamentos de segurança EPI',
    category: 'Segurança',
    lastModified: '2 horas atrás',
    progress: 75,
    items: 12
  },
  {
    id: 'DRAFT-002',
    title: 'Móveis para nova sala',
    category: 'Infraestrutura',
    lastModified: '1 dia atrás',
    progress: 45,
    items: 8
  }
]

const mockRecentActivity: TimelineItem[] = [
  {
    id: '1',
    title: 'Solicitação aprovada pela Diretoria',
    description: 'SOL-2024-156 - Equipamentos de TI - R$ 42.800,00',
    timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45min atrás
    status: 'completed',
    user: { name: 'João Diretor' }
  },
  {
    id: '2',
    title: 'Nova cotação recebida',
    description: 'SOL-2024-159 - Software de análise - Proposta Fornecedor B',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2h atrás
    status: 'current',
    user: { name: 'Carlos Comprador' }
  },
  {
    id: '3',
    title: 'Solicitação criada',
    description: 'SOL-2024-158 - Material de escritório - 15 itens',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4h atrás
    status: 'completed',
    user: { name: 'Você' }
  },
  {
    id: '4',
    title: 'Rascunho salvo automaticamente',
    description: 'DRAFT-001 - Equipamentos de segurança EPI',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6h atrás
    status: 'pending',
    user: { name: 'Sistema' }
  }
]

export function SolicitanteDashboard({ className = '', onNavigate }: SolicitanteDashboardProps) {
  const [refreshing, setRefreshing] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  // Simular refresh de dados
  const handleRefresh = async () => {
    setRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setLastUpdate(new Date())
    setRefreshing(false)
  }

  // Quick actions específicas do solicitante
  const solicitanteQuickActions: QuickAction[] = [
    {
      id: 'new-request',
      label: 'Nova Solicitação',
      description: 'Criar nova solicitação de compra',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
      variant: 'primary',
      onClick: () => onNavigate?.('/solicitante/requests/new')
    },
    {
      id: 'continue-draft',
      label: 'Continuar Rascunho',
      description: 'Finalizar solicitações iniciadas',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      variant: 'secondary',
      badge: { count: mockDraftRequests.length, variant: 'warning' },
      onClick: () => onNavigate?.('/solicitante/drafts')
    },
    {
      id: 'track-requests',
      label: 'Acompanhar Status',
      description: 'Ver andamento das solicitações',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      variant: 'default',
      onClick: () => onNavigate?.('/solicitante/track')
    },
    {
      id: 'quick-request',
      label: 'Solicitação Rápida',
      description: 'Template para itens recorrentes',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      variant: 'success',
      onClick: () => onNavigate?.('/solicitante/quick-request')
    }
  ]

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Minhas Solicitações</h1>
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
          value={mockKPIData.totalRequests}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          }
          status="success"
          onClick={() => onNavigate?.('/solicitante/all')}
        />
        
        <KPICard
          title="Aprovadas"
          value={mockKPIData.approvedRequests}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          status="success"
        />
        
        <KPICard
          title="Tempo Médio Resposta"
          value={mockKPIData.avgResponseTime}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          status="success"
        />
        
        <KPICard
          title="Valor Total Solicitado"
          value={mockKPIData.totalValue}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          }
          status="success"
        />
      </div>

      {/* Grid de gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de status das solicitações */}
        <ChartWidget
          title="Status das Minhas Solicitações"
          subtitle="Distribuição atual por status"
          data={mockStatusDistribution}
          config={{ type: 'pie', dataKey: 'value', colors: ['#10B981', '#F59E0B', '#3B82F6', '#EF4444'] }}
          height={300}
          showLegend={true}
          refreshing={refreshing}
          onRefresh={handleRefresh}
        />
        
        {/* Gráfico de solicitações mensais */}
        <ChartWidget
          title="Solicitações por Mês"
          subtitle="Histórico de criação e aprovação"
          data={mockMonthlyRequests}
          config={[
            { type: 'bar', dataKey: 'solicitacoes', name: 'Criadas', color: '#3B82F6' },
            { type: 'line', dataKey: 'aprovadas', name: 'Aprovadas', color: '#10B981' }
          ]}
          height={300}
          showLegend={true}
        />
      </div>

      {/* Grid de listas e ações */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <QuickActionWidget
          title="Ações Rápidas"
          subtitle="Comandos frequentes para solicitações"
          actions={solicitanteQuickActions}
          layout="grid"
          columns={1}
          showDescriptions={false}
          size="md"
        />
        
        {/* Solicitações ativas */}
        <ListWidget
          title="Solicitações Ativas"
          subtitle={`${mockActiveRequests.length} em andamento`}
          data={mockActiveRequests}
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
                    {widgetUtils.formatCurrency(item.value)} • {item.items} itens
                  </div>
                </div>
              )
            },
            {
              key: 'status',
              label: 'Status',
              render: (value) => {
                const getStatusColor = (status: string) => {
                  if (status.includes('Aprovado') || status.includes('Ganhadora')) return 'bg-green-100 text-green-800'
                  if (status.includes('Aguardando') || status.includes('Análise')) return 'bg-amber-100 text-amber-800'
                  return 'bg-blue-100 text-blue-800'
                }
                
                return (
                  <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(value)}`}>
                    {value}
                  </span>
                )
              }
            }
          ]}
          compact={true}
          maxHeight="300px"
          showHeader={false}
          onRowClick={(request) => onNavigate?.(`/solicitante/requests/${request.id}`)}
        />
        
        {/* Rascunhos */}
        <ListWidget
          title="Rascunhos"
          subtitle={`${mockDraftRequests.length} solicitações iniciadas`}
          data={mockDraftRequests}
          columns={[
            {
              key: 'id',
              label: 'ID',
              width: 100,
              render: (value) => (
                <span className="font-mono text-sm text-gray-500">{value}</span>
              )
            },
            {
              key: 'title',
              label: 'Descrição',
              render: (value, item) => (
                <div>
                  <div className="text-sm font-medium">{value}</div>
                  <div className="text-xs text-gray-500">
                    {item.items} itens • {item.lastModified}
                  </div>
                </div>
              )
            },
            {
              key: 'progress',
              label: 'Progresso',
              width: 80,
              render: (value) => (
                <div className="flex items-center space-x-2">
                  <div className="w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-300"
                      style={{ width: `${value}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500">{value}%</span>
                </div>
              )
            }
          ]}
          compact={true}
          maxHeight="300px"
          showHeader={false}
          onRowClick={(draft) => onNavigate?.(`/solicitante/drafts/${draft.id}`)}
        />
      </div>

      {/* Timeline de atividades recentes */}
      <TimelineWidget
        title="Atividades Recentes"
        subtitle="Histórico das minhas solicitações e atualizações"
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

export default SolicitanteDashboard