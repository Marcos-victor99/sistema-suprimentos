/**
 * ValidationMiddleware - Middleware de validação usando Zod
 * Valida body, query params e path params das requests
 */

import { Request, Response, NextFunction } from 'express'
import { z, ZodError, ZodSchema } from 'zod'
import { 
  BaseSchemas, 
  ApiResponseSchemas, 
  ValidationHelpers,
  createValidationError
} from '../schemas'

export interface ValidationSchemas {
  body?: ZodSchema<any>
  query?: ZodSchema<any>
  params?: ZodSchema<any>
}

export class ValidationMiddleware {
  /**
   * Middleware principal de validação
   */
  static validate(schemas: ValidationSchemas) {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const startTime = Date.now()
        
        // Validar body se schema fornecido
        if (schemas.body) {
          req.body = schemas.body.parse(req.body)
        }

        // Validar query params se schema fornecido
        if (schemas.query) {
          req.query = schemas.query.parse(req.query)
        }

        // Validar path params se schema fornecido
        if (schemas.params) {
          req.params = schemas.params.parse(req.params)
        }

        const validationTime = Date.now() - startTime
        console.log(`[ValidationMiddleware] Validação completa em ${validationTime}ms`)

        next()
      } catch (error) {
        if (error instanceof ZodError) {
          const formattedErrors = ValidationMiddleware.formatZodErrors(error)
          
          console.warn('[ValidationMiddleware] Erro de validação:', {
            path: req.path,
            method: req.method,
            errors: formattedErrors,
            body: req.body,
            query: req.query,
            params: req.params
          })

          return res.status(400).json({
            success: false,
            error: 'Dados de entrada inválidos',
            code: 'VALIDATION_ERROR',
            details: formattedErrors,
            timestamp: new Date().toISOString()
          })
        }

        console.error('[ValidationMiddleware] Erro inesperado na validação:', error)
        return res.status(500).json({
          success: false,
          error: 'Erro interno na validação',
          code: 'VALIDATION_INTERNAL_ERROR'
        })
      }
    }
  }

  /**
   * Middleware específico para validar apenas body
   */
  static validateBody<T>(schema: ZodSchema<T>) {
    return ValidationMiddleware.validate({ body: schema })
  }

  /**
   * Middleware específico para validar apenas query
   */
  static validateQuery<T>(schema: ZodSchema<T>) {
    return ValidationMiddleware.validate({ query: schema })
  }

  /**
   * Middleware específico para validar apenas params
   */
  static validateParams<T>(schema: ZodSchema<T>) {
    return ValidationMiddleware.validate({ params: schema })
  }

  /**
   * Formatar erros do Zod para resposta amigável
   */
  private static formatZodErrors(error: ZodError) {
    return error.errors.map(err => ({
      field: err.path.join('.'),
      message: err.message,
      code: err.code,
      received: err.received || null,
      expected: ValidationMiddleware.getExpectedType(err)
    }))
  }

  /**
   * Extrair tipo esperado do erro Zod
   */
  private static getExpectedType(err: any): string {
    switch (err.code) {
      case 'invalid_type':
        return err.expected
      case 'too_small':
        return `mínimo ${err.minimum} ${err.type === 'string' ? 'caracteres' : 'unidades'}`
      case 'too_big':
        return `máximo ${err.maximum} ${err.type === 'string' ? 'caracteres' : 'unidades'}`
      case 'invalid_enum_value':
        return `valores válidos: ${err.options?.join(', ')}`
      case 'invalid_string':
        return `formato ${err.validation} válido`
      default:
        return 'formato válido'
    }
  }
}

/**
 * Schemas comuns reutilizáveis
 */
export class CommonSchemas {
  /**
   * Schema para ID do tipo UUID
   */
  static readonly uuidParam = z.object({
    id: z.string().uuid('ID deve ser um UUID válido')
  })

  /**
   * Schema para paginação
   */
  static readonly pagination = z.object({
    page: z.coerce.number().int().min(1, 'Página deve ser maior que 0').default(1),
    limit: z.coerce.number().int().min(1, 'Limite deve ser maior que 0').max(100, 'Limite máximo: 100').default(10),
    sort: z.string().optional(),
    order: z.enum(['asc', 'desc']).default('desc')
  })

