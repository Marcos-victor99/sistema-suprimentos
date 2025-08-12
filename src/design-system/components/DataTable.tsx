/**
 * DataTable Component - Design System
 * Componente profissional de tabela com funcionalidades avançadas
 */

import React, { forwardRef, ReactNode, useState, useMemo } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Card } from './Card'
import { Button } from './Button'

// ===== TYPES =====

export interface TableColumn<T = any> {
  key: string
  title: string
  dataIndex: string
  width?: string | number
  minWidth?: string | number
  maxWidth?: string | number
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
  filterable?: boolean
  render?: (value: any, record: T, index: number) => ReactNode
  headerRender?: () => ReactNode
  ellipsis?: boolean
  fixed?: 'left' | 'right'
  className?: string
  headerClassName?: string
}

export interface TableAction<T = any> {
  key: string
  label: string
  icon?: ReactNode
  onClick: (record: T) => void
  disabled?: (record: T) => boolean
  visible?: (record: T) => boolean
  danger?: boolean
  className?: string
}

export interface TableSelection<T = any> {
  selectedRowKeys: (string | number)[]
  onChange: (selectedRowKeys: (string | number)[], selectedRows: T[]) => void
  type?: 'checkbox' | 'radio'
  fixed?: boolean
  columnWidth?: number
  getCheckboxProps?: (record: T) => { disabled?: boolean }
}

export interface TablePagination {
  current: number
  pageSize: number
  total: number
  showSizeChanger?: boolean
  showQuickJumper?: boolean
  showTotal?: (total: number, range: [number, number]) => ReactNode
  onChange: (page: number, pageSize: number) => void
  pageSizeOptions?: number[]
}

export interface TableSort {
  field: string
  order: 'asc' | 'desc'
}

export interface TableFilter {
  [key: string]: any
}

// ===== TABLE VARIANTS =====

const tableVariants = cva(
  ['w-full border-collapse'],
  {
    variants: {
      size: {
        sm: '[&_th]:h-8 [&_th]:text-xs [&_td]:h-10 [&_td]:text-sm',
        md: '[&_th]:h-10 [&_th]:text-sm [&_td]:h-12 [&_td]:text-sm',
        lg: '[&_th]:h-12 [&_th]:text-sm [&_td]:h-14 [&_td]:text-base',
      },
      
      variant: {
        default: '',
        bordered: '[&_th]:border [&_td]:border',
        striped: '[&_tbody_tr:nth-child(even)]:bg-neutral-50',
      },
      
      density: {
        compact: '[&_th]:px-2 [&_td]:px-2',
        default: '[&_th]:px-4 [&_td]:px-4',
        comfortable: '[&_th]:px-6 [&_td]:px-6',
      },
    },
    
    defaultVariants: {
      size: 'md',
      variant: 'default',
      density: 'default',
    },
  }
)

// ===== DATA TABLE PROPS =====

export interface DataTableProps<T = any>
  extends Omit<React.TableHTMLAttributes<HTMLTableElement>, 'onChange'>,
    VariantProps<typeof tableVariants> {
  
  // Dados principais
  data: T[]
  columns: TableColumn<T>[]
  rowKey: string | ((record: T) => string | number)
  
  // Funcionalidades
  actions?: TableAction<T>[]
  bulkActions?: TableAction<T[]>[]
  selection?: TableSelection<T>
  pagination?: TablePagination
  
  // Controle de estado
  loading?: boolean
  empty?: ReactNode
  
  // Eventos
  onRow?: (record: T, index: number) => React.HTMLAttributes<HTMLTableRowElement>
  onHeaderRow?: (columns: TableColumn<T>[], index: number) => React.HTMLAttributes<HTMLTableRowElement>
  
  // Sorting e Filtering
  sortable?: boolean
  filterable?: boolean
  onSort?: (sort: TableSort | null) => void
  onFilter?: (filters: TableFilter) => void
  
  // Visual
  title?: ReactNode
  footer?: ReactNode
  scroll?: {
    x?: number | string
    y?: number | string
  }
  
  // Acessibilidade
  'aria-label'?: string
  caption?: string
}

// ===== SORT ICON =====

