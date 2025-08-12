/**
 * Dashboard Example - Design System
 * Exemplo prático de implementação do dashboard usando o novo design system
 */

import React, { useState } from 'react'
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardActions,
  KPICard,
  KPIGrid,
  DataTable,
  type TableColumn,
  type TableAction,
  buyerTheme,
} from '@/design-system/components'

// ===== TYPES =====

interface DashboardData {
  kpis: {
    pendingOrders: number
    monthlyBudget: number
    supplierPerformance: number
    averageDeliveryTime: number
  }
  recentSolicitations: SolicitationRecord[]
  topSuppliers: SupplierRecord[]
}

interface SolicitationRecord {
  id: string
  title: string
  requester: string
  category: string
  status: 'pending' | 'approved' | 'rejected' | 'in_review'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  value: number
  createdAt: Date
}

interface SupplierRecord {
  id: string
  name: string
  category: string
  performance: number
  totalOrders: number
  onTimeDelivery: number
  rating: number
}

// ===== MOCK DATA =====

const mockData: DashboardData = {
  kpis: {
    pendingOrders: 42,
    monthlyBudget: 850000,
    supplierPerformance: 92.3,
    averageDeliveryTime: 5.2,
  },
  recentSolicitations: [
    {
      id: 'SOL-001',
      title: 'Equipamentos de TI para desenvolvimento',
      requester: 'João Silva',
      category: 'Tecnologia',
      status: 'pending',
      priority: 'high',
      value: 25000,
      createdAt: new Date('2024-01-15'),
    },
    {
      id: 'SOL-002',
      title: 'Material de escritório',
      requester: 'Maria Santos',
      category: 'Escritório',
      status: 'approved',
      priority: 'medium',
      value: 3500,
      createdAt: new Date('2024-01-14'),
    },
    {
      id: 'SOL-003',
      title: 'Licenças de software',
      requester: 'Carlos Oliveira',
      category: 'Software',
      status: 'in_review',
      priority: 'urgent',
      value: 12000,
      createdAt: new Date('2024-01-13'),
    },
  ],
  topSuppliers: [
    {
      id: 'SUP-001',
      name: 'TechSolutions Ltda',
      category: 'Tecnologia',
      performance: 96.5,
      totalOrders: 45,
      onTimeDelivery: 98.2,
      rating: 4.8,
    },
    {
      id: 'SUP-002',
      name: 'Office Express',
      category: 'Escritório',
      performance: 89.3,
      totalOrders: 78,
      onTimeDelivery: 85.6,
      rating: 4.2,
    },
  ],
}

// ===== COMPONENTS =====

/**
 * Status Badge Component
 */
const StatusBadge = ({ status }: { status: string }) => {
  const statusConfig = {
    pending: {
      label: 'Pendente',
      className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    },
    approved: {
      label: 'Aprovado',
      className: 'bg-green-100 text-green-800 border-green-200',
    },
    rejected: {
      label: 'Rejeitado',
      className: 'bg-red-100 text-red-800 border-red-200',
    },
    in_review: {
      label: 'Em Análise',
      className: 'bg-blue-100 text-blue-800 border-blue-200',
    },
  }

  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.className}`}
    >
      {config.label}
    </span>
  )
}

/**
 * Priority Badge Component
 */
const PriorityBadge = ({ priority }: { priority: string }) => {
  const priorityConfig = {
    low: {
      label: 'Baixa',
      className: 'bg-gray-100 text-gray-700',
    },
    medium: {
      label: 'Média',
      className: 'bg-yellow-100 text-yellow-700',
    },
    high: {
      label: 'Alta',
      className: 'bg-orange-100 text-orange-700',
    },
    urgent: {
      label: 'Urgente',
      className: 'bg-red-100 text-red-700',
    },
  }

  const config = priorityConfig[priority as keyof typeof priorityConfig] || priorityConfig.medium

  return (
    <span
      className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${config.className}`}
    >
      {config.label}
    </span>
  )
}

/**
 * Performance Bar Component
 */
