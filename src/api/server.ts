/**
 * Server - Configuração do servidor Express
 * Servidor HTTP completo para a API do Sistema de Suprimentos
 */

import express from 'express'
import cors from 'cors'
import { createServer } from 'http'
import { setupMiddlewareStack, setupFinalMiddlewares, LoggingMiddleware } from './middleware'
import apiRoutes from './routes'

// Tipos
interface ServerConfig {
  port: number
  host: string
  cors: {
    origin: string[]
    credentials: boolean
  }
  trust_proxy: boolean
  body_limits: {
    json: string
    urlencoded: string
  }
}

export class ApiServer {
  private app: express.Application
  private server: any
  private config: ServerConfig

  constructor() {
    this.app = express()
    this.config = this.loadConfig()
    this.setupApplication()
  }

  /**
   * Carregar configurações do servidor
   */
  private loadConfig(): ServerConfig {
    return {
      port: parseInt(process.env.API_PORT || '3001'),
      host: process.env.API_HOST || '0.0.0.0',
      cors: {
        origin: this.getCorsOrigins(),
        credentials: true
      },
      trust_proxy: process.env.TRUST_PROXY === 'true',
      body_limits: {
        json: process.env.JSON_LIMIT || '10mb',
        urlencoded: process.env.URLENCODED_LIMIT || '10mb'
      }
    }
  }

  /**
   * Obter origens permitidas para CORS
   */
  private getCorsOrigins(): string[] {
    const defaultOrigins = [
      'http://localhost:8080',
      'http://localhost:3000',
      'http://localhost:5173'
    ]

    if (process.env.CORS_ORIGINS) {
      return process.env.CORS_ORIGINS.split(',').map(origin => origin.trim())
    }

    if (process.env.NODE_ENV === 'production') {
      return [
        'https://suprimentos.empresa.com',
        'https://app.suprimentos.empresa.com'
      ]
    }

    return defaultOrigins
  }

  /**
   * Configurar aplicação Express
   */
  private setupApplication(): void {
    // Configurações básicas
    this.app.set('trust proxy', this.config.trust_proxy)
    
    // Desabilitar header X-Powered-By por segurança
    this.app.disable('x-powered-by')

    // Middleware de logging inicialização
    const logger = LoggingMiddleware.getLogger()
    logger.info('🚀 Inicializando servidor API', {
      environment: process.env.NODE_ENV,
      port: this.config.port,
      host: this.config.host
    })

    // Configurar CORS antes de outros middlewares
    this.app.use(cors({
      origin: (origin, callback) => {
        // Permitir requests sem origin (mobile apps, Postman, etc.)
        if (!origin) return callback(null, true)
        
        if (this.config.cors.origin.includes(origin)) {
          return callback(null, true)
        }
        
        logger.warn('CORS: Origem bloqueada', { origin })
        callback(new Error('Origem não permitida pelo CORS'))
      },
      credentials: this.config.cors.credentials,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: [
        'Content-Type',
        'Authorization',
        'X-Requested-With',
        'X-API-Version',
        'Accept',
        'Origin'
      ],
      exposedHeaders: [
        'X-RateLimit-Limit',
        'X-RateLimit-Remaining',
        'X-RateLimit-Reset',
        'API-Version'
      ],
      maxAge: 86400 // 24 horas
    }))

    // Aplicar stack de middlewares globais
    this.setupGlobalMiddlewares()

    // Configurar rotas
    this.setupRoutes()

    // Aplicar middlewares finais
    this.setupFinalMiddlewares()
  }

