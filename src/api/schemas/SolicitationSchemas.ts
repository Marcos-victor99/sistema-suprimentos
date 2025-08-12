/**
 * SolicitationSchemas - Esquemas de validação Zod para solicitações
 * Define validações para todos os endpoints de solicitações de compra
 */

import { z } from 'zod'

// Mensagens de erro personalizadas
const messages = {
  required: 'Campo obrigatório',
  title: {
    min: 'Título deve ter pelo menos 3 caracteres',
    max: 'Título deve ter no máximo 200 caracteres'
  },
  description: {
    min: 'Descrição deve ter pelo menos 10 caracteres',
    max: 'Descrição deve ter no máximo 2000 caracteres'
  },
  justification: {
    min: 'Justificativa deve ter pelo menos 20 caracteres',
    max: 'Justificativa deve ter no máximo 1000 caracteres'
  },
  value: {
    positive: 'Valor deve ser positivo',
    max: 'Valor não pode exceder R$ 10.000.000,00'
  },
  priority: 'Prioridade deve ser: baixa, media, alta ou urgente',
  status: 'Status inválido',
  category: 'Categoria deve ter entre 2 e 100 caracteres',
  quantity: {
    min: 'Quantidade deve ser maior que 0',
    max: 'Quantidade não pode exceder 999999'
  }
}

// Validações base
const uuidSchema = z.string().uuid('ID inválido')

const titleSchema = z.string()
  .min(3, messages.title.min)
  .max(200, messages.title.max)
  .trim()

const descriptionSchema = z.string()
  .min(10, messages.description.min)
  .max(2000, messages.description.max)
  .trim()

const justificationSchema = z.string()
  .min(20, messages.justification.min)
  .max(1000, messages.justification.max)
  .trim()

const valueSchema = z.number()
  .positive(messages.value.positive)
  .max(10000000, messages.value.max)

const prioritySchema = z.enum(['baixa', 'media', 'alta', 'urgente'], {
  errorMap: () => ({ message: messages.priority })
})

const statusSchema = z.enum([
  'fila_solicitacao',
  'validacao',
  'cotacao',
  'cotacao_ganhadora',
  'homologacao_tecnica',
  'homologacao_reprovada',
  'aprovacao_solicitante',
  'aprovacao_diretoria',
  'pedido_aprovado',
  'pedido_reprovado',
  'segunda_aprovacao',
  'contrato_oc',
  'pagamento',
  'recebimento',
  'concluido',
  'arquivado_concluido',
  'arquivado_reprovado'
], {
  errorMap: () => ({ message: messages.status })
})

const categorySchema = z.string()
  .min(2, messages.category)
  .max(100, messages.category)
  .trim()
  .optional()

const quantitySchema = z.number()
  .int()
  .min(1, messages.quantity.min)
  .max(999999, messages.quantity.max)

// Schema para criar solicitação
export const CreateSolicitationSchema = z.object({
  titulo: titleSchema,
  descricao: descriptionSchema,
  justificativa: justificationSchema,
  valor_total: valueSchema,
  prioridade: prioritySchema,
  data_necessidade: z.coerce.date()
    .min(new Date(), 'Data de necessidade deve ser futura'),
  centro_custo_id: uuidSchema,
  categoria: categorySchema,
  fornecedor_sugerido: z.string().max(200).trim().optional(),
  observacoes: z.string().max(1000).trim().optional(),
  itens: z.array(z.object({
    descricao: z.string().min(3, 'Descrição do item deve ter pelo menos 3 caracteres'),
    quantidade: quantitySchema,
    valor_unitario: z.number().positive('Valor unitário deve ser positivo'),
    especificacao: z.string().max(500).optional(),
    marca_sugerida: z.string().max(100).optional()
  })).min(1, 'Deve haver pelo menos um item na solicitação')
})

