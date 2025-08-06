/**
 * FilterPanel - Painel de filtros avançados para dashboard
 * Suporta múltiplos tipos de filtro com interface compacta
 */

import React, { useState, useCallback } from 'react'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'

export interface FilterField {
  key: string
  label: string
  type: 'text' | 'select' | 'date' | 'dateRange' | 'number' | 'multiSelect' | 'boolean'
  options?: { value: string | number; label: string }[]
  placeholder?: string
  defaultValue?: any
  required?: boolean
  width?: string
}

export interface FilterValues {
  [key: string]: any
}

export interface FilterPanelProps {
  fields: FilterField[]
  values: FilterValues
  onChange: (values: FilterValues) => void
  onReset?: () => void
  onApply?: () => void
  collapsed?: boolean
  onToggleCollapse?: () => void
  showApplyButton?: boolean
  showResetButton?: boolean
  className?: string
}

export function FilterPanel({
  fields,
  values,
  onChange,
  onReset,
  onApply,
  collapsed = false,
  onToggleCollapse,
  showApplyButton = false,
  showResetButton = true,
  className = ''
}: FilterPanelProps) {
  const classes = useThemeClasses()
  const [localValues, setLocalValues] = useState<FilterValues>(values)

  // Helper para atualizar valor
  const handleValueChange = useCallback((key: string, value: any) => {
    const newValues = { ...localValues, [key]: value }
    setLocalValues(newValues)
    
    if (!showApplyButton) {
      onChange(newValues)
    }
  }, [localValues, onChange, showApplyButton])

  // Helper para aplicar filtros
  const handleApply = useCallback(() => {
    onChange(localValues)
    onApply?.()
  }, [localValues, onChange, onApply])

  // Helper para resetar filtros
  const handleReset = useCallback(() => {
    const resetValues = fields.reduce((acc, field) => {
      acc[field.key] = field.defaultValue || (
        field.type === 'boolean' ? false :
        field.type === 'multiSelect' ? [] :
        ''
      )
      return acc
    }, {} as FilterValues)
    
    setLocalValues(resetValues)
    onChange(resetValues)
    onReset?.()
  }, [fields, onChange, onReset])

  // Renderizar campo baseado no tipo
  const renderField = (field: FilterField) => {
    const value = localValues[field.key] ?? field.defaultValue ?? ''
    
    switch (field.type) {
      case 'text':
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleValueChange(field.key, e.target.value)}
            placeholder={field.placeholder}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        )

      case 'number':
        return (
          <input
            type="number"
            value={value}
            onChange={(e) => handleValueChange(field.key, e.target.value ? parseFloat(e.target.value) : '')}
            placeholder={field.placeholder}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        )

      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => handleValueChange(field.key, e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">{field.placeholder || `Selecionar ${field.label}`}</option>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )

      case 'multiSelect':
        const selectedValues = Array.isArray(value) ? value : []
        return (
          <div className="relative">
            <select
              multiple
              value={selectedValues}
              onChange={(e) => {
                const selected = Array.from(e.target.selectedOptions, option => option.value)
                handleValueChange(field.key, selected)
              }}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              size={Math.min(field.options?.length || 3, 4)}
            >
              {field.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {selectedValues.length > 0 && (
              <div className="mt-1 text-xs text-gray-500">
                {selectedValues.length} selecionados
              </div>
            )}
          </div>
        )

      case 'date':
        return (
          <input
            type="date"
            value={value}
            onChange={(e) => handleValueChange(field.key, e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        )

      case 'dateRange':
        const dateRange = value || { start: '', end: '' }
        return (
          <div className="grid grid-cols-2 gap-2">
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => handleValueChange(field.key, { ...dateRange, start: e.target.value })}
              placeholder="Data inicial"
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => handleValueChange(field.key, { ...dateRange, end: e.target.value })}
              placeholder="Data final"
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        )

      case 'boolean':
        return (
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={!!value}
              onChange={(e) => handleValueChange(field.key, e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">{field.placeholder || 'Ativo'}</span>
          </label>
        )

      default:
        return null
    }
  }

  // Contar filtros ativos
  const activeFiltersCount = Object.values(localValues).filter(value => {
    if (Array.isArray(value)) return value.length > 0
    if (typeof value === 'object' && value !== null) {
      return Object.values(value).some(v => v !== '' && v !== null && v !== undefined)
    }
    return value !== '' && value !== null && value !== undefined && value !== false
  }).length

  return (
    <div className={`bg-white border border-gray-200 rounded-lg ${className}`}>
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h3 className="text-sm font-semibold text-gray-900">Filtros</h3>
            {activeFiltersCount > 0 && (
              <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            {showResetButton && activeFiltersCount > 0 && (
              <button
                onClick={handleReset}
                className="text-sm text-gray-600 hover:text-gray-800 font-medium"
              >
                Limpar
              </button>
            )}
            
            {onToggleCollapse && (
              <button
                onClick={onToggleCollapse}
                className="p-1 text-gray-400 hover:text-gray-600 rounded"
              >
                <svg 
                  className={`w-4 h-4 transition-transform ${collapsed ? '' : 'rotate-180'}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      {!collapsed && (
        <div className="p-4">
          {/* Campos de filtro */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-4">
            {fields.map((field) => (
              <div key={field.key} className="space-y-1" style={{ gridColumn: field.width }}>
                <label className="block text-xs font-medium text-gray-700">
                  {field.label}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                {renderField(field)}
              </div>
            ))}
          </div>

          {/* Actions */}
          {showApplyButton && (
            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-gray-200">
              <button
                onClick={() => setLocalValues(values)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Cancelar
              </button>
              <button
                onClick={handleApply}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Aplicar Filtros
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// Filtros pré-configurados para solicitações
export const solicitationFilterFields: FilterField[] = [
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { value: 'pendente', label: 'Pendente' },
      { value: 'em_analise', label: 'Em Análise' },
      { value: 'aprovado', label: 'Aprovado' },
      { value: 'reprovado', label: 'Reprovado' },
      { value: 'concluido', label: 'Concluído' }
    ]
  },
  {
    key: 'prioridade',
    label: 'Prioridade',
    type: 'multiSelect',
    options: [
      { value: 'baixa', label: 'Baixa' },
      { value: 'media', label: 'Média' },
      { value: 'alta', label: 'Alta' },
      { value: 'urgente', label: 'Urgente' }
    ]
  },
  {
    key: 'categoria',
    label: 'Categoria',
    type: 'select',
    options: [
      { value: 'equipamentos', label: 'Equipamentos' },
      { value: 'servicos', label: 'Serviços' },
      { value: 'materiais', label: 'Materiais' },
      { value: 'software', label: 'Software' }
    ]
  },
  {
    key: 'dataRange',
    label: 'Período',
    type: 'dateRange'
  },
  {
    key: 'valorMin',
    label: 'Valor Mínimo',
    type: 'number',
    placeholder: '0,00'
  },
  {
    key: 'valorMax',
    label: 'Valor Máximo',
    type: 'number',
    placeholder: '0,00'
  },
  {
    key: 'solicitante',
    label: 'Solicitante',
    type: 'text',
    placeholder: 'Nome do solicitante'
  },
  {
    key: 'aprovador',
    label: 'Aprovador',
    type: 'select',
    options: [
      { value: 'joao.silva', label: 'João Silva' },
      { value: 'maria.santos', label: 'Maria Santos' },
      { value: 'carlos.oliveira', label: 'Carlos Oliveira' }
    ]
  }
]

export default FilterPanel