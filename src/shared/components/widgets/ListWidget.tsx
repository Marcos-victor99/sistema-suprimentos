/**
 * ListWidget - Widget para exibição de listas interativas
 * Suporta filtros, ordenação, paginação e ações em lote
 */

import React, { useState, useMemo } from 'react'
import WidgetShell, { WidgetShellProps, WidgetAction } from './WidgetShell'

export interface ListItem {
  id: string | number
  [key: string]: any
}

export interface ListColumn {
  key: string
  label: string
  width?: string | number
  sortable?: boolean
  filterable?: boolean
  render?: (value: any, item: ListItem) => React.ReactNode
  align?: 'left' | 'center' | 'right'
}

export interface ListWidgetProps extends Omit<WidgetShellProps, 'children'> {
  data: ListItem[]
  columns: ListColumn[]
  
  // Configurações visuais
  showHeader?: boolean
  striped?: boolean
  hoverable?: boolean
  compact?: boolean
  maxHeight?: string | number
  
  // Funcionalidades
  searchable?: boolean
  searchPlaceholder?: string
  sortable?: boolean
  selectable?: boolean
  multiSelect?: boolean
  
  // Paginação
  paginated?: boolean
  pageSize?: number
  
  // Ações
  onRowClick?: (item: ListItem) => void
  onSelectionChange?: (selectedIds: (string | number)[]) => void
  rowActions?: (item: ListItem) => WidgetAction[]
  bulkActions?: WidgetAction[]
  
  // Estado inicial
  initialSort?: { column: string; direction: 'asc' | 'desc' }
  selectedIds?: (string | number)[]
  
  // Customização
  emptyMessage?: string
  loadingRows?: number
}