// Schema para atualizar solicitação
export const UpdateSolicitationSchema = z.object({
  titulo: titleSchema.optional(),
  descricao: descriptionSchema.optional(),
  justificativa: justificationSchema.optional(),
  valor_total: valueSchema.optional(),
  prioridade: prioritySchema.optional(),
  data_necessidade: z.coerce.date()
    .min(new Date(), 'Data de necessidade deve ser futura')
    .optional(),
  categoria: categorySchema,
  fornecedor_sugerido: z.string().max(200).trim().optional(),
  observacoes: z.string().max(1000).trim().optional()
}).refine(
  (data) => Object.keys(data).length > 0,
  { message: 'Pelo menos um campo deve ser fornecido para atualização' }
)

// Schema para atualizar status
export const UpdateStatusSchema = z.object({
  status: statusSchema,
  observacoes: z.string().max(1000).trim().optional()
})

// Schema para filtros de busca
export const SolicitationFiltersSchema = z.object({
  status: z.array(statusSchema).optional(),
  prioridade: z.array(prioritySchema).optional(),
  solicitante_id: uuidSchema.optional(),
  centro_custo_id: uuidSchema.optional(),
  data_inicio: z.coerce.date().optional(),
  data_fim: z.coerce.date().optional(),
  valor_min: z.coerce.number().positive().optional(),
  valor_max: z.coerce.number().positive().optional(),
  categoria: z.string().min(1).optional(),
  titulo: z.string().min(1).optional(),
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(10)
}).refine(
  (data) => !data.data_inicio || !data.data_fim || data.data_inicio <= data.data_fim,
  { 
    message: 'Data de início deve ser anterior à data de fim',
    path: ['data_fim']
  }
).refine(
  (data) => !data.valor_min || !data.valor_max || data.valor_min <= data.valor_max,
  { 
    message: 'Valor mínimo deve ser menor que valor máximo',
    path: ['valor_max']
  }
)

// Schema para bulk operations
export const BulkUpdateStatusSchema = z.object({
  solicitacao_ids: z.array(uuidSchema).min(1, 'Pelo menos uma solicitação deve ser selecionada'),
  status: statusSchema,
  observacoes: z.string().max(1000).trim().optional()
})

export const BulkDeleteSchema = z.object({
  solicitacao_ids: z.array(uuidSchema).min(1, 'Pelo menos uma solicitação deve ser selecionada'),
  motivo: z.string().min(10, 'Motivo deve ter pelo menos 10 caracteres')
})

// Schema para parâmetros de rota
export const SolicitationParamsSchema = z.object({
  id: uuidSchema
})

// Schema para stats query
export const StatsQuerySchema = z.object({
  centro_custo_id: uuidSchema.optional(),
  data_inicio: z.coerce.date().optional(),
  data_fim: z.coerce.date().optional()
})

// Schemas de resposta (DTOs)
export const SolicitationItemResponseSchema = z.object({
  id: uuidSchema,
  descricao: z.string(),
  quantidade: z.number(),
  valor_unitario: z.number(),
  valor_total: z.number(),
  especificacao: z.string().nullable(),
  marca_sugerida: z.string().nullable()
})

export const SolicitationResponseSchema = z.object({
  id: uuidSchema,
  titulo: z.string(),
  descricao: z.string(),
  justificativa: z.string(),
  valor_total: z.number(),
  prioridade: prioritySchema,
  status: statusSchema,
  data_necessidade: z.date(),
  categoria: z.string().nullable(),
  fornecedor_sugerido: z.string().nullable(),
  observacoes: z.string().nullable(),
  criado_em: z.date(),
  atualizado_em: z.date().nullable(),
  solicitante: z.object({
    id: uuidSchema,
    nome: z.string(),
    email: z.string().email()
  }),
  centro_custo: z.object({
    id: uuidSchema,
    nome: z.string(),
    codigo: z.string()
  }),
  itens: z.array(SolicitationItemResponseSchema).optional(),
  aprovacoes: z.array(z.object({
    id: uuidSchema,
    status: z.string(),
    data_aprovacao: z.date().nullable(),
    comentarios: z.string().nullable(),
    aprovador: z.object({
      nome: z.string(),
      email: z.string().email()
    })
  })).optional()
})

