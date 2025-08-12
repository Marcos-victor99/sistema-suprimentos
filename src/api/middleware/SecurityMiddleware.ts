/**
 * SecurityMiddleware - Middleware de segurança para APIs
 * Implementa proteções OWASP: CORS, Helmet, Rate Limiting, etc.
 */

import { Request, Response, NextFunction } from 'express'
import helmet from 'helmet'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import slowDown from 'express-slow-down'

export class SecurityMiddleware {
  /**
   * Configuração do Helmet para headers de segurança
   */
  static getHelmetConfig() {
    return helmet({
      // Política de Segurança de Conteúdo
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:", "https:"],
          scriptSrc: ["'self'"],
          connectSrc: ["'self'", "https://api.suprimentos.local"],
          frameSrc: ["'none'"],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'"],
          upgradeInsecureRequests: process.env.NODE_ENV === 'production' ? [] : null
        }
      },
      
      // Outros headers de segurança
      crossOriginEmbedderPolicy: false, // Compatibilidade com desenvolvimento
      hsts: {
        maxAge: 31536000, // 1 ano
        includeSubDomains: true,
        preload: true
      },
      
      // Desabilitar headers que podem revelar tecnologia
      hidePoweredBy: true,
      
      // Política de referrer
      referrerPolicy: { policy: "same-origin" }
    })
  }

  /**
   * Configuração do CORS
   */
  static getCorsConfig() {
    const allowedOrigins = process.env.NODE_ENV === 'production' 
      ? ['https://suprimentos.empresa.com']
      : ['http://localhost:8080', 'http://localhost:3000', 'http://localhost:5173']

    return cors({
      origin: (origin, callback) => {
        // Permitir requests sem origin (mobile apps, etc.)
        if (!origin) return callback(null, true)
        
        if (allowedOrigins.includes(origin)) {
          return callback(null, true)
        }
        
        console.warn(`[CORS] Origem bloqueada: ${origin}`)
        callback(new Error('Origem não permitida pelo CORS'))
      },
      
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: [
        'Content-Type',
        'Authorization',
        'X-Requested-With',
        'X-API-Version',
        'Accept',
        'Origin'
      ],
      
      credentials: true, // Permitir cookies
      maxAge: 86400, // Cache preflight por 24h
      
      // Headers expostos para o frontend
      exposedHeaders: [
        'X-RateLimit-Limit',
        'X-RateLimit-Remaining',
        'X-RateLimit-Reset'
      ]
    })
  }

  /**
   * Rate limiting geral para API
   */
  static getGeneralRateLimit() {
    return rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutos
      max: 1000, // Máximo 1000 requests por IP por janela
      message: {
        success: false,
        error: 'Muitas requisições. Tente novamente em 15 minutos.',
        code: 'RATE_LIMIT_EXCEEDED',
        retryAfter: '15 minutes'
      },
      
      // Headers informativos
      standardHeaders: true,
      legacyHeaders: false,
      
      // Personalizar chave (pode usar user ID se autenticado)
      keyGenerator: (req: Request) => {
        return req.user?.id || req.ip
      },
      
      // Pular certas rotas
      skip: (req: Request) => {
        const skipPaths = ['/api/health', '/api/docs']
        return skipPaths.includes(req.path)
      },
      
      // Log quando atingir limite
      onLimitReached: (req: Request) => {
        console.warn(`[RateLimit] Limite atingido para IP: ${req.ip}, User: ${req.user?.id || 'anonymous'}`)
      }
    })
  }

  /**
   * Rate limiting restritivo para autenticação
   */
  static getAuthRateLimit() {
    return rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutos
      max: 5, // Máximo 5 tentativas de login por IP
      message: {
        success: false,
        error: 'Muitas tentativas de login. Tente novamente em 15 minutos.',
        code: 'AUTH_RATE_LIMIT_EXCEEDED',
        retryAfter: '15 minutes'
      },
      
      standardHeaders: true,
      legacyHeaders: false,
      
      // Aplicar por IP
      keyGenerator: (req: Request) => req.ip
    })
  }

  /**
   * Rate limiting específico para upload de arquivos
   */
  static getUploadRateLimit() {
    return rateLimit({
      windowMs: 60 * 60 * 1000, // 1 hora
      max: 50, // Máximo 50 uploads por hora
      message: {
        success: false,
        error: 'Limite de uploads excedido. Tente novamente em 1 hora.',
        code: 'UPLOAD_RATE_LIMIT_EXCEEDED',
        retryAfter: '1 hour'
      }
    })
  }

  /**
   * Slow down para requests suspeitas
   */
  static getSlowDownMiddleware() {
    return slowDown({
      windowMs: 15 * 60 * 1000, // 15 minutos
      delayAfter: 100, // Começar delay após 100 requests
      delayMs: 500, // Adicionar 500ms de delay por request
      maxDelayMs: 20000, // Delay máximo de 20 segundos
      
      keyGenerator: (req: Request) => req.ip,
      
      onLimitReached: (req: Request) => {
        console.warn(`[SlowDown] Delay aplicado para IP: ${req.ip}`)
      }
    })
  }

  /**
   * Middleware de sanitização de entrada
   */
  static sanitizeInput(req: Request, res: Response, next: NextFunction) {
    try {
      // Remover caracteres potencialmente perigosos
      const sanitize = (obj: any): any => {
        if (typeof obj === 'string') {
          return obj
            .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove scripts
            .replace(/javascript:/gi, '') // Remove javascript: URLs
            .replace(/on\w+\s*=/gi, '') // Remove event handlers
            .trim()
        }
        
        if (Array.isArray(obj)) {
          return obj.map(sanitize)
        }
        
        if (obj && typeof obj === 'object') {
          const sanitized: any = {}
          for (const key in obj) {
            sanitized[key] = sanitize(obj[key])
          }
          return sanitized
        }
        
        return obj
      }

      // Sanitizar body, query e params
      if (req.body) req.body = sanitize(req.body)
      if (req.query) req.query = sanitize(req.query)
      if (req.params) req.params = sanitize(req.params)

      next()
    } catch (error) {
      console.error('[SecurityMiddleware] Erro na sanitização:', error)
      return res.status(400).json({
        success: false,
        error: 'Dados de entrada inválidos',
        code: 'INVALID_INPUT'
      })
    }
  }

  /**
   * Middleware de detecção de SQL Injection
   */
  static detectSQLInjection(req: Request, res: Response, next: NextFunction) {
    const sqlPatterns = [
      /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER|CREATE|TRUNCATE)\b)/gi,
      /(--|\/\*|\*\/|;)/g,
      /(\b(OR|AND)\b.*=.*)/gi,
      /('|(\\')|('')|(%27)|(%2527))/g
    ]

    const checkForSQL = (value: string): boolean => {
      return sqlPatterns.some(pattern => pattern.test(value))
    }

    const scanObject = (obj: any, path: string = ''): string | null => {
      if (typeof obj === 'string') {
        if (checkForSQL(obj)) {
          return path || 'string value'
        }
      } else if (Array.isArray(obj)) {
        for (let i = 0; i < obj.length; i++) {
          const result = scanObject(obj[i], `${path}[${i}]`)
          if (result) return result
        }
      } else if (obj && typeof obj === 'object') {
        for (const key in obj) {
          const result = scanObject(obj[key], path ? `${path}.${key}` : key)
          if (result) return result
        }
      }
      return null
    }

    // Verificar body, query e params
    const bodyResult = req.body ? scanObject(req.body, 'body') : null
    const queryResult = req.query ? scanObject(req.query, 'query') : null
    const paramsResult = req.params ? scanObject(req.params, 'params') : null

    const suspiciousField = bodyResult || queryResult || paramsResult

    if (suspiciousField) {
      console.error(`[SecurityMiddleware] Possível SQL Injection detectada em: ${suspiciousField}`, {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        url: req.originalUrl,
        method: req.method,
        user: req.user?.id || 'anonymous'
      })

      return res.status(400).json({
        success: false,
        error: 'Conteúdo suspeito detectado',
        code: 'SUSPICIOUS_CONTENT_DETECTED'
      })
    }

    next()
  }

  /**
   * Middleware de logging de segurança
   */
  static securityLogger(req: Request, res: Response, next: NextFunction) {
    const startTime = Date.now()

    // Log requests suspeitas
    const suspiciousPatterns = [
      /\.\.\//g, // Path traversal
      /%2e%2e%2f/gi, // Encoded path traversal
      /\beval\b/gi, // Eval injection
      /\bexec\b/gi, // Command injection
    ]

    const url = req.originalUrl
    const isSuspicious = suspiciousPatterns.some(pattern => pattern.test(url))

    if (isSuspicious) {
      console.warn('[SecurityMiddleware] Request suspeita detectada:', {
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        url: req.originalUrl,
        method: req.method,
        user: req.user?.id || 'anonymous',
        timestamp: new Date().toISOString()
      })
    }

    // Log response
    res.on('finish', () => {
      const duration = Date.now() - startTime
      const isError = res.statusCode >= 400

      if (isError || isSuspicious) {
        console.log('[SecurityMiddleware] Request finalizada:', {
          method: req.method,
          url: req.originalUrl,
          statusCode: res.statusCode,
          duration: `${duration}ms`,
          ip: req.ip,
          userAgent: req.get('User-Agent'),
          user: req.user?.id || 'anonymous'
        })
      }
    })

    next()
  }

  /**
   * Middleware de proteção contra ataques de força bruta
   */
  static createBruteForceProtection(options: {
    windowMs: number
    maxAttempts: number
    blockDuration: number
  }) {
    const attempts = new Map<string, { count: number; resetTime: number; blocked: boolean }>()

    return (req: Request, res: Response, next: NextFunction) => {
      const key = req.ip
      const now = Date.now()
      const attempt = attempts.get(key)

      // Reset se passou da janela de tempo
      if (attempt && now > attempt.resetTime) {
        attempts.delete(key)
      }

      const currentAttempt = attempts.get(key) || { count: 0, resetTime: now + options.windowMs, blocked: false }

      // Verificar se está bloqueado
      if (currentAttempt.blocked && now < currentAttempt.resetTime) {
        return res.status(429).json({
          success: false,
          error: 'IP temporariamente bloqueado por múltiplas tentativas suspeitas',
          code: 'IP_TEMPORARILY_BLOCKED',
          retryAfter: Math.ceil((currentAttempt.resetTime - now) / 1000)
        })
      }

      // Incrementar contador em caso de erro de autenticação
      res.on('finish', () => {
        if (res.statusCode === 401 || res.statusCode === 403) {
          currentAttempt.count++
          
          if (currentAttempt.count >= options.maxAttempts) {
            currentAttempt.blocked = true
            currentAttempt.resetTime = now + options.blockDuration
            
            console.warn(`[SecurityMiddleware] IP ${key} bloqueado por ${options.blockDuration / 1000}s após ${options.maxAttempts} tentativas`)
          }
          
          attempts.set(key, currentAttempt)
        } else if (res.statusCode === 200) {
          // Reset contador em caso de sucesso
          attempts.delete(key)
        }
      })

      next()
    }
  }
}

export default SecurityMiddleware