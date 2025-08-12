/**
 * ErrorMiddleware - Middleware centralizado de tratamento de erros
 * Captura e trata todos os erros da aplicação de forma consistente
 */

import { Request, Response, NextFunction } from 'express'
import { ZodError } from 'zod'
import { PrismaClientKnownRequestError, PrismaClientValidationError } from '@prisma/client/runtime/library'
import LoggingMiddleware from './LoggingMiddleware'

// Tipos de erro personalizados
export class ApiError extends Error {
  public statusCode: number
  public code: string
  public isOperational: boolean

  constructor(message: string, statusCode: number = 500, code: string = 'INTERNAL_ERROR', isOperational: boolean = true) {
    super(message)
    this.statusCode = statusCode
    this.code = code
    this.isOperational = isOperational
    
    // Manter stack trace
    Error.captureStackTrace(this, this.constructor)
  }
}

export class ValidationError extends ApiError {
  constructor(message: string, details?: any) {
    super(message, 400, 'VALIDATION_ERROR')
    this.name = 'ValidationError'
  }
}

export class AuthenticationError extends ApiError {
  constructor(message: string = 'Não autorizado') {
    super(message, 401, 'AUTHENTICATION_ERROR')
    this.name = 'AuthenticationError'
  }
}

export class AuthorizationError extends ApiError {
  constructor(message: string = 'Acesso negado') {
    super(message, 403, 'AUTHORIZATION_ERROR')
    this.name = 'AuthorizationError'
  }
}

export class NotFoundError extends ApiError {
  constructor(resource: string = 'Recurso') {
    super(`${resource} não encontrado`, 404, 'NOT_FOUND_ERROR')
    this.name = 'NotFoundError'
  }
}

export class ConflictError extends ApiError {
  constructor(message: string = 'Conflito detectado') {
    super(message, 409, 'CONFLICT_ERROR')
    this.name = 'ConflictError'
  }
}

export class DatabaseError extends ApiError {
  constructor(message: string = 'Erro no banco de dados') {
    super(message, 500, 'DATABASE_ERROR')
    this.name = 'DatabaseError'
  }
}

export class ExternalServiceError extends ApiError {
  constructor(service: string, message: string = 'Serviço indisponível') {
    super(`Erro no serviço ${service}: ${message}`, 503, 'EXTERNAL_SERVICE_ERROR')
    this.name = 'ExternalServiceError'
  }
}

export class RateLimitError extends ApiError {
  constructor(message: string = 'Muitas requisições') {
    super(message, 429, 'RATE_LIMIT_ERROR')
    this.name = 'RateLimitError'
  }
}

interface ErrorResponse {
  success: false
  error: string
  code: string
  statusCode: number
  requestId?: string
  timestamp: string
  details?: any
  stack?: string
}

export class ErrorMiddleware {
  /**
   * Middleware principal de tratamento de erros
   */
  static handle(error: Error, req: Request, res: Response, next: NextFunction) {
    const logger = LoggingMiddleware.getLogger()
    const timestamp = new Date().toISOString()
    const requestId = req.requestId || 'unknown'

    // Log do erro
    logger.error('Erro capturado pelo ErrorMiddleware', {
      error: {
        message: error.message,
        stack: error.stack,
        name: error.name
      },
      request: {
        requestId,
        method: req.method,
        url: req.originalUrl,
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        userId: req.user?.id
      },
      timestamp
    })

    // Determinar tipo de erro e response adequada
    const errorResponse = ErrorMiddleware.formatError(error, requestId, timestamp)

    // Não enviar stack trace em produção
    if (process.env.NODE_ENV === 'production') {
      delete errorResponse.stack
    }

    // Verificar se headers já foram enviados
    if (res.headersSent) {
      logger.warn('Headers já enviados, delegando para Express default handler')
      return next(error)
    }

    res.status(errorResponse.statusCode).json(errorResponse)
  }

  /**
   * Formatar erro para resposta JSON consistente
   */
  private static formatError(error: Error, requestId: string, timestamp: string): ErrorResponse {
    const baseResponse = {
      success: false as const,
      requestId,
      timestamp,
      stack: error.stack
    }

    // Erro customizado (ApiError)
    if (error instanceof ApiError) {
      return {
        ...baseResponse,
        error: error.message,
        code: error.code,
        statusCode: error.statusCode
      }
    }

    // Erro de validação Zod
    if (error instanceof ZodError) {
      const details = error.errors.map(err => ({
        field: err.path.join('.'),
        message: err.message,
        code: err.code
      }))

      return {
        ...baseResponse,
        error: 'Dados de entrada inválidos',
        code: 'VALIDATION_ERROR',
        statusCode: 400,
        details
      }
    }

    // Erros do Prisma
    if (error instanceof PrismaClientKnownRequestError) {
      return ErrorMiddleware.handlePrismaError(error, baseResponse)
    }

    if (error instanceof PrismaClientValidationError) {
      return {
        ...baseResponse,
        error: 'Erro de validação no banco de dados',
        code: 'DATABASE_VALIDATION_ERROR',
        statusCode: 400
      }
    }

    // Erro de sintaxe JSON
    if (error instanceof SyntaxError && 'body' in error) {
      return {
        ...baseResponse,
        error: 'JSON inválido no body da requisição',
        code: 'INVALID_JSON',
        statusCode: 400
      }
    }

    // Erros específicos do Node.js
    if (error.name === 'CastError') {
      return {
        ...baseResponse,
        error: 'ID inválido fornecido',
        code: 'INVALID_ID',
        statusCode: 400
      }
    }

    if (error.name === 'MongoError' || error.name === 'MongooseError') {
      return {
        ...baseResponse,
        error: 'Erro no banco de dados',
        code: 'DATABASE_ERROR',
        statusCode: 500
      }
    }

    // Erro genérico
    return {
      ...baseResponse,
      error: process.env.NODE_ENV === 'production' 
        ? 'Erro interno do servidor' 
        : error.message,
      code: 'INTERNAL_SERVER_ERROR',
      statusCode: 500
    }
  }

