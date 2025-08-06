/**
 * DashboardOverviewPage - Página principal do dashboard de compradores
 * Demonstra o uso dos componentes de alta densidade
 */

import React, { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBuyerContext } from '@/domains/buyer-dashboard/contexts/BuyerContext'
import { useTheme } from '@/design-system/theme-provider/ThemeProvider'
import {
  KPIGrid,
  commonBuyerKPIs,
  DataTable,
  FilterPanel,
  RecentSolicitationsCard,
  QuickActionsCard,
  DashboardCard
} from '@/domains/buyer-dashboard/components'
import type { 
  TableColumn, 
  TableAction, 
  FilterValues 
} from '@/domains/buyer-dashboard/components'

// Tipos de dados mock
interface SolicitationSummary {
  id: string
  titulo: string
  solicitante: string
  categoria: string
  status: string
  prioridade: string
  valor: number
  data: Date
}

export function DashboardOverviewPage() {
  const navigate = useNavigate()
  const { currentTheme } = useTheme()
  const buyerContext = useBuyerContext()
  const [filters, setFilters] = useState<FilterValues>({})
  const [selectedRows, setSelectedRows] = useState<string[]>([])

  // Dados mock para demonstração
  const mockSolicitations: SolicitationSummary[] = [
    {
      id: '1',
      titulo: 'Computadores para desenvolvimento',
      solicitante: 'João Silva',
      categoria: 'equipamentos',
      status: 'pendente',
      prioridade: 'alta',
      valor: 25000,
      data: new Date('2024-01-15')
    },
    {
      id: '2',
      titulo: 'Software de análise de dados',
      solicitante: 'Maria Santos',
      categoria: 'software',
      status: 'em_analise',
      prioridade: 'media',
      valor: 12000,
      data: new Date('2024-01-14')
    },
    {
      id: '3',
      titulo: 'Materiais de escritório',
      solicitante: 'Carlos Oliveira',
      categoria: 'materiais',
      status: 'aprovado',
      prioridade: 'baixa',
      valor: 3500,
      data: new Date('2024-01-13')
    },
    {
      id: '4',
      titulo: 'Consultoría em TI',
      solicitante: 'Ana Costa',
      categoria: 'servicos',
      status: 'concluido',
      prioridade: 'alta',
      valor: 45000,
      data: new Date('2024-01-12')
    },
    {
      id: '5',
      titulo: 'Impressoras multifuncionais',
      solicitante: 'Pedro Lima',
      categoria: 'equipamentos',
      status: 'reprovado',
      prioridade: 'media',
      valor: 8000,
      data: new Date('2024-01-11')
    }
  ]

  // Colunas da tabela
  const tableColumns: TableColumn<SolicitationSummary>[] = [
    {
      key: 'id',
      title: 'ID',
      dataIndex: 'id',
      width: '80px',
      sortable: true
    },
    {
      key: 'titulo',
      title: 'Título',
      dataIndex: 'titulo',
      sortable: true,
      ellipsis: true,
      render: (value, record) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-xs text-gray-500">{record.categoria}</div>
        </div>
      )
    },
    {
      key: 'solicitante',
      title: 'Solicitante',
      dataIndex: 'solicitante',
      width: '150px',
      sortable: true
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status',
      width: '120px',
      sortable: true,
      render: (status) => {
        const colors = {
          'pendente': 'bg-yellow-100 text-yellow-800',
          'em_analise': 'bg-blue-100 text-blue-800',
          'aprovado': 'bg-green-100 text-green-800',
          'reprovado': 'bg-red-100 text-red-800',
          'concluido': 'bg-gray-100 text-gray-800'
        }
        const labels = {
          'pendente': 'Pendente',
          'em_analise': 'Em Análise',
          'aprovado': 'Aprovado',
          'reprovado': 'Reprovado',
          'concluido': 'Concluído'
        }
        return (
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
            {labels[status] || status}
          </span>
        )
      }
    },
    {
      key: 'prioridade',
      title: 'Prioridade',
      dataIndex: 'prioridade',
      width: '100px',
      sortable: true,
      render: (prioridade) => {
        const colors = {
          'baixa': 'bg-gray-100 text-gray-600',
          'media': 'bg-yellow-100 text-yellow-700',
          'alta': 'bg-orange-100 text-orange-700',
          'urgente': 'bg-red-100 text-red-700'
        }
        return (
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colors[prioridade] || 'bg-gray-100 text-gray-600'}`}>
            {prioridade}
          </span>
        )
      }
    },
    {
      key: 'valor',
      title: 'Valor',
      dataIndex: 'valor',
      width: '120px',
      align: 'right',
      sortable: true,
      render: (valor) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    },
    {
      key: 'data',
      title: 'Data',
      dataIndex: 'data',
      width: '100px',
      sortable: true,
      render: (data) => data.toLocaleDateString('pt-BR')
    }
  ]

  // Ações da tabela
  const tableActions: TableAction<SolicitationSummary>[] = [
    {
      key: 'view',
      label: 'Visualizar',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      onClick: (record) => navigate(`/compradores/solicitacoes/${record.id}`)
    },
    {
      key: 'edit',
      label: 'Editar',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      onClick: (record) => navigate(`/compradores/solicitacoes/${record.id}/editar`),
      disabled: (record) => record.status === 'concluido'
    },
    {
      key: 'delete',
      label: 'Excluir',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      ),
      onClick: (record) => {
        if (confirm(`Excluir solicitação "${record.titulo}"?`)) {
          console.log('Excluir:', record.id)
        }
      },
      danger: true,
      disabled: (record) => record.status === 'concluido'
    }
  ]

  // Ações em lote
  const bulkActions: TableAction<SolicitationSummary[]>[] = [
    {
      key: 'approve',
      label: 'Aprovar Selecionados',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
      onClick: (records) => {
        console.log('Aprovar:', records.map(r => r.id))
      }
    },
    {
      key: 'reject',
      label: 'Rejeitar Selecionados',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
      onClick: (records) => {
        console.log('Rejeitar:', records.map(r => r.id))
      },
      danger: true
    }
  ]

  // Ações rápidas
  const quickActions = [
    {
      id: 'new-solicitation',
      label: 'Nova Solicitação',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      ),
      onClick: () => navigate('/compradores/solicitacoes/nova')
    },
    {
      id: 'pending-approvals',
      label: 'Aprovações Pendentes',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      onClick: () => navigate('/compradores/aprovacoes'),
      badge: 5
    },
    {
      id: 'reports',
      label: 'Relatórios',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      onClick: () => navigate('/compradores/relatorios')
    },
    {
      id: 'suppliers',
      label: 'Fornecedores',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      onClick: () => navigate('/compradores/fornecedores')
    }
  ]

  // Handler para seleção da tabela
  const handleTableSelection = useCallback((selectedRowKeys: (string | number)[], selectedRows: SolicitationSummary[]) => {
    setSelectedRows(selectedRowKeys as string[])
  }, [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard de Compras
          </h1>
          <p className="text-gray-600 mt-1">
            Visão geral das atividades de compras e suprimentos
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Exportar
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Indicadores</h2>
        <KPIGrid 
          kpis={commonBuyerKPIs}
          columns={3}
          gap="md"
        />
      </div>

      {/* Cards de resumo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentSolicitationsCard
            solicitations={mockSolicitations}
            onViewAll={() => navigate('/compradores/solicitacoes')}
            onViewSolicitation={(id) => navigate(`/compradores/solicitacoes/${id}`)}
          />
        </div>
        
        <div>
          <QuickActionsCard actions={quickActions} />
        </div>
      </div>

      {/* Tabela de solicitações */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Solicitações Recentes
        </h2>
        
        <DataTable
          columns={tableColumns}
          data={mockSolicitations}
          rowKey="id"
          actions={tableActions}
          bulkActions={bulkActions}
          selection={{
            selectedRowKeys: selectedRows,
            onChange: handleTableSelection,
            type: 'checkbox'
          }}
          pagination={{
            current: 1,
            pageSize: 10,
            total: mockSolicitations.length,
            onChange: (page, pageSize) => {
              console.log('Página:', page, 'Tamanho:', pageSize)
            }
          }}
          size="default"
          bordered
          striped
        />
      </div>
    </div>
  )
}

export default DashboardOverviewPage