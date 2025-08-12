import React, { useState, useMemo } from 'react';
import { cn } from '@/shared/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Button } from '@/shared/components/atoms/Button';
import { Badge } from '@/shared/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus,
  ShoppingCart,
  CheckCircle,
  Clock,
  AlertTriangle,
  DollarSign,
  Users,
  FileText,
  BarChart3,
  Filter,
  Download,
  RefreshCw,
  Eye,
  Plus
} from 'lucide-react';
import { StatusFlowIndicator, StatusSolicitacao, CurrentStatusBadge } from '../solicitation/StatusFlowIndicator';

/**
 * Tipos para métricas do dashboard
 */
interface KPIMetric {
  id: string;
  title: string;
  value: number | string;
  previousValue?: number;
  trend?: 'up' | 'down' | 'stable';
  trendPercentage?: number;
  format?: 'currency' | 'number' | 'percentage' | 'duration';
  color: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  icon: React.ComponentType<{ className?: string }>;
  description?: string;
}

interface SolicitationSummary {
  id: string;
  title: string;
  status: StatusSolicitacao;
  totalValue: number;
  priority: 'baixa' | 'media' | 'alta' | 'urgente';
  createdAt: Date;
  expectedDeliveryDate?: Date;
  requester: string;
  costCenter: string;
}

interface DashboardProps {
  userRole: 'solicitante' | 'aprovador' | 'comprador' | 'admin';
  className?: string;
}

/**
 * Hook para métricas baseadas no perfil do usuário
 */
const useDashboardMetrics = (role: string): KPIMetric[] => {
  return useMemo(() => {
    const baseMetrics: Record<string, KPIMetric[]> = {
      solicitante: [
        {
          id: 'my-solicitations',
          title: 'Minhas Solicitações',
          value: 42,
          previousValue: 38,
          trend: 'up',
          trendPercentage: 10.5,
          format: 'number',
          color: 'blue',
          icon: ShoppingCart,
          description: 'Total de solicitações criadas'
        },
        {
          id: 'pending-approval',
          title: 'Aguardando Aprovação',
          value: 8,
          format: 'number',
          color: 'yellow',
          icon: Clock,
          description: 'Solicitações em processo de aprovação'
        },
        {
          id: 'completed-month',
          title: 'Concluídas este Mês',
          value: 15,
          previousValue: 12,
          trend: 'up',
          trendPercentage: 25,
          format: 'number',
          color: 'green',
          icon: CheckCircle,
          description: 'Solicitações finalizadas no mês'
        },
        {
          id: 'total-value',
          title: 'Valor Total Solicitado',
          value: 125840,
          previousValue: 98320,
          trend: 'up',
          trendPercentage: 28,
          format: 'currency',
          color: 'purple',
          icon: DollarSign,
          description: 'Valor total das solicitações'
        }
      ],
      aprovador: [
        {
          id: 'pending-approvals',
          title: 'Pendentes de Aprovação',
          value: 23,
          format: 'number',
          color: 'red',
          icon: AlertTriangle,
          description: 'Solicitações aguardando sua aprovação'
        },
        {
          id: 'approved-today',
          title: 'Aprovadas Hoje',
          value: 12,
          previousValue: 8,
          trend: 'up',
          trendPercentage: 50,
          format: 'number',
          color: 'green',
          icon: CheckCircle,
          description: 'Aprovações realizadas hoje'
        },
        {
          id: 'avg-response-time',
          title: 'Tempo Médio de Resposta',
          value: '2.3h',
          previousValue: 2.7,
          trend: 'down',
          trendPercentage: 15,
          format: 'duration',
          color: 'blue',
          icon: Clock,
          description: 'Tempo médio para aprovar/rejeitar'
        },
        {
          id: 'approval-value',
          title: 'Valor em Aprovação',
          value: 487320,
          format: 'currency',
          color: 'yellow',
          icon: DollarSign,
          description: 'Valor total pendente de aprovação'
        }
      ],
      comprador: [
        {
          id: 'purchase-orders',
          title: 'Pedidos de Compra',
          value: 156,
          previousValue: 142,
          trend: 'up',
          trendPercentage: 9.9,
          format: 'number',
          color: 'blue',
          icon: FileText,
          description: 'Total de pedidos gerenciados'
        },
        {
          id: 'active-suppliers',
          title: 'Fornecedores Ativos',
          value: 87,
          previousValue: 82,
          trend: 'up',
          trendPercentage: 6.1,
          format: 'number',
          color: 'green',
          icon: Users,
          description: 'Fornecedores com pedidos ativos'
        },
        {
          id: 'avg-delivery',
          title: 'Prazo Médio Entrega',
          value: '5.2 dias',
          previousValue: 6.1,
          trend: 'down',
          trendPercentage: 14.8,
          format: 'duration',
          color: 'purple',
          icon: TrendingUp,
          description: 'Tempo médio de entrega'
        },
        {
          id: 'monthly-volume',
          title: 'Volume Mensal',
          value: 2850000,
          previousValue: 2640000,
          trend: 'up',
          trendPercentage: 7.9,
          format: 'currency',
          color: 'green',
          icon: BarChart3,
          description: 'Volume financeiro do mês'
        }
      ],
      admin: [
        {
          id: 'total-users',
          title: 'Usuários Ativos',
          value: 234,
          previousValue: 221,
          trend: 'up',
          trendPercentage: 5.9,
          format: 'number',
          color: 'blue',
          icon: Users,
          description: 'Usuários ativos no sistema'
        },
        {
          id: 'system-efficiency',
          title: 'Eficiência do Sistema',
          value: '94.2%',
          previousValue: 91.8,
          trend: 'up',
          trendPercentage: 2.6,
          format: 'percentage',
          color: 'green',
          icon: TrendingUp,
          description: 'Taxa de aprovação automática'
        },
        {
          id: 'cost-savings',
          title: 'Economia Gerada',
          value: 184230,
          previousValue: 156780,
          trend: 'up',
          trendPercentage: 17.5,
          format: 'currency',
          color: 'purple',
          icon: DollarSign,
          description: 'Economia através de negociações'
        },
        {
          id: 'process-time',
          title: 'Tempo Médio Processo',
          value: '3.8 dias',
          previousValue: 4.2,
          trend: 'down',
          trendPercentage: 9.5,
          format: 'duration',
          color: 'green',
          icon: Clock,
          description: 'Tempo médio do processo completo'
        }
      ]
    };
    
    return baseMetrics[role] || baseMetrics.solicitante;
  }, [role]);
};