export const SolicitationStatsResponseSchema = z.object({
  total: z.number(),
  pendentes: z.number(),
  aprovadas: z.number(),
  rejeitadas: z.number(),
  concluidas: z.number(),
  valorTotal: z.number(),
  porStatus: z.record(z.string(), z.number()),
  porPrioridade: z.record(z.string(), z.number())
})

// Tipos TypeScript
export type CreateSolicitationInput = z.infer<typeof CreateSolicitationSchema>
export type UpdateSolicitationInput = z.infer<typeof UpdateSolicitationSchema>
export type UpdateStatusInput = z.infer<typeof UpdateStatusSchema>
export type SolicitationFilters = z.infer<typeof SolicitationFiltersSchema>
export type BulkUpdateStatusInput = z.infer<typeof BulkUpdateStatusSchema>
export type BulkDeleteInput = z.infer<typeof BulkDeleteSchema>
export type SolicitationParams = z.infer<typeof SolicitationParamsSchema>
export type StatsQuery = z.infer<typeof StatsQuerySchema>
export type SolicitationResponse = z.infer<typeof SolicitationResponseSchema>
export type SolicitationStatsResponse = z.infer<typeof SolicitationStatsResponseSchema>

// Validadores de negócio
export const validateSolicitationDates = (data: { data_necessidade: Date }) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  if (data.data_necessidade < today) {
    throw new Error('Data de necessidade deve ser hoje ou no futuro')
  }
}

export const validateSolicitationValue = (data: { valor_total: number }) => {
  if (data.valor_total <= 0) {
    throw new Error('Valor total deve ser positivo')
  }
  
  if (data.valor_total > 10000000) {
    throw new Error('Valor total não pode exceder R$ 10.000.000,00')
  }
}

export const validateSolicitationItems = (itens: CreateSolicitationInput['itens']) => {
  if (!itens || itens.length === 0) {
    throw new Error('Solicitação deve ter pelo menos um item')
  }
  
  const valorCalculado = itens.reduce((total, item) => {
    return total + (item.quantidade * item.valor_unitario)
  }, 0)
  
  return valorCalculado
}

// Função para sanitizar dados
export const sanitizeSolicitationInput = <T>(data: T): T => {
  if (typeof data === 'object' && data !== null) {
    const sanitized = { ...data }
    
    // Normalizar strings
    Object.keys(sanitized).forEach(key => {
      const value = (sanitized as any)[key]
      if (typeof value === 'string') {
        (sanitized as any)[key] = value.trim()
      }
    })
    
    return sanitized
  }
  
  return data
}

// Constantes para validação
export const SOLICITATION_CONSTANTS = {
  MAX_TITLE_LENGTH: 200,
  MAX_DESCRIPTION_LENGTH: 2000,
  MAX_JUSTIFICATION_LENGTH: 1000,
  MAX_VALUE: 10000000,
  MAX_ITEMS: 50,
  MAX_QUANTITY: 999999,
  PRIORITIES: ['baixa', 'media', 'alta', 'urgente'] as const,
  EDITABLE_STATUSES: ['fila_solicitacao', 'validacao'] as const
} as const

export default {
  CreateSolicitationSchema,
  UpdateSolicitationSchema,
  UpdateStatusSchema,
  SolicitationFiltersSchema,
  BulkUpdateStatusSchema,
  BulkDeleteSchema,
  SolicitationParamsSchema,
  StatsQuerySchema,
  SolicitationResponseSchema,
  SolicitationStatsResponseSchema,
  validateSolicitationDates,
  validateSolicitationValue,
  validateSolicitationItems,
  sanitizeSolicitationInput,
  SOLICITATION_CONSTANTS
}