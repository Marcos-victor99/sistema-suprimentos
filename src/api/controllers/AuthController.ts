/**
 * AuthController - Controller para autenticação e autorização
 * Endpoints: login, logout, refresh, register, profile, password reset
 */

import { Request, Response } from 'express'
import { z } from 'zod'
import { 
  asyncHandler, 
  ValidationMiddleware, 
  CommonSchemas,
  AuthenticationError,
  ValidationError,
  ConflictError,
  NotFoundError
} from '../middleware'
import { getPrismaClient } from '@/lib/database/prisma-client'
import { AuthMiddleware } from '../middleware'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const prisma = getPrismaClient()

// Schemas de validação para Auth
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

export class AuthController {
  /**
   * POST /api/v1/auth/login
   * Fazer login no sistema
   */
  static login = asyncHandler(async (req: Request, res: Response) => {
    const { email, password, remember } = LoginSchema.parse(req.body)

    // Buscar usuário no banco
    const user = await prisma.usuario.findUnique({
      where: { email },
      include: {
        centro_custo: true
      }
    })

    if (!user) {
      throw new AuthenticationError('Email ou senha incorretos')
    }

    if (!user.ativo) {
      throw new AuthenticationError('Usuário inativo. Entre em contato com o administrador.')
    }

    // Verificar senha
    const isPasswordValid = await bcrypt.compare(password, user.password_hash)
    if (!isPasswordValid) {
      throw new AuthenticationError('Email ou senha incorretos')
    }

    // Atualizar último login
    await prisma.usuario.update({
      where: { id: user.id },
      data: { ultimo_login: new Date() }
    })

    // Gerar tokens JWT
    const tokens = AuthMiddleware.generateTokens(user)

    // Remover senha do response
    const { password_hash, ...userResponse } = user

    res.json({
      success: true,
      message: 'Login realizado com sucesso',
      data: {
        user: userResponse,
        tokens: {
          access_token: tokens.accessToken,
          refresh_token: tokens.refreshToken,
          expires_in: tokens.expiresIn,
          token_type: tokens.tokenType
        }
      }
    })
  })

  /**
   * POST /api/v1/auth/logout
   * Fazer logout do sistema
   */
  static logout = asyncHandler(async (req: Request, res: Response) => {
    // TODO: Implementar blacklist de tokens para invalidar JWT
    // Por enquanto, logout é feito no frontend removendo o token

    res.json({
      success: true,
      message: 'Logout realizado com sucesso'
    })
  })

  /**
   * POST /api/v1/auth/refresh
   * Renovar token de acesso
   */
  static refresh = asyncHandler(async (req: Request, res: Response) => {
    const { refresh_token } = RefreshTokenSchema.parse(req.body)

    try {
      // Verificar refresh token
      const decoded = jwt.verify(refresh_token, process.env.JWT_SECRET || 'jwt_secret_dev') as any
      
      // Buscar usuário
      const user = await prisma.usuario.findUnique({
        where: { id: decoded.userId },
        include: { centro_custo: true }
      })

      if (!user || !user.ativo) {
        throw new AuthenticationError('Refresh token inválido')
      }

      // Gerar novos tokens
      const tokens = AuthMiddleware.generateTokens(user)

      res.json({
        success: true,
        message: 'Token renovado com sucesso',
        data: {
          tokens: {
            access_token: tokens.accessToken,
            refresh_token: tokens.refreshToken,
            expires_in: tokens.expiresIn,
            token_type: tokens.tokenType
          }
        }
      })

    } catch (error) {
      throw new AuthenticationError('Refresh token inválido ou expirado')
    }
  })

  /**
   * POST /api/v1/auth/register
   * Registrar novo usuário (apenas admin)
   */
  static register = asyncHandler(async (req: Request, res: Response) => {
    const userData = RegisterSchema.parse(req.body)

    // Verificar se email já existe
    const existingUser = await prisma.usuario.findUnique({
      where: { email: userData.email }
    })

    if (existingUser) {
      throw new ConflictError('Email já está sendo usado por outro usuário')
    }

    // Verificar se centro de custo existe
    const centroCusto = await prisma.centroCusto.findUnique({
      where: { id: userData.centro_custo_id }
    })

    if (!centroCusto) {
      throw new NotFoundError('Centro de custo')
    }

    // Hash da senha
    const saltRounds = 12
    const password_hash = await bcrypt.hash(userData.password, saltRounds)

    // Criar usuário
    const newUser = await prisma.usuario.create({
      data: {
        email: userData.email,
        password_hash,
        nome_completo: userData.nome_completo,
        telefone: userData.telefone,
        departamento: userData.departamento,
        centro_custo_id: userData.centro_custo_id,
        papel: userData.papel,
        ativo: true,
        data_criacao: new Date()
      },
      include: {
        centro_custo: true
      }
    })

    // Remover senha do response
    const { password_hash: _, ...userResponse } = newUser

    res.status(201).json({
      success: true,
      message: 'Usuário criado com sucesso',
      data: {
        user: userResponse
      }
    })
  })