const PerformanceBar = ({ value, max = 100 }: { value: number; max?: number }) => {
  const percentage = (value / max) * 100
  const color = percentage >= 90 ? 'bg-green-500' : percentage >= 70 ? 'bg-yellow-500' : 'bg-red-500'

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-sm font-medium text-gray-600 min-w-[3rem]">
        {value.toFixed(1)}%
      </span>
    </div>
  )
}

// ===== MAIN DASHBOARD COMPONENT =====

/**
 * Enhanced Dashboard Example
 * Demonstra o uso prático do design system em um dashboard profissional
 */
export const DashboardExample: React.FC = () => {
  const [selectedSolicitations, setSelectedSolicitations] = useState<string[]>([])

  // ===== TABLE CONFIGURATIONS =====

  const solicitationColumns: TableColumn<SolicitationRecord>[] = [
    {
      key: 'id',
      title: 'ID',
      dataIndex: 'id',
      width: '100px',
      sortable: true,
      render: (value) => (
        <span className="font-mono text-sm text-gray-600">{value}</span>
      ),
    },
    {
      key: 'title',
      title: 'Título',
      dataIndex: 'title',
      sortable: true,
      ellipsis: true,
      render: (value, record) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{record.category}</div>
        </div>
      ),
    },
    {
      key: 'requester',
      title: 'Solicitante',
      dataIndex: 'requester',
      width: '150px',
      sortable: true,
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status',
      width: '120px',
      sortable: true,
      render: (status) => <StatusBadge status={status} />,
    },
    {
      key: 'priority',
      title: 'Prioridade',
      dataIndex: 'priority',
      width: '100px',
      sortable: true,
      render: (priority) => <PriorityBadge priority={priority} />,
    },
    {
      key: 'value',
      title: 'Valor',
      dataIndex: 'value',
      width: '120px',
      align: 'right',
      sortable: true,
      render: (value) => value.toLocaleString('pt-BR', { 
        style: 'currency', 
        currency: 'BRL' 
      }),
    },
    {
      key: 'createdAt',
      title: 'Data',
      dataIndex: 'createdAt',
      width: '100px',
      sortable: true,
      render: (date) => date.toLocaleDateString('pt-BR'),
    },
  ]

  const solicitationActions: TableAction<SolicitationRecord>[] = [
    {
      key: 'view',
      label: 'Visualizar',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      onClick: (record) => console.log('View:', record.id),
    },
    {
      key: 'edit',
      label: 'Editar',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      onClick: (record) => console.log('Edit:', record.id),
      disabled: (record) => record.status === 'approved',
    },
    {
      key: 'delete',
      label: 'Excluir',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      ),
      onClick: (record) => console.log('Delete:', record.id),
      danger: true,
      disabled: (record) => record.status === 'approved',
    },
  ]

  const supplierColumns: TableColumn<SupplierRecord>[] = [
    {
      key: 'name',
      title: 'Fornecedor',
      dataIndex: 'name',
      sortable: true,
      render: (value, record) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{record.category}</div>
        </div>
      ),
    },
    {
      key: 'performance',
      title: 'Performance',
      dataIndex: 'performance',
      width: '200px',
      sortable: true,
      render: (value) => <PerformanceBar value={value} />,
    },
    {
      key: 'totalOrders',
      title: 'Pedidos',
      dataIndex: 'totalOrders',
      width: '80px',
      align: 'center',
      sortable: true,
    },
    {
      key: 'rating',
      title: 'Avaliação',
      dataIndex: 'rating',
      width: '100px',
      align: 'center',
      sortable: true,
      render: (rating) => (
        <div className="flex items-center justify-center gap-1">
          <span className="text-sm font-medium">{rating}</span>
          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
      ),
    },
  ]

  // ===== HANDLERS =====

  const handleSolicitationSelection = (selectedRowKeys: (string | number)[], selectedRows: SolicitationRecord[]) => {
    setSelectedSolicitations(selectedRowKeys as string[])
  }

  const handleQuickAction = (action: string) => {
    console.log('Quick action:', action)
  }

  // ===== RENDER =====

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Dashboard de Compras
            </h1>
            <p className="text-gray-600 mt-2">
              Visão geral das atividades de suprimentos e compras
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="md">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Exportar
            </Button>
            <Button variant="primary" size="md">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Nova Solicitação
            </Button>
          </div>
        </div>

        {/* KPIs Grid */}
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Indicadores Principais
          </h2>
          
          <KPIGrid columns={4} gap="lg" responsive>
            <KPICard
              title="Pedidos Pendentes"
              value={mockData.kpis.pendingOrders}
              trend={{
                value: 8,
                direction: 'up',
                period: 'vs mês anterior',
                isPercentage: true,
              }}
              status="info"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              }
              onClick={() => handleQuickAction('pending-orders')}
            />
            
            <KPICard
              title="Orçamento Mensal"
              value={mockData.kpis.monthlyBudget}
              prefix="R$"
              formatter={(value) => (value as number).toLocaleString()}
              target={{
                value: 1000000,
                label: 'Meta mensal',
              }}
              status="success"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              }
            />
            
            <KPICard
              title="Performance Fornecedores"
              value={mockData.kpis.supplierPerformance}
              suffix="%"
              trend={{
                value: 2.1,
                direction: 'up',
                period: 'vs trimestre anterior',
                isPercentage: true,
              }}
              status="success"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
            />
            
            <KPICard
              title="Prazo Médio de Entrega"
              value={mockData.kpis.averageDeliveryTime}
              suffix=" dias"
              trend={{
                value: 0.8,
                direction: 'down',
                period: 'vs mês anterior',
              }}
              status="success"
              description="Tempo médio entre pedido e entrega"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
          </KPIGrid>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Solicitations Table - 2/3 width */}
          <div className="xl:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Solicitações Recentes</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      Últimas solicitações de compra registradas
                    </p>
                  </div>
                  <CardActions>
                    <Button variant="outline" size="sm">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z" />
                      </svg>
                      Filtrar
                    </Button>
                    <Button variant="primary" size="sm">
                      Ver Todas
                    </Button>
                  </CardActions>
                </div>
              </CardHeader>
              
              <CardContent className="p-0">
                <DataTable
                  data={mockData.recentSolicitations}
                  columns={solicitationColumns}
                  rowKey="id"
                  actions={solicitationActions}
                  selection={{
                    selectedRowKeys: selectedSolicitations,
                    onChange: handleSolicitationSelection,
                    type: 'checkbox',
                  }}
                  size="md"
                  variant="striped"
                  pagination={{
                    current: 1,
                    pageSize: 10,
                    total: mockData.recentSolicitations.length,
                    onChange: (page, pageSize) => {
                      console.log('Pagination:', page, pageSize)
                    },
                  }}
                />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Content - 1/3 width */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Ações Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  width="full" 
                  className="justify-start"
                  onClick={() => handleQuickAction('new-order')}
                >
                  <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Nova Ordem de Compra
                </Button>
                
                <Button 
                  variant="outline" 
                  width="full" 
                  className="justify-start"
                  onClick={() => handleQuickAction('suppliers')}
                >
                  <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  Gerenciar Fornecedores
                </Button>
                
                <Button 
                  variant="outline" 
                  width="full" 
                  className="justify-start"
                  onClick={() => handleQuickAction('quotes')}
                >
                  <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Analisar Cotações
                </Button>
                
                <Button 
                  variant="outline" 
                  width="full" 
                  className="justify-start"
                  onClick={() => handleQuickAction('track')}
                >
                  <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Rastrear Entregas
                </Button>
              </CardContent>
            </Card>

            {/* Top Suppliers */}
            <Card>
              <CardHeader>
                <CardTitle>Top Fornecedores</CardTitle>
                <p className="text-sm text-gray-600">
                  Fornecedores com melhor performance
                </p>
              </CardHeader>
              <CardContent className="p-0">
                <DataTable
                  data={mockData.topSuppliers}
                  columns={supplierColumns}
                  rowKey="id"
                  size="sm"
                  density="compact"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardExample