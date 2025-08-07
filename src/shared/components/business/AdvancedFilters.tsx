/**
 * Component para filtros avançados reutilizáveis
 */

import React, { useState, useCallback } from 'react'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'
import { Badge } from '@/shared/components/atoms/Badge'
import { 
  Filter, 
  X, 
  Search, 
  Calendar, 
  DollarSign,
  ChevronDown,
  RotateCcw
} from 'lucide-react'

interface FilterOption {
  value: string
  label: string
  count?: number
}

interface FilterField {
  key: string
  label: string
  type: 'text' | 'select' | 'multiselect' | 'date' | 'daterange' | 'number' | 'numberrange'
  options?: FilterOption[]
  placeholder?: string
  defaultValue?: any
}

interface ActiveFilter {
  key: string
  label: string
  value: any
  displayValue: string
}

interface AdvancedFiltersProps {
  fields: FilterField[]
  values: Record<string, any>
  onChange: (values: Record<string, any>) => void
  onApply?: (values: Record<string, any>) => void
  onClear?: () => void
  showActiveFilters?: boolean
  showApplyButton?: boolean
  collapsible?: boolean
  className?: string
}

interface FilterFieldProps {
  field: FilterField
  value: any
  onChange: (value: any) => void
}

// Component para um campo de filtro individual
function FilterField({ field, value, onChange }: FilterFieldProps) {
  const [isOpen, setIsOpen] = useState(false)

  const renderField = () => {
    switch (field.type) {
      case 'text':
        return (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder={field.placeholder || `Buscar ${field.label.toLowerCase()}`}
              value={value || ''}
              onChange={(e) => onChange(e.target.value)}
              className="pl-10"
            />
          </div>
        )

      case 'select':
        return (
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                'w-full px-3 py-2 text-left bg-white border border-gray-300 rounded-md',
                'focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                'flex items-center justify-between'
              )}
            >
              <span className={value ? 'text-gray-900' : 'text-gray-500'}>
                {value 
                  ? field.options?.find(opt => opt.value === value)?.label
                  : field.placeholder || `Selecione ${field.label.toLowerCase()}`
                }
              </span>
              <ChevronDown className={cn(
                'w-4 h-4 text-gray-400 transition-transform',
                isOpen && 'rotate-180'
              )} />
            </button>

            {isOpen && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                <div className="py-1 max-h-60 overflow-y-auto">
                  <button
                    type="button"
                    onClick={() => {
                      onChange('')
                      setIsOpen(false)
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-gray-50 text-gray-500"
                  >
                    Todos
                  </button>
                  {field.options?.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        onChange(option.value)
                        setIsOpen(false)
                      }}
                      className={cn(
                        'w-full px-3 py-2 text-left hover:bg-gray-50',
                        value === option.value && 'bg-blue-50 text-blue-700'
                      )}
                    >
                      <div className="flex justify-between items-center">
                        <span>{option.label}</span>
                        {option.count !== undefined && (
                          <span className="text-xs text-gray-500">
                            ({option.count})
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )

      case 'multiselect':
        const selectedValues = Array.isArray(value) ? value : []
        return (
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                'w-full px-3 py-2 text-left bg-white border border-gray-300 rounded-md',
                'focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
                'flex items-center justify-between'
              )}
            >
              <span className={selectedValues.length > 0 ? 'text-gray-900' : 'text-gray-500'}>
                {selectedValues.length > 0 
                  ? `${selectedValues.length} selecionado${selectedValues.length > 1 ? 's' : ''}`
                  : field.placeholder || `Selecione ${field.label.toLowerCase()}`
                }
              </span>
              <ChevronDown className={cn(
                'w-4 h-4 text-gray-400 transition-transform',
                isOpen && 'rotate-180'
              )} />
            </button>

            {isOpen && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                <div className="py-1 max-h-60 overflow-y-auto">
                  {field.options?.map((option) => {
                    const isSelected = selectedValues.includes(option.value)
                    return (
                      <label
                        key={option.value}
                        className="flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            const newValues = e.target.checked
                              ? [...selectedValues, option.value]
                              : selectedValues.filter(v => v !== option.value)
                            onChange(newValues)
                          }}
                          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="ml-2 flex-1">{option.label}</span>
                        {option.count !== undefined && (
                          <span className="text-xs text-gray-500">
                            ({option.count})
                          </span>
                        )}
                      </label>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        )

      case 'date':
        return (
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="date"
              value={value || ''}
              onChange={(e) => onChange(e.target.value)}
              className="pl-10"
            />
          </div>
        )

      case 'daterange':
        const [startDate, endDate] = Array.isArray(value) ? value : ['', '']
        return (
          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="date"
                placeholder="Data inicial"
                value={startDate || ''}
                onChange={(e) => onChange([e.target.value, endDate])}
                className="pl-10"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="date"
                placeholder="Data final"
                value={endDate || ''}
                onChange={(e) => onChange([startDate, e.target.value])}
                className="pl-10"
              />
            </div>
          </div>
        )

      case 'number':
        return (
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="number"
              placeholder={field.placeholder}
              value={value || ''}
              onChange={(e) => onChange(e.target.value ? parseFloat(e.target.value) : '')}
              className="pl-10"
            />
          </div>
        )

      case 'numberrange':
        const [minValue, maxValue] = Array.isArray(value) ? value : ['', '']
        return (
          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="number"
                placeholder="Valor mínimo"
                value={minValue || ''}
                onChange={(e) => onChange([e.target.value ? parseFloat(e.target.value) : '', maxValue])}
                className="pl-10"
              />
            </div>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="number"
                placeholder="Valor máximo"
                value={maxValue || ''}
                onChange={(e) => onChange([minValue, e.target.value ? parseFloat(e.target.value) : ''])}
                className="pl-10"
              />
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">
        {field.label}
      </label>
      {renderField()}
    </div>
  )
}

// Component principal
export function AdvancedFilters({
  fields,
  values,
  onChange,
  onApply,
  onClear,
  showActiveFilters = true,
  showApplyButton = true,
  collapsible = true,
  className
}: AdvancedFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Calcular filtros ativos
  const activeFilters: ActiveFilter[] = fields
    .filter(field => {
      const value = values[field.key]
      if (Array.isArray(value)) {
        return value.length > 0 && value.some(v => v !== '' && v !== null && v !== undefined)
      }
      return value !== '' && value !== null && value !== undefined
    })
    .map(field => {
      const value = values[field.key]
      let displayValue = ''

      switch (field.type) {
        case 'select':
          displayValue = field.options?.find(opt => opt.value === value)?.label || value
          break
        case 'multiselect':
          const selectedOptions = field.options?.filter(opt => value.includes(opt.value)) || []
          displayValue = selectedOptions.map(opt => opt.label).join(', ')
          break
        case 'daterange':
          const [start, end] = value
          displayValue = `${start || '...'} até ${end || '...'}`
          break
        case 'numberrange':
          const [min, max] = value
          displayValue = `R$ ${min || '...'} - R$ ${max || '...'}`
          break
        case 'date':
          displayValue = new Date(value).toLocaleDateString('pt-BR')
          break
        case 'number':
          displayValue = `R$ ${value.toLocaleString('pt-BR')}`
          break
        default:
          displayValue = String(value)
      }

      return {
        key: field.key,
        label: field.label,
        value,
        displayValue
      }
    })

  const handleFieldChange = useCallback((key: string, value: any) => {
    onChange({
      ...values,
      [key]: value
    })
  }, [values, onChange])

  const handleRemoveFilter = useCallback((key: string) => {
    const newValues = { ...values }
    delete newValues[key]
    onChange(newValues)
  }, [values, onChange])

  const handleClearAll = useCallback(() => {
    onChange({})
    onClear?.()
  }, [onChange, onClear])

  const handleApply = useCallback(() => {
    onApply?.(values)
  }, [values, onApply])

  return (
    <div className={cn('bg-white border border-gray-200 rounded-lg', className)}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <h3 className="font-medium text-gray-900">Filtros</h3>
          {activeFilters.length > 0 && (
            <Badge variant="secondary" className="ml-2">
              {activeFilters.length}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          {activeFilters.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearAll}
              className="text-gray-600"
            >
              <RotateCcw className="w-3 h-3 mr-1" />
              Limpar
            </Button>
          )}
          
          {collapsible && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <ChevronDown className={cn(
                'w-4 h-4 transition-transform',
                isExpanded && 'rotate-180'
              )} />
            </Button>
          )}
        </div>
      </div>

      {/* Active Filters */}
      {showActiveFilters && activeFilters.length > 0 && (
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <div className="flex flex-wrap gap-2">
            {activeFilters.map((filter) => (
              <Badge
                key={filter.key}
                variant="secondary"
                className="flex items-center gap-1 px-2 py-1"
              >
                <span className="text-xs">
                  <strong>{filter.label}:</strong> {filter.displayValue}
                </span>
                <button
                  onClick={() => handleRemoveFilter(filter.key)}
                  className="ml-1 hover:text-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Filter Fields */}
      {(!collapsible || isExpanded) && (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {fields.map((field) => (
              <FilterField
                key={field.key}
                field={field}
                value={values[field.key]}
                onChange={(value) => handleFieldChange(field.key, value)}
              />
            ))}
          </div>

          {/* Apply Button */}
          {showApplyButton && (
            <div className="flex justify-end pt-4 border-t border-gray-200">
              <Button onClick={handleApply}>
                Aplicar Filtros
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// Hook para gerenciar estado dos filtros
export function useAdvancedFilters(initialValues: Record<string, any> = {}) {
  const [values, setValues] = useState(initialValues)

  const updateFilter = useCallback((key: string, value: any) => {
    setValues(prev => ({
      ...prev,
      [key]: value
    }))
  }, [])

  const removeFilter = useCallback((key: string) => {
    setValues(prev => {
      const newValues = { ...prev }
      delete newValues[key]
      return newValues
    })
  }, [])

  const clearFilters = useCallback(() => {
    setValues({})
  }, [])

  const hasActiveFilters = Object.values(values).some(value => {
    if (Array.isArray(value)) {
      return value.length > 0 && value.some(v => v !== '' && v !== null && v !== undefined)
    }
    return value !== '' && value !== null && value !== undefined
  })

  return {
    values,
    setValues,
    updateFilter,
    removeFilter,
    clearFilters,
    hasActiveFilters
  }
}