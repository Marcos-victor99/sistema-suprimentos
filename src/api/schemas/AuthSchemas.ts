/**
 * AuthSchemas - Esquemas de validação Zod para autenticação
 * Define validações para todos os endpoints de autenticação
 */

import { z } from 'zod'

// Mensagens de erro personalizadas em português
const messages = {
  required: 'Campo obrigatório',
  email: 'Email inválido',
  password: {
    min: 'Senha deve ter pelo menos 8 caracteres',
    pattern: 'Senha deve conter pelo menos: 1 maiúscula, 1 minúscula, 1 número e 1 caractere especial'
  },
  name: {
    min: 'Nome deve ter pelo menos 2 caracteres',
    max: 'Nome deve ter no máximo 100 caracteres'
  },
  phone: 'Telefone inválido (formato: (11) 99999-9999)',
  role: 'Papel deve ser: admin, comprador, aprovador ou solicitante'
}

// Validações base reutilizáveis
const emailSchema = z.string()
  .email(messages.email)
  .toLowerCase()

const passwordSchema = z.string()
  .min(8, messages.password.min)
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
    messages.password.pattern
  )

const nameSchema = z.string()
  .min(2, messages.name.min)
  .max(100, messages.name.max)
  .trim()

const phoneSchema = z.string()
  .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, messages.phone)
  .optional()

const roleSchema = z.enum(['admin', 'comprador', 'aprovador', 'solicitante'], {
  errorMap: () => ({ message: messages.role })
})

const uuidSchema = z.string().uuid('ID inválido')

// Schema para login
export const LoginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Senha é obrigatória'),
  remember: z.boolean().optional().default(false)
})

// Schema para registro
export const RegisterSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  nome: nameSchema,
  telefone: phoneSchema,
  centro_custo_id: uuidSchema.optional(),
  papel: roleSchema.optional().default('solicitante')
})

// Schema para atualização de perfil
export const UpdateProfileSchema = z.object({
  nome: nameSchema.optional(),
  telefone: phoneSchema.optional()
}).refine(
  (data) => Object.keys(data).length > 0,
  { message: 'Pelo menos um campo deve ser fornecido para atualização' }
)

// Schema para alteração de senha
export const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Senha atual é obrigatória'),
  newPassword: passwordSchema,
  confirmPassword: z.string().min(1, 'Confirmação de senha é obrigatória')
}).refine(
  (data) => data.newPassword === data.confirmPassword,
  { 
    message: 'Nova senha e confirmação não coincidem',
    path: ['confirmPassword']
  }
).refine(
  (data) => data.currentPassword !== data.newPassword,
  { 
    message: 'Nova senha deve ser diferente da senha atual',
    path: ['newPassword']
  }
)

// Schema para recuperação de senha
export const ForgotPasswordSchema = z.object({
  email: emailSchema
})

// Schema para reset de senha
export const ResetPasswordSchema = z.object({
  token: z.string().min(1, 'Token é obrigatório'),
  password: passwordSchema,
  confirmPassword: z.string().min(1, 'Confirmação de senha é obrigatória')
}).refine(
  (data) => data.password === data.confirmPassword,
  { 
    message: 'Senha e confirmação não coincidem',
    path: ['confirmPassword']
  }
)

// Schema para refresh token
export const RefreshTokenSchema = z.object({
  refresh_token: z.string().min(1, 'Refresh token é obrigatório')
})

// Schema para verificar token
export const VerifyTokenSchema = z.object({
  token: z.string().min(1, 'Token é obrigatório')
})

// Schemas para query parameters
export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(10)
})

export const UserFiltersQuerySchema = z.object({
  email: z.string().optional(),
  nome: z.string().optional(),
  papel: roleSchema.optional(),
  ativo: z.coerce.boolean().optional(),
  centro_custo_id: uuidSchema.optional()
}).merge(PaginationQuerySchema)