  /**
   * Schema para filtros de data
   */
  static readonly dateRange = z.object({
    startDate: z.string().datetime('Data inicial deve estar no formato ISO').optional(),
    endDate: z.string().datetime('Data final deve estar no formato ISO').optional()
  }).refine(data => {
    if (data.startDate && data.endDate) {
      return new Date(data.startDate) <= new Date(data.endDate)
    }
    return true
  }, {
    message: 'Data inicial deve ser anterior à data final'
  })

  /**
   * Schema para valores monetários
   */
  static readonly monetaryValue = z.object({
    valor: z.number()
      .positive('Valor deve ser positivo')
      .multipleOf(0.01, 'Valor deve ter no máximo 2 casas decimais')
      .max(999999999.99, 'Valor máximo excedido'),
    moeda: z.string().length(3, 'Código da moeda deve ter 3 caracteres').default('BRL')
  })

  /**
   * Schema para CNPJ brasileiro
   */
  static readonly cnpj = z.string()
    .regex(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/, 'CNPJ deve estar no formato 00.000.000/0001-00')
    .refine(CommonSchemas.validateCNPJ, 'CNPJ inválido')

  /**
   * Schema para email
   */
  static readonly email = z.string()
    .email('Email deve ter formato válido')
    .toLowerCase()
    .trim()

  /**
   * Schema para telefone brasileiro
   */
  static readonly telefone = z.string()
    .regex(/^\(\d{2}\)\s?\d{4,5}-\d{4}$/, 'Telefone deve estar no formato (00) 90000-0000')
    .optional()

  /**
   * Schema para status de solicitação
   */
  static readonly statusSolicitacao = z.enum([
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
  ])

  /**
   * Schema para prioridade
   */
  static readonly prioridade = z.enum(['baixa', 'media', 'alta', 'critica'])

  /**
   * Schema para papel do usuário
   */
  static readonly role = z.enum(['admin', 'comprador', 'aprovador', 'solicitante'])

  /**
   * Validação de CNPJ brasileiro
   */
  private static validateCNPJ(cnpj: string): boolean {
    // Remove formatação
    const numbers = cnpj.replace(/\D/g, '')
    
    if (numbers.length !== 14) return false
    
    // Verifica se todos os dígitos são iguais
    if (/^(\d)\1+$/.test(numbers)) return false
    
    // Validação do primeiro dígito verificador
    let sum = 0
    let weight = 5
    
    for (let i = 0; i < 12; i++) {
      sum += parseInt(numbers[i]) * weight
      weight = weight === 2 ? 9 : weight - 1
    }
    
    const firstCheck = sum % 11 < 2 ? 0 : 11 - (sum % 11)
    if (firstCheck !== parseInt(numbers[12])) return false
    
    // Validação do segundo dígito verificador
    sum = 0
    weight = 6
    
    for (let i = 0; i < 13; i++) {
      sum += parseInt(numbers[i]) * weight
      weight = weight === 2 ? 9 : weight - 1
    }
    
    const secondCheck = sum % 11 < 2 ? 0 : 11 - (sum % 11)
    return secondCheck === parseInt(numbers[13])
  }
}

/**
 * Helper para criar schemas de atualização (campos opcionais)
 */
export function createUpdateSchema<T extends z.ZodRawShape>(baseSchema: z.ZodObject<T>) {
  const shape = baseSchema.shape
  const optionalShape: { [K in keyof T]: z.ZodOptional<T[K]> } = {} as any
  
  for (const key in shape) {
    optionalShape[key] = shape[key].optional()
  }
  
  return z.object(optionalShape)
}

/**
 * Helper para validação assíncrona customizada
 */
export function asyncRefine<T>(
  schema: ZodSchema<T>,
  validation: (data: T) => Promise<boolean>,
  message: string
) {
  return schema.refine(async (data) => {
    try {
      return await validation(data)
    } catch (error) {
      console.error('[AsyncValidation] Erro na validação:', error)
      return false
    }
  }, { message })
}

export default ValidationMiddleware