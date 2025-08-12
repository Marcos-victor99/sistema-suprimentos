/**
 * LoggingMiddleware - Middleware de logging estruturado
 * Implementa logging detalhado para monitoramento e debugging
 */

import { Request, Response, NextFunction } from 'express'
import winston from 'winston'

interface LogContext {
  requestId: string
  method: string
  url: string
  ip: string
  userAgent?: string
  userId?: string
  userRole?: string
  startTime: number
  body?: any
  query?: any
  params?: any
}

export class LoggingMiddleware {
  private static logger: winston.Logger

  /**
   * Inicializar logger Winston
   */
  static initializeLogger() {
    if (LoggingMiddleware.logger) return LoggingMiddleware.logger

    const isDevelopment = process.env.NODE_ENV === 'development'

    LoggingMiddleware.logger = winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json(),
        winston.format.colorize({ all: isDevelopment })
      ),
      
      transports: [
        // Console para desenvolvimento
        new winston.transports.Console({
          format: isDevelopment 
            ? winston.format.combine(
                winston.format.colorize(),
                winston.format.simple(),
                winston.format.printf(({ timestamp, level, message, ...meta }) => {
                  return `${timestamp} [${level}]: ${message} ${Object.keys(meta).length ? JSON.stringify(meta, null, 2) : ''}`
                })
              )
            : winston.format.json()
        }),
        
        // Arquivo para aplicação
        new winston.transports.File({
          filename: 'logs/app.log',
          format: winston.format.json(),
          maxsize: 10 * 1024 * 1024, // 10MB
          maxFiles: 5
        }),
        
        // Arquivo separado para erros
        new winston.transports.File({
          filename: 'logs/error.log',
          level: 'error',
          format: winston.format.json(),
          maxsize: 10 * 1024 * 1024, // 10MB
          maxFiles: 5
        })
      ],
      
      // Tratamento de exceções não capturadas
      exceptionHandlers: [
        new winston.transports.File({ filename: 'logs/exceptions.log' })
      ],
      
