import { z } from 'zod'

/**
 * Schema para Etapa 1: Informações Gerais
 */
export const Step1Schema = z.object({
  titulo: z.string()
    .min(3, 'Título deve ter ao menos 3 caracteres')
    .max(100, 'Título deve ter no máximo 100 caracteres'),
  
  descricao: z.string()
    .min(10, 'Descrição deve ter ao menos 10 caracteres')
    .max(1000, 'Descrição deve ter no máximo 1000 caracteres'),
  
  justificativa: z.string()
    .min(10, 'Justificativa deve ter ao menos 10 caracteres')
    .max(500, 'Justificativa deve ter no máximo 500 caracteres'),
  
  prioridade: z.enum(['baixa', 'media', 'alta', 'urgente'], {
    required_error: 'Selecione uma prioridade',
    invalid_type_error: 'Prioridade inválida'
  }),
  
  centro_custo_id: z.string()
    .uuid('ID do centro de custo deve ser válido')
    .min(1, 'Selecione um centro de custo'),
  
  categoria: z.string()
    .min(1, 'Selecione uma categoria')
    .max(50, 'Categoria muito longa'),
  
  data_necessidade: z.string()
    .refine((date) => {
      const today = new Date()
      const selectedDate = new Date(date)
      return selectedDate >= today
    }, 'Data de necessidade deve ser futura')
})

/**
 * Schema para Etapa 2: Itens da Solicitação
 */
const ItemSchema = z.object({
  descricao: z.string()
    .min(3, 'Descrição deve ter ao menos 3 caracteres')
    .max(200, 'Descrição muito longa'),
  
  quantidade: z.number()
    .min(1, 'Quantidade deve ser maior que 0')
    .max(9999, 'Quantidade muito alta')
    .int('Quantidade deve ser um número inteiro'),
  
  unidade_medida: z.enum(['unidade', 'kg', 'metro', 'litro', 'caixa', 'pacote', 'outro'], {
    required_error: 'Selecione uma unidade de medida'
  }),
  
  especificacoes_tecnicas: z.string()
    .optional()
    .or(z.literal(''))
    .transform(val => val === '' ? undefined : val),
  
  marca_referencia: z.string()
    .optional()
    .or(z.literal(''))
    .transform(val => val === '' ? undefined : val),
  
  observacoes: z.string()
    .optional()
    .or(z.literal(''))
    .transform(val => val === '' ? undefined : val),
  
  valor_estimado: z.number()
    .min(0.01, 'Valor deve ser maior que R$ 0,01')
    .max(999999.99, 'Valor muito alto')
    .optional()
})

export const Step2Schema = z.object({
  itens: z.array(ItemSchema)
    .min(1, 'Adicione ao menos um item')
    .max(20, 'Máximo de 20 itens por solicitação')
    .refine((itens) => {
      // Verificar se não há descrições duplicadas
      const descricoes = itens.map(item => item.descricao.toLowerCase().trim())
      return descricoes.length === new Set(descricoes).size
    }, 'Não pode haver itens com descrições iguais')
})

/**
 * Schema para Etapa 3: Documentos e Anexos
 */
export const Step3Schema = z.object({
  cotacoes: z.array(z.object({
    fornecedor: z.string()
      .min(2, 'Nome do fornecedor muito curto')
      .max(100, 'Nome do fornecedor muito longo'),
    
    valor_total: z.number()
      .min(0.01, 'Valor deve ser maior que R$ 0,01')
      .max(999999.99, 'Valor muito alto'),
    
    prazo_entrega: z.number()
      .min(1, 'Prazo deve ser ao menos 1 dia')
      .max(365, 'Prazo muito longo')
      .int('Prazo deve ser um número inteiro'),
    
    observacoes: z.string()
      .optional()
      .or(z.literal(''))
      .transform(val => val === '' ? undefined : val),
    
    arquivo_url: z.string()
      .url('URL do arquivo deve ser válida')
      .optional()
  }))
  .min(1, 'Adicione ao menos uma cotação')
  .max(5, 'Máximo de 5 cotações')
  .refine((cotacoes) => {
    // Verificar se não há fornecedores duplicados
    const fornecedores = cotacoes.map(c => c.fornecedor.toLowerCase().trim())
    return fornecedores.length === new Set(fornecedores).size
  }, 'Não pode haver cotações do mesmo fornecedor'),

  documentos_adicionais: z.array(z.object({
    nome: z.string()
      .min(1, 'Nome do documento é obrigatório')
      .max(100, 'Nome muito longo'),
    
    tipo: z.enum(['especificacao', 'catalogo', 'orcamento', 'outros'], {
      required_error: 'Selecione o tipo do documento'
    }),
    
    arquivo_url: z.string()
      .url('URL do arquivo deve ser válida'),
    
    descricao: z.string()
      .optional()
      .or(z.literal(''))
      .transform(val => val === '' ? undefined : val)
  }))
  .max(10, 'Máximo de 10 documentos adicionais')
  .optional(),

  observacoes_gerais: z.string()
    .max(500, 'Observações muito longas')
    .optional()
    .or(z.literal(''))
    .transform(val => val === '' ? undefined : val)
})