const SortIcon = ({ 
  direction, 
  active, 
  className 
}: { 
  direction?: 'asc' | 'desc'; 
  active?: boolean; 
  className?: string;
}) => (
  <div className={cn('flex flex-col items-center justify-center ml-1', className)}>
    <svg 
      className={cn('w-3 h-3 -mb-0.5', active && direction === 'asc' ? 'text-indigo-600' : 'text-neutral-400')} 
      fill="currentColor" 
      viewBox="0 0 12 12"
    >
      <path d="M6 0l4 6H2z" />
    </svg>
    <svg 
      className={cn('w-3 h-3', active && direction === 'desc' ? 'text-indigo-600' : 'text-neutral-400')} 
      fill="currentColor" 
      viewBox="0 0 12 12"
    >
      <path d="M6 12L2 6h8z" />
    </svg>
  </div>
)

// ===== SELECTION CELL =====

const SelectionCell = <T,>({ 
  record, 
  selection, 
  index 
}: { 
  record: T; 
  selection: TableSelection<T>; 
  index: number;
}) => {
  const rowKey = typeof selection.selectedRowKeys[0] === 'string' ? 
    (record as any)[selection.selectedRowKeys[0]] : 
    index
  
  const isSelected = selection.selectedRowKeys.includes(rowKey)
  const checkboxProps = selection.getCheckboxProps?.(record) || {}
  
  const handleChange = (checked: boolean) => {
    const newSelectedKeys = checked
      ? [...selection.selectedRowKeys, rowKey]
      : selection.selectedRowKeys.filter(key => key !== rowKey)
    
    const newSelectedRows = newSelectedKeys.map(key => {
      const recordIndex = typeof key === 'string' ? 
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).tableData?.findIndex((r: any) => r[key] === key) || 0 : 
        key as number
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (window as any).tableData?.[recordIndex] || record
    })
    
    selection.onChange(newSelectedKeys, newSelectedRows)
  }
  
  return (
    <td className="w-12 text-center">
      <input
        type={selection.type || 'checkbox'}
        checked={isSelected}
        onChange={(e) => handleChange(e.target.checked)}
        disabled={checkboxProps.disabled}
        className="rounded border-neutral-300 text-indigo-600 focus:ring-indigo-500"
      />
    </td>
  )
}

// ===== ACTIONS CELL =====

const ActionsCell = <T,>({ 
  record, 
  actions, 
  index 
}: { 
  record: T; 
  actions: TableAction<T>[]; 
  index: number;
}) => {
  const visibleActions = actions.filter(action => 
    action.visible ? action.visible(record) : true
  )
  
  if (visibleActions.length === 0) return <td></td>
  
  return (
    <td className="w-32 text-right">
      <div className="flex items-center justify-end gap-1">
        {visibleActions.slice(0, 2).map(action => (
          <Button
            key={action.key}
            size="iconSm"
            variant={action.danger ? 'destructive' : 'ghost'}
            onClick={() => action.onClick(record)}
            disabled={action.disabled?.(record)}
            aria-label={action.label}
            className={action.className}
          >
            {action.icon}
          </Button>
        ))}
        
        {visibleActions.length > 2 && (
          <Button
            size="iconSm"
            variant="ghost"
            aria-label="Mais ações"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </Button>
        )}
      </div>
    </td>
  )
}

// ===== EMPTY STATE =====

const EmptyState = ({ empty }: { empty?: ReactNode }) => (
  <div className="flex flex-col items-center justify-center py-12 text-neutral-500">
    {empty || (
      <>
        <svg className="w-12 h-12 mb-4 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <p className="text-sm font-medium">Nenhum dado encontrado</p>
        <p className="text-xs text-neutral-400 mt-1">
          Não há registros para exibir no momento
        </p>
      </>
    )}
  </div>
)

// ===== LOADING STATE =====

const LoadingState = ({ columns, hasSelection, hasActions }: { 
  columns: TableColumn[]; 
  hasSelection: boolean; 
  hasActions: boolean;
}) => (
  <>
    {Array.from({ length: 5 }).map((_, index) => (
      <tr key={index} className="animate-pulse">
        {hasSelection && (
          <td className="w-12 text-center">
            <div className="w-4 h-4 bg-neutral-200 rounded mx-auto"></div>
          </td>
        )}
        {columns.map(column => (
          <td key={column.key} className="px-4 py-3">
            <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
          </td>
        ))}
        {hasActions && (
          <td className="w-32 text-right">
            <div className="flex justify-end gap-1">
              <div className="w-6 h-6 bg-neutral-200 rounded"></div>
              <div className="w-6 h-6 bg-neutral-200 rounded"></div>
            </div>
          </td>
        )}
      </tr>
    ))}
  </>
)

