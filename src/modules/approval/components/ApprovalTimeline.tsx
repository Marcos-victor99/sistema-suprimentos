/**
 * Timeline especializada para workflow de aprovação
 */

import React, { useState, useMemo } from 'react'
import { cn } from '@/shared/lib/utils'
import { WorkflowTimeline, CompactWorkflow, useWorkflowInfo } from '@/shared/components/business/WorkflowTimeline'
import { StatusBadge } from '@/shared/components/business/StatusBadge'
import { MetricCard } from '@/shared/components/business/MetricCard'
import { Button } from '@/shared/components/atoms/Button'
import { Badge } from '@/shared/components/atoms/Badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/atoms/Card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/atoms/Tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/atoms/Select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components/atoms/DropdownMenu'
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Users, 
  Calendar,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  RefreshCw,
  Download,
  Filter,
  Eye,
  MessageSquare,
  Bell,
  ArrowRight,
  Target,
  Zap,
  History
} from 'lucide-react'
import { useApprovalTimeline, useWorkflowStats } from '../hooks/useApprovalQueue'
import type { TimelineAprovacao, WorkflowEtapa, StatusAprovacao } from '../types'

interface ApprovalTimelineProps {
  solicitationId: string
  compact?: boolean
  showActions?: boolean
  showMetrics?: boolean
  showFilters?: boolean
  orientation?: 'horizontal' | 'vertical'
  className?: string
  onEtapaClick?: (etapa: WorkflowEtapa) => void
  onActionClick?: (action: string, etapaId: string) => void
}

interface TimelineMetricsProps {
  stats: any
  loading?: boolean
}

interface TimelineFiltersProps {
  viewMode: 'all' | 'pending' | 'completed'
  timeRange: '7d' | '30d' | '90d' | 'all'
  onViewModeChange: (mode: 'all' | 'pending' | 'completed') => void
  onTimeRangeChange: (range: '7d' | '30d' | '90d' | 'all') => void
}

interface EtapaActionsProps {
  etapa: WorkflowEtapa
  onAction: (action: string) => void
}

interface TimelineAlertProps {
  type: 'delay' | 'approaching' | 'blocked' | 'info'
  message: string
  actionLabel?: string
  onAction?: () => void
}

// Métricas do timeline
function TimelineMetrics({ stats, loading }: TimelineMetricsProps) {
  if (loading || !stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="h-24 bg-gray-200 rounded-lg"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <MetricCard
        title="Tempo Total"
        value={stats.tempo_total_horas}
        format="hours"
        icon={Clock}
        size="sm"
        variant="compact"
        changeType="decrease"
        change={stats.variacao_tempo}
      />
      <MetricCard
        title="Etapas Concluídas"
        value={stats.etapas_concluidas}
        previousValue={stats.total_etapas}
        icon={CheckCircle2}
        size="sm"
        variant="compact"
        className="text-green-600"
      />
      <MetricCard
        title="Tempo Médio/Etapa"
        value={stats.tempo_medio_etapa}
        format="hours"
        icon={TrendingUp}
        size="sm"
        variant="compact"
        changeType="decrease"
      />
      <MetricCard
        title="Eficiência"
        value={stats.eficiencia_percentual}
        format="percentage"
        icon={Target}
        size="sm"
        variant="compact"
        changeType="increase"
        iconColor={stats.eficiencia_percentual >= 80 ? 'text-green-600' : 
                   stats.eficiencia_percentual >= 60 ? 'text-amber-600' : 'text-red-600'}
      />
    </div>
  )
}

