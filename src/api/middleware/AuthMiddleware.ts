/**
 * AuthMiddleware - Middleware de autenticação JWT
 * Valida tokens JWT e injeta dados do usuário na request
 */

import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { getPrismaClient } from '../../lib/database/prisma-client.js'
import type { Usuario } from '@prisma/client'

// Estende Request para incluir usuário
declare global {
  namespace Express {
    interface Request {
      user?: Usuario
      token?: string
    }
  }
}

interface JWTPayload {
  userId: string
  email: string
  role: string
  iat: number
  exp: number
}

export class AuthMiddleware {
  private static prisma = getPrismaClient()
  private static jwtSecret = process.env.JWT_SECRET || 'jwt_secret_dev'

  /**
   * Middleware de autenticação obrigatória
   */
  static async requireAuth(req: Request, res: Response, next: NextFunction) {
    try {
      const token = AuthMiddleware.extractToken(req)

      if (!token) {
        return res.status(401).json({
          success: false,
          error: 'Token de acesso requerido',
          code: 'AUTH_TOKEN_MISSING'
        })
      }

      // Verificar e decodificar token
      const decoded = jwt.verify(token, AuthMiddleware.jwtSecret) as JWTPayload
      
      // Buscar usuário no banco
      const user = await AuthMiddleware.prisma.usuario.findUnique({
        where: { id: decoded.userId },
        include: {
          centro_custo: true
        }
      })

      if (!user || !user.ativo) {
        return res.status(401).json({
          success: false,
          error: 'Usuário inválido ou inativo',
          code: 'AUTH_USER_INVALID'
        })
      }

      // Injetar dados na request
      req.user = user
      req.token = token

      next()
    } catch (error) {
      console.error('[AuthMiddleware] Erro na autenticação:', error)

      if (error instanceof jwt.TokenExpiredError) {
        return res.status(401).json({
          success: false,
          error: 'Token expirado',
          code: 'AUTH_TOKEN_EXPIRED'
        })
      }

      if (error instanceof jwt.JsonWebTokenError) {
        return res.status(401).json({
          success: false,
          error: 'Token inválido',
          code: 'AUTH_TOKEN_INVALID'
        })
      }

      return res.status(500).json({
        success: false,
        error: 'Erro interno de autenticação',
        code: 'AUTH_INTERNAL_ERROR'
      })
    }
  }

  /**
   * Middleware de autenticação opcional
   */
  static async optionalAuth(req: Request, res: Response, next: NextFunction) {
    try {
      const token = AuthMiddleware.extractToken(req)

      if (token) {
        const decoded = jwt.verify(token, AuthMiddleware.jwtSecret) as JWTPayload
        const user = await AuthMiddleware.prisma.usuario.findUnique({
          where: { id: decoded.userId },
          include: {
            centro_custo: true
          }
        })

        if (user && user.ativo) {
          req.user = user
          req.token = token
        }
      }

      next()
    } catch (error) {
      // Em caso de erro, continua sem autenticação
      console.warn('[AuthMiddleware] Token opcional inválido:', error.message)
      next()
    }
  }

  /**
   * Middleware para verificar papéis específicos
   */
  static requireRole(...allowedRoles: string[]) {
    return async (req: Request, res: Response, next: NextFunction) => {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'Autenticação requerida',
          code: 'AUTH_REQUIRED'
        })
      }

      if (!allowedRoles.includes(req.user.papel)) {
        return res.status(403).json({
          success: false,
          error: `Acesso negado. Papéis permitidos: ${allowedRoles.join(', ')}`,
          code: 'AUTH_INSUFFICIENT_PERMISSIONS'
        })
      }

      next()
    }
  }

  /**
   * Middleware para verificar propriedade de recurso
   */
  static requireOwnership(resourceField: string = 'solicitante_id') {
    return async (req: Request, res: Response, next: NextFunction) => {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'Autenticação requerida',
          code: 'AUTH_REQUIRED'
        })
      }

      // Admin e comprador têm acesso total
      if (['admin', 'comprador'].includes(req.user.papel)) {
        return next()
      }

      // Para outros papéis, verificar propriedade
      const resourceId = req.params.id
      if (!resourceId) {
        return res.status(400).json({
          success: false,
          error: 'ID do recurso não fornecido',
          code: 'RESOURCE_ID_MISSING'
        })
      }

      try {
        // Buscar recurso para verificar propriedade
        const resource = await AuthMiddleware.findResourceById(resourceId, resourceField)
        
        if (!resource) {
          return res.status(404).json({
            success: false,
            error: 'Recurso não encontrado',
            code: 'RESOURCE_NOT_FOUND'
          })
        }

        if (resource[resourceField] !== req.user.id) {
          return res.status(403).json({
            success: false,
            error: 'Acesso negado ao recurso',
            code: 'AUTH_RESOURCE_ACCESS_DENIED'
          })
        }

        next()
      } catch (error) {
        console.error('[AuthMiddleware] Erro na verificação de propriedade:', error)
        return res.status(500).json({
          success: false,
          error: 'Erro na verificação de permissões',
          code: 'AUTH_PERMISSION_CHECK_ERROR'
        })
      }
    }
  }

  /**
   * Utilitário para extrair token do header Authorization
   */
  private static extractToken(req: Request): string | null {
    const authHeader = req.headers.authorization
    
    if (!authHeader) {
      return null
    }

    if (authHeader.startsWith('Bearer ')) {
      return authHeader.substring(7)
    }

    return authHeader
  }

  /**
   * Utilitário para buscar recurso por ID
   */
  private static async findResourceById(id: string, field: string): Promise<any> {
    // Primeiro tenta encontrar em solicitações
    let resource = await AuthMiddleware.prisma.solicitacao.findUnique({
      where: { id }
    })

    if (resource) return resource

    // Depois em pedidos
    resource = await AuthMiddleware.prisma.pedidoCompra.findUnique({
      where: { id }
    })

    if (resource) return resource

    // Depois em aprovações
    resource = await AuthMiddleware.prisma.aprovacao.findUnique({
      where: { id }
    })

    return resource
  }

  /**
   * Utilitário para gerar tokens JWT
   */
  static generateTokens(user: Usuario) {
    const payload = {
      userId: user.id,
      email: user.email,
      role: user.papel
    }

    const accessToken = jwt.sign(payload, AuthMiddleware.jwtSecret, {
      expiresIn: '15m',
      issuer: 'suprimentos-api'
    })

    const refreshToken = jwt.sign(payload, AuthMiddleware.jwtSecret, {
      expiresIn: '7d',
      issuer: 'suprimentos-api'
    })

    return {
      accessToken,
      refreshToken,
      expiresIn: 15 * 60, // 15 minutos em segundos
      tokenType: 'Bearer'
    }
  }

  /**
   * Utilitário para verificar token sem middleware
   */
  static async verifyToken(token: string): Promise<{ valid: boolean; user?: Usuario; error?: string }> {
    try {
      const decoded = jwt.verify(token, AuthMiddleware.jwtSecret) as JWTPayload
      
      const user = await AuthMiddleware.prisma.usuario.findUnique({
        where: { id: decoded.userId },
        include: {
          centro_custo: true
        }
      })

      if (!user || !user.ativo) {
        return { valid: false, error: 'Usuário inválido ou inativo' }
      }

      return { valid: true, user }
    } catch (error) {
      return { valid: false, error: error.message }
    }
  }
}

export default AuthMiddleware