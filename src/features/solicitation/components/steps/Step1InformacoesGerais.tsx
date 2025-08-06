import React, { useEffect } from 'react'
import { useFormContext, Controller } from 'react-hook-form'
import { Input, Badge, Alert } from '@/shared/components/atoms'
import { useWizard } from '../../context/WizardProvider'
import { Step1Data, Prioridade } from '../../types/wizard.types'
import { cn } from '@/shared/lib/utils'

/**
 * Opções de prioridade
 */
const prioridadeOptions = [
  { value: Prioridade.BAIXA, label: 'Baixa', description: 'Não urgente, pode aguardar' },
  { value: Prioridade.MEDIA, label: 'Média', description: 'Prazo normal de entrega' },
  { value: Prioridade.ALTA, label: 'Alta', description: 'Prazo mais curto necessário' },
  { value: Prioridade.URGENTE, label: 'Urgente', description: 'Necessário com máxima prioridade' }
]

/**
 * Opções de categoria (mock - em produção viria da API)
 */
const categoriaOptions = [
  { value: 'equipamentos', label: 'Equipamentos' },
  { value: 'materiais', label: 'Materiais' },
  { value: 'servicos', label: 'Serviços' },
  { value: 'software', label: 'Software' },
  { value: 'manutencao', label: 'Manutenção' },
  { value: 'outros', label: 'Outros' }
]

/**
 * Centros de custo (mock - em produção viria da API)
 */
const centrosCusto = [
  { id: '123e4567-e89b-12d3-a456-426614174000', nome: 'TI - Tecnologia' },
  { id: '123e4567-e89b-12d3-a456-426614174001', nome: 'RH - Recursos Humanos' },
  { id: '123e4567-e89b-12d3-a456-426614174002', nome: 'ADM - Administrativo' },
  { id: '123e4567-e89b-12d3-a456-426614174003', nome: 'MKT - Marketing' },
  { id: '123e4567-e89b-12d3-a456-426614174004', nome: 'FIN - Financeiro' },
  { id: '123e4567-e89b-12d3-a456-426614174005', nome: 'OPE - Operacional' }
]

/**
 * Campo de seleção customizado para prioridade
 */
const PrioridadeSelector: React.FC<{
  value?: Prioridade
  onChange: (value: Prioridade) => void
  error?: string
}> = ({ value, onChange, error }) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Prioridade *
      </label>
      <div className="grid grid-cols-2 gap-3">
        {prioridadeOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              'p-3 border rounded-lg text-left transition-colors',
              'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1',
              value === option.value
                ? 'border-blue-500 bg-blue-50 text-blue-900'
                : 'border-gray-300 bg-white text-gray-900 hover:border-gray-400'
            )}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">{option.label}</div>
                <div className="text-sm text-gray-500 mt-1">{option.description}</div>
              </div>
              <Badge 
                variant={
                  option.value === 'urgente' ? 'danger' : 
                  option.value === 'alta' ? 'warning' :
                  option.value === 'media' ? 'info' : 'secondary'
                }
                size="sm"
              >
                {option.label}
              </Badge>
            </div>
          </button>
        ))}
      </div>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

/**
 * Campo de seleção para centro de custo
 */
