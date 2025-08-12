/**
 * Fila de aprovações com filtros avançados e paginação
 */

import React, { useState, useMemo, useCallback } from 'react'
import { cn } from '@/shared/lib/utils'
import { StatusBadge, PriorityBadge, StatusPriorityBadge } from '@/shared/components/business/StatusBadge'
import { AdvancedFilters, useAdvancedFilters } from '@/shared/components/business/AdvancedFilters'
import { WorkflowTimeline, CompactWorkflow } from '@/shared/components/business/WorkflowTimeline'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'
import { Badge } from '@/shared/components/atoms/Badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/atoms/Card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/components/atoms/Table'
import { Checkbox } from '@/shared/components/atoms/Checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/atoms/Select'
import { 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronUp,
  RefreshCw,
  Download,
  MoreHorizontal,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Users,
  DollarSign,
  ArrowUpDown,
  SortAsc,
  SortDesc
} from 'lucide-react'
import { useApprovalQueue, useBulkApproval } from '../hooks/useApprovalQueue'
import type { FiltroAprovacao, ItemAprovacao } from '../types'

interface ApprovalQueueProps {
  onItemClick?: (item: ItemAprovacao) => void
  onApprovalAction?: (action: 'approve' | 'reject' | 'request-info', items: string[]) => void
  className?: string
}

interface QueueHeaderProps {
  totalItems: number
  selectedItems: string[]
  onSelectAll: (selected: boolean) => void
  onBulkAction: (action: 'approve' | 'reject') => void
  onRefresh: () => void
  onExport: () => void
  hasSelection: boolean
}

interface QueueFiltersProps {
  filters: any
  onFiltersChange: (filters: any) => void
  statusOptions: Array<{ value: string; label: string; count?: number }>
  approverOptions: Array<{ value: string; label: string }>
}

interface QueueTableProps {
  items: ItemAprovacao[]
  selectedItems: string[]
  onItemSelect: (id: string, selected: boolean) => void
  onItemClick?: (item: ItemAprovacao) => void
  onSort: (field: string) => void
  sortField: string
  sortDirection: 'asc' | 'desc'
  loading?: boolean
}

interface PaginationProps {
  currentPage: number
  totalPages: number
  totalItems: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
}

// Header da fila com ações em lote
function QueueHeader({ 
  totalItems, 
  selectedItems, 
  onSelectAll, 
  onBulkAction, 
  onRefresh, 
  onExport,
  hasSelection 
}: QueueHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-semibold text-gray-900">
          Fila de Aprovações
        </h2>
        <Badge variant="secondary" className="text-sm">
          {totalItems} items
        </Badge>
        {selectedItems.length > 0 && (
          <Badge variant="outline" className="text-sm">
            {selectedItems.length} selecionados
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-2">
        {hasSelection && (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onBulkAction('approve')}
              className="gap-2 text-green-600 hover:text-green-700"
            >
              <CheckCircle2 className="w-4 h-4" />
              Aprovar Selecionados
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onBulkAction('reject')}
              className="gap-2 text-red-600 hover:text-red-700"
            >
              <XCircle className="w-4 h-4" />
              Rejeitar Selecionados
            </Button>
            <div className="w-px h-6 bg-gray-300" />
          </>
        )}
        
        <Button variant="outline" size="sm" onClick={onRefresh} className="gap-2">
          <RefreshCw className="w-4 h-4" />
          Atualizar
        </Button>
        
        <Button variant="outline" size="sm" onClick={onExport} className="gap-2">
          <Download className="w-4 h-4" />
          Exportar
        </Button>
      </div>
    </div>
  )
}

// Filtros específicos da fila
function QueueFilters({ filters, onFiltersChange, statusOptions, approverOptions }: QueueFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false)
  
  const queueFilters = [
    {
      key: 'search',
      label: 'Busca',
      type: 'text' as const,
      placeholder: 'Buscar por título, solicitante ou ID...'
    },
    {
      key: 'status',
      label: 'Status',
      type: 'multiselect' as const,
      options: statusOptions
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
    },
    {
      key: 'aprovador',
      label: 'Aprovador',
      type: 'select' as const,
      options: approverOptions
    },
    {
      key: 'valor_range',
      label: 'Valor',
      type: 'numberrange' as const,
      placeholder: 'Filtrar por faixa de valor'
    },
    {
      key: 'data_range',
      label: 'Data Solicitação',
      type: 'daterange' as const,
      placeholder: 'Período de criação'
    },
    {
      key: 'dias_pendente',
      label: 'Dias Pendente',
      type: 'numberrange' as const,
      placeholder: 'Tempo em dias'
    },
    {
      key: 'centro_custo',
      label: 'Centro de Custo',
      type: 'select' as const,
      options: [
        { value: 'all', label: 'Todos os centros' },
        { value: 'TI', label: 'Tecnologia' },
        { value: 'RH', label: 'Recursos Humanos' },
        { value: 'FIN', label: 'Financeiro' }
      ]
    }
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Buscar aprovações..."
            value={filters.search || ''}
            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
            className="pl-10"
          />
        </div>
        <Button
          variant="outline"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="gap-2"
        >
          <Filter className="w-4 h-4" />
          Filtros Avançados
          {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </Button>
      </div>

      {showAdvanced && (
        <AdvancedFilters
          fields={queueFilters}
          values={filters}
          onChange={onFiltersChange}
          showActiveFilters={true}
          showApplyButton={false}
          collapsible={false}
        />
      )}
    </div>
  )
}