  /**
   * Tratar erros específicos do Prisma
   */
  private static handlePrismaError(error: PrismaClientKnownRequestError, baseResponse: any): ErrorResponse {
    switch (error.code) {
      case 'P2002':
        // Violação de constraint única
        const field = error.meta?.target as string[] | undefined
        return {
          ...baseResponse,
          error: `Valor já existe: ${field?.join(', ') || 'campo único'}`,
          code: 'UNIQUE_CONSTRAINT_VIOLATION',
          statusCode: 409,
          details: { field }
        }

      case 'P2014':
        // Violação de constraint de relacionamento
        return {
          ...baseResponse,
          error: 'Violação de relacionamento: registro relacionado não encontrado',
          code: 'FOREIGN_KEY_CONSTRAINT_VIOLATION',
          statusCode: 400
        }

      case 'P2003':
        // Violação de foreign key
        return {
          ...baseResponse,
          error: 'Referência inválida: registro relacionado não existe',
          code: 'FOREIGN_KEY_VIOLATION',
          statusCode: 400
        }

      case 'P2025':
        // Registro não encontrado
        return {
          ...baseResponse,
          error: 'Registro não encontrado',
          code: 'RECORD_NOT_FOUND',
          statusCode: 404
        }

      case 'P2016':
        // Erro de interpretação da query
        return {
          ...baseResponse,
          error: 'Erro na consulta ao banco de dados',
          code: 'QUERY_INTERPRETATION_ERROR',
          statusCode: 400
        }

      case 'P2021':
        // Tabela não existe
        return {
          ...baseResponse,
          error: 'Recurso não disponível',
          code: 'TABLE_NOT_EXISTS',
          statusCode: 500
        }

      default:
        return {
          ...baseResponse,
          error: 'Erro no banco de dados',
          code: 'DATABASE_ERROR',
          statusCode: 500,
          details: { prismaCode: error.code }
        }
    }
  }

  /**
   * Middleware para capturar erros assíncronos não tratados
   */
  static asyncHandler(fn: Function) {
    return (req: Request, res: Response, next: NextFunction) => {
      Promise.resolve(fn(req, res, next)).catch(next)
    }
  }

  /**
   * Middleware para tratar rotas não encontradas
   */
  static notFound(req: Request, res: Response, next: NextFunction) {
    const error = new NotFoundError(`Rota ${req.method} ${req.originalUrl}`)
    next(error)
  }

  /**
   * Middleware para validar se request está bem formada
   */
  static validateRequest(req: Request, res: Response, next: NextFunction) {
    // Verificar se Content-Type é válido para requests com body
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
      const contentType = req.get('Content-Type')
      
      if (!contentType) {
        return next(new ValidationError('Content-Type header é obrigatório'))
      }

      if (!contentType.includes('application/json') && !contentType.includes('multipart/form-data')) {
        return next(new ValidationError('Content-Type deve ser application/json ou multipart/form-data'))
      }
    }

    next()
  }

  /**
   * Middleware para timeout de requests
   */
  static timeout(timeoutMs: number = 30000) {
    return (req: Request, res: Response, next: NextFunction) => {
      const timeout = setTimeout(() => {
        if (!res.headersSent) {
          const error = new ApiError('Request timeout', 408, 'REQUEST_TIMEOUT')
          next(error)
        }
      }, timeoutMs)

      // Limpar timeout quando request terminar
      res.on('finish', () => clearTimeout(timeout))
      res.on('close', () => clearTimeout(timeout))

      next()
    }
  }

  /**
   * Handler para promise rejections não capturadas
   */
  static handleUnhandledRejection(reason: any, promise: Promise<any>) {
    const logger = LoggingMiddleware.getLogger()
    
    logger.error('Unhandled Promise Rejection', {
      reason: reason?.message || reason,
      stack: reason?.stack,
      promise: promise.toString(),
      timestamp: new Date().toISOString()
    })

    // Em produção, encerrar processo gracefully
    if (process.env.NODE_ENV === 'production') {
      process.exit(1)
    }
  }

  /**
   * Handler para exceções não capturadas
   */
  static handleUncaughtException(error: Error) {
    const logger = LoggingMiddleware.getLogger()
    
    logger.error('Uncaught Exception', {
      error: {
        message: error.message,
        stack: error.stack,
        name: error.name
      },
      timestamp: new Date().toISOString()
    })

    // Sempre encerrar processo em caso de uncaught exception
    process.exit(1)
  }

  /**
   * Configurar handlers globais de erro
   */
  static setupGlobalHandlers() {
    process.on('unhandledRejection', ErrorMiddleware.handleUnhandledRejection)
    process.on('uncaughtException', ErrorMiddleware.handleUncaughtException)

    // Graceful shutdown em SIGTERM
    process.on('SIGTERM', () => {
      const logger = LoggingMiddleware.getLogger()
      logger.info('SIGTERM recebido, encerrando aplicação gracefully')
      process.exit(0)
    })
  }
}

export default ErrorMiddleware