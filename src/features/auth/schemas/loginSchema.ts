/**
 * Schemas Zod para validação de formulários de autenticação
 * Fornece validação em tempo real e mensagens de erro em português
 */

import { z } from 'zod'
import PasswordService from '@/lib/auth/PasswordService'

// Schema para login
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'E-mail é obrigatório')
    .email('Digite um e-mail válido')
    .max(255, 'E-mail muito longo')
    .toLowerCase()
    .transform(email => email.trim()),
    
  password: z
    .string()
    .min(1, 'Senha é obrigatória')
    .min(3, 'Senha deve ter pelo menos 3 caracteres') // Relaxado para modo demo
    .max(100, 'Senha muito longa')
    .transform(password => PasswordService.sanitizePasswordInput(password)),
    
  rememberMe: z
    .boolean()
    .optional()
    .default(false)
})

// Schema para cadastro
export const signupSchema = z.object({
  nome_completo: z
    .string()
    .min(1, 'Nome completo é obrigatório')
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(100, 'Nome muito longo')
    .regex(/^[a-zA-ZÀ-ÿ\s]+$/, 'Nome deve conter apenas letras e espaços')
    .transform(name => name.trim().replace(/\s+/g, ' ')), // Normalizar espaços
    
  email: z
    .string()
    .min(1, 'E-mail é obrigatório')
    .email('Digite um e-mail válido')
    .max(255, 'E-mail muito longo')
    .toLowerCase()
    .transform(email => email.trim())
    .refine(email => !email.includes('+'), 'E-mails com + não são permitidos'), // Exemplo de regra de negócio
    
  password: z
    .string()
    .min(8, 'Senha deve ter pelo menos 8 caracteres')
    .max(100, 'Senha muito longa')
    .regex(/[A-Z]/, 'Senha deve conter pelo menos uma letra maiúscula')
    .regex(/[a-z]/, 'Senha deve conter pelo menos uma letra minúscula')
    .regex(/[0-9]/, 'Senha deve conter pelo menos um número')
    .regex(/[^A-Za-z0-9]/, 'Senha deve conter pelo menos um caractere especial'),
    
  confirmPassword: z
    .string()
    .min(1, 'Confirmação de senha é obrigatória'),
    
  telefone: z
    .string()
    .min(1, 'Telefone é obrigatório')
    .regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, 'Telefone deve estar no formato (11) 99999-9999')
    .transform(phone => phone.replace(/\D/g, '')), // Remover formatação
    
  departamento: z
    .string()
    .min(1, 'Departamento é obrigatório')
    .max(50, 'Nome do departamento muito longo'),
    
  centro_custo_id: z
    .string()
    .uuid('Centro de custo inválido')
    .optional(),
    
  aceitarTermos: z
    .boolean()
    .refine(val => val === true, 'Você deve aceitar os termos de uso')
}).refine(data => data.password === data.confirmPassword, {
  message: 'Senhas não coincidem',
  path: ['confirmPassword']
})

// Schema para reset de senha
export const resetPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'E-mail é obrigatório')
    .email('Digite um e-mail válido')
    .toLowerCase()
    .transform(email => email.trim())
})

// Schema para nova senha
export const newPasswordSchema = z.object({
  password: z
    .string()
    .min(8, 'Senha deve ter pelo menos 8 caracteres')
    .max(100, 'Senha muito longa')
    .regex(/[A-Z]/, 'Senha deve conter pelo menos uma letra maiúscula')
    .regex(/[a-z]/, 'Senha deve conter pelo menos uma letra minúscula')
    .regex(/[0-9]/, 'Senha deve conter pelo menos um número')
    .regex(/[^A-Za-z0-9]/, 'Senha deve conter pelo menos um caractere especial'),
    
  confirmPassword: z
    .string()
    .min(1, 'Confirmação de senha é obrigatória'),
    
  token: z
    .string()
    .min(1, 'Token de recuperação é obrigatório')
}).refine(data => data.password === data.confirmPassword, {
  message: 'Senhas não coincidem',
  path: ['confirmPassword']
})

// Schema para alteração de senha
export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, 'Senha atual é obrigatória'),
    
  newPassword: z
    .string()
    .min(8, 'Nova senha deve ter pelo menos 8 caracteres')
    .max(100, 'Senha muito longa')
    .regex(/[A-Z]/, 'Nova senha deve conter pelo menos uma letra maiúscula')
    .regex(/[a-z]/, 'Nova senha deve conter pelo menos uma letra minúscula')
    .regex(/[0-9]/, 'Nova senha deve conter pelo menos um número')
    .regex(/[^A-Za-z0-9]/, 'Nova senha deve conter pelo menos um caractere especial'),
    
  confirmNewPassword: z
    .string()
    .min(1, 'Confirmação da nova senha é obrigatória')
}).refine(data => data.newPassword === data.confirmNewPassword, {
  message: 'Nova senha e confirmação não coincidem',
  path: ['confirmNewPassword']
}).refine(data => data.currentPassword !== data.newPassword, {
  message: 'Nova senha deve ser diferente da senha atual',
  path: ['newPassword']
})

