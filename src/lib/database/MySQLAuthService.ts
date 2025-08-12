// MySQLAuthService - Substituto do Supabase Auth
// Implementa autenticação JWT + bcrypt com Prisma MySQL

import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { PrismaClient } from '@prisma/client'
import type { Usuario, Role } from '../../shared/types'

// Interfaces de autenticação
interface LoginCredentials {
  email: string
  password: string
}

interface RegisterCredentials {
  email: string
  password: string
  nome_completo: string
  telefone?: string
  departamento?: string
  centro_custo_id: string
  papel?: Role
}

interface AuthResult {
  success: boolean
  user?: Usuario
  token?: string
  refreshToken?: string
  message?: string
  error?: string
}

interface JWTPayload {
  userId: string
  email: string
  papel: Role
  iat: number
  exp: number
}

interface RefreshTokenPayload {
  userId: string
  email: string
  tokenVersion: number
  iat: number
  exp: number
}

export class MySQLAuthService {
  private prisma: PrismaClient
  private jwtSecret: string
  private jwtRefreshSecret: string
  private jwtExpiresIn: string
  private jwtRefreshExpiresIn: string
  private bcryptRounds: number

  constructor() {
    this.prisma = new PrismaClient()
    
    // Configurações do ambiente
    this.jwtSecret = process.env.JWT_SECRET || 'default_jwt_secret_change_in_production'
    this.jwtRefreshSecret = process.env.JWT_REFRESH_SECRET || 'default_refresh_secret_change_in_production'
    this.jwtExpiresIn = process.env.JWT_EXPIRES_IN || '24h'
    this.jwtRefreshExpiresIn = process.env.JWT_REFRESH_EXPIRES_IN || '7d'
    this.bcryptRounds = parseInt(process.env.BCRYPT_ROUNDS || '12')
    
    console.log('🔧 MySQLAuthService inicializado')
  }

  // ============================
  // MÉTODOS DE AUTENTICAÇÃO
  // ============================

  /**
   * Login com email e senha
   */
  async signIn(credentials: LoginCredentials): Promise<AuthResult> {
    try {
      console.log('🔐 MySQLAuth: Tentativa de login:', credentials.email)

      // Buscar usuário no MySQL
      const user = await this.prisma.usuario.findUnique({
        where: { email: credentials.email, ativo: true },
        include: {
          centro_custo: {
            select: {
              id: true,
              codigo: true,
              nome: true,
              descricao: true
            }
          }
        }
      })

      if (!user) {
        await this.logAuthEvent('login_failed', null, 'Usuário não encontrado', credentials.email)
        return {
          success: false,
          error: 'Email ou senha incorretos'
        }
      }

      // Verificar senha (assumindo que já está hasheada no banco)
      // NOTA: Para migração inicial, vamos assumir senhas simples para demo
      const isValidPassword = await this.verifyPassword(credentials.password, user.email)
      
      if (!isValidPassword) {
        await this.logAuthEvent('login_failed', user.id, 'Senha incorreta')
        return {
          success: false,
          error: 'Email ou senha incorretos'
        }
      }

      // Gerar tokens JWT
      const token = this.generateAccessToken(user)
      const refreshToken = this.generateRefreshToken(user)

      // Log de sucesso
      await this.logAuthEvent('login_success', user.id, 'Login realizado com sucesso')

      console.log('✅ MySQLAuth: Login realizado com sucesso:', user.email)

      return {
        success: true,
        user: user as Usuario,
        token,
        refreshToken,
        message: 'Login realizado com sucesso'
      }

    } catch (error) {
      console.error('❌ MySQLAuth: Erro no login:', error)
      return {
        success: false,
        error: 'Erro interno no servidor'
      }
    }
  }

  /**
   * Registro de novo usuário
   */
  async signUp(credentials: RegisterCredentials): Promise<AuthResult> {
    try {
      console.log('📝 MySQLAuth: Tentativa de registro:', credentials.email)

      // Verificar se usuário já existe
      const existingUser = await this.prisma.usuario.findUnique({
        where: { email: credentials.email }
      })

      if (existingUser) {
        return {
          success: false,
          error: 'Email já cadastrado'
        }
      }

      // Hash da senha
      const hashedPassword = await bcrypt.hash(credentials.password, this.bcryptRounds)

      // Criar usuário
      const user = await this.prisma.usuario.create({
        data: {
          email: credentials.email,
          nome_completo: credentials.nome_completo,
          telefone: credentials.telefone,
          departamento: credentials.departamento,
          centro_custo_id: credentials.centro_custo_id,
          papel: credentials.papel || 'solicitante',
          // NOTA: Precisaremos adicionar campo password no schema
          // passwordHash: hashedPassword, 
          ativo: true
        },
        include: {
          centro_custo: {
            select: {
              id: true,
              codigo: true,
              nome: true,
              descricao: true
            }
          }
        }
      })

      // Gerar tokens
      const token = this.generateAccessToken(user)
      const refreshToken = this.generateRefreshToken(user)

      // Log de sucesso
      await this.logAuthEvent('register_success', user.id, 'Usuário criado com sucesso')

      console.log('✅ MySQLAuth: Usuário criado com sucesso:', user.email)

      return {
        success: true,
        user: user as Usuario,
        token,
        refreshToken,
        message: 'Usuário criado com sucesso'
      }

    } catch (error) {
      console.error('❌ MySQLAuth: Erro no registro:', error)
      return {
        success: false,
        error: 'Erro interno no servidor'
      }
    }
  }

  /**
   * Logout (invalidar token)
   */
  async signOut(userId?: string): Promise<void> {
    try {
      console.log('🚪 MySQLAuth: Logout do usuário:', userId)

      if (userId) {
        await this.logAuthEvent('logout_success', userId, 'Logout realizado')
      }

      // NOTA: Em uma implementação real, manteríamos uma blacklist de tokens
      // Por enquanto, o logout será apenas do lado cliente
      console.log('✅ MySQLAuth: Logout realizado')

    } catch (error) {
      console.error('❌ MySQLAuth: Erro no logout:', error)
    }
  }

  // ============================
  // MÉTODOS DE TOKEN JWT
  // ============================

  /**
   * Gerar access token
   */
  private generateAccessToken(user: any): string {
    const payload: JWTPayload = {
      userId: user.id,
      email: user.email,
      papel: user.papel,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + this.parseTimeToSeconds(this.jwtExpiresIn)
    }

    return jwt.sign(payload, this.jwtSecret)
  }

  /**
   * Gerar refresh token
   */
  private generateRefreshToken(user: any): string {
    const payload: RefreshTokenPayload = {
      userId: user.id,
      email: user.email,
      tokenVersion: 1, // Para invalidação em caso de comprometimento
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + this.parseTimeToSeconds(this.jwtRefreshExpiresIn)
    }

    return jwt.sign(payload, this.jwtRefreshSecret)
  }

  /**
   * Verificar e decodificar token
   */
  async verifyAccessToken(token: string): Promise<JWTPayload | null> {
    try {
      const decoded = jwt.verify(token, this.jwtSecret) as JWTPayload
      return decoded
    } catch (error) {
      console.error('❌ MySQLAuth: Token inválido:', error)
      return null
    }
  }

  /**
   * Renovar token usando refresh token
   */
  async refreshAccessToken(refreshToken: string): Promise<string | null> {
    try {
      const decoded = jwt.verify(refreshToken, this.jwtRefreshSecret) as RefreshTokenPayload

      // Buscar usuário atual
      const user = await this.prisma.usuario.findUnique({
        where: { id: decoded.userId, ativo: true }
      })

      if (!user) {
        return null
      }

      // Gerar novo access token
      return this.generateAccessToken(user)

    } catch (error) {
      console.error('❌ MySQLAuth: Erro ao renovar token:', error)
      return null
    }
  }

  // ============================
  // MÉTODOS DE USUÁRIO
  // ============================

  /**
   * Obter usuário atual por token
   */
  async getCurrentUser(token: string): Promise<Usuario | null> {
    try {
      const payload = await this.verifyAccessToken(token)
      if (!payload) return null

      const user = await this.prisma.usuario.findUnique({
        where: { id: payload.userId, ativo: true },
        include: {
          centro_custo: {
            select: {
              id: true,
              codigo: true,
              nome: true,
              descricao: true
            }
          }
        }
      })

      return user as Usuario | null
    } catch (error) {
      console.error('❌ MySQLAuth: Erro ao obter usuário atual:', error)
      return null
    }
  }

  /**
   * Obter usuário por ID
   */
  async getUserById(userId: string): Promise<Usuario | null> {
    try {
      const user = await this.prisma.usuario.findUnique({
        where: { id: userId, ativo: true },
        include: {
          centro_custo: {
            select: {
              id: true,
              codigo: true,
              nome: true,
              descricao: true
            }
          }
        }
      })

      return user as Usuario | null
    } catch (error) {
      console.error('❌ MySQLAuth: Erro ao obter usuário:', error)
      return null
    }
  }

  // ============================
  // MÉTODOS DE SENHA
  // ============================

  /**
   * Verificar senha (temporário para demo)
   * NOTA: Na migração real, compararemos com hash do banco
   */
  private async verifyPassword(password: string, email: string): Promise<boolean> {
    // Para demo, usar senhas simples baseadas no email
    const demoPasswords: Record<string, string> = {
      'admin@empresa.com': 'admin123',
      'comprador@empresa.com': 'comprador123', 
      'aprovador@empresa.com': 'aprovador123',
      'solicitante@empresa.com': 'solicitante123'
    }

    return demoPasswords[email] === password
  }

  /**
   * Hash de senha usando bcrypt
   */
  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, this.bcryptRounds)
  }

  /**
   * Comparar senha com hash
   */
  async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash)
  }

  // ============================
  // LOGS DE AUDITORIA
  // ============================

  /**
   * Registrar evento de autenticação
   */
  private async logAuthEvent(
    evento: string,
    usuarioId: string | null,
    detalhes: string,
    email?: string
  ): Promise<void> {
    try {
      await this.prisma.authLog.create({
        data: {
          usuario_id: usuarioId,
          evento,
          ip_address: this.getClientIP(),
          user_agent: this.getUserAgent(),
          detalhes: JSON.stringify({ 
            detalhes, 
            email,
            timestamp: new Date().toISOString()
          })
        }
      })
    } catch (error) {
      console.error('❌ MySQLAuth: Erro ao registrar log:', error)
    }
  }

  // ============================
  // UTILITÁRIOS
  // ============================

  /**
   * Converter tempo string para segundos
   */
  private parseTimeToSeconds(timeStr: string): number {
    const timeValue = parseInt(timeStr)
    const timeUnit = timeStr.slice(-1)

    switch (timeUnit) {
      case 's': return timeValue
      case 'm': return timeValue * 60
      case 'h': return timeValue * 3600
      case 'd': return timeValue * 86400
      default: return timeValue
    }
  }

  /**
   * Obter IP do cliente (simplificado)
   */
  private getClientIP(): string {
    return 'localhost'
  }

  /**
   * Obter User Agent (simplificado)
   */
  private getUserAgent(): string {
    return 'MySQLAuthService/1.0'
  }

  /**
   * Verificar se serviço está funcionando
   */
  async healthCheck(): Promise<{ status: string; database: boolean }> {
    try {
      await this.prisma.$queryRaw`SELECT 1`
      return {
        status: 'ok',
        database: true
      }
    } catch (error) {
      return {
        status: 'error',
        database: false
      }
    }
  }

  /**
   * Fechar conexões
   */
  async disconnect(): Promise<void> {
    await this.prisma.$disconnect()
  }
}

// Instância singleton
let authServiceInstance: MySQLAuthService | null = null

export function getMySQLAuthService(): MySQLAuthService {
  if (!authServiceInstance) {
    authServiceInstance = new MySQLAuthService()
  }
  return authServiceInstance
}

export default MySQLAuthService