// Filtros do timeline
function TimelineFilters({ 
  viewMode, 
  timeRange, 
  onViewModeChange, 
  onTimeRangeChange 
}: TimelineFiltersProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-gray-500" />
        <Select value={viewMode} onValueChange={onViewModeChange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as etapas</SelectItem>
            <SelectItem value="pending">Pendentes</SelectItem>
            <SelectItem value="completed">Concluídas</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-gray-500" />
        <Select value={timeRange} onValueChange={onTimeRangeChange}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">7 dias</SelectItem>
            <SelectItem value="30d">30 dias</SelectItem>
            <SelectItem value="90d">90 dias</SelectItem>
            <SelectItem value="all">Todo período</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

// Ações das etapas
function EtapaActions({ etapa, onAction }: EtapaActionsProps) {
  const canResend = etapa.status === 'pendente' && etapa.dias_pendente > 3
  const canEdit = etapa.pode_editar && ['pendente', 'atual'].includes(etapa.status)
  const canSkip = etapa.pode_pular && etapa.status === 'pendente'

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onAction('view')}>
          <Eye className="w-4 h-4 mr-2" />
          Ver Detalhes
        </DropdownMenuItem>
        
        {canEdit && (
          <DropdownMenuItem onClick={() => onAction('edit')}>
            <MessageSquare className="w-4 h-4 mr-2" />
            Editar Comentário
          </DropdownMenuItem>
        )}
        
        {canResend && (
          <DropdownMenuItem onClick={() => onAction('resend')}>
            <Bell className="w-4 h-4 mr-2" />
            Reenviar Notificação
          </DropdownMenuItem>
        )}
        
        {canSkip && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => onAction('skip')}
              className="text-amber-600"
            >
              <ArrowRight className="w-4 h-4 mr-2" />
              Pular Etapa
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Alerta do timeline
function TimelineAlert({ type, message, actionLabel, onAction }: TimelineAlertProps) {
  const alertConfig = {
    delay: {
      color: 'bg-red-50 border-red-200 text-red-800',
      icon: AlertCircle,
      iconColor: 'text-red-600'
    },
    approaching: {
      color: 'bg-amber-50 border-amber-200 text-amber-800',
      icon: Clock,
      iconColor: 'text-amber-600'
    },
    blocked: {
      color: 'bg-gray-50 border-gray-200 text-gray-800',
      icon: AlertCircle,
      iconColor: 'text-gray-600'
    },
    info: {
      color: 'bg-blue-50 border-blue-200 text-blue-800',
      icon: Bell,
      iconColor: 'text-blue-600'
    }
  }

  const config = alertConfig[type]
  const Icon = config.icon

  return (
    <div className={cn('p-3 rounded-lg border flex items-start gap-3', config.color)}>
      <Icon className={cn('w-5 h-5 mt-0.5', config.iconColor)} />
      <div className="flex-1">
        <p className="text-sm">{message}</p>
        {actionLabel && onAction && (
          <Button 
            variant="link" 
            size="sm" 
            onClick={onAction}
            className="p-0 h-auto text-current underline"
          >
            {actionLabel}
          </Button>
        )}
      </div>
    </div>
  )
}

// Component principal
export function ApprovalTimeline({
  solicitationId,
  compact = false,
  showActions = true,
  showMetrics = true,
  showFilters = true,
  orientation = 'vertical',
  className,
  onEtapaClick,
  onActionClick
}: ApprovalTimelineProps) {
  const [viewMode, setViewMode] = useState<'all' | 'pending' | 'completed'>('all')
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'all'>('all')

  // Hooks para dados
  const { 
    data: timelineData, 
    isLoading: timelineLoading,
    refetch: refetchTimeline
  } = useApprovalTimeline(solicitationId, { 
    view_mode: viewMode,
    time_range: timeRange
  })

  const { 
    data: workflowStats, 
    isLoading: statsLoading 
  } = useWorkflowStats(solicitationId)

  // Processar dados
  const etapas = useMemo(() => {
    if (!timelineData?.workflow_etapas) return []
    
    return timelineData.workflow_etapas.filter(etapa => {
      if (viewMode === 'pending') return ['pendente', 'atual'].includes(etapa.status)
      if (viewMode === 'completed') return etapa.status === 'concluida'
      return true
    })
  }, [timelineData, viewMode])

  const workflowInfo = useWorkflowInfo(etapas)

  // Alertas do timeline
  const alerts = useMemo(() => {
    const alerts: Array<{ type: any; message: string; actionLabel?: string; action?: () => void }> = []

    if (timelineData?.alertas) {
      timelineData.alertas.forEach(alerta => {
        alerts.push({
          type: alerta.tipo,
          message: alerta.mensagem,
          actionLabel: alerta.acao_label,
          action: alerta.acao ? () => console.log(alerta.acao) : undefined
        })
      })
    }

    // Adicionar alertas baseados na análise do workflow
    if (workflowInfo.hasErrors) {
      alerts.push({
        type: 'delay',
        message: 'Existe(m) etapa(s) com erro que precisam ser resolvidas.',
        actionLabel: 'Ver detalhes',
        action: () => console.log('Ver erros')
      })
    }

    const etapasAtrasadas = etapas.filter(e => e.status === 'pendente' && e.dias_pendente > 7)
    if (etapasAtrasadas.length > 0) {
      alerts.push({
        type: 'approaching',
        message: `${etapasAtrasadas.length} etapa(s) pendente(s) há mais de 7 dias.`,
        actionLabel: 'Acelerar processo',
        action: () => console.log('Acelerar')
      })
    }

    return alerts
  }, [timelineData, workflowInfo, etapas])

  // Handlers
  const handleEtapaAction = (etapaId: string, action: string) => {
    onActionClick?.(action, etapaId)
  }

  const handleExport = () => {
    // TODO: Implementar export do timeline
    console.log('Export timeline')
  }

  if (compact) {
    return (
      <div className={cn('space-y-3', className)}>
        <CompactWorkflow
          currentStep={workflowInfo.currentStep?.etapa_numero || 1}
          totalSteps={workflowInfo.totalSteps}
          currentStepName={workflowInfo.currentStep?.etapa_nome || 'Aguardando'}
        />
        
        {alerts.length > 0 && (
          <div className="space-y-2">
            {alerts.slice(0, 1).map((alert, index) => (
              <TimelineAlert
                key={index}
                type={alert.type}
                message={alert.message}
                actionLabel={alert.actionLabel}
                onAction={alert.action}
              />
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header com ações */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Timeline de Aprovação
          </h3>
          {workflowInfo.isCompleted && (
            <Badge className="bg-green-100 text-green-800">
              Concluído
            </Badge>
          )}
          {workflowInfo.hasErrors && (
            <Badge variant="destructive">
              Com Erros
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetchTimeline()}
            className="gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Atualizar
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="gap-2"
          >
            <Download className="w-4 h-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Filtros */}
      {showFilters && (
        <TimelineFilters
          viewMode={viewMode}
          timeRange={timeRange}
          onViewModeChange={setViewMode}
          onTimeRangeChange={setTimeRange}
        />
      )}

      {/* Métricas */}
      {showMetrics && (
        <TimelineMetrics 
          stats={workflowStats} 
          loading={statsLoading} 
        />
      )}

      {/* Alertas */}
      {alerts.length > 0 && (
        <div className="space-y-3">
          {alerts.map((alert, index) => (
            <TimelineAlert
              key={index}
              type={alert.type}
              message={alert.message}
              actionLabel={alert.actionLabel}
              onAction={alert.action}
            />
          ))}
        </div>
      )}

      {/* Timeline principal */}
      <Card>
        <CardContent className="p-6">
          {timelineLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-16 bg-gray-200 rounded-lg"></div>
                </div>
              ))}
            </div>
          ) : etapas.length > 0 ? (
            <Tabs defaultValue="visual" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="visual">Visualização</TabsTrigger>
                <TabsTrigger value="table">Tabela</TabsTrigger>
              </TabsList>

              <TabsContent value="visual">
                <WorkflowTimeline
                  etapas={etapas.map(etapa => ({
                    ...etapa,
                    actions: showActions ? (
                      <EtapaActions
                        etapa={etapa}
                        onAction={(action) => handleEtapaAction(etapa.id, action)}
                      />
                    ) : undefined
                  }))}
                  orientation={orientation}
                  showDetails={true}
                  showComments={true}
                  size="md"
                />
              </TabsContent>

              <TabsContent value="table">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Etapa</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Aprovador</th>
                        <th className="text-left p-2">Data</th>
                        <th className="text-left p-2">Tempo</th>
                        <th className="text-left p-2">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {etapas.map((etapa) => (
                        <tr key={etapa.id} className="border-b hover:bg-gray-50">
                          <td className="p-2">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{etapa.etapa_nome}</span>
                              <Badge variant="outline" size="sm">
                                {etapa.etapa_numero}
                              </Badge>
                            </div>
                          </td>
                          <td className="p-2">
                            <StatusBadge status={etapa.status as StatusAprovacao} size="sm" />
                          </td>
                          <td className="p-2">
                            <div className="flex items-center gap-2">
                              <Users className="w-3 h-3 text-gray-400" />
                              <span>{etapa.aprovador_nome || 'Não atribuído'}</span>
                            </div>
                          </td>
                          <td className="p-2">
                            {etapa.data_conclusao ? (
                              <span>{new Date(etapa.data_conclusao).toLocaleDateString('pt-BR')}</span>
                            ) : (
                              <span className="text-gray-400">Pendente</span>
                            )}
                          </td>
                          <td className="p-2">
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-gray-400" />
                              <span>{etapa.tempo_gasto_horas || etapa.dias_pendente || 0}h</span>
                            </div>
                          </td>
                          <td className="p-2">
                            {showActions && (
                              <EtapaActions
                                etapa={etapa}
                                onAction={(action) => handleEtapaAction(etapa.id, action)}
                              />
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            </Tabs>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <History className="w-8 h-8 mx-auto mb-2" />
              <p>Nenhuma etapa encontrada para os filtros selecionados</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Estatísticas resumidas */}
      {workflowInfo && !compact && (
        <div className="flex items-center justify-center gap-6 text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <span>{workflowInfo.completedSteps} etapas concluídas</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" />
            <span>{Math.round(workflowInfo.percentage)}% completo</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-600" />
            <span>~{workflowInfo.estimatedTimeRemaining}h restantes</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default ApprovalTimeline