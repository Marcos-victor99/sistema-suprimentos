/**
 * Dashboard executivo para módulo de aprovações
 */

import React, { useState, useMemo } from 'react'
import { cn } from '@/shared/lib/utils'
import { 
  MetricCard, 
  MetricGrid, 
  ApprovalMetrics,
  FinancialMetrics,
  TimeMetrics 
} from '@/shared/components/business/MetricCard'
import { StatusBadge } from '@/shared/components/business/StatusBadge'
import { AdvancedFilters, useAdvancedFilters } from '@/shared/components/business/AdvancedFilters'
import { WorkflowTimeline, CompactWorkflow } from '@/shared/components/business/WorkflowTimeline'
import { Button } from '@/shared/components/atoms/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/atoms/Card'
import { Badge } from '@/shared/components/atoms/Badge'
import { 
  Users, 
  Clock, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2,
  XCircle,
  Eye,
  Filter,
  Download,
  RefreshCw,
  Bell,
  ArrowRight,
  Calendar,
  DollarSign
} from 'lucide-react'
import { useApprovalQueue, useApprovalDashboard } from '../hooks/useApprovalQueue'
import type { ApprovalDashboardData, FiltroAprovacao } from '../types'

interface ApprovalDashboardProps {
  onNavigateToQueue?: () => void
  onNavigateToItem?: (id: string) => void
  className?: string
}

interface QuickActionsProps {
  pendingCount: number
  overdueCount: number
  onNavigateToQueue?: () => void
  onRefresh?: () => void
}

interface PendingApprovalsListProps {
  approvals: any[]
  loading?: boolean
  onItemClick?: (id: string) => void
  onApprove?: (id: string) => void
  onReject?: (id: string) => void
}

// Ações rápidas do dashboard
function QuickActions({ 
  pendingCount, 
  overdueCount, 
  onNavigateToQueue, 
  onRefresh 
}: QuickActionsProps) {
  return (
    <div className="flex items-center gap-3">
      <Button
        variant="outline"
        size="sm"
        onClick={onRefresh}
        className="gap-2"
      >
        <RefreshCw className="w-4 h-4" />
        Atualizar
      </Button>
      
      <Button
        variant="outline"
        size="sm"
        className="gap-2"
      >
        <Download className="w-4 h-4" />
        Exportar
      </Button>

      {pendingCount > 0 && (
        <Button
          onClick={onNavigateToQueue}
          className="gap-2 relative"
        >
          <Eye className="w-4 h-4" />
          Ver Fila ({pendingCount})
          {overdueCount > 0 && (
            <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1">
              {overdueCount}
            </Badge>
          )}
        </Button>
      )}
    </div>
  )
}

