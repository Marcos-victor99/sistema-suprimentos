/**
 * ApprovalSchemas - Esquemas de validação Zod para aprovações
 * Define validações para todos os endpoints de aprovações
 */

import { z } from 'zod'

// Mensagens de erro personalizadas
const messages = {
  required: 'Campo obrigatório',
  comments: {
    min: 'Comentário deve ter pelo menos 5 caracteres',
    max: 'Comentário deve ter no máximo 1000 caracteres'
  },
  status: 'Status deve ser: pendente, aprovado ou rejeitado',
  level: {
    min: 'Nível deve ser maior que 0',
    max: 'Nível não pode exceder 10'
  },
  reason: {
    min: 'Motivo deve ter pelo menos 10 caracteres',
    max: 'Motivo deve ter no máximo 500 caracteres'
  }
}

// Validações base
const uuidSchema = z.string().uuid('ID inválido')

const approvalStatusSchema = z.enum(['pendente', 'aprovado', 'rejeitado'], {
  errorMap: () => ({ message: messages.status })
})

const commentsSchema = z.string()
  .min(5, messages.comments.min)
  .max(1000, messages.comments.max)
  .trim()

const levelSchema = z.number()
  .int()
  .min(1, messages.level.min)
  .max(10, messages.level.max)

// Schema para criar aprovação
export const CreateApprovalSchema = z.object({
  solicitacao_id: uuidSchema,
  aprovador_id: uuidSchema,
  nivel: levelSchema,
  data_limite: z.coerce.date()
    .min(new Date(), 'Data limite deve ser futura')
    .optional(),
  comentarios: commentsSchema.optional()
})

// Schema para aprovar
export const ApproveSchema = z.object({
  comentarios: commentsSchema.optional()
})

// Schema para rejeitar (comentário obrigatório)
export const RejectSchema = z.object({
  comentarios: commentsSchema.refine(
    (val) => val && val.length >= 10,
    { message: 'Comentário é obrigatório para rejeição e deve ter pelo menos 10 caracteres' }
  )
})

// Schema para solicitar mais informações
export const RequestMoreInfoSchema = z.object({
  comentarios: commentsSchema.refine(
    (val) => val && val.length >= 20,
    { message: 'Comentário detalhado é obrigatório ao solicitar mais informações (mín. 20 caracteres)' }
  ),
  campos_solicitados: z.array(z.string()).optional(),
  prazo_resposta: z.coerce.date()
    .min(new Date(), 'Prazo de resposta deve ser futuro')
    .optional()
})