export function ListWidget({
  data,
  columns,
  showHeader = true,
  striped = true,
  hoverable = true,
  compact = false,
  maxHeight,
  searchable = false,
  searchPlaceholder = "Buscar...",
  sortable = true,
  selectable = false,
  multiSelect = false,
  paginated = false,
  pageSize = 10,
  onRowClick,
  onSelectionChange,
  rowActions,
  bulkActions = [],
  initialSort,
  selectedIds = [],
  emptyMessage = "Nenhum item encontrado",
  loadingRows = 0,
  ...shellProps
}: ListWidgetProps) {
  
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState<{ column: string; direction: 'asc' | 'desc' } | null>(
    initialSort || null
  )
  const [currentPage, setCurrentPage] = useState(1)
  const [selected, setSelected] = useState<(string | number)[]>(selectedIds)

  // Filtrar dados baseado na busca
  const filteredData = useMemo(() => {
    if (!searchTerm) return data
    
    return data.filter(item =>
      columns.some(column =>
        String(item[column.key]).toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
  }, [data, searchTerm, columns])

  // Ordenar dados
  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData

    return [...filteredData].sort((a, b) => {
      const aVal = a[sortConfig.column]
      const bVal = b[sortConfig.column]

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1
      return 0
    })
  }, [filteredData, sortConfig])

  // Paginar dados
  const paginatedData = useMemo(() => {
    if (!paginated) return sortedData
    
    const start = (currentPage - 1) * pageSize
    return sortedData.slice(start, start + pageSize)
  }, [sortedData, paginated, currentPage, pageSize])

  // Total de páginas
  const totalPages = Math.ceil(sortedData.length / pageSize)

  const handleSort = (columnKey: string) => {
    if (!sortable) return
    
    setSortConfig(prev => {
      if (prev?.column === columnKey) {
        return prev.direction === 'asc'
          ? { column: columnKey, direction: 'desc' }
          : null
      }
      return { column: columnKey, direction: 'asc' }
    })
  }

  const handleSelectRow = (id: string | number) => {
    if (!selectable) return

    let newSelected: (string | number)[]
    
    if (multiSelect) {
      newSelected = selected.includes(id)
        ? selected.filter(s => s !== id)
        : [...selected, id]
    } else {
      newSelected = selected.includes(id) ? [] : [id]
    }
    
    setSelected(newSelected)
    onSelectionChange?.(newSelected)
  }

  const handleSelectAll = () => {
    if (!multiSelect) return
    
    const allIds = paginatedData.map(item => item.id)
    const newSelected = selected.length === allIds.length ? [] : allIds
    setSelected(newSelected)
    onSelectionChange?.(newSelected)
  }

  const renderCell = (item: ListItem, column: ListColumn) => {
    const value = item[column.key]
    
    if (column.render) {
      return column.render(value, item)
    }
    
    return value
  }

  const SortIcon = ({ column }: { column: string }) => {
    if (!sortConfig || sortConfig.column !== column) {
      return (
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      )
    }
    
    return (
      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d={sortConfig.direction === 'asc' 
                ? "M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
                : "M3 4h13M3 8h9m-9 4h9m4 4l4-4m0 0l4 4m-4-4v12"} />
      </svg>
    )
  }

  // Renderizar estado de loading
  if (loadingRows > 0) {
    return (
      <WidgetShell {...shellProps}>
        <div className="space-y-2">
          {Array.from({ length: loadingRows }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-full"></div>
            </div>
          ))}
        </div>
      </WidgetShell>
    )
  }

  return (
    <WidgetShell
      {...shellProps}
      headerActions={
        <div className="flex items-center space-x-2">
          {searchable && (
            <div className="relative">
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
              <svg className="absolute left-2.5 top-2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          )}
          {selected.length > 0 && bulkActions.length > 0 && (
            <div className="flex items-center space-x-1">
              <span className="text-sm text-gray-600">
                {selected.length} selecionado{selected.length > 1 ? 's' : ''}
              </span>
              {bulkActions.map(action => (
                <button
                  key={action.id}
                  onClick={action.onClick}
                  className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
      }
    >
      <div 
        className="overflow-auto"
        style={{ maxHeight: maxHeight }}
      >
        <table className="w-full">
          {showHeader && (
            <thead className="bg-gray-50">
              <tr>
                {selectable && multiSelect && (
                  <th className="px-4 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selected.length === paginatedData.length && paginatedData.length > 0}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </th>
                )}
                {columns.map(column => (
                  <th
                    key={column.key}
                    className={`px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                      column.sortable !== false && sortable ? 'cursor-pointer hover:bg-gray-100' : ''
                    }`}
                    style={{ width: column.width, textAlign: column.align }}
                    onClick={() => column.sortable !== false && handleSort(column.key)}
                  >
                    <div className="flex items-center space-x-1">
                      <span>{column.label}</span>
                      {column.sortable !== false && sortable && <SortIcon column={column.key} />}
                    </div>
                  </th>
                ))}
                {rowActions && (
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                )}
              </tr>
            </thead>
          )}
          
          <tbody className={`divide-y divide-gray-200 ${striped ? 'divide-y' : ''}`}>
            {paginatedData.map((item, index) => (
              <tr
                key={item.id}
                className={`
                  ${striped && index % 2 === 0 ? 'bg-white' : striped ? 'bg-gray-50' : 'bg-white'}
                  ${hoverable ? 'hover:bg-blue-50' : ''}
                  ${onRowClick ? 'cursor-pointer' : ''}
                  ${selected.includes(item.id) ? 'bg-blue-100' : ''}
                  ${compact ? 'h-10' : 'h-12'}
                `}
                onClick={() => onRowClick?.(item)}
              >
                {selectable && (
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(item.id)}
                      onChange={() => handleSelectRow(item.id)}
                      onClick={(e) => e.stopPropagation()}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                )}
                {columns.map(column => (
                  <td
                    key={column.key}
                    className="px-4 py-3 text-sm text-gray-900"
                    style={{ textAlign: column.align }}
                  >
                    {renderCell(item, column)}
                  </td>
                ))}
                {rowActions && (
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-1">
                      {rowActions(item).map(action => (
                        <button
                          key={action.id}
                          onClick={(e) => {
                            e.stopPropagation()
                            action.onClick()
                          }}
                          className="p-1 text-gray-400 hover:text-gray-600"
                          title={action.label}
                        >
                          {action.icon}
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {sortedData.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            {emptyMessage}
          </div>
        )}
      </div>

      {paginated && totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Mostrando {((currentPage - 1) * pageSize) + 1} a {Math.min(currentPage * pageSize, sortedData.length)} de {sortedData.length} resultados
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Anterior
            </button>
            <span className="px-3 py-1 text-sm">
              {currentPage} de {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Próximo
            </button>
          </div>
        </div>
      )}
    </WidgetShell>
  )
}

export default ListWidget