/**
 * CompradoresDashboard - Dashboard personalizado para Compradores
 * Focado em gestão de pedidos, fornecedores e processos de compra
 */

import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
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

interface CompradoresDashboardProps {
  className?: string
  onNavigate?: (path: string) => void
}

// Mock data - será substituído por dados reais da API
const mockKPIData = {
  pendingOrders: { current: 42, previous: 38, format: 'number' as const },
  monthlyBudget: { current: 850000, previous: 920000, format: 'currency' as const },
  supplierPerformance: { current: 92.3, previous: 88.7, format: 'percentage' as const },
  avgDeliveryTime: { current: 5.2, previous: 6.1, format: 'number' as const, suffix: ' dias' }
}

const mockOrderStatusData: ChartDataPoint[] = [
  { name: 'Pendente', value: 15, color: '#F59E0B' },
  { name: 'Aprovado', value: 28, color: '#10B981' },
  { name: 'Em Andamento', value: 12, color: '#3B82F6' },
  { name: 'Entregue', value: 35, color: '#6B7280' }
]

const mockSupplierData: ChartDataPoint[] = [
  { name: 'Jan', fornecedor_a: 120000, fornecedor_b: 95000, fornecedor_c: 78000 },
  { name: 'Fev', fornecedor_a: 135000, fornecedor_b: 88000, fornecedor_c: 82000 },
  { name: 'Mar', fornecedor_a: 142000, fornecedor_b: 102000, fornecedor_c: 87000 },
  { name: 'Abr', fornecedor_a: 128000, fornecedor_b: 96000, fornecedor_c: 91000 },
  { name: 'Mai', fornecedor_a: 156000, fornecedor_b: 108000, fornecedor_c: 78000 },
  { name: 'Jun', fornecedor_a: 148000, fornecedor_b: 115000, fornecedor_c: 85000 }
]

const mockPendingOrders: ListItem[] = [
  {
    id: 'OC-2024-001',
    supplier: 'TechSupplies Ltda',
    value: 45600,
    items: 12,
    priority: 'Alta',
    dueDate: '15/01/2024',
    status: 'Aguardando Aprovação'
  },
  {
    id: 'OC-2024-002', 
    supplier: 'Office Solutions',
    value: 28300,
    items: 8,
    priority: 'Média',
    dueDate: '18/01/2024',
    status: 'Cotação'
  },
  {
    id: 'OC-2024-003',
    supplier: 'Industrial Parts',
    value: 67800,
    items: 5,
    priority: 'Urgente',
    dueDate: '12/01/2024',
    status: 'Pendente NF'
  }
]

const mockSupplierPerformance: ListItem[] = [
  {
    id: '1',
    name: 'TechSupplies Ltda',
    rating: 4.8,
    onTimeDelivery: 96.2,
    totalOrders: 23,
    avgValue: 42500,
    lastOrder: '3 dias atrás'
  },
  {
    id: '2',
    name: 'Office Solutions',
    rating: 4.5,
    onTimeDelivery: 89.4,
    totalOrders: 18,
    avgValue: 28900,
    lastOrder: '1 semana atrás'
  },
  {
    id: '3',
    name: 'Industrial Parts',
    rating: 4.2,
    onTimeDelivery: 91.8,
    totalOrders: 15,
    avgValue: 55200,
    lastOrder: '2 dias atrás'
  }
]

const mockRecentActivity: TimelineItem[] = [
  {
    id: '1',
    title: 'Pedido OC-2024-001 aprovado',
    description: 'TechSupplies Ltda - R$ 45.600,00',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1h atrás
    status: 'completed',
    user: { name: 'Carlos Comprador' }
  },
  {
    id: '2',
    title: 'Cotação recebida',
    description: 'Office Solutions - 8 itens cotados',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3h atrás
    status: 'completed',
    user: { name: 'Ana Fornecedor' }
  },
  {
    id: '3',
    title: 'Solicitação convertida em pedido',
    description: 'SOL-2024-089 → OC-2024-003',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5h atrás
    status: 'completed',
    user: { name: 'Carlos Comprador' }
  },
  {
    id: '4',
    title: 'Alerta: Fornecedor em atraso',
    description: 'Industrial Parts - Pedido OC-2023-456',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8h atrás
    status: 'warning',
    user: { name: 'Sistema' }
  }
]