  /**
   * GET /api/v1/auth/profile
   * Obter perfil do usuário logado
   */
  static getProfile = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!

    // Buscar dados atualizados do usuário
    const currentUser = await prisma.usuario.findUnique({
      where: { id: user.id },
      include: {
        centro_custo: true
      }
    })

    if (!currentUser) {
      throw new NotFoundError('Usuário')
    }

    // Remover senha do response
    const { password_hash, ...userResponse } = currentUser

    res.json({
      success: true,
      data: {
        user: userResponse
      }
    })
  })

  /**
   * PUT /api/v1/auth/profile
   * Atualizar perfil do usuário logado
   */
  static updateProfile = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!
    const updateData = UpdateProfileSchema.parse(req.body)

    // Atualizar usuário
    const updatedUser = await prisma.usuario.update({
      where: { id: user.id },
      data: {
        ...updateData,
        data_atualizacao: new Date()
      },
      include: {
        centro_custo: true
      }
    })

    // Remover senha do response
    const { password_hash, ...userResponse } = updatedUser

    res.json({
      success: true,
      message: 'Perfil atualizado com sucesso',
      data: {
        user: userResponse
      }
    })
  })

  /**
   * PUT /api/v1/auth/password
   * Alterar senha do usuário logado
   */
  static changePassword = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!
    const { current_password, new_password } = ChangePasswordSchema.parse(req.body)

    // Buscar usuário atual
    const currentUser = await prisma.usuario.findUnique({
      where: { id: user.id }
    })

    if (!currentUser) {
      throw new NotFoundError('Usuário')
    }

    // Verificar senha atual
    const isCurrentPasswordValid = await bcrypt.compare(current_password, currentUser.password_hash)
    if (!isCurrentPasswordValid) {
      throw new AuthenticationError('Senha atual incorreta')
    }

    // Hash da nova senha
    const saltRounds = 12
    const new_password_hash = await bcrypt.hash(new_password, saltRounds)

    // Atualizar senha
    await prisma.usuario.update({
      where: { id: user.id },
      data: {
        password_hash: new_password_hash,
        data_atualizacao: new Date()
      }
    })

    res.json({
      success: true,
      message: 'Senha alterada com sucesso'
    })
  })

  /**
   * POST /api/v1/auth/forgot-password
   * Solicitar recuperação de senha
   */
  static forgotPassword = asyncHandler(async (req: Request, res: Response) => {
    const { email } = ForgotPasswordSchema.parse(req.body)

    // Buscar usuário
    const user = await prisma.usuario.findUnique({
      where: { email }
    })

    // Sempre retornar sucesso para não vazar informações
    if (!user) {
      res.json({
        success: true,
        message: 'Se o email estiver cadastrado, você receberá instruções para recuperação'
      })
      return
    }

    // TODO: Implementar envio de email com token de recuperação
    // Por enquanto, apenas log
    console.log(`[AuthController] Recuperação de senha solicitada para: ${email}`)

    res.json({
      success: true,
      message: 'Se o email estiver cadastrado, você receberá instruções para recuperação'
    })
  })

  /**
   * GET /api/v1/auth/verify
   * Verificar se token é válido
   */
  static verifyToken = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!

    res.json({
      success: true,
      data: {
        valid: true,
        user: {
          id: user.id,
          email: user.email,
          nome_completo: user.nome_completo,
          papel: user.papel,
          ativo: user.ativo
        }
      }
    })
  })

  /**
   * GET /api/v1/auth/permissions
   * Obter permissões do usuário logado
   */
  static getPermissions = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user!

    // Mapeamento de permissões por papel (pode vir de um serviço futuro)
    const permissionsByRole = {
      admin: [
        'users.*', 'solicitations.*', 'approvals.*', 
        'orders.*', 'suppliers.*', 'reports.*', 'settings.*'
      ],
      comprador: [
        'solicitations.read', 'solicitations.update',
        'orders.*', 'suppliers.*', 'reports.read'
      ],
      aprovador: [
        'solicitations.read', 'approvals.*', 'reports.read'
      ],
      solicitante: [
        'solicitations.read', 'solicitations.create', 'solicitations.update'
      ]
    }

    const permissions = permissionsByRole[user.papel] || []

    res.json({
      success: true,
      data: {
        role: user.papel,
        permissions
      }
    })
  })
}

export default AuthController