// ===== PAGINATION =====

const TablePagination = ({ pagination }: { pagination: TablePagination }) => {
  const { current, pageSize, total, onChange } = pagination
  const totalPages = Math.ceil(total / pageSize)
  const startItem = (current - 1) * pageSize + 1
  const endItem = Math.min(current * pageSize, total)
  
  return (
    <div className="flex items-center justify-between px-6 py-4 border-t border-neutral-200">
      <div className="flex items-center gap-4 text-sm text-neutral-600">
        <span>
          Mostrando {startItem} a {endItem} de {total} registros
        </span>
      </div>
      
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => onChange(current - 1, pageSize)}
          disabled={current <= 1}
        >
          Anterior
        </Button>
        
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.min(totalPages, 5) }, (_, index) => {
            const page = index + 1
            return (
              <Button
                key={page}
                size="sm"
                variant={current === page ? 'primary' : 'ghost'}
                onClick={() => onChange(page, pageSize)}
              >
                {page}
              </Button>
            )
          })}
        </div>
        
        <Button
          size="sm"
          variant="outline"
          onClick={() => onChange(current + 1, pageSize)}
          disabled={current >= totalPages}
        >
          Próximo
        </Button>
      </div>
    </div>
  )
}

// ===== DATA TABLE COMPONENT =====

/**
 * DataTable Component
 * 
 * @example
 * ```tsx
 * const columns = [
 *   {
 *     key: 'name',
 *     title: 'Nome',
 *     dataIndex: 'name',
 *     sortable: true
 *   },
 *   {
 *     key: 'status',
 *     title: 'Status',
 *     dataIndex: 'status',
 *     render: (status) => <Badge variant={status}>{status}</Badge>
 *   }
 * ]
 * 
 * <DataTable
 *   data={data}
 *   columns={columns}
 *   rowKey="id"
 *   pagination={{
 *     current: 1,
 *     pageSize: 10,
 *     total: 100,
 *     onChange: (page, size) => {}
 *   }}
 * />
 * ```
 */