/**
 * Dados mock para solicitações
 */
const mockSolicitations: SolicitationSummary[] = [
  {
    id: '1',
    title: 'Equipamentos de informática para TI',
    status: StatusSolicitacao.APROVACAO_DIRETORIA,
    totalValue: 45000,
    priority: 'alta',
    createdAt: new Date('2024-08-01'),
    expectedDeliveryDate: new Date('2024-08-15'),
    requester: 'João Silva',
    costCenter: 'TI'
  },
  {
    id: '2',
    title: 'Material de escritório - RH',
    status: StatusSolicitacao.COTACAO,
    totalValue: 2500,
    priority: 'media',
    createdAt: new Date('2024-08-03'),
    expectedDeliveryDate: new Date('2024-08-10'),
    requester: 'Maria Santos',
    costCenter: 'RH'
  },
  {
    id: '3',
    title: 'Móveis para sala de reunião',
    status: StatusSolicitacao.CONCLUIDO,
    totalValue: 15000,
    priority: 'baixa',
    createdAt: new Date('2024-07-28'),
    requester: 'Carlos Oliveira',
    costCenter: 'Administração'
  }
];

/**
 * Componente KPI Card avançado
 */
const AdvancedKPICard: React.FC<{
  metric: KPIMetric;
  loading?: boolean;
  onClick?: () => void;
}> = ({ metric, loading = false, onClick }) => {
  const formatValue = (val: number | string, fmt: string) => {
    if (typeof val === 'string') return val;
    
    switch (fmt) {
      case 'currency':
        return new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL'
        }).format(val);
      case 'percentage':
        return `${val}%`;
      case 'duration':
        return `${val}h`;
      default:
        return val.toLocaleString('pt-BR');
    }
  };
  
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-900 hover:bg-blue-100',
    green: 'bg-green-50 border-green-200 text-green-900 hover:bg-green-100',
    yellow: 'bg-yellow-50 border-yellow-200 text-yellow-900 hover:bg-yellow-100',
    red: 'bg-red-50 border-red-200 text-red-900 hover:bg-red-100',
    purple: 'bg-purple-50 border-purple-200 text-purple-900 hover:bg-purple-100',
  };
  
  const trendIcons = {
    up: TrendingUp,
    down: TrendingDown,
    stable: Minus,
  };
  
  const TrendIcon = metric.trend ? trendIcons[metric.trend] : null;
  const Icon = metric.icon;
  
  return (
    <Card
      className={cn(
        'transition-all duration-200 border-2 cursor-pointer',
        colorClasses[metric.color],
        onClick && 'hover:shadow-lg hover:scale-105',
        loading && 'animate-pulse'
      )}
      onClick={onClick}
    >
      <CardContent className="p-6">
        {loading ? (
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-3">
              <Icon className="w-6 h-6 opacity-75" />
              {metric.trend && TrendIcon && (
                <div className={cn(
                  'flex items-center text-xs px-2 py-1 rounded-full font-medium',
                  metric.trend === 'up' && 'bg-green-100 text-green-800',
                  metric.trend === 'down' && 'bg-red-100 text-red-800',
                  metric.trend === 'stable' && 'bg-gray-100 text-gray-800'
                )}>
                  <TrendIcon className="w-3 h-3 mr-1" />
                  {metric.trendPercentage && `${metric.trendPercentage}%`}
                </div>
              )}
            </div>
            
            <div className="space-y-1">
              <p className="text-sm font-medium opacity-75">
                {metric.title}
              </p>
              <p className="text-2xl font-bold">
                {formatValue(metric.value, metric.format || 'number')}
              </p>
              {metric.description && (
                <p className="text-xs opacity-60">
                  {metric.description}
                </p>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

/**
 * Componente de lista de solicitações responsiva
 */
const SolicitationsList: React.FC<{
  solicitations: SolicitationSummary[];
  variant?: 'cards' | 'table';
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
}> = ({ 
  solicitations, 
  variant = 'cards',
  onView,
  onEdit
}) => {
  const getPriorityColor = (priority: string) => {
    const colors = {
      baixa: 'bg-gray-100 text-gray-800',
      media: 'bg-yellow-100 text-yellow-800',
      alta: 'bg-orange-100 text-orange-800',
      urgente: 'bg-red-100 text-red-800'
    };
    return colors[priority as keyof typeof colors] || colors.media;
  };
  
  if (variant === 'table') {
    return (
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="border-b">
            <tr className="text-left text-sm font-medium text-gray-500">
              <th className="pb-3">Solicitação</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Valor</th>
              <th className="pb-3">Prioridade</th>
              <th className="pb-3">Criado em</th>
              <th className="pb-3">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {solicitations.map((solicitation) => (
              <tr key={solicitation.id} className="hover:bg-gray-50">
                <td className="py-4">
                  <div>
                    <p className="font-medium text-gray-900 truncate max-w-xs">
                      {solicitation.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      {solicitation.requester} • {solicitation.costCenter}
                    </p>
                  </div>
                </td>
                <td className="py-4">
                  <CurrentStatusBadge status={solicitation.status} size="sm" />
                </td>
                <td className="py-4 font-medium">
                  {solicitation.totalValue.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </td>
                <td className="py-4">
                  <Badge className={getPriorityColor(solicitation.priority)}>
                    {solicitation.priority}
                  </Badge>
                </td>
                <td className="py-4 text-sm text-gray-500">
                  {solicitation.createdAt.toLocaleDateString('pt-BR')}
                </td>
                <td className="py-4">
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onView?.(solicitation.id)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  
  // Cards para mobile
  return (
    <div className="md:hidden space-y-4">
      {solicitations.map((solicitation) => (
        <Card key={solicitation.id} className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <CardTitle className="text-sm font-medium text-gray-900 truncate">
                  {solicitation.title}
                </CardTitle>
                <CardDescription className="text-xs">
                  {solicitation.requester} • {solicitation.costCenter}
                </CardDescription>
              </div>
              <Badge className={getPriorityColor(solicitation.priority)}>
                {solicitation.priority}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <CurrentStatusBadge status={solicitation.status} size="sm" />
              <span className="font-medium text-green-600">
                {solicitation.totalValue.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL'
                })}
              </span>
            </div>
            
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Criado em {solicitation.createdAt.toLocaleDateString('pt-BR')}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onView?.(solicitation.id)}
                className="text-blue-600 hover:text-blue-700"
              >
                Ver detalhes
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

/**
 * Dashboard principal responsivo
 */
export const ResponsiveDashboard: React.FC<DashboardProps> = ({
  userRole,
  className
}) => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter'>('month');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const metrics = useDashboardMetrics(userRole);
  
  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simular refresh
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsRefreshing(false);
  };
  
  const getRoleTitle = (role: string) => {
    const titles = {
      solicitante: 'Dashboard do Solicitante',
      aprovador: 'Dashboard do Aprovador',
      comprador: 'Dashboard do Comprador',
      admin: 'Dashboard Administrativo'
    };
    return titles[role as keyof typeof titles] || 'Dashboard';
  };
  
  const getQuickActions = (role: string) => {
    const actions = {
      solicitante: [
        { label: 'Nova Solicitação', icon: Plus, color: 'primary' as const },
        { label: 'Meus Rascunhos', icon: FileText, color: 'secondary' as const }
      ],
      aprovador: [
        { label: 'Fila de Aprovação', icon: AlertTriangle, color: 'warning' as const },
        { label: 'Histórico', icon: Clock, color: 'secondary' as const }
      ],
      comprador: [
        { label: 'Novo Pedido', icon: Plus, color: 'primary' as const },
        { label: 'Fornecedores', icon: Users, color: 'secondary' as const }
      ],
      admin: [
        { label: 'Relatórios', icon: BarChart3, color: 'primary' as const },
        { label: 'Configurações', icon: Filter, color: 'secondary' as const }
      ]
    };
    return actions[role as keyof typeof actions] || [];
  };
  
  return (
    <div className={cn('space-y-6 p-4 md:p-6', className)}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {getRoleTitle(userRole)}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Visão geral das suas atividades e métricas
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Select value={timeRange} onValueChange={(value: any) => setTimeRange(value)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Esta semana</SelectItem>
              <SelectItem value="month">Este mês</SelectItem>
              <SelectItem value="quarter">Este trimestre</SelectItem>
            </SelectContent>
          </Select>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center"
          >
            <RefreshCw className={cn('w-4 h-4 mr-2', isRefreshing && 'animate-spin')} />
            Atualizar
          </Button>
        </div>
      </div>
      
      {/* KPIs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <AdvancedKPICard
            key={metric.id}
            metric={metric}
            loading={isRefreshing}
            onClick={() => console.log(`Clicked on ${metric.id}`)}
          />
        ))}
      </div>
      
      {/* Ações Rápidas */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {getQuickActions(userRole).map((action, index) => {
              const Icon = action.icon;
              return (
                <Button
                  key={index}
                  variant={action.color === 'primary' ? 'default' : 'outline'}
                  className="flex items-center justify-center h-12"
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {action.label}
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>
      
      {/* Conteúdo Principal - Tabs */}
      <Tabs defaultValue="recent" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 lg:w-fit">
          <TabsTrigger value="recent">Recentes</TabsTrigger>
          <TabsTrigger value="pending">Pendentes</TabsTrigger>
          <TabsTrigger value="analytics">Analíticos</TabsTrigger>
        </TabsList>
        
        <TabsContent value="recent" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Solicitações Recentes</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filtrar
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Exportar
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <SolicitationsList
                solicitations={mockSolicitations}
                variant="table"
                onView={(id) => console.log(`View solicitation ${id}`)}
              />
              <SolicitationsList
                solicitations={mockSolicitations}
                variant="cards"
                onView={(id) => console.log(`View solicitation ${id}`)}
              />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Items Pendentes de Ação</CardTitle>
              <CardDescription>
                Items que requerem sua atenção
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockSolicitations
                  .filter(s => s.status !== StatusSolicitacao.CONCLUIDO)
                  .map((solicitation) => (
                  <div
                    key={solicitation.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center space-x-3">
                      <CurrentStatusBadge status={solicitation.status} size="sm" />
                      <div>
                        <p className="font-medium text-gray-900">
                          {solicitation.title}
                        </p>
                        <p className="text-sm text-gray-500">
                          {solicitation.requester} • {solicitation.costCenter}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Ver detalhes
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Fluxo do Processo</CardTitle>
                <CardDescription>
                  Visualização do fluxo de 17 etapas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <StatusFlowIndicator
                  currentStatus={StatusSolicitacao.APROVACAO_DIRETORIA}
                  variant="vertical"
                  showLabels={true}
                  className="max-h-96 overflow-y-auto"
                />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Métricas de Performance</CardTitle>
                <CardDescription>
                  Indicadores de desempenho do processo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Taxa de Aprovação</span>
                    <span className="text-sm font-bold text-green-600">87.5%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Tempo Médio</span>
                    <span className="text-sm font-bold text-blue-600">3.8 dias</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Economia Gerada</span>
                    <span className="text-sm font-bold text-purple-600">R$ 184.230</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ResponsiveDashboard;