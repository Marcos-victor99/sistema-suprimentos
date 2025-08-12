/**
 * AuthService - Serviço de autenticação e autorização
 * Abstrai lógica de negócio relacionada à autenticação
 */

import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { RepositoryFactory, UserRepository, type UserWithRelations } from '../repositories'
import { 
  AuthenticationError, 
  ValidationError, 
  ConflictError, 
  NotFoundError,
  DatabaseError 
} from '../middleware/ErrorMiddleware'
import type { Usuario } from '@prisma/client'

const userRepository = RepositoryFactory.getUserRepository()

// Interfaces para DTOs
export interface LoginDTO {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterDTO {
  email: string
  password: string
  nome: string
  telefone?: string
  centro_custo_id?: string
  papel?: 'admin' | 'comprador' | 'aprovador' | 'solicitante'
}

export interface UpdateProfileDTO {
  nome?: string
  telefone?: string
}

export interface AuthTokens {
  access_token: string
  refresh_token: string
  expires_in: number
  token_type: 'Bearer'
}

export interface AuthResult {
  user: UserWithRelations
  tokens: AuthTokens
}

export interface TokenPayload {
  userId: string
  email: string
  role: string
  iat: number
  exp: number
}

export class AuthService {
  private static readonly JWT_SECRET = process.env.JWT_SECRET || 'jwt_secret_dev'
  private static readonly ACCESS_TOKEN_EXPIRY = '15m'
  private static readonly REFRESH_TOKEN_EXPIRY = '7d'
  private static readonly SALT_ROUNDS = 12

  /**
   * Autenticar usuário
   */
  static async authenticate(loginData: LoginDTO): Promise<AuthResult> {
    try {
      // Buscar usuário por email com relações
      const user = await userRepository.findByEmail(loginData.email, true)

      if (!user) {
        throw new AuthenticationError('Email ou senha incorretos')
      }

      if (!user.ativo) {
        throw new AuthenticationError('Usuário inativo. Entre em contato com o administrador.')
      }

      // Verificar senha
      const isPasswordValid = await bcrypt.compare(loginData.password, user.password_hash)
      if (!isPasswordValid) {
        throw new AuthenticationError('Email ou senha incorretos')
      }

      // Atualizar último login
      await userRepository.updateLastLogin(user.id)

      // Gerar tokens
      const tokens = this.generateTokens(user)

      // Remover senha da resposta
      const { password_hash, ...userWithoutPassword } = user

      return {
        user: userWithoutPassword,
        tokens
      }
    } catch (error) {
      if (error instanceof AuthenticationError) {
        throw error
      }
      throw new DatabaseError('Erro interno na autenticação')
    }
  }

  /**
   * Registrar novo usuário
   */
  static async register(registerData: RegisterDTO): Promise<UserWithRelations> {
    try {
      // Verificar se email já existe
      const existingUser = await userRepository.findByEmail(registerData.email)

      if (existingUser) {
        throw new ConflictError('Email já está sendo usado por outro usuário')
      }

      // Hash da senha
      const password_hash = await bcrypt.hash(registerData.password, this.SALT_ROUNDS)

      // Criar usuário
      const newUser = await userRepository.createUser({
        email: registerData.email,
        password_hash,
        nome: registerData.nome,
        telefone: registerData.telefone,
        centro_custo_id: registerData.centro_custo_id,
        papel: registerData.papel || 'solicitante',
        ativo: true
      })

      // Remover senha da resposta
      const { password_hash: _, ...userWithoutPassword } = newUser

      return userWithoutPassword
    } catch (error) {
      if (error instanceof ConflictError || error instanceof NotFoundError) {
        throw error
      }
      throw new DatabaseError('Erro interno no registro')
    }
  }

  /**
   * Renovar token de acesso
   */
  static async refreshToken(refreshToken: string): Promise<{ tokens: AuthTokens }> {
    try {
      // Verificar refresh token
      const decoded = jwt.verify(refreshToken, this.JWT_SECRET) as TokenPayload

      // Buscar usuário
      const user = await prisma.usuario.findUnique({
        where: { id: decoded.userId },
        include: { centro_custo: true }
      })

      if (!user || !user.ativo) {
        throw new AuthenticationError('Refresh token inválido')
      }

      // Gerar novos tokens
      const tokens = this.generateTokens(user)

      return { tokens }
    } catch (error) {
      if (error instanceof jwt.JsonWebTokenError) {
        throw new AuthenticationError('Refresh token inválido ou expirado')
      }
      throw error
    }
  }

  /**
   * Verificar token de acesso
   */
  static async verifyToken(token: string): Promise<{ 
    valid: boolean
    user?: UserWithRelations
    error?: string 
  }> {
    try {
      const decoded = jwt.verify(token, this.JWT_SECRET) as TokenPayload

      const user = await userRepository.findById(decoded.userId, {
        include: {
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        }
      })

      if (!user || !user.ativo) {
        return { valid: false, error: 'Usuário inválido ou inativo' }
      }

      const { password_hash, ...userWithoutPassword } = user
      return { valid: true, user: userWithoutPassword }
    } catch (error) {
      return { valid: false, error: error.message }
    }
  }

  /**
   * Obter perfil do usuário
   */
  static async getProfile(userId: string): Promise<UserWithRelations> {
    try {
      const user = await userRepository.findById(userId, {
        include: {
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        }
      })

      if (!user) {
        throw new NotFoundError('Usuário')
      }

      const { password_hash, ...userWithoutPassword } = user
      return userWithoutPassword
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw error
      }
      throw new DatabaseError('Erro ao buscar perfil')
    }
  }

  /**
   * Atualizar perfil do usuário
   */
  static async updateProfile(userId: string, updateData: UpdateProfileDTO): Promise<UserWithRelations> {
    try {
      const updatedUser = await userRepository.updateUser(userId, updateData)

      const { password_hash, ...userWithoutPassword } = updatedUser
      return userWithoutPassword
    } catch (error) {
      throw new DatabaseError('Erro ao atualizar perfil')
    }
  }

  /**
   * Alterar senha do usuário
   */
  static async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void> {
    try {
      // Buscar usuário atual
      const user = await userRepository.findById(userId)

      if (!user) {
        throw new NotFoundError('Usuário')
      }

      // Verificar senha atual
      const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password_hash)
      if (!isCurrentPasswordValid) {
        throw new AuthenticationError('Senha atual incorreta')
      }

      // Hash da nova senha
      const newPasswordHash = await bcrypt.hash(newPassword, this.SALT_ROUNDS)

      // Atualizar senha
      await userRepository.updateUser(userId, {
        password_hash: newPasswordHash
      })
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof AuthenticationError) {
        throw error
      }
      throw new DatabaseError('Erro ao alterar senha')
    }
  }

  /**
   * Iniciar processo de recuperação de senha
   */
  static async initPasswordReset(email: string): Promise<void> {
    try {
      const user = await userRepository.findByEmail(email)

      // Sempre retornar sucesso para não vazar informações
      if (!user) {
        return
      }

      // TODO: Implementar token de recuperação e envio de email
      // Por enquanto, apenas log
      console.log(`[AuthService] Recuperação de senha solicitada para: ${email}`)
      
      // Futuro: gerar token de recuperação, salvar no banco, enviar email
    } catch (error) {
      // Silenciar erros para não vazar informações
      console.error('[AuthService] Erro na recuperação de senha:', error)
    }
  }

  /**
   * Verificar permissões do usuário
   */
  static async getUserPermissions(userId: string): Promise<string[]> {
    try {
      const user = await userRepository.findById(userId)

      if (!user) {
        return []
      }

      return this.getPermissionsByRole(user.papel)
    } catch (error) {
      console.error('[AuthService] Erro ao buscar permissões:', error)
      return []
    }
  }

  /**
   * Verificar se usuário tem permissão específica
   */
  static async hasPermission(userId: string, permission: string): Promise<boolean> {
    try {
      const permissions = await this.getUserPermissions(userId)
      return permissions.includes(permission) || permissions.includes('*')
    } catch (error) {
      return false
    }
  }

  /**
   * Verificar se usuário tem papel específico
   */
  static async hasRole(userId: string, role: string | string[]): Promise<boolean> {
    try {
      const user = await userRepository.findById(userId)

      if (!user) {
        return false
      }

      const roles = Array.isArray(role) ? role : [role]
      return roles.includes(user.papel)
    } catch (error) {
      return false
    }
  }

  /**
   * Gerar tokens JWT
   */
  private static generateTokens(user: Usuario): AuthTokens {
    const payload = {
      userId: user.id,
      email: user.email,
      role: user.papel
    }

    const accessToken = jwt.sign(payload, this.JWT_SECRET, {
      expiresIn: this.ACCESS_TOKEN_EXPIRY,
      issuer: 'suprimentos-api'
    })

    const refreshToken = jwt.sign(payload, this.JWT_SECRET, {
      expiresIn: this.REFRESH_TOKEN_EXPIRY,
      issuer: 'suprimentos-api'
    })

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      expires_in: 15 * 60, // 15 minutos em segundos
      token_type: 'Bearer'
    }
  }

  /**
   * Obter permissões baseadas no papel
   */
  private static getPermissionsByRole(role: Role): string[] {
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

    return permissionsByRole[role] || []
  }

  /**
   * Validar força da senha
   */
  static validatePasswordStrength(password: string): { 
    valid: boolean
    errors: string[] 
  } {
    const errors: string[] = []

    if (password.length < 8) {
      errors.push('Senha deve ter ao menos 8 caracteres')
    }

    if (!/[a-z]/.test(password)) {
      errors.push('Senha deve conter ao menos uma letra minúscula')
    }

    if (!/[A-Z]/.test(password)) {
      errors.push('Senha deve conter ao menos uma letra maiúscula')
    }

    if (!/\d/.test(password)) {
      errors.push('Senha deve conter ao menos um número')
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('Senha deve conter ao menos um caractere especial')
    }

    return {
      valid: errors.length === 0,
      errors
    }
  }

  /**
   * Sanitizar dados do usuário para resposta
   */
  static sanitizeUserData(user: Usuario): Omit<Usuario, 'password_hash'> {
    const { password_hash, ...sanitizedUser } = user
    return sanitizedUser
  }

  /**
   * Verificar se usuário está ativo
   */
  static async isUserActive(userId: string): Promise<boolean> {
    try {
      const user = await prisma.usuario.findUnique({
        where: { id: userId },
        select: { ativo: true }
      })

      return user?.ativo || false
    } catch (error) {
      return false
    }
  }

  /**
   * Desativar usuário (soft delete)
   */
  static async deactivateUser(userId: string): Promise<void> {
    try {
      await prisma.usuario.update({
        where: { id: userId },
        data: {
          ativo: false,
          data_atualizacao: new Date()
        }
      })
    } catch (error) {
      throw new DatabaseError('Erro ao desativar usuário')
    }
  }

  /**
   * Reativar usuário
   */
  static async reactivateUser(userId: string): Promise<void> {
    try {
      await prisma.usuario.update({
        where: { id: userId },
        data: {
          ativo: true,
          data_atualizacao: new Date()
        }
      })
    } catch (error) {
      throw new DatabaseError('Erro ao reativar usuário')
    }
  }
}

export default AuthService