  /**
   * Configurar middlewares globais
   */
  private setupGlobalMiddlewares(): void {
    // Aplicar middleware stack (segurança, parsing, logging, etc.)
    setupMiddlewareStack(this.app)

    // Middleware específico para debug em desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      this.app.use((req, res, next) => {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`, {
          headers: req.headers,
          body: req.method !== 'GET' ? req.body : undefined,
          query: Object.keys(req.query).length ? req.query : undefined
        })
        next()
      })
    }

    // Middleware de timeout para requests
    this.app.use((req, res, next) => {
      res.setTimeout(30000) // 30 segundos
      next()
    })
  }

  /**
   * Configurar rotas da aplicação
   */
  private setupRoutes(): void {
    // Health check simples na raiz
    this.app.get('/', (req, res) => {
      res.json({
        success: true,
        message: 'Sistema de Suprimentos API',
        version: '1.0.0',
        timestamp: new Date().toISOString(),
        endpoints: {
          health: '/health',
          api: '/api/v1',
          docs: '/api/v1/docs'
        }
      })
    })

    // Health check detalhado
    this.app.get('/health', (req, res) => {
      res.json({
        success: true,
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        memory: {
          used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + 'MB',
          total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + 'MB'
        },
        environment: process.env.NODE_ENV,
        version: process.env.npm_package_version || '1.0.0'
      })
    })

    // Redirecionar /api para /api/v1
    this.app.use('/api', (req, res, next) => {
      if (req.path === '/' || req.path === '') {
        return res.redirect('/api/v1')
      }
      next()
    })

    // Registrar rotas principais da API
    this.app.use('/api/v1', apiRoutes)

    // Rota de fallback para SPA (se necessário)
    if (process.env.SERVE_STATIC === 'true') {
      this.app.use(express.static('dist'))
      this.app.get('*', (req, res) => {
        res.sendFile('index.html', { root: 'dist' })
      })
    }
  }

  /**
   * Configurar middlewares finais
   */
  private setupFinalMiddlewares(): void {
    // Aplicar middlewares de finalização (404, error handler, etc.)
    setupFinalMiddlewares(this.app)
  }

  /**
   * Iniciar servidor
   */
  async start(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        // Criar servidor HTTP
        this.server = createServer(this.app)

        // Configurar timeout do servidor
        this.server.timeout = 30000 // 30 segundos

        // Event listeners do servidor
        this.server.on('error', (error: any) => {
          if (error.code === 'EADDRINUSE') {
            LoggingMiddleware.log('error', `Porta ${this.config.port} já está em uso`)
            reject(new Error(`Porta ${this.config.port} já está em uso`))
          } else {
            LoggingMiddleware.log('error', 'Erro no servidor:', error)
            reject(error)
          }
        })

        this.server.on('listening', () => {
          LoggingMiddleware.log('info', `🌟 Servidor API rodando em http://${this.config.host}:${this.config.port}`)
          LoggingMiddleware.log('info', `📚 Documentação: http://${this.config.host}:${this.config.port}/api/v1/docs`)
          LoggingMiddleware.log('info', `🏥 Health check: http://${this.config.host}:${this.config.port}/health`)
          resolve()
        })

        // Iniciar servidor
        this.server.listen(this.config.port, this.config.host)

      } catch (error) {
        LoggingMiddleware.log('error', 'Erro ao iniciar servidor:', error)
        reject(error)
      }
    })
  }

  /**
   * Parar servidor gracefully
   */
  async stop(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.server) {
        resolve()
        return
      }

      LoggingMiddleware.log('info', '🛑 Parando servidor API...')

      this.server.close((error: any) => {
        if (error) {
          LoggingMiddleware.log('error', 'Erro ao parar servidor:', error)
          reject(error)
        } else {
          LoggingMiddleware.log('info', '✅ Servidor API parado com sucesso')
          resolve()
        }
      })
    })
  }

  /**
   * Reiniciar servidor
   */
  async restart(): Promise<void> {
    await this.stop()
    await this.start()
  }

  /**
   * Obter instância do Express app
   */
  getApp(): express.Application {
    return this.app
  }

  /**
   * Obter configurações do servidor
   */
  getConfig(): ServerConfig {
    return this.config
  }

  /**
   * Verificar se servidor está rodando
   */
  isRunning(): boolean {
    return !!this.server && this.server.listening
  }
}

// Factory function para criar servidor
export function createApiServer(): ApiServer {
  return new ApiServer()
}

// Função para iniciar servidor standalone
export async function startServer(): Promise<ApiServer> {
  const server = createApiServer()
  
  // Handlers para shutdown graceful
  process.on('SIGTERM', async () => {
    LoggingMiddleware.log('info', 'SIGTERM recebido, fazendo shutdown graceful...')
    await server.stop()
    process.exit(0)
  })

  process.on('SIGINT', async () => {
    LoggingMiddleware.log('info', 'SIGINT recebido, fazendo shutdown graceful...')
    await server.stop()
    process.exit(0)
  })

  // Handler para erros não capturados
  process.on('uncaughtException', (error) => {
    LoggingMiddleware.log('error', 'Uncaught Exception:', error)
    process.exit(1)
  })

  process.on('unhandledRejection', (reason, promise) => {
    LoggingMiddleware.log('error', 'Unhandled Rejection at:', promise, 'reason:', reason)
    process.exit(1)
  })

  await server.start()
  return server
}

// Exportar instância default se executado diretamente
if (require.main === module) {
  startServer().catch((error) => {
    console.error('Erro ao iniciar servidor:', error)
    process.exit(1)
  })
}

export default ApiServer