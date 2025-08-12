/**
 * Index Routes - Roteador principal da API
 * Agrega todas as rotas e aplica configurações globais
 */

import { Router } from 'express'
import authRoutes from './authRoutes'
import solicitationRoutes from './solicitationRoutes'
import approvalRoutes from './approvalRoutes'

// Importar middlewares globais
import { 
  setupMiddlewareStack,
  setupFinalMiddlewares,
  ErrorMiddleware,
  LoggingMiddleware
} from '../middleware'

// Criar roteador principal
const router = Router()

/**
 * Configuração de middleware específico para API
 */
router.use((req, res, next) => {
  // Adicionar headers específicos da API
  res.setHeader('API-Version', 'v1')
  res.setHeader('X-Powered-By', 'Suprimentos API')
  
  // Log de entrada para todas as rotas da API
  LoggingMiddleware.log('info', `API Request: ${req.method} ${req.originalUrl}`, {
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    referer: req.get('Referer')
  })
  
  next()
})

/**
 * Health check endpoint
 * @route GET /api/v1/health
 * @desc Verificar saúde da API
 * @access Public
 */
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API funcionando corretamente',
    data: {
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      version: process.env.npm_package_version || '1.0.0',
      environment: process.env.NODE_ENV || 'development',
      memory: process.memoryUsage(),
      pid: process.pid
    }
  })
})

/**
 * API Info endpoint
 * @route GET /api/v1/info
 * @desc Informações da API e endpoints disponíveis
 * @access Public
 */
router.get('/info', (req, res) => {
  res.json({
    success: true,
    data: {
      api_name: 'Sistema de Suprimentos API',
      version: '1.0.0',
      description: 'API RESTful para gerenciamento de solicitações de compra e aprovações',
      documentation: '/api/v1/docs',
      endpoints: {
        auth: [
          'POST /api/v1/auth/login',
          'POST /api/v1/auth/logout',
          'POST /api/v1/auth/refresh',
          'GET /api/v1/auth/profile',
          'PUT /api/v1/auth/profile',
          'PUT /api/v1/auth/password',
          'GET /api/v1/auth/permissions'
        ],
        solicitations: [
          'GET /api/v1/solicitations',
          'GET /api/v1/solicitations/:id',
          'POST /api/v1/solicitations',
          'PUT /api/v1/solicitations/:id',
          'PATCH /api/v1/solicitations/:id/status',
          'DELETE /api/v1/solicitations/:id',
          'GET /api/v1/solicitations/stats'
        ],
        approvals: [
          'GET /api/v1/approvals/pending',
          'GET /api/v1/approvals/history',
          'POST /api/v1/approvals/:solicitationId/approve',
          'POST /api/v1/approvals/:solicitationId/reject',
          'GET /api/v1/approvals/:solicitationId/details',
          'GET /api/v1/approvals/stats'
        ]
      },
      contact: {
        name: 'Equipe de Desenvolvimento',
        email: 'dev@suprimentos.com'
      }
    }
  })
})

/**
 * Rate limiting info endpoint
 * @route GET /api/v1/rate-limit
 * @desc Informações sobre rate limiting
 * @access Public
 */
router.get('/rate-limit', (req, res) => {
  res.json({
    success: true,
    data: {
      general: {
        window: '15 minutes',
        max_requests: 1000,
        current_usage: req.rateLimit || 'N/A'
      },
      auth: {
        window: '15 minutes',
        max_requests: 5,
        endpoints: ['/auth/login']
      },
      upload: {
        window: '1 hour',
        max_requests: 50,
        endpoints: ['/upload/*']
      }
    }
  })
})

// Registrar sub-rotas principais
router.use('/auth', authRoutes)
router.use('/solicitations', solicitationRoutes)
router.use('/approvals', approvalRoutes)

/**
 * Documentação da API (Swagger/OpenAPI)
 * @route GET /api/v1/docs
 * @desc Documentação interativa da API
 * @access Public
 */
router.get('/docs', (req, res) => {
  // TODO: Implementar Swagger UI
  res.json({
    success: true,
    message: 'Documentação da API',
    data: {
      swagger_ui: 'Em desenvolvimento',
      postman_collection: '/api/v1/postman',
      openapi_spec: '/api/v1/openapi.json'
    }
  })
})

/**
 * Coleção Postman
 * @route GET /api/v1/postman
 * @desc Export da coleção Postman
 * @access Public
 */
router.get('/postman', (req, res) => {
  // TODO: Gerar coleção Postman automaticamente
  res.json({
    info: {
      name: 'Sistema de Suprimentos API',
      description: 'Coleção completa de endpoints da API',
      version: '1.0.0'
    },
    item: [
      {
        name: 'Authentication',
        description: 'Endpoints de autenticação'
      },
      {
        name: 'Solicitations',
        description: 'Endpoints de solicitações'
      },
      {
        name: 'Approvals',
        description: 'Endpoints de aprovações'
      }
    ]
  })
})

/**
 * OpenAPI Specification
 * @route GET /api/v1/openapi.json
 * @desc Especificação OpenAPI 3.0
 * @access Public
 */
router.get('/openapi.json', (req, res) => {
  // TODO: Gerar especificação OpenAPI automaticamente
  res.json({
    openapi: '3.0.0',
    info: {
      title: 'Sistema de Suprimentos API',
      description: 'API RESTful para gerenciamento de solicitações de compra',
      version: '1.0.0',
      contact: {
        name: 'Equipe de Desenvolvimento',
        email: 'dev@suprimentos.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:8080/api/v1',
        description: 'Servidor de Desenvolvimento'
      }
    ],
    paths: {},
    components: {
      schemas: {},
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  })
})

/**
 * Endpoint de métricas (apenas desenvolvimento)
 * @route GET /api/v1/metrics
 * @desc Métricas da aplicação
 * @access Private (development only)
 */
router.get('/metrics', (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(404).json({
      success: false,
      error: 'Endpoint não disponível em produção'
    })
  }

  res.json({
    success: true,
    data: {
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      cpu: process.cpuUsage(),
      environment: {
        node_version: process.version,
        platform: process.platform,
        arch: process.arch
      },
      requests: {
        // TODO: Implementar contadores de request
        total: 'N/A',
        errors: 'N/A',
        avg_response_time: 'N/A'
      }
    }
  })
})

/**
 * Middleware para capturar 404 em rotas da API
 */
router.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: `Rota ${req.method} ${req.originalUrl} não encontrada`,
    code: 'ROUTE_NOT_FOUND',
    available_routes: [
      'GET /api/v1/health',
      'GET /api/v1/info',
      'POST /api/v1/auth/login',
      'GET /api/v1/solicitations',
      'GET /api/v1/approvals/pending'
    ]
  })
})

export default router