// Schema para filtros de aprovação
export const ApprovalFiltersSchema = z.object({
  status: z.array(approvalStatusSchema).optional(),
  aprovador_id: uuidSchema.optional(),
  solicitacao_id: uuidSchema.optional(),
  nivel: levelSchema.optional(),
  data_inicio: z.coerce.date().optional(),
  data_fim: z.coerce.date().optional(),
  valor_min: z.coerce.number().positive().optional(),
  valor_max: z.coerce.number().positive().optional(),
  prioridade: z.array(z.enum(['baixa', 'media', 'alta', 'urgente'])).optional(),
  vencidas: z.coerce.boolean().optional(),
  urgentes: z.coerce.boolean().optional(),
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
export const BulkApprovalSchema = z.object({
  aprovacao_ids: z.array(uuidSchema).min(1, 'Pelo menos uma aprovação deve ser selecionada'),
  acao: z.enum(['aprovar', 'rejeitar'], {
    errorMap: () => ({ message: 'Ação deve ser: aprovar ou rejeitar' })
  }),
  comentarios: z.string().optional()
}).refine(
  (data) => data.acao !== 'rejeitar' || (data.comentarios && data.comentarios.length >= 10),
  { 
    message: 'Comentário é obrigatório para rejeições em lote (mín. 10 caracteres)',
    path: ['comentarios']
  }
)

// Schema para delegação de aprovação
export const DelegateApprovalSchema = z.object({
  aprovacao_ids: z.array(uuidSchema).min(1, 'Pelo menos uma aprovação deve ser selecionada'),
  novo_aprovador_id: uuidSchema,
  motivo: z.string()
    .min(10, 'Motivo da delegação deve ter pelo menos 10 caracteres')
    .max(500, 'Motivo da delegação deve ter no máximo 500 caracteres'),
  data_limite: z.coerce.date()
    .min(new Date(), 'Data limite deve ser futura')
    .optional()
})

// Schema para parâmetros de rota
export const ApprovalParamsSchema = z.object({
  id: uuidSchema
})

export const SolicitationApprovalParamsSchema = z.object({
  solicitationId: uuidSchema
})

// Schema para configuração de fluxo de aprovação
export const ApprovalFlowConfigSchema = z.object({
  centro_custo_id: uuidSchema,
  valor_minimo: z.number().min(0),
  valor_maximo: z.number().positive(),
  niveis: z.array(z.object({
    nivel: levelSchema,
    aprovador_id: uuidSchema,
    valor_limite: z.number().positive().optional(),
    obrigatorio: z.boolean().default(true),
    prazo_dias: z.number().int().min(1).max(30).optional()
  })).min(1, 'Deve ter pelo menos um nível de aprovação')
}).refine(
  (data) => data.valor_minimo < data.valor_maximo,
  { 
    message: 'Valor mínimo deve ser menor que valor máximo',
    path: ['valor_maximo']
  }
)

// Schemas de resposta (DTOs)
export const ApprovalResponseSchema = z.object({
  id: uuidSchema,
  solicitacao_id: uuidSchema,
  aprovador_id: uuidSchema,
  nivel: z.number(),
  status: approvalStatusSchema,
  data_aprovacao: z.date().nullable(),
  data_limite: z.date().nullable(),
  comentarios: z.string().nullable(),
  observacoes_internas: z.string().nullable(),
  criado_em: z.date(),
  atualizado_em: z.date().nullable(),
  solicitacao: z.object({
    id: uuidSchema,
    titulo: z.string(),
    valor_total: z.number(),
    prioridade: z.enum(['baixa', 'media', 'alta', 'urgente']),
    status: z.string(),
    data_necessidade: z.date(),
    solicitante: z.object({
      nome: z.string(),
      email: z.string().email()
    }),
    centro_custo: z.object({
      nome: z.string(),
      codigo: z.string()
    })
  }),
  aprovador: z.object({
    id: uuidSchema,
    nome: z.string(),
    email: z.string().email(),
    papel: z.string()
  })
})

export const ApprovalStatsResponseSchema = z.object({
  pendentes: z.number(),
  aprovadas: z.number(),
  rejeitadas: z.number(),
  total: z.number(),
  tempoMedioAprovacao: z.number(),
  urgentes: z.number(),
  vencidas: z.number(),
  aprovacoesPorDia: z.array(z.object({
    data: z.string(),
    aprovadas: z.number(),
    rejeitadas: z.number()
  })),
  aprovacoesPorValor: z.object({
    ate_1000: z.number(),
    ate_5000: z.number(),
    ate_10000: z.number(),
    acima_10000: z.number()
  })
})

export const ApprovalWorkflowResponseSchema = z.object({
  solicitacao_id: uuidSchema,
  fluxo_completo: z.boolean(),
  nivel_atual: z.number(),
  proximos_aprovadores: z.array(z.object({
    nivel: z.number(),
    aprovador: z.object({
      id: uuidSchema,
      nome: z.string(),
      email: z.string().email()
    }),
    status: z.string(),
    data_limite: z.date().nullable()
  })),
  historico: z.array(z.object({
    nivel: z.number(),
    aprovador: z.object({
      nome: z.string(),
      email: z.string().email()
    }),
    status: z.string(),
    data_aprovacao: z.date().nullable(),
    comentarios: z.string().nullable()
  }))
})

// Tipos TypeScript
export type CreateApprovalInput = z.infer<typeof CreateApprovalSchema>
export type ApproveInput = z.infer<typeof ApproveSchema>
export type RejectInput = z.infer<typeof RejectSchema>
export type RequestMoreInfoInput = z.infer<typeof RequestMoreInfoSchema>
export type ApprovalFilters = z.infer<typeof ApprovalFiltersSchema>
export type BulkApprovalInput = z.infer<typeof BulkApprovalSchema>
export type DelegateApprovalInput = z.infer<typeof DelegateApprovalSchema>
export type ApprovalParams = z.infer<typeof ApprovalParamsSchema>
export type SolicitationApprovalParams = z.infer<typeof SolicitationApprovalParamsSchema>
export type ApprovalFlowConfig = z.infer<typeof ApprovalFlowConfigSchema>
export type ApprovalResponse = z.infer<typeof ApprovalResponseSchema>
export type ApprovalStatsResponse = z.infer<typeof ApprovalStatsResponseSchema>
export type ApprovalWorkflowResponse = z.infer<typeof ApprovalWorkflowResponseSchema>

// Validadores de negócio
export const validateApprovalPermissions = (
  userId: string, 
  approval: { aprovador_id: string; status: string }
) => {
  if (approval.aprovador_id !== userId) {
    throw new Error('Usuário não tem permissão para esta aprovação')
  }
  
  if (approval.status !== 'pendente') {
    throw new Error('Aprovação já foi processada')
  }
}

export const validateApprovalDeadline = (dataLimite?: Date) => {
  if (dataLimite && dataLimite < new Date()) {
    throw new Error('Aprovação vencida - não pode ser processada')
  }
}

export const validateApprovalLevel = (
  nivel: number, 
  nivelAnterior?: number
) => {
  if (nivelAnterior && nivel <= nivelAnterior) {
    throw new Error('Nível de aprovação deve ser sequencial')
  }
}

export const validateBulkApprovalPermissions = (
  userId: string,
  approvals: Array<{ aprovador_id: string; status: string }>
) => {
  const invalidApprovals = approvals.filter(
    approval => approval.aprovador_id !== userId || approval.status !== 'pendente'
  )
  
  if (invalidApprovals.length > 0) {
    throw new Error('Algumas aprovações não podem ser processadas pelo usuário atual')
  }
}

// Função para calcular urgência de aprovação
export const calculateApprovalUrgency = (
  prioridade: string,
  dataLimite?: Date,
  valorTotal?: number
): number => {
  let urgencia = 0
  
  // Pontos por prioridade
  switch (prioridade) {
    case 'urgente': urgencia += 40; break
    case 'alta': urgencia += 30; break
    case 'media': urgencia += 20; break
    case 'baixa': urgencia += 10; break
  }
  
  // Pontos por prazo
  if (dataLimite) {
    const diasRestantes = Math.ceil(
      (dataLimite.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    )
    
    if (diasRestantes <= 1) urgencia += 30
    else if (diasRestantes <= 3) urgencia += 20
    else if (diasRestantes <= 7) urgencia += 10
  }
  
  // Pontos por valor
  if (valorTotal) {
    if (valorTotal >= 100000) urgencia += 20
    else if (valorTotal >= 50000) urgencia += 15
    else if (valorTotal >= 10000) urgencia += 10
    else if (valorTotal >= 5000) urgencia += 5
  }
  
  return Math.min(urgencia, 100) // Máximo 100 pontos
}

// Função para sanitizar dados
export const sanitizeApprovalInput = <T>(data: T): T => {
  if (typeof data === 'object' && data !== null) {
    const sanitized = { ...data }
    
    // Normalizar comentários
    if ('comentarios' in sanitized && typeof sanitized.comentarios === 'string') {
      sanitized.comentarios = sanitized.comentarios.trim()
    }
    
    return sanitized
  }
  
  return data
}

// Constantes
export const APPROVAL_CONSTANTS = {
  MAX_LEVELS: 10,
  MAX_COMMENTS_LENGTH: 1000,
  MAX_REASON_LENGTH: 500,
  DEFAULT_DEADLINE_DAYS: 3,
  URGENCY_THRESHOLD: 70,
  MAX_BULK_OPERATIONS: 50
} as const

export default {
  CreateApprovalSchema,
  ApproveSchema,
  RejectSchema,
  RequestMoreInfoSchema,
  ApprovalFiltersSchema,
  BulkApprovalSchema,
  DelegateApprovalSchema,
  ApprovalParamsSchema,
  SolicitationApprovalParamsSchema,
  ApprovalFlowConfigSchema,
  ApprovalResponseSchema,
  ApprovalStatsResponseSchema,
  ApprovalWorkflowResponseSchema,
  validateApprovalPermissions,
  validateApprovalDeadline,
  validateApprovalLevel,
  validateBulkApprovalPermissions,
  calculateApprovalUrgency,
  sanitizeApprovalInput,
  APPROVAL_CONSTANTS
}