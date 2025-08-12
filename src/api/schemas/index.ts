/**
 * Schemas Index - Exporta todos os esquemas de validação Zod
 * Ponto central para importação de schemas e tipos
 */

// Exportar schemas de autenticação
export * from './AuthSchemas'
export { default as AuthSchemas } from './AuthSchemas'

// Exportar schemas de solicitações
export * from './SolicitationSchemas'
export { default as SolicitationSchemas } from './SolicitationSchemas'

// Exportar schemas de aprovações
export * from './ApprovalSchemas'
export { default as ApprovalSchemas } from './ApprovalSchemas'

// Re-exportar zod para conveniência
export { z } from 'zod'

// Utilitários comuns para validação
import { z } from 'zod'

// Schemas base reutilizáveis
export const BaseSchemas = {
  // UUID válido
  uuid: z.string().uuid('ID inválido'),
  
  // Email válido
  email: z.string().email('Email inválido').toLowerCase(),
  
  // Paginação padrão
  pagination: z.object({
    page: z.coerce.number().int().min(1).optional().default(1),
    pageSize: z.coerce.number().int().min(1).max(100).optional().default(10)
  }),
  
  // Filtros de data
  dateRange: z.object({
    data_inicio: z.coerce.date().optional(),
    data_fim: z.coerce.date().optional()
  }).refine(
    (data) => !data.data_inicio || !data.data_fim || data.data_inicio <= data.data_fim,
    { 
      message: 'Data de início deve ser anterior à data de fim',
      path: ['data_fim']
    }
  ),
  
  // Filtros de valor
  valueRange: z.object({
    valor_min: z.coerce.number().positive().optional(),
    valor_max: z.coerce.number().positive().optional()
  }).refine(
    (data) => !data.valor_min || !data.valor_max || data.valor_min <= data.valor_max,
    { 
      message: 'Valor mínimo deve ser menor que valor máximo',
      path: ['valor_max']
    }
  ),
  
  // Busca textual
  textSearch: z.object({
    search: z.string().min(1).optional(),
    fields: z.array(z.string()).optional()
  }),
  
  // Ordenação
  sorting: z.object({
    sortBy: z.string().optional(),
    sortOrder: z.enum(['asc', 'desc']).optional().default('desc')
  })
}

// Schema para respostas de API padronizadas
export const ApiResponseSchemas = {
  // Resposta de sucesso genérica
  success: <T extends z.ZodTypeAny>(dataSchema: T) => z.object({
    success: z.literal(true),
    message: z.string().optional(),
    data: dataSchema,
    timestamp: z.string().datetime().optional()
  }),
  
  // Resposta de erro
  error: z.object({
    success: z.literal(false),
    error: z.string(),
    code: z.string(),
    details: z.any().optional(),
    timestamp: z.string().datetime().optional()
  }),
  
  // Resposta paginada
  paginated: <T extends z.ZodTypeAny>(itemSchema: T) => z.object({
    success: z.literal(true),
    data: z.array(itemSchema),
    pagination: z.object({
      page: z.number(),
      pageSize: z.number(),
      total: z.number(),
      totalPages: z.number(),
      hasNext: z.boolean(),
      hasPrev: z.boolean()
    }),
    timestamp: z.string().datetime().optional()
  }),
  
  // Resposta de lista simples
  list: <T extends z.ZodTypeAny>(itemSchema: T) => z.object({
    success: z.literal(true),
    data: z.array(itemSchema),
    count: z.number().optional(),
    timestamp: z.string().datetime().optional()
  })
}

// Esquemas para validação de headers HTTP
export const HttpSchemas = {
  // Headers de autenticação
  authHeaders: z.object({
    authorization: z.string().regex(/^Bearer .+/, 'Authorization header inválido')
  }),
  
  // Headers de content-type
  jsonHeaders: z.object({
    'content-type': z.string().includes('application/json')
  }),
  
  // Headers de paginação
  paginationHeaders: z.object({
    'x-page': z.coerce.number().int().min(1).optional(),
    'x-page-size': z.coerce.number().int().min(1).max(100).optional()
  })
}

// Esquemas para validação de query parameters comuns
export const QuerySchemas = {
  // Busca com filtros básicos
  basicSearch: BaseSchemas.pagination.merge(BaseSchemas.textSearch),
  
  // Busca com filtros de data
  dateSearch: BaseSchemas.pagination.merge(BaseSchemas.dateRange),
  
  // Busca com filtros de valor
  valueSearch: BaseSchemas.pagination.merge(BaseSchemas.valueRange),
  
  // Busca completa
  fullSearch: BaseSchemas.pagination
    .merge(BaseSchemas.dateRange)
    .merge(BaseSchemas.valueRange)
    .merge(BaseSchemas.textSearch)
    .merge(BaseSchemas.sorting)
}