// Schema para edição de perfil
export const profileSchema = z.object({
  nome_completo: z
    .string()
    .min(1, 'Nome completo é obrigatório')
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(100, 'Nome muito longo')
    .regex(/^[a-zA-ZÀ-ÿ\s]+$/, 'Nome deve conter apenas letras e espaços')
    .transform(name => name.trim().replace(/\s+/g, ' ')),
    
  telefone: z
    .string()
    .min(1, 'Telefone é obrigatório')
    .regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, 'Telefone deve estar no formato (11) 99999-9999')
    .transform(phone => phone.replace(/\D/g, '')),
    
  departamento: z
    .string()
    .min(1, 'Departamento é obrigatório')
    .max(50, 'Nome do departamento muito longo'),
    
  centro_custo_id: z
    .string()
    .uuid('Centro de custo inválido')
    .optional()
})

// Tipos TypeScript inferidos dos schemas
export type LoginFormData = z.infer<typeof loginSchema>
export type SignupFormData = z.infer<typeof signupSchema>
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>
export type NewPasswordFormData = z.infer<typeof newPasswordSchema>
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>
export type ProfileFormData = z.infer<typeof profileSchema>

// Utilitários para validação avançada
export const authValidationUtils = {
  /**
   * Valida força da senha em tempo real
   */
  validatePasswordStrength: (password: string) => {
    return PasswordService.validatePasswordStrength(password)
  },

  /**
   * Verifica se email já está em uso (simulado para demo)
   */
  checkEmailAvailability: async (email: string): Promise<boolean> => {
    // Simular delay de verificação
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Emails demo sempre indisponíveis
    const demoEmails = [
      'admin@empresa.com',
      'comprador@empresa.com', 
      'aprovador@empresa.com',
      'solicitante@empresa.com'
    ]
    
    return !demoEmails.includes(email.toLowerCase())
  },

  /**
   * Formatar telefone automaticamente
   */
  formatPhone: (phone: string): string => {
    const numbers = phone.replace(/\D/g, '')
    
    if (numbers.length === 11) {
      return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
    } else if (numbers.length === 10) {
      return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')
    }
    
    return phone
  },

  /**
   * Validar CPF (básico)
   */
  validateCPF: (cpf: string): boolean => {
    const numbers = cpf.replace(/\D/g, '')
    
    if (numbers.length !== 11) return false
    if (/^(\d)\1+$/.test(numbers)) return false // Todos iguais
    
    // Validação básica dos dígitos verificadores
    let sum = 0
    for (let i = 0; i < 9; i++) {
      sum += parseInt(numbers[i]) * (10 - i)
    }
    let remainder = 11 - (sum % 11)
    if (remainder >= 10) remainder = 0
    if (remainder !== parseInt(numbers[9])) return false
    
    sum = 0
    for (let i = 0; i < 10; i++) {
      sum += parseInt(numbers[i]) * (11 - i)
    }
    remainder = 11 - (sum % 11)
    if (remainder >= 10) remainder = 0
    if (remainder !== parseInt(numbers[10])) return false
    
    return true
  },

  /**
   * Sugestões de melhoria de senha
   */
  getPasswordSuggestions: (password: string): string[] => {
    const suggestions: string[] = []
    const validation = PasswordService.validatePasswordStrength(password)
    
    if (password.length < 8) {
      suggestions.push('Use pelo menos 8 caracteres')
    }
    
    if (!/[A-Z]/.test(password)) {
      suggestions.push('Adicione pelo menos uma letra maiúscula')
    }
    
    if (!/[a-z]/.test(password)) {
      suggestions.push('Adicione pelo menos uma letra minúscula')
    }
    
    if (!/[0-9]/.test(password)) {
      suggestions.push('Adicione pelo menos um número')
    }
    
    if (!/[^A-Za-z0-9]/.test(password)) {
      suggestions.push('Adicione pelo menos um caractere especial (!@#$%...)')
    }
    
    if (password.length >= 8 && password.length < 12) {
      suggestions.push('Considere usar 12+ caracteres para maior segurança')
    }
    
    return suggestions
  }
}

export default {
  loginSchema,
  signupSchema,
  resetPasswordSchema,
  newPasswordSchema,
  changePasswordSchema,
  profileSchema,
  authValidationUtils
}