// Lista de aprovações pendentes prioritárias
function PendingApprovalsList({ 
  approvals, 
  loading, 
  onItemClick, 
  onApprove, 
  onReject 
}: PendingApprovalsListProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="h-16 bg-gray-200 rounded-lg"></div>
          </div>
        ))}
      </div>
    )
  }

  if (!approvals?.length) {
    return (
      <div className="text-center py-8 text-gray-500">
        <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-green-500" />
        <p>Nenhuma aprovação pendente!</p>
        <p className="text-sm">Todas as solicitações estão em dia.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {approvals.map((approval) => (
        <div
          key={approval.id}
          className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <h4 
                  className="font-medium text-gray-900 truncate cursor-pointer hover:text-blue-600"
                  onClick={() => onItemClick?.(approval.id)}
                >
                  {approval.titulo}
                </h4>
                <StatusBadge status={approval.status} size="sm" />
                {approval.prioridade && (
                  <Badge 
                    variant={approval.prioridade === 'urgente' ? 'destructive' : 'secondary'}
                    size="sm"
                  >
                    {approval.prioridade}
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {approval.solicitante_nome}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="w-3 h-3" />
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  }).format(approval.valor_total)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {approval.dias_pendente} dias
                </span>
              </div>

              {approval.workflow_atual && (
                <div className="mt-2">
                  <CompactWorkflow
                    currentStep={approval.workflow_atual.etapa_atual}
                    totalSteps={approval.workflow_atual.total_etapas}
                    currentStepName={approval.workflow_atual.etapa_nome}
                  />
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {approval.pode_aprovar && (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onReject?.(approval.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <XCircle className="w-3 h-3 mr-1" />
                    Rejeitar
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => onApprove?.(approval.id)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Aprovar
                  </Button>
                </>
              )}
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onItemClick?.(approval.id)}
              >
                <ArrowRight className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

// Configuração de filtros para o dashboard
const dashboardFilters = [
  {
    key: 'periodo',
    label: 'Período',
    type: 'daterange' as const,
    placeholder: 'Selecione o período'
  },
  {
    key: 'status',
    label: 'Status',
    type: 'multiselect' as const,
    options: [
      { value: 'pendente', label: 'Pendente', count: 0 },
      { value: 'aprovado', label: 'Aprovado', count: 0 },
      { value: 'rejeitado', label: 'Rejeitado', count: 0 },
      { value: 'expirado', label: 'Expirado', count: 0 }
    ]
  },
  {
    key: 'valor_min',
    label: 'Valor Mínimo',
    type: 'number' as const,
    placeholder: 'R$ 0,00'
  },
  {
    key: 'aprovador',
    label: 'Aprovador',
    type: 'select' as const,
    options: [
      { value: 'me', label: 'Minhas Aprovações' },
      { value: 'all', label: 'Todos os Aprovadores' }
    ]
  },
  {
    key: 'prioridade',
    label: 'Prioridade',
    type: 'multiselect' as const,
    options: [
      { value: 'urgente', label: 'Urgente', count: 0 },
      { value: 'alta', label: 'Alta', count: 0 },
      { value: 'media', label: 'Média', count: 0 },
      { value: 'baixa', label: 'Baixa', count: 0 }
    ]
  }
]

// Component principal
export function ApprovalDashboard({ 
  onNavigateToQueue, 
  onNavigateToItem,
  className 
}: ApprovalDashboardProps) {
  const [showFilters, setShowFilters] = useState(false)
  const { values: filterValues, setValues: setFilterValues } = useAdvancedFilters({
    periodo: [
      new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      new Date().toISOString().split('T')[0]
    ],
    aprovador: 'me'
  })

  // Hooks de dados
  const { 
    data: dashboardData, 
    isLoading: dashboardLoading, 
    refetch: refetchDashboard 
  } = useApprovalDashboard(filterValues as FiltroAprovacao)
  
  const { 
    data: pendingApprovals, 
    isLoading: pendingLoading 
  } = useApprovalQueue({ 
    status: 'pendente',
    limit: 10,
    aprovador: 'me'
  })

  // Dados processados
  const metrics = useMemo(() => {
    if (!dashboardData) return null
    
    const { metricas_gerais, financeiro, performance } = dashboardData
    
    return {
      approval: {
        total: metricas_gerais.total_solicitacoes,
        pending: metricas_gerais.total_pendentes,
        approved: metricas_gerais.total_aprovadas,
        rejected: metricas_gerais.total_rejeitadas
      },
      financial: {
        totalRequested: financeiro.valor_total_solicitado,
        totalApproved: financeiro.valor_total_aprovado,
        totalSpent: financeiro.valor_total_gasto,
        savings: financeiro.economia_obtida
      },
      time: {
        averageApprovalTime: performance.tempo_medio_aprovacao,
        averageDeliveryTime: performance.tempo_medio_entrega,
        overdueCount: metricas_gerais.total_atrasadas,
        onTimeRate: performance.taxa_pontualidade
      }
    }
  }, [dashboardData])

  const handleApprove = async (id: string) => {
    // TODO: Implementar lógica de aprovação
    console.log('Aprovar:', id)
  }

  const handleReject = async (id: string) => {
    // TODO: Implementar lógica de rejeição
    console.log('Rejeitar:', id)
  }

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header com ações */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard de Aprovações</h1>
          <p className="text-gray-600">
            Visão geral das aprovações e métricas de performance
          </p>
        </div>
        
        <QuickActions
          pendingCount={metrics?.approval.pending || 0}
          overdueCount={metrics?.time.overdueCount || 0}
          onNavigateToQueue={onNavigateToQueue}
          onRefresh={refetchDashboard}
        />
      </div>

      {/* Botão de filtros */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="gap-2"
        >
          <Filter className="w-4 h-4" />
          Filtros
          {Object.keys(filterValues).length > 2 && (
            <Badge variant="secondary" className="ml-1">
              {Object.keys(filterValues).length - 2}
            </Badge>
          )}
        </Button>

        {dashboardData?.metricas_gerais.total_pendentes > 0 && (
          <div className="flex items-center gap-2 text-sm text-amber-600">
            <Bell className="w-4 h-4" />
            <span>
              {dashboardData.metricas_gerais.total_pendentes} aprovação
              {dashboardData.metricas_gerais.total_pendentes > 1 ? 'ões' : ''} pendente
              {dashboardData.metricas_gerais.total_pendentes > 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>

      {/* Filtros avançados */}
      {showFilters && (
        <AdvancedFilters
          fields={dashboardFilters}
          values={filterValues}
          onChange={setFilterValues}
          onApply={(values) => {
            setFilterValues(values)
            setShowFilters(false)
          }}
          className="mb-6"
        />
      )}

      {/* Métricas principais */}
      {metrics && (
        <div className="space-y-6">
          <ApprovalMetrics
            {...metrics.approval}
            loading={dashboardLoading}
            onPendingClick={onNavigateToQueue}
          />
          
          <FinancialMetrics
            {...metrics.financial}
            loading={dashboardLoading}
          />
          
          <TimeMetrics
            {...metrics.time}
            loading={dashboardLoading}
          />
        </div>
      )}

      {/* Grid com listas e gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lista de aprovações pendentes */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-lg">Aprovações Prioritárias</CardTitle>
            <Badge variant="secondary">
              {pendingApprovals?.data?.length || 0}
            </Badge>
          </CardHeader>
          <CardContent>
            <PendingApprovalsList
              approvals={pendingApprovals?.data || []}
              loading={pendingLoading}
              onItemClick={onNavigateToItem}
              onApprove={handleApprove}
              onReject={handleReject}
            />
          </CardContent>
        </Card>

        {/* Gráfico de performance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Performance do Mês</CardTitle>
          </CardHeader>
          <CardContent>
            {dashboardLoading ? (
              <div className="animate-pulse space-y-3">
                <div className="h-32 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <MetricCard
                    title="Taxa Aprovação"
                    value={dashboardData?.performance.taxa_aprovacao || 0}
                    format="percentage"
                    size="sm"
                    variant="compact"
                    icon={TrendingUp}
                  />
                  <MetricCard
                    title="Tempo Médio"
                    value={dashboardData?.performance.tempo_medio_aprovacao || 0}
                    format="hours"
                    size="sm"
                    variant="compact"
                    icon={Clock}
                  />
                </div>
                
                {/* TODO: Adicionar gráfico real aqui */}
                <div className="h-32 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg flex items-center justify-center text-gray-500">
                  Gráfico de performance será adicionado
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Alertas e notificações */}
      {dashboardData?.alertas && dashboardData.alertas.length > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 text-amber-800">
              <AlertTriangle className="w-5 h-5" />
              Alertas Importantes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {dashboardData.alertas.map((alerta, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-amber-700"
                >
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                  <span>{alerta.mensagem}</span>
                  {alerta.acao && (
                    <Button variant="link" size="sm" className="text-amber-600 p-0 h-auto">
                      {alerta.acao}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default ApprovalDashboard