export function CompradoresDashboard({ className = '', onNavigate }: CompradoresDashboardProps) {
  const navigate = useNavigate()
  const [refreshing, setRefreshing] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  // Usar navigate do React Router ou prop onNavigate
  const handleNavigate = onNavigate || navigate

  // Simular refresh de dados
  const handleRefresh = async () => {
    setRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setLastUpdate(new Date())
    setRefreshing(false)
  }

  // Quick actions específicas do comprador
  const compradorQuickActions: QuickAction[] = [
    {
      id: 'new-order',
      label: 'Nova Ordem de Compra',
      description: 'Criar pedido a partir de solicitação',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
      variant: 'primary',
      onClick: () => handleNavigate('/compradores/orders/new')
    },
    {
      id: 'manage-suppliers',
      label: 'Gerenciar Fornecedores',
      description: 'Cadastrar e avaliar fornecedores',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      variant: 'secondary',
      onClick: () => handleNavigate('/compradores/suppliers')
    },
    {
      id: 'quotation-analysis',
      label: 'Analisar Cotações',
      description: 'Comparar propostas recebidas',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      variant: 'default',
      badge: { count: 5, variant: 'warning' },
      onClick: () => handleNavigate('/compradores/quotations')
    },
    {
      id: 'delivery-tracking',
      label: 'Rastrear Entregas',
      description: 'Acompanhar status de pedidos',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      variant: 'success',
      onClick: () => handleNavigate('/compradores/tracking')
    }
  ]

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard - Compras</h1>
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
          title="Pedidos Pendentes"
          value={mockKPIData.pendingOrders}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          }
          status="warning"
          onClick={() => handleNavigate('/compradores/orders?filter=pending')}
        />
        
        <KPICard
          title="Orçamento Mensal"
          value={mockKPIData.monthlyBudget}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
          }
          status="danger"
        />
        
        <KPICard
          title="Performance Fornecedores"
          value={mockKPIData.supplierPerformance}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
          status="success"
          onClick={() => handleNavigate('/compradores/suppliers/performance')}
        />
        
        <KPICard
          title="Prazo Médio Entrega"
          value={mockKPIData.avgDeliveryTime}
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          status="success"
        />
      </div>

      {/* Grid de gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de status dos pedidos */}
        <ChartWidget
          title="Status dos Pedidos"
          subtitle="Distribuição atual dos pedidos"
          data={mockOrderStatusData}
          config={{ type: 'pie', dataKey: 'value', colors: ['#F59E0B', '#10B981', '#3B82F6', '#6B7280'] }}
          height={300}
          showLegend={true}
          refreshing={refreshing}
          onRefresh={handleRefresh}
        />
        
        {/* Gráfico de performance de fornecedores */}
        <ChartWidget
          title="Performance por Fornecedor"
          subtitle="Valores mensais por fornecedor"
          data={mockSupplierData}
          config={[
            { type: 'bar', dataKey: 'fornecedor_a', name: 'TechSupplies', color: '#3B82F6' },
            { type: 'bar', dataKey: 'fornecedor_b', name: 'Office Solutions', color: '#10B981' },
            { type: 'bar', dataKey: 'fornecedor_c', name: 'Industrial Parts', color: '#F59E0B' }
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
          subtitle="Comandos frequentes de compra"
          actions={compradorQuickActions}
          layout="grid"
          columns={1}
          showDescriptions={false}
          size="md"
        />
        
        {/* Pedidos pendentes */}
        <ListWidget
          title="Pedidos Pendentes"
          subtitle={`${mockPendingOrders.length} pedidos aguardando ação`}
          data={mockPendingOrders}
          columns={[
            {
              key: 'id',
              label: 'Pedido',
              width: 100,
              render: (value) => (
                <span className="font-mono text-sm">{value}</span>
              )
            },
            {
              key: 'supplier',
              label: 'Fornecedor',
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
              key: 'priority',
              label: 'Prioridade',
              width: 80,
              render: (value) => (
                <span className={`px-2 py-1 text-xs rounded-full ${
                  value === 'Urgente' ? 'bg-red-100 text-red-800' :
                  value === 'Alta' ? 'bg-amber-100 text-amber-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {value}
                </span>
              )
            }
          ]}
          compact={true}
          maxHeight="300px"
          showHeader={false}
          onRowClick={(order) => handleNavigate(`/compradores/orders/${order.id}`)}
        />
        
        {/* Performance de fornecedores */}
        <ListWidget
          title="Top Fornecedores"
          subtitle="Fornecedores com melhor desempenho"
          data={mockSupplierPerformance}
          columns={[
            {
              key: 'name',
              label: 'Fornecedor',
              render: (value, item) => (
                <div>
                  <div className="text-sm font-medium">{value}</div>
                  <div className="text-xs text-gray-500">
                    ⭐ {item.rating} • {item.totalOrders} pedidos
                  </div>
                </div>
              )
            },
            {
              key: 'onTimeDelivery',
              label: 'Pontualidade',
              width: 80,
              render: (value) => `${value}%`,
              align: 'right'
            }
          ]}
          compact={true}
          maxHeight="300px"
          showHeader={false}
          onRowClick={(supplier) => handleNavigate(`/compradores/suppliers/${supplier.id}`)}
        />
      </div>

      {/* Timeline de atividades recentes */}
      <TimelineWidget
        title="Atividades Recentes"
        subtitle="Últimas ações e atualizações de compras"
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

export default CompradoresDashboard