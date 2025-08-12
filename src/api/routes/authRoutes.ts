/**
 * AuthRoutes - Rotas de autenticação e autorização
 * Endpoints para login, registro, perfil e gestão de sessão
 */

import { Router } from 'express'
import { AuthController } from '../controllers'
import { 
  withAuth, 
  withRole, 
  withValidation,
  setupAuthMiddlewares,
  ValidationMiddleware,
  CommonSchemas
} from '../middleware'
import { z } from 'zod'

const router = Router()

// Aplicar middlewares específicos de autenticação
setupAuthMiddlewares(router)

// Schemas de validação
const LoginSchema = z.object({
  email: CommonSchemas.email,
  password: z.string().min(6, 'Senha deve ter ao menos 6 caracteres'),
  remember: z.boolean().optional().default(false)
})

const RegisterSchema = z.object({
  email: CommonSchemas.email,
  password: z.string()
    .min(8, 'Senha deve ter ao menos 8 caracteres')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Senha deve conter ao menos uma letra minúscula, uma maiúscula e um número'),
  nome_completo: z.string().min(2, 'Nome deve ter ao menos 2 caracteres').max(100),
  telefone: CommonSchemas.telefone,
  departamento: z.string().min(2).max(50),
  centro_custo_id: z.string().uuid('Centro de custo deve ser um UUID válido'),
  papel: CommonSchemas.role.default('solicitante')
})

const ChangePasswordSchema = z.object({
  current_password: z.string().min(1, 'Senha atual é obrigatória'),
  new_password: z.string()
    .min(8, 'Nova senha deve ter ao menos 8 caracteres')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Nova senha deve conter ao menos uma letra minúscula, uma maiúscula e um número')
})

const UpdateProfileSchema = z.object({
  nome_completo: z.string().min(2).max(100).optional(),
  telefone: CommonSchemas.telefone.optional(),
  departamento: z.string().min(2).max(50).optional()
})

const ForgotPasswordSchema = z.object({
  email: CommonSchemas.email
})

const RefreshTokenSchema = z.object({
  refresh_token: z.string().min(1, 'Refresh token é obrigatório')
})

// Rotas públicas (sem autenticação)

/**
 * @route   POST /api/v1/auth/login
 * @desc    Fazer login no sistema
 * @access  Public
 * @body    { email: string, password: string, remember?: boolean }
 */
router.post('/login', 
  withValidation({ body: LoginSchema }),
  AuthController.login
)

/**
 * @route   POST /api/v1/auth/refresh
 * @desc    Renovar token de acesso
 * @access  Public
 * @body    { refresh_token: string }
 */
router.post('/refresh',
  withValidation({ body: RefreshTokenSchema }),
  AuthController.refresh
)

/**
 * @route   POST /api/v1/auth/forgot-password
 * @desc    Solicitar recuperação de senha
 * @access  Public
 * @body    { email: string }
 */
router.post('/forgot-password',
  withValidation({ body: ForgotPasswordSchema }),
  AuthController.forgotPassword
)

// Rotas protegidas (requerem autenticação)

/**
 * @route   POST /api/v1/auth/logout
 * @desc    Fazer logout do sistema
 * @access  Private
 */
router.post('/logout',
  withAuth(),
  AuthController.logout
)

/**
 * @route   GET /api/v1/auth/verify
 * @desc    Verificar se token é válido
 * @access  Private
 */
router.get('/verify',
  withAuth(),
  AuthController.verifyToken
)

/**
 * @route   GET /api/v1/auth/profile
 * @desc    Obter perfil do usuário logado
 * @access  Private
 */
router.get('/profile',
  withAuth(),
  AuthController.getProfile
)

/**
 * @route   PUT /api/v1/auth/profile
 * @desc    Atualizar perfil do usuário logado
 * @access  Private
 * @body    { nome_completo?: string, telefone?: string, departamento?: string }
 */
router.put('/profile',
  withAuth(),
  withValidation({ body: UpdateProfileSchema }),
  AuthController.updateProfile
)

/**
 * @route   PUT /api/v1/auth/password
 * @desc    Alterar senha do usuário logado
 * @access  Private
 * @body    { current_password: string, new_password: string }
 */
router.put('/password',
  withAuth(),
  withValidation({ body: ChangePasswordSchema }),
  AuthController.changePassword
)

/**
 * @route   GET /api/v1/auth/permissions
 * @desc    Obter permissões do usuário logado
 * @access  Private
 */
router.get('/permissions',
  withAuth(),
  AuthController.getPermissions
)

// Rotas administrativas (apenas admin)

/**
 * @route   POST /api/v1/auth/register
 * @desc    Registrar novo usuário (apenas admin)
 * @access  Private (Admin only)
 * @body    { email: string, password: string, nome_completo: string, telefone?: string, departamento: string, centro_custo_id: string, papel?: string }
 */
router.post('/register',
  withRole('admin'),
  withValidation({ body: RegisterSchema }),
  AuthController.register
)

// Middleware de tratamento de erros específico para auth
router.use((error: any, req: any, res: any, next: any) => {
  // Log específico para erros de autenticação
  console.error(`[AuthRoutes] Erro em ${req.method} ${req.path}:`, error.message)
  
  // Passar para o middleware de erro global
  next(error)
})

export default router