// Tabela da fila de aprovações
function QueueTable({ 
  items, 
  selectedItems, 
  onItemSelect, 
  onItemClick, 
  onSort, 
  sortField, 
  sortDirection,
  loading 
}: QueueTableProps) {
  const getSortIcon = (field: string) => {
    if (sortField !== field) return <ArrowUpDown className="w-4 h-4" />
    return sortDirection === 'asc' 
      ? <SortAsc className="w-4 h-4" /> 
      : <SortDesc className="w-4 h-4" />
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="h-16 bg-gray-200 rounded-lg"></div>
          </div>
        ))}
      </div>
    )
  }

  if (!items.length) {
    return (
      <div className="text-center py-12 text-gray-500">
        <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-green-500" />
        <h3 className="text-lg font-medium text-gray-900 mb-1">
          Nenhuma aprovação pendente
        </h3>
        <p>Todas as solicitações estão aprovadas ou não há itens que correspondam aos filtros.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                checked={selectedItems.length === items.length}
                onCheckedChange={(checked) => {
                  // TODO: Implementar select all
                }}
              />
            </TableHead>
            
            <TableHead 
              className="cursor-pointer hover:bg-gray-50"
              onClick={() => onSort('titulo')}
            >
              <div className="flex items-center gap-2">
                Solicitação
                {getSortIcon('titulo')}
              </div>
            </TableHead>
            
            <TableHead>Status</TableHead>
            <TableHead>Prioridade</TableHead>
            
            <TableHead 
              className="cursor-pointer hover:bg-gray-50"
              onClick={() => onSort('solicitante_nome')}
            >
              <div className="flex items-center gap-2">
                Solicitante
                {getSortIcon('solicitante_nome')}
              </div>
            </TableHead>
            
            <TableHead 
              className="cursor-pointer hover:bg-gray-50 text-right"
              onClick={() => onSort('valor_total')}
            >
              <div className="flex items-center justify-end gap-2">
                Valor
                {getSortIcon('valor_total')}
              </div>
            </TableHead>
            
            <TableHead 
              className="cursor-pointer hover:bg-gray-50"
              onClick={() => onSort('dias_pendente')}
            >
              <div className="flex items-center gap-2">
                Tempo
                {getSortIcon('dias_pendente')}
              </div>
            </TableHead>
            
            <TableHead>Workflow</TableHead>
            <TableHead className="w-12">Ações</TableHead>
          </TableRow>
        </TableHeader>
        
        <TableBody>
          {items.map((item) => (
            <TableRow 
              key={item.id} 
              className={cn(
                'hover:bg-gray-50',
                selectedItems.includes(item.id) && 'bg-blue-50'
              )}
            >
              <TableCell>
                <Checkbox
                  checked={selectedItems.includes(item.id)}
                  onCheckedChange={(checked) => onItemSelect(item.id, !!checked)}
                />
              </TableCell>
              
              <TableCell>
                <div>
                  <button
                    onClick={() => onItemClick?.(item)}
                    className="text-left hover:text-blue-600 font-medium truncate max-w-xs"
                  >
                    {item.titulo}
                  </button>
                  <div className="text-xs text-gray-500 mt-1">
                    ID: {item.numero_solicitacao}
                  </div>
                </div>
              </TableCell>
              
              <TableCell>
                <StatusBadge status={item.status} size="sm" />
              </TableCell>
              
              <TableCell>
                <PriorityBadge priority={item.prioridade} size="sm" />
              </TableCell>
              
              <TableCell>
                <div className="flex items-center gap-2">
                  <Users className="w-3 h-3 text-gray-400" />
                  <span className="text-sm">{item.solicitante_nome}</span>
                </div>
              </TableCell>
              
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <DollarSign className="w-3 h-3 text-gray-400" />
                  <span className="font-medium">
                    {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0
                    }).format(item.valor_total)}
                  </span>
                </div>
              </TableCell>
              
              <TableCell>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-gray-400" />
                  <span className={cn(
                    'text-sm',
                    item.dias_pendente > 7 && 'text-amber-600 font-medium',
                    item.dias_pendente > 15 && 'text-red-600 font-semibold'
                  )}>
                    {item.dias_pendente} dias
                  </span>
                  {item.dias_pendente > 15 && (
                    <AlertTriangle className="w-3 h-3 text-red-500" />
                  )}
                </div>
              </TableCell>
              
              <TableCell className="min-w-0">
                {item.workflow_atual && (
                  <div className="max-w-32">
                    <CompactWorkflow
                      currentStep={item.workflow_atual.etapa_atual}
                      totalSteps={item.workflow_atual.total_etapas}
                      currentStepName={item.workflow_atual.etapa_nome}
                    />
                  </div>
                )}
              </TableCell>
              
              <TableCell>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

// Paginação
function Pagination({ 
  currentPage, 
  totalPages, 
  totalItems, 
  pageSize, 
  onPageChange, 
  onPageSizeChange 
}: PaginationProps) {
  const startItem = (currentPage - 1) * pageSize + 1
  const endItem = Math.min(currentPage * pageSize, totalItems)

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4 text-sm text-gray-600">
        <span>
          Mostrando {startItem} a {endItem} de {totalItems} resultados
        </span>
        
        <div className="flex items-center gap-2">
          <span>Por página:</span>
          <Select value={pageSize.toString()} onValueChange={(value) => onPageSizeChange(Number(value))}>
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
        >
          Anterior
        </Button>
        
        <div className="flex items-center gap-1">
          {/* Simple pagination - can be enhanced later */}
          <span className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded">
            {currentPage}
          </span>
          <span className="text-gray-400">de</span>
          <span className="text-sm text-gray-600">{totalPages}</span>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
        >
          Próxima
        </Button>
      </div>
    </div>
  )
}

// Component principal
export function ApprovalQueue({ 
  onItemClick, 
  onApprovalAction, 
  className 
}: ApprovalQueueProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [sortField, setSortField] = useState('data_criacao')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(25)

  const { values: filters, setValues: setFilters } = useAdvancedFilters({
    status: ['pendente'],
    aprovador: 'me'
  })

  // Hook para dados da fila
  const { 
    data: queueData, 
    isLoading, 
    refetch 
  } = useApprovalQueue({
    ...filters,
    sort_by: sortField,
    sort_direction: sortDirection,
    page: currentPage,
    limit: pageSize
  } as FiltroAprovacao)

  // Hook para ações em lote
  const bulkApproval = useBulkApproval()

  // Handlers
  const handleItemSelect = useCallback((id: string, selected: boolean) => {
    setSelectedItems(prev => 
      selected 
        ? [...prev, id]
        : prev.filter(item => item !== id)
    )
  }, [])

  const handleSort = useCallback((field: string) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
    setCurrentPage(1) // Reset to first page when sorting
  }, [sortField])

  const handleBulkAction = useCallback(async (action: 'approve' | 'reject') => {
    if (selectedItems.length === 0) return

    try {
      await bulkApproval.mutateAsync({
        acao: action === 'approve' ? 'aprovar' : 'rejeitar',
        ids: selectedItems,
        comentario: `Ação em lote: ${action === 'approve' ? 'aprovado' : 'rejeitado'}`
      })
      
      setSelectedItems([])
      onApprovalAction?.(action, selectedItems)
    } catch (error) {
      console.error('Erro na ação em lote:', error)
    }
  }, [selectedItems, bulkApproval, onApprovalAction])

  const handleExport = useCallback(() => {
    // TODO: Implementar export
    console.log('Exportar dados com filtros:', filters)
  }, [filters])

  // Dados processados
  const items = queueData?.data || []
  const totalItems = queueData?.pagination?.total || 0
  const totalPages = Math.ceil(totalItems / pageSize)

  // Opções para filtros
  const statusOptions = [
    { value: 'pendente', label: 'Pendente', count: queueData?.meta?.status_counts?.pendente || 0 },
    { value: 'aprovado', label: 'Aprovado', count: queueData?.meta?.status_counts?.aprovado || 0 },
    { value: 'rejeitado', label: 'Rejeitado', count: queueData?.meta?.status_counts?.rejeitado || 0 },
    { value: 'expirado', label: 'Expirado', count: queueData?.meta?.status_counts?.expirado || 0 }
  ]

  const approverOptions = [
    { value: 'me', label: 'Minhas Aprovações' },
    { value: 'all', label: 'Todos os Aprovadores' },
    { value: 'team', label: 'Minha Equipe' }
  ]

  return (
    <div className={cn('space-y-6', className)}>
      <QueueHeader
        totalItems={totalItems}
        selectedItems={selectedItems}
        onSelectAll={(selected) => {
          // TODO: Implementar select all
        }}
        onBulkAction={handleBulkAction}
        onRefresh={refetch}
        onExport={handleExport}
        hasSelection={selectedItems.length > 0}
      />

      <Card>
        <CardContent className="p-6 space-y-4">
          <QueueFilters
            filters={filters}
            onFiltersChange={setFilters}
            statusOptions={statusOptions}
            approverOptions={approverOptions}
          />
          
          <QueueTable
            items={items}
            selectedItems={selectedItems}
            onItemSelect={handleItemSelect}
            onItemClick={onItemClick}
            onSort={handleSort}
            sortField={sortField}
            sortDirection={sortDirection}
            loading={isLoading}
          />
          
          {totalItems > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
              onPageSizeChange={(size) => {
                setPageSize(size)
                setCurrentPage(1)
              }}
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default ApprovalQueue