      // Tratamento de rejeições de Promise não capturadas
      rejectionHandlers: [
        new winston.transports.File({ filename: 'logs/rejections.log' })
      ]
    })

    return LoggingMiddleware.logger
  }

  /**
   * Middleware principal de logging
   */
  static requestLogger(req: Request, res: Response, next: NextFunction) {
    const logger = LoggingMiddleware.getLogger()
    const startTime = Date.now()
    const requestId = LoggingMiddleware.generateRequestId()

    // Adicionar requestId na request para uso posterior
    req.requestId = requestId

    const context: LogContext = {
      requestId,
      method: req.method,
      url: req.originalUrl,
      ip: LoggingMiddleware.getClientIP(req),
      userAgent: req.get('User-Agent'),
      userId: req.user?.id,
      userRole: req.user?.papel,
      startTime,
      query: LoggingMiddleware.sanitizeLogData(req.query),
      params: LoggingMiddleware.sanitizeLogData(req.params)
    }

    // Log apenas body para POST/PUT/PATCH e se não for muito grande
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
      const bodyString = JSON.stringify(req.body || {})
      if (bodyString.length < 1000) { // Limitar tamanho do log
        context.body = LoggingMiddleware.sanitizeLogData(req.body)
      } else {
        context.body = { _note: 'Body muito grande para log', size: bodyString.length }
      }
    }

    // Log do início da request
    logger.info('Request iniciada', context)

    // Capturar resposta
    res.on('finish', () => {
      const duration = Date.now() - startTime
      const responseSize = res.get('Content-Length') || 0

      const finalContext = {
        ...context,
        statusCode: res.statusCode,
        duration: `${duration}ms`,
        responseSize: `${responseSize} bytes`,
        success: res.statusCode < 400
      }

      // Log baseado no status
      if (res.statusCode >= 500) {
        logger.error('Request finalizada com erro servidor', finalContext)
      } else if (res.statusCode >= 400) {
        logger.warn('Request finalizada com erro cliente', finalContext)
      } else {
        logger.info('Request finalizada com sucesso', finalContext)
      }

      // Log de performance para requests lentas
      if (duration > 5000) { // Mais de 5 segundos
        logger.warn('Request lenta detectada', {
          ...finalContext,
          performance_warning: true,
          threshold: '5s'
        })
      }
    })

    // Capturar erros na response
    res.on('error', (error) => {
      logger.error('Erro na response', {
        ...context,
        error: error.message,
        stack: error.stack
      })
    })

    next()
  }

  /**
   * Middleware para logging de autenticação
   */
  static authLogger(req: Request, res: Response, next: NextFunction) {
    const logger = LoggingMiddleware.getLogger()
    
    // Log tentativas de login
    if (req.path.includes('/auth/login')) {
      const loginContext = {
        event: 'login_attempt',
        ip: LoggingMiddleware.getClientIP(req),
        userAgent: req.get('User-Agent'),
        email: req.body?.email || 'not_provided',
        timestamp: new Date().toISOString()
      }

      logger.info('Tentativa de login', loginContext)

      // Log resultado do login
      res.on('finish', () => {
        const success = res.statusCode === 200
        
        logger.info('Resultado do login', {
          ...loginContext,
          success,
          statusCode: res.statusCode,
          event: success ? 'login_success' : 'login_failure'
        })

        // Log de segurança para login falhados
        if (!success) {
          logger.warn('Login falhado', {
            ...loginContext,
            security_event: true,
            risk_level: 'medium'
          })
        }
      })
    }

    // Log logout
    if (req.path.includes('/auth/logout')) {
      logger.info('Logout executado', {
        event: 'logout',
        userId: req.user?.id,
        ip: LoggingMiddleware.getClientIP(req),
        timestamp: new Date().toISOString()
      })
    }

    next()
  }

  /**
   * Middleware para logging de operações de negócio
   */
  static businessLogger(operation: string, resourceType: string) {
    return (req: Request, res: Response, next: NextFunction) => {
      const logger = LoggingMiddleware.getLogger()
      
      res.on('finish', () => {
        if (res.statusCode < 400) {
          const businessContext = {
            event: 'business_operation',
            operation,
            resourceType,
            resourceId: req.params.id || 'new',
            userId: req.user?.id,
            userRole: req.user?.papel,
            ip: LoggingMiddleware.getClientIP(req),
            timestamp: new Date().toISOString(),
            success: true
          }

          logger.info(`Operação de negócio: ${operation}`, businessContext)

          // Log específico para operações críticas
          if (['delete', 'approve', 'reject'].includes(operation)) {
            logger.warn('Operação crítica executada', {
              ...businessContext,
              critical_operation: true,
              audit_required: true
            })
          }
        }
      })

      next()
    }
  }

  /**
   * Middleware para logging de erros
   */
  static errorLogger(error: Error, req: Request, res: Response, next: NextFunction) {
    const logger = LoggingMiddleware.getLogger()

    const errorContext = {
      error: {
        message: error.message,
        stack: error.stack,
        name: error.name
      },
      request: {
        requestId: req.requestId,
        method: req.method,
        url: req.originalUrl,
        ip: LoggingMiddleware.getClientIP(req),
        userAgent: req.get('User-Agent'),
        userId: req.user?.id,
        body: LoggingMiddleware.sanitizeLogData(req.body),
        query: LoggingMiddleware.sanitizeLogData(req.query),
        params: LoggingMiddleware.sanitizeLogData(req.params)
      },
      timestamp: new Date().toISOString()
    }

    logger.error('Erro não tratado na aplicação', errorContext)

    next(error)
  }

  /**
   * Getter para logger singleton
   */
  static getLogger(): winston.Logger {
    if (!LoggingMiddleware.logger) {
      LoggingMiddleware.initializeLogger()
    }
    return LoggingMiddleware.logger
  }

  /**
   * Log personalizado para uso direto
   */
  static log(level: string, message: string, meta?: any) {
    const logger = LoggingMiddleware.getLogger()
    logger.log(level, message, {
      ...meta,
      timestamp: new Date().toISOString()
    })
  }

  /**
   * Gerar ID único para request
   */
  private static generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  /**
   * Extrair IP real do cliente
   */
  private static getClientIP(req: Request): string {
    return (
      (req.headers['x-forwarded-for'] as string)?.split(',')[0] ||
      req.headers['x-real-ip'] as string ||
      req.connection.remoteAddress ||
      req.socket.remoteAddress ||
      'unknown'
    )
  }

  /**
   * Sanitizar dados sensíveis dos logs
   */
  private static sanitizeLogData(data: any): any {
    if (!data) return data

    const sensitiveFields = [
      'password',
      'senha',
      'token',
      'authorization',
      'secret',
      'key',
      'cpf',
      'rg',
      'credit_card',
      'cartao'
    ]

    const sanitize = (obj: any): any => {
      if (typeof obj === 'string') {
        // Mascarar strings que podem ser sensíveis
        if (obj.length > 50) {
          return `${obj.substring(0, 10)}...[${obj.length - 20} chars]...${obj.substring(obj.length - 10)}`
        }
        return obj
      }

      if (Array.isArray(obj)) {
        return obj.map(sanitize)
      }

      if (obj && typeof obj === 'object') {
        const sanitized: any = {}
        for (const key in obj) {
          const lowerKey = key.toLowerCase()
          
          if (sensitiveFields.some(field => lowerKey.includes(field))) {
            sanitized[key] = '[REDACTED]'
          } else {
            sanitized[key] = sanitize(obj[key])
          }
        }
        return sanitized
      }

      return obj
    }

    return sanitize(data)
  }
}

// Estender Request interface para incluir requestId
declare global {
  namespace Express {
    interface Request {
      requestId?: string
    }
  }
}

export default LoggingMiddleware