const CentroCustoSelect: React.FC<{
  value?: string
  onChange: (value: string) => void
  error?: string
}> = ({ value, onChange, error }) => {
  return (
    <div className="space-y-2">
      <label htmlFor="centro_custo" className="block text-sm font-medium text-gray-700">
        Centro de Custo *
      </label>
      <select
        id="centro_custo"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'block w-full px-3 py-2 border rounded-md shadow-sm',
          'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
          'disabled:bg-gray-50 disabled:text-gray-500',
          error ? 'border-red-300' : 'border-gray-300'
        )}
      >
        <option value="">Selecione um centro de custo</option>
        {centrosCusto.map((centro) => (
          <option key={centro.id} value={centro.id}>
            {centro.nome}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

/**
 * Campo de seleção para categoria
 */
const CategoriaSelect: React.FC<{
  value?: string
  onChange: (value: string) => void
  error?: string
}> = ({ value, onChange, error }) => {
  return (
    <div className="space-y-2">
      <label htmlFor="categoria" className="block text-sm font-medium text-gray-700">
        Categoria *
      </label>
      <select
        id="categoria"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'block w-full px-3 py-2 border rounded-md shadow-sm',
          'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
          'disabled:bg-gray-50 disabled:text-gray-500',
          error ? 'border-red-300' : 'border-gray-300'
        )}
      >
        <option value="">Selecione uma categoria</option>
        {categoriaOptions.map((categoria) => (
          <option key={categoria.value} value={categoria.value}>
            {categoria.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

/**
 * Componente da Etapa 1: Informações Gerais
 */
export const Step1InformacoesGerais: React.FC = () => {
  const { updateStepData } = useWizard()
  const { 
    register, 
    formState: { errors }, 
    watch, 
    control,
    setValue,
    getValues
  } = useFormContext<{ step1: Step1Data }>()
  
  // Watch all fields para auto-save
  const watchedData = watch('step1')
  
  // Auto-save quando dados mudarem
  useEffect(() => {
    if (watchedData && Object.keys(watchedData).length > 0) {
      updateStepData(1, watchedData)
    }
  }, [watchedData, updateStepData])
  
  // Calcular data mínima (hoje)
  const hoje = new Date().toISOString().split('T')[0]
  
  return (
    <div className="space-y-6">
      {/* Header da etapa */}
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-xl font-semibold text-gray-900">
          Informações Gerais
        </h2>
        <p className="text-gray-600 mt-1">
          Preencha os dados básicos da sua solicitação de compra
        </p>
      </div>
      
      {/* Informações importantes */}
      <Alert
        variant="info"
        title="Dica"
        description="Seja específico no título e detalhado na descrição. Isso agilizará a análise da sua solicitação."
        size="sm"
      />
      
      <div className="grid grid-cols-1 gap-6">
        {/* Título */}
        <div>
          <Input
            label="Título da Solicitação *"
            placeholder="Ex: Aquisição de notebooks para equipe de TI"
            errorMessage={errors.step1?.titulo?.message}
            {...register('step1.titulo')}
          />
          <p className="text-xs text-gray-500 mt-1">
            Use um título claro que descreva resumidamente o que está sendo solicitado
          </p>
        </div>
        
        {/* Descrição */}
        <div>
          <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 mb-2">
            Descrição *
          </label>
          <textarea
            id="descricao"
            rows={4}
            className={cn(
              'block w-full px-3 py-2 border rounded-md shadow-sm resize-vertical',
              'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
              'placeholder:text-gray-400',
              errors.step1?.descricao ? 'border-red-300' : 'border-gray-300'
            )}
            placeholder="Descreva detalhadamente o que está sendo solicitado, incluindo especificações técnicas, quantidades, etc..."
            {...register('step1.descricao')}
          />
          {errors.step1?.descricao && (
            <p className="text-sm text-red-600 mt-1">{errors.step1.descricao.message}</p>
          )}
          <p className="text-xs text-gray-500 mt-1">
            Inclua todas as informações relevantes sobre os produtos/serviços solicitados
          </p>
        </div>
        
        {/* Justificativa */}
        <div>
          <label htmlFor="justificativa" className="block text-sm font-medium text-gray-700 mb-2">
            Justificativa *
          </label>
          <textarea
            id="justificativa"
            rows={3}
            className={cn(
              'block w-full px-3 py-2 border rounded-md shadow-sm resize-vertical',
              'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
              'placeholder:text-gray-400',
              errors.step1?.justificativa ? 'border-red-300' : 'border-gray-300'
            )}
            placeholder="Explique por que esta compra é necessária e como ela beneficiará a empresa..."
            {...register('step1.justificativa')}
          />
          {errors.step1?.justificativa && (
            <p className="text-sm text-red-600 mt-1">{errors.step1.justificativa.message}</p>
          )}
          <p className="text-xs text-gray-500 mt-1">
            Justifique a necessidade da compra e os benefícios esperados
          </p>
        </div>
        
        {/* Grid com campos menores */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Prioridade */}
          <div className="md:col-span-2">
            <Controller
              name="step1.prioridade"
              control={control}
              render={({ field, fieldState }) => (
                <PrioridadeSelector
                  value={field.value}
                  onChange={field.onChange}
                  error={fieldState.error?.message}
                />
              )}
            />
          </div>
          
          {/* Centro de Custo */}
          <Controller
            name="step1.centro_custo_id"
            control={control}
            render={({ field, fieldState }) => (
              <CentroCustoSelect
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />
          
          {/* Categoria */}
          <Controller
            name="step1.categoria"
            control={control}
            render={({ field, fieldState }) => (
              <CategoriaSelect
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />
          
          {/* Data de Necessidade */}
          <div className="md:col-span-2">
            <Input
              type="date"
              label="Data de Necessidade *"
              min={hoje}
              errorMessage={errors.step1?.data_necessidade?.message}
              {...register('step1.data_necessidade')}
            />
            <p className="text-xs text-gray-500 mt-1">
              Quando você precisa receber os itens solicitados?
            </p>
          </div>
        </div>
      </div>
      
      {/* Resumo dos dados preenchidos */}
      {watchedData && Object.keys(watchedData).length > 0 && (
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-sm font-medium text-gray-900 mb-3">
            Resumo das Informações
          </h3>
          <div className="space-y-2 text-sm">
            {watchedData.titulo && (
              <div><span className="text-gray-500">Título:</span> {watchedData.titulo}</div>
            )}
            {watchedData.prioridade && (
              <div className="flex items-center space-x-2">
                <span className="text-gray-500">Prioridade:</span>
                <Badge 
                  variant={
                    watchedData.prioridade === Prioridade.URGENTE ? 'danger' : 
                    watchedData.prioridade === Prioridade.ALTA ? 'warning' :
                    watchedData.prioridade === Prioridade.MEDIA ? 'info' : 'secondary'
                  }
                  size="sm"
                >
                  {prioridadeOptions.find(p => p.value === watchedData.prioridade)?.label}
                </Badge>
              </div>
            )}
            {watchedData.categoria && (
              <div><span className="text-gray-500">Categoria:</span> {
                categoriaOptions.find(c => c.value === watchedData.categoria)?.label
              }</div>
            )}
            {watchedData.data_necessidade && (
              <div><span className="text-gray-500">Data necessária:</span> {
                new Date(watchedData.data_necessidade + 'T00:00:00').toLocaleDateString('pt-BR')
              }</div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Step1InformacoesGerais