// Utilitários para criação de schemas customizados
export const SchemaUtils = {
  // Criar schema de enum com mensagem customizada
  createEnum: <T extends [string, ...string[]]>(
    values: T, 
    message?: string
  ) => z.enum(values, {
    errorMap: () => ({ 
      message: message || `Valor deve ser um dos: ${values.join(', ')}` 
    })
  }),
  
  // Criar schema de string com trim automático
  createString: (min?: number, max?: number) => {
    let schema = z.string().trim()
    if (min) schema = schema.min(min, `Deve ter pelo menos ${min} caracteres`)
    if (max) schema = schema.max(max, `Deve ter no máximo ${max} caracteres`)
    return schema
  },
  
  // Criar schema de número com limites
  createNumber: (min?: number, max?: number, positive = false) => {
    let schema = z.number()
    if (positive) schema = schema.positive('Deve ser um número positivo')
    if (min !== undefined) schema = schema.min(min, `Deve ser pelo menos ${min}`)
    if (max !== undefined) schema = schema.max(max, `Não pode exceder ${max}`)
    return schema
  },
  
  // Criar schema de data com validações
  createDate: (future = false, past = false) => {
    let schema = z.coerce.date()
    if (future) schema = schema.min(new Date(), 'Data deve ser futura')
    if (past) schema = schema.max(new Date(), 'Data deve ser passada')
    return schema
  }
}

// Validadores customizados
export const CustomValidators = {
  // Validar CPF
  cpf: z.string().regex(
    /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
    'CPF inválido (formato: 000.000.000-00)'
  ),
  
  // Validar CNPJ
  cnpj: z.string().regex(
    /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/,
    'CNPJ inválido (formato: 00.000.000/0000-00)'
  ),
  
  // Validar telefone brasileiro
  phone: z.string().regex(
    /^\(\d{2}\) \d{4,5}-\d{4}$/,
    'Telefone inválido (formato: (11) 99999-9999)'
  ),
  
  // Validar CEP
  cep: z.string().regex(
    /^\d{5}-\d{3}$/,
    'CEP inválido (formato: 00000-000)'
  ),
  
  // Validar URL
  url: z.string().url('URL inválida'),
  
  // Validar senha forte
  strongPassword: z.string()
    .min(8, 'Senha deve ter pelo menos 8 caracteres')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      'Senha deve conter pelo menos: 1 maiúscula, 1 minúscula, 1 número e 1 caractere especial'
    )
}

// Middleware helpers para validação
export const ValidationHelpers = {
  // Criar middleware de validação para request body
  validateBody: <T extends z.ZodTypeAny>(schema: T) => {
    return (req: any, res: any, next: any) => {
      try {
        req.body = schema.parse(req.body)
        next()
      } catch (error) {
        if (error instanceof z.ZodError) {
          return res.status(400).json({
            success: false,
            error: 'Dados inválidos',
            details: error.errors
          })
        }
        next(error)
      }
    }
  },
  
  // Criar middleware de validação para query parameters
  validateQuery: <T extends z.ZodTypeAny>(schema: T) => {
    return (req: any, res: any, next: any) => {
      try {
        req.query = schema.parse(req.query)
        next()
      } catch (error) {
        if (error instanceof z.ZodError) {
          return res.status(400).json({
            success: false,
            error: 'Parâmetros inválidos',
            details: error.errors
          })
        }
        next(error)
      }
    }
  },
  
  // Criar middleware de validação para parâmetros de rota
  validateParams: <T extends z.ZodTypeAny>(schema: T) => {
    return (req: any, res: any, next: any) => {
      try {
        req.params = schema.parse(req.params)
        next()
      } catch (error) {
        if (error instanceof z.ZodError) {
          return res.status(400).json({
            success: false,
            error: 'Parâmetros de rota inválidos',
            details: error.errors
          })
        }
        next(error)
      }
    }
  }
}

// Exportar tudo como default também
export default {
  BaseSchemas,
  ApiResponseSchemas,
  HttpSchemas,
  QuerySchemas,
  SchemaUtils,
  CustomValidators,
  ValidationHelpers
}