export const DataTable = forwardRef<HTMLDivElement, DataTableProps>(
  (
    {
      data,
      columns,
      rowKey,
      actions,
      bulkActions,
      selection,
      pagination,
      loading = false,
      empty,
      size,
      variant,
      density,
      title,
      footer,
      scroll,
      onRow,
      onHeaderRow,
      className,
      caption,
      ...props
    },
    ref
  ) => {
    const [sortConfig, setSortConfig] = useState<TableSort | null>(null)
    
    // Store data globally for selection (temporary solution)
    React.useEffect(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).tableData = data
    }, [data])
    
    // Get row key
    const getRowKey = (record: any, index: number) => {
      if (typeof rowKey === 'string') {
        return record[rowKey]
      }
      return rowKey(record)
    }
    
    // Handle sort
    const handleSort = (columnKey: string) => {
      const newSort = sortConfig?.field === columnKey
        ? sortConfig.order === 'asc' 
          ? { field: columnKey, order: 'desc' as const }
          : null
        : { field: columnKey, order: 'asc' as const }
      
      setSortConfig(newSort)
    }
    
    // Sorted data
    const sortedData = useMemo(() => {
      if (!sortConfig) return data
      
      const { field, order } = sortConfig
      return [...data].sort((a, b) => {
        const aValue = a[field]
        const bValue = b[field]
        
        if (aValue < bValue) return order === 'asc' ? -1 : 1
        if (aValue > bValue) return order === 'asc' ? 1 : -1
        return 0
      })
    }, [data, sortConfig])
    
    const hasSelection = !!selection
    const hasActions = !!actions && actions.length > 0
    const isEmpty = !loading && data.length === 0
    
    return (
      <Card ref={ref} size="none" className={cn('overflow-hidden', className)} {...props}>
        {/* Title */}
        {title && (
          <div className="px-6 py-4 border-b border-neutral-200">
            {title}
          </div>
        )}
        
        {/* Bulk Actions */}
        {bulkActions && selection && selection.selectedRowKeys.length > 0 && (
          <div className="px-6 py-3 bg-indigo-50 border-b border-indigo-200">
            <div className="flex items-center gap-3">
              <span className="text-sm text-indigo-700">
                {selection.selectedRowKeys.length} item(s) selecionado(s)
              </span>
              {bulkActions.map(action => (
                <Button
                  key={action.key}
                  size="sm"
                  variant={action.danger ? 'destructive' : 'outline'}
                  leftIcon={action.icon}
                  onClick={() => {
                    const selectedRows = selection.selectedRowKeys.map(key => {
                      return data.find(record => getRowKey(record, 0) === key)
                    }).filter(Boolean)
                    action.onClick(selectedRows as any[])
                  }}
                  className={action.className}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </div>
        )}
        
        {/* Table Container */}
        <div className={cn(
          'overflow-auto',
          scroll?.x && 'overflow-x-auto',
          scroll?.y && 'overflow-y-auto'
        )} style={{
          maxHeight: scroll?.y,
          maxWidth: scroll?.x,
        }}>
          <table className={tableVariants({ size, variant, density })}>
            {caption && <caption className="sr-only">{caption}</caption>}
            
            {/* Header */}
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr {...onHeaderRow?.(columns, 0)}>
                {hasSelection && (
                  <th className="w-12 text-center py-3">
                    <input
                      type="checkbox"
                      checked={selection.selectedRowKeys.length === data.length && data.length > 0}
                      onChange={(e) => {
                        const allKeys = data.map((record, index) => getRowKey(record, index))
                        selection.onChange(
                          e.target.checked ? allKeys : [],
                          e.target.checked ? data : []
                        )
                      }}
                      className="rounded border-neutral-300 text-indigo-600 focus:ring-indigo-500"
                    />
                  </th>
                )}
                
                {columns.map(column => (
                  <th
                    key={column.key}
                    className={cn(
                      'py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider',
                      column.align === 'center' && 'text-center',
                      column.align === 'right' && 'text-right',
                      column.sortable && 'cursor-pointer hover:bg-neutral-100',
                      column.headerClassName
                    )}
                    style={{
                      width: column.width,
                      minWidth: column.minWidth,
                      maxWidth: column.maxWidth,
                    }}
                    onClick={column.sortable ? () => handleSort(column.dataIndex) : undefined}
                  >
                    <div className="flex items-center">
                      {column.headerRender ? column.headerRender() : column.title}
                      {column.sortable && (
                        <SortIcon
                          direction={sortConfig?.field === column.dataIndex ? sortConfig.order : undefined}
                          active={sortConfig?.field === column.dataIndex}
                        />
                      )}
                    </div>
                  </th>
                ))}
                
                {hasActions && (
                  <th className="w-32 py-3 text-right text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Ações
                  </th>
                )}
              </tr>
            </thead>
            
            {/* Body */}
            <tbody className="bg-white divide-y divide-neutral-200">
              {loading ? (
                <LoadingState 
                  columns={columns} 
                  hasSelection={hasSelection} 
                  hasActions={hasActions} 
                />
              ) : isEmpty ? (
                <tr>
                  <td colSpan={columns.length + (hasSelection ? 1 : 0) + (hasActions ? 1 : 0)}>
                    <EmptyState empty={empty} />
                  </td>
                </tr>
              ) : (
                sortedData.map((record, index) => (
                  <tr
                    key={getRowKey(record, index)}
                    className="hover:bg-neutral-50 transition-colors"
                    {...onRow?.(record, index)}
                  >
                    {hasSelection && (
                      <SelectionCell record={record} selection={selection} index={index} />
                    )}
                    
                    {columns.map(column => (
                      <td
                        key={column.key}
                        className={cn(
                          'py-3 text-sm text-neutral-900',
                          column.align === 'center' && 'text-center',
                          column.align === 'right' && 'text-right',
                          column.ellipsis && 'truncate max-w-0',
                          column.className
                        )}
                        style={{
                          width: column.width,
                          minWidth: column.minWidth,
                          maxWidth: column.maxWidth,
                        }}
                      >
                        {column.render
                          ? column.render(record[column.dataIndex], record, index)
                          : record[column.dataIndex]
                        }
                      </td>
                    ))}
                    
                    {hasActions && (
                      <ActionsCell record={record} actions={actions} index={index} />
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Footer */}
        {footer && (
          <div className="px-6 py-4 border-t border-neutral-200">
            {footer}
          </div>
        )}
        
        {/* Pagination */}
        {pagination && !isEmpty && (
          <TablePagination pagination={pagination} />
        )}
      </Card>
    )
  }
)

DataTable.displayName = 'DataTable'

// ===== EXPORT =====

export { tableVariants }
export type {
  DataTableProps,
  TableColumn,
  TableAction,
  TableSelection,
  TablePagination,
  TableSort,
  TableFilter,
}

export default DataTable