// Tipos TypeScript derivados dos schemas
export type LoginInput = z.infer<typeof LoginSchema>
export type RegisterInput = z.infer<typeof RegisterSchema>
export type UpdateProfileInput = z.infer<typeof UpdateProfileSchema>
export type ChangePasswordInput = z.infer<typeof ChangePasswordSchema>
export type ForgotPasswordInput = z.infer<typeof ForgotPasswordSchema>
export type ResetPasswordInput = z.infer<typeof ResetPasswordSchema>
export type RefreshTokenInput = z.infer<typeof RefreshTokenSchema>
export type VerifyTokenInput = z.infer<typeof VerifyTokenSchema>
export type PaginationQuery = z.infer<typeof PaginationQuerySchema>
export type UserFiltersQuery = z.infer<typeof UserFiltersQuerySchema>

// Schemas para responses (DTOs de saída)
export const UserResponseSchema = z.object({
  id: uuidSchema,
  email: emailSchema,
  nome: nameSchema,
  telefone: phoneSchema.nullable(),
  papel: roleSchema,
  ativo: z.boolean(),
  ultimo_login: z.date().nullable(),
  criado_em: z.date(),
  atualizado_em: z.date().nullable(),
  centro_custo: z.object({
    id: uuidSchema,
    nome: z.string(),
    codigo: z.string()
  }).nullable()
})

export const AuthTokensResponseSchema = z.object({
  access_token: z.string(),
  refresh_token: z.string(),
  expires_in: z.number(),
  token_type: z.literal('Bearer')
})

export const AuthResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.object({
    user: UserResponseSchema,
    tokens: AuthTokensResponseSchema
  })
})

export const PermissionsResponseSchema = z.object({
  success: z.boolean(),
  data: z.object({
    permissions: z.array(z.string()),
    role: roleSchema
  })
})

// Schemas para validação de parâmetros de rota
export const UserIdParamSchema = z.object({
  id: uuidSchema
})

// Schema para validação de headers
export const AuthHeaderSchema = z.object({
  authorization: z.string().regex(/^Bearer .+/, 'Authorization header deve estar no formato: Bearer <token>')
})

// Utilitários para validação
export const validateEmail = (email: string): boolean => {
  try {
    emailSchema.parse(email)
    return true
  } catch {
    return false
  }
}

export const validatePassword = (password: string): boolean => {
  try {
    passwordSchema.parse(password)
    return true
  } catch {
    return false
  }
}

export const validateRole = (role: string): boolean => {
  try {
    roleSchema.parse(role)
    return true
  } catch {
    return false
  }
}

// Função para sanitizar dados de entrada
export const sanitizeAuthInput = <T>(data: T): T => {
  if (typeof data === 'object' && data !== null) {
    const sanitized = { ...data }
    
    // Remover campos sensíveis que não devem ser logados
    if ('password' in sanitized) {
      sanitized.password = '[REDACTED]' as any
    }
    if ('currentPassword' in sanitized) {
      sanitized.currentPassword = '[REDACTED]' as any
    }
    if ('newPassword' in sanitized) {
      sanitized.newPassword = '[REDACTED]' as any
    }
    if ('confirmPassword' in sanitized) {
      sanitized.confirmPassword = '[REDACTED]' as any
    }
    
    return sanitized
  }
  
  return data
}

// Middleware helper para validação de schemas
export const createValidationError = (error: z.ZodError) => {
  return {
    message: 'Dados inválidos',
    errors: error.errors.map(err => ({
      field: err.path.join('.'),
      message: err.message,
      value: err.input
    }))
  }
}

export default {
  LoginSchema,
  RegisterSchema,
  UpdateProfileSchema,
  ChangePasswordSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  RefreshTokenSchema,
  VerifyTokenSchema,
  PaginationQuerySchema,
  UserFiltersQuerySchema,
  UserResponseSchema,
  AuthTokensResponseSchema,
  AuthResponseSchema,
  PermissionsResponseSchema,
  UserIdParamSchema,
  AuthHeaderSchema,
  validateEmail,
  validatePassword,
  validateRole,
  sanitizeAuthInput,
  createValidationError
}