/**
 * Schema para Etapa 4: Revisão e Confirmação
 */
export const Step4Schema = z.object({
  confirmacao_dados: z.boolean()
    .refine(val => val === true, 'Você deve confirmar que os dados estão corretos'),
  
  aceito_termos: z.boolean()
    .refine(val => val === true, 'Você deve aceitar os termos e condições'),
  
  notificar_aprovadores: z.boolean()
    .default(true),
  
  comentarios_finais: z.string()
    .max(300, 'Comentários muito longos')
    .optional()
    .or(z.literal(''))
    .transform(val => val === '' ? undefined : val)
})

/**
 * Schema completo do wizard
 */
export const WizardCompleteSchema = z.object({
  step1: Step1Schema,
  step2: Step2Schema,
  step3: Step3Schema,
  step4: Step4Schema
})

/**
 * Types inferidos dos schemas
 */
export type Step1Data = z.infer<typeof Step1Schema>
export type Step2Data = z.infer<typeof Step2Schema>
export type Step3Data = z.infer<typeof Step3Schema>
export type Step4Data = z.infer<typeof Step4Schema>
export type WizardCompleteData = z.infer<typeof WizardCompleteSchema>

/**
 * Type para um item da solicitação
 */
export type ItemSolicitacao = z.infer<typeof ItemSchema>

/**
 * Configuração de cada etapa
 */
export interface WizardStep {
  id: number
  title: string
  description: string
  icon: React.ReactNode
  schema: z.ZodSchema
  isOptional?: boolean
}

/**
 * Estado do wizard
 */
export interface WizardState {
  currentStep: number
  completedSteps: number[]
  data: Partial<WizardCompleteData>
  isLoading: boolean
  errors: Record<string, string[]>
  lastSaved?: Date
}

/**
 * Configurações do auto-save
 */
export interface AutoSaveConfig {
  enabled: boolean
  interval: number // em milissegundos
  key: string // chave no localStorage
  throttleMs: number // throttle para evitar saves excessivos
}

/**
 * Resultado da validação de uma etapa
 */
export interface StepValidationResult {
  isValid: boolean
  errors: Record<string, string[]>
  data: any
}

/**
 * Actions para o contexto do wizard
 */
export interface WizardActions {
  // Navegação
  goToStep: (step: number) => Promise<boolean>
  nextStep: () => Promise<boolean>
  previousStep: () => void
  
  // Dados
  updateStepData: (step: number, data: any) => void
  validateStep: (step: number) => Promise<StepValidationResult>
  validateAllSteps: () => Promise<boolean>
  
  // Auto-save
  saveProgress: () => void
  loadProgress: () => void
  clearProgress: () => void
  
  // Submit
  submitWizard: () => Promise<boolean>
  
  // Utilitários
  reset: () => void
  setLoading: (loading: boolean) => void
}

/**
 * Context do wizard
 */
export interface WizardContextValue extends WizardState, WizardActions {
  steps: WizardStep[]
  autoSaveConfig: AutoSaveConfig
}

/**
 * Props do provider do wizard
 */
export interface WizardProviderProps {
  children: React.ReactNode
  autoSaveConfig?: Partial<AutoSaveConfig>
  onComplete?: (data: WizardCompleteData) => Promise<void>
  onError?: (error: Error) => void
  initialData?: Partial<WizardCompleteData>
}

/**
 * Status de validação de campo
 */
export type FieldValidationStatus = 'valid' | 'invalid' | 'pending' | 'untouched'

/**
 * Metadata para controle de estado de campos
 */
export interface FieldMeta {
  touched: boolean
  dirty: boolean
  validated: boolean
  status: FieldValidationStatus
  lastValidated?: Date
}

/**
 * Enums para facilitar uso
 */
export enum WizardSteps {
  INFORMACOES_GERAIS = 1,
  ITENS = 2,
  DOCUMENTOS = 3,
  REVISAO = 4
}

export enum Prioridade {
  BAIXA = 'baixa',
  MEDIA = 'media', 
  ALTA = 'alta',
  URGENTE = 'urgente'
}

export enum UnidadeMedida {
  UNIDADE = 'unidade',
  KG = 'kg',
  METRO = 'metro',
  LITRO = 'litro',
  CAIXA = 'caixa',
  PACOTE = 'pacote',
  OUTRO = 'outro'
}

export enum TipoDocumento {
  ESPECIFICACAO = 'especificacao',
  CATALOGO = 'catalogo',
  ORCAMENTO = 'orcamento',
  OUTROS = 'outros'
}