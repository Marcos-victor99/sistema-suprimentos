/**
 * DataTable - Tabela de alta densidade para dashboard corporativo
 * Recursos: ordenação, paginação, filtros, seleção múltipla, ações em lote
 */

import React, { useState, useMemo } from 'react'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'

export interface TableColumn<T = any> {
  key: string
  title: string
  dataIndex: keyof T
  width?: string | number
  sortable?: boolean
  filterable?: boolean
  render?: (value: any, record: T, index: number) => React.ReactNode
  align?: 'left' | 'center' | 'right'
  fixed?: 'left' | 'right'
  ellipsis?: boolean
}

export interface TableAction<T = any> {
  key: string
  label: string
  icon?: React.ReactNode
  onClick: (record: T) => void
  disabled?: (record: T) => boolean
  danger?: boolean
}

export interface DataTableProps<T = any> {
  columns: TableColumn<T>[]
  data: T[]
  rowKey?: keyof T | ((record: T) => string)
  loading?: boolean
  pagination?: {
    current: number
    pageSize: number
    total: number
    onChange: (page: number, pageSize: number) => void
  }
  selection?: {
    selectedRowKeys: (string | number)[]
    onChange: (selectedRowKeys: (string | number)[], selectedRows: T[]) => void
    type?: 'checkbox' | 'radio'
  }
  actions?: TableAction<T>[]
  bulkActions?: TableAction<T[]>[]
  sortable?: boolean
  filterable?: boolean
  size?: 'small' | 'default' | 'large'
  bordered?: boolean
  striped?: boolean
  className?: string
  emptyText?: string
  onRow?: (record: T, index: number) => React.HTMLAttributes<HTMLTableRowElement>
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  rowKey = 'id',
  loading = false,
  pagination,
  selection,
  actions,
  bulkActions,
  sortable = true,
  filterable = false,
  size = 'default',
  bordered = true,
  striped = true,
  className = '',
  emptyText = 'Nenhum registro encontrado',
  onRow
}: DataTableProps<T>) {
  const classes = useThemeClasses()
  const [sortField, setSortField] = useState<string>('')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [filters, setFilters] = useState<Record<string, any>>({})

  // Helper para obter a chave da linha
  const getRowKey = (record: T, index: number): string => {
    if (typeof rowKey === 'function') {
      return rowKey(record)
    }
    return String(record[rowKey] || index)
  }

  // Dados processados (filtrados e ordenados)
  const processedData = useMemo(() => {
    let result = [...data]

    // Aplicar filtros
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        result = result.filter(record => {
          const recordValue = String(record[key] || '').toLowerCase()
          const filterValue = String(value).toLowerCase()
          return recordValue.includes(filterValue)
        })
      }
    })

    // Aplicar ordenação
    if (sortField) {
      result.sort((a, b) => {
        const aValue = a[sortField]
        const bValue = b[sortField]
        
        let comparison = 0
        if (aValue < bValue) comparison = -1
        if (aValue > bValue) comparison = 1
        
        return sortOrder === 'desc' ? -comparison : comparison
      })
    }

    return result
  }, [data, filters, sortField, sortOrder])

  // Handler para ordenação
  const handleSort = (dataIndex: string) => {
    if (sortField === dataIndex) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(dataIndex)
      setSortOrder('asc')
    }
  }

  // Classes de tamanho
  const sizeClasses = {
    small: 'text-xs',
    default: 'text-sm',
    large: 'text-base'
  }

  const paddingClasses = {
    small: 'px-2 py-1.5',
    default: 'px-3 py-2',
    large: 'px-4 py-3'
  }

  // Renderizar ações
  const renderActions = (record: T) => {
    if (!actions || actions.length === 0) return null

    return (
      <div className="flex items-center space-x-1">
        {actions.map((action) => (
          <button
            key={action.key}
            onClick={() => action.onClick(record)}
            disabled={action.disabled?.(record)}
            className={`
              inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs transition-colors
              ${action.danger 
                ? 'text-red-600 hover:bg-red-50 hover:text-red-700' 
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-700'
              }
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
            title={action.label}
          >
            {action.icon}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-lg overflow-hidden ${className}`}>
      {/* Header com ações em lote */}
      {selection && bulkActions && selection.selectedRowKeys.length > 0 && (
        <div className="px-6 py-3 bg-blue-50 border-b border-blue-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700 font-medium">
              {selection.selectedRowKeys.length} itens selecionados
            </span>
            <div className="flex space-x-2">
              {bulkActions.map((action) => (
                <button
                  key={action.key}
                  onClick={() => {
                    const selectedRows = data.filter((record) => 
                      selection.selectedRowKeys.includes(getRowKey(record, 0))
                    )
                    action.onClick(selectedRows)
                  }}
                  className={`
                    inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-lg transition-colors
                    ${action.danger
                      ? 'text-red-600 bg-red-50 hover:bg-red-100'
                      : 'text-blue-600 bg-blue-50 hover:bg-blue-100'
                    }
                  `}
                >
                  {action.icon && <span className="mr-1">{action.icon}</span>}
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tabela */}
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Header */}
          <thead className="bg-gray-50">
            <tr>
              {/* Coluna de seleção */}
              {selection && (
                <th className={`${paddingClasses[size]} text-left`} style={{ width: '48px' }}>
                  {selection.type !== 'radio' && (
                    <input
                      type="checkbox"
                      checked={
                        selection.selectedRowKeys.length === processedData.length && 
                        processedData.length > 0
                      }
                      onChange={(e) => {
                        if (e.target.checked) {
                          const allKeys = processedData.map((record, index) => getRowKey(record, index))
                          selection.onChange(allKeys, processedData)
                        } else {
                          selection.onChange([], [])
                        }
                      }}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                  )}
                </th>
              )}

              {/* Colunas de dados */}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`
                    ${paddingClasses[size]} font-semibold text-gray-700 bg-gray-50
                    ${column.align === 'center' ? 'text-center' : column.align === 'right' ? 'text-right' : 'text-left'}
                    ${column.sortable && sortable ? 'cursor-pointer hover:bg-gray-100' : ''}
                    ${sizeClasses[size]}
                  `}
                  style={{ width: column.width }}
                  onClick={() => column.sortable && sortable && handleSort(String(column.dataIndex))}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column.title}</span>
                    {column.sortable && sortable && (
                      <div className="flex flex-col">
                        <svg 
                          className={`w-3 h-3 ${sortField === column.dataIndex && sortOrder === 'asc' ? 'text-blue-600' : 'text-gray-400'}`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M5.293 9.707a1 1 0 011.414 0L10 6.414l3.293 3.293a1 1 0 001.414-1.414l-4-4a1 1 0 00-1.414 0l-4 4a1 1 0 000 1.414z" />
                        </svg>
                        <svg 
                          className={`w-3 h-3 -mt-1 ${sortField === column.dataIndex && sortOrder === 'desc' ? 'text-blue-600' : 'text-gray-400'}`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M14.707 10.293a1 1 0 00-1.414 0L10 13.586 6.707 10.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l4-4a1 1 0 000-1.414z" />
                        </svg>
                      </div>
                    )}
                  </div>
                </th>
              ))}

              {/* Coluna de ações */}
              {actions && actions.length > 0 && (
                <th className={`${paddingClasses[size]} text-center ${sizeClasses[size]}`} style={{ width: `${actions.length * 40}px` }}>
                  Ações
                </th>
              )}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {loading ? (
              <tr>
                <td 
                  colSpan={
                    columns.length + 
                    (selection ? 1 : 0) + 
                    (actions?.length ? 1 : 0)
                  } 
                  className="px-6 py-8 text-center text-gray-500"
                >
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mr-2"></div>
                    Carregando...
                  </div>
                </td>
              </tr>
            ) : processedData.length === 0 ? (
              <tr>
                <td 
                  colSpan={
                    columns.length + 
                    (selection ? 1 : 0) + 
                    (actions?.length ? 1 : 0)
                  } 
                  className="px-6 py-8 text-center text-gray-500"
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              processedData.map((record, index) => {
                const key = getRowKey(record, index)
                const rowProps = onRow?.(record, index) || {}
                const isSelected = selection?.selectedRowKeys.includes(key) || false

                return (
                  <tr
                    key={key}
                    {...rowProps}
                    className={`
                      ${striped && index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                      ${bordered ? 'border-b border-gray-200' : ''}
                      ${isSelected ? 'bg-blue-50' : ''}
                      hover:bg-gray-50 transition-colors
                      ${rowProps.className || ''}
                    `}
                  >
                    {/* Coluna de seleção */}
                    {selection && (
                      <td className={paddingClasses[size]}>
                        <input
                          type={selection.type || 'checkbox'}
                          checked={isSelected}
                          onChange={(e) => {
                            if (selection.type === 'radio') {
                              selection.onChange([key], [record])
                            } else {
                              const newSelectedKeys = e.target.checked
                                ? [...selection.selectedRowKeys, key]
                                : selection.selectedRowKeys.filter(k => k !== key)
                              
                              const newSelectedRows = data.filter((r) => 
                                newSelectedKeys.includes(getRowKey(r, 0))
                              )
                              
                              selection.onChange(newSelectedKeys, newSelectedRows)
                            }
                          }}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                      </td>
                    )}

                    {/* Colunas de dados */}
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={`
                          ${paddingClasses[size]} ${sizeClasses[size]}
                          ${column.align === 'center' ? 'text-center' : column.align === 'right' ? 'text-right' : 'text-left'}
                          ${column.ellipsis ? 'truncate max-w-0' : ''}
                        `}
                        style={{ width: column.width }}
                      >
                        {column.render 
                          ? column.render(record[column.dataIndex], record, index)
                          : String(record[column.dataIndex] || '')
                        }
                      </td>
                    ))}

                    {/* Coluna de ações */}
                    {actions && actions.length > 0 && (
                      <td className={`${paddingClasses[size]} text-center`}>
                        {renderActions(record)}
                      </td>
                    )}
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Paginação */}
      {pagination && (
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Mostrando {Math.min((pagination.current - 1) * pagination.pageSize + 1, pagination.total)} a{' '}
            {Math.min(pagination.current * pagination.pageSize, pagination.total)} de{' '}
            {pagination.total} registros
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => pagination.onChange(pagination.current - 1, pagination.pageSize)}
              disabled={pagination.current <= 1}
              className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Anterior
            </button>
            
            <span className="text-sm text-gray-600">
              Página {pagination.current} de {Math.ceil(pagination.total / pagination.pageSize)}
            </span>
            
            <button
              onClick={() => pagination.onChange(pagination.current + 1, pagination.pageSize)}
              disabled={pagination.current >= Math.ceil(pagination.total / pagination.pageSize)}
              className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Próximo
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default DataTable