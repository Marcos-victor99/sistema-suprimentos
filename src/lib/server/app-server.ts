/**
 * Servidor principal da aplicação
 * Integra o servidor de arquivos estáticos com a aplicação React
 */

import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import { StaticFileServer } from './static-file-server'
import { getPrismaClient } from '../database/prisma-client'

// Environment configuration
const PORT = process.env.PORT || 8080
const NODE_ENV = process.env.NODE_ENV || 'development'
const isDevelopment = NODE_ENV === 'development'

export class AppServer {
  private app: express.Application
  private fileServer: StaticFileServer
  private prisma = getPrismaClient()

  constructor() {
    this.app = express()
    this.fileServer = new StaticFileServer({
      port: PORT as number,
      enableSecurity: !isDevelopment,
      enableRateLimit: !isDevelopment,
      corsOrigins: isDevelopment 
        ? ['http://localhost:8080', 'http://localhost:3000', 'http://localhost:5173']
        : ['https://yourdomain.com']
    })

    this.setupMiddleware()
    this.setupRoutes()
  }

  private setupMiddleware() {
    // Parse JSON bodies
    this.app.use(express.json({ limit: '50mb' }))
    this.app.use(express.urlencoded({ extended: true, limit: '50mb' }))

    // Request logging in development
    if (isDevelopment) {
      this.app.use((req, res, next) => {
        console.log(`[AppServer] ${req.method} ${req.path}`)
        next()
      })
    }

    // Mount file server routes
    this.app.use(this.fileServer.getApp())
  }

  private setupRoutes() {
    // API Health Check
    this.app.get('/api/health', (req, res) => {
      res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        environment: NODE_ENV,
        uptime: process.uptime(),
        version: process.env.npm_package_version || '1.0.0'
      })
    })

    // API Database Status
    this.app.get('/api/db-status', async (req, res) => {
      try {
        // Test database connection
        await this.prisma.$queryRaw`SELECT 1 as status`
        
        // Get basic stats
        const [userCount, solicitationCount, fileCount] = await Promise.all([
          this.prisma.usuario.count(),
          this.prisma.solicitacao.count(),
          this.prisma.arquivo.count()
        ])

        res.json({
          database: 'connected',
          stats: {
            users: userCount,
            solicitations: solicitationCount,
            files: fileCount
          },
          timestamp: new Date().toISOString()
        })
      } catch (error) {
        console.error('[AppServer] Database error:', error)
        res.status(500).json({
          database: 'error',
          error: error.message,
          timestamp: new Date().toISOString()
        })
      }
    })

    // API File Upload Endpoint
    this.app.post('/api/upload', async (req, res) => {
      try {
        const { LocalFileStorage } = await import('../upload/LocalFileStorage')
        const fileStorage = LocalFileStorage.getInstance()
        
        // Create multer middleware
        const upload = fileStorage.createUploadMiddleware('documents', 'file')
        
        // Handle upload
        upload(req, res, async (err) => {
          if (err) {
            console.error('[AppServer] Upload error:', err)
            return res.status(400).json({
              success: false,
              error: err.message
            })
          }

          if (!req.file) {
            return res.status(400).json({
              success: false,
              error: 'Nenhum arquivo fornecido'
            })
          }

          // Process uploaded file
          const result = await fileStorage.processFileUpload(req.file, {
            uploadedBy: req.body.userId,
            category: req.body.category || 'document',
            description: req.body.description
          })

          res.json(result)
        })
      } catch (error) {
        console.error('[AppServer] Upload endpoint error:', error)
        res.status(500).json({
          success: false,
          error: 'Erro interno no servidor'
        })
      }
    })

    // API Multiple Files Upload Endpoint
    this.app.post('/api/upload-multiple', async (req, res) => {
      try {
        const { LocalFileStorage } = await import('../upload/LocalFileStorage')
        const fileStorage = LocalFileStorage.getInstance()
        
        // Create multer middleware for multiple files
        const upload = fileStorage.createMultipleUploadMiddleware('attachments', 'files', 10)
        
        // Handle upload
        upload(req, res, async (err) => {
          if (err) {
            console.error('[AppServer] Multiple upload error:', err)
            return res.status(400).json({
              success: false,
              error: err.message
            })
          }

          if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
            return res.status(400).json({
              success: false,
              error: 'Nenhum arquivo fornecido'
            })
          }

          // Process uploaded files
          const result = await fileStorage.processMultipleUploads(req.files, {
            uploadedBy: req.body.userId,
            category: req.body.category || 'attachment',
            description: req.body.description
          })

          res.json(result)
        })
      } catch (error) {
        console.error('[AppServer] Multiple upload endpoint error:', error)
        res.status(500).json({
          success: false,
          error: 'Erro interno no servidor'
        })
      }
    })

    // Serve React app in production
    if (!isDevelopment) {
      // Serve static files from React build
      this.app.use(express.static(path.resolve('dist')))

      // Catch-all handler: send back React's index.html file for SPA routing
      this.app.get('*', (req, res) => {
        // Don't serve index.html for API routes or file uploads
        if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
          return res.status(404).json({ error: 'Endpoint não encontrado' })
        }

        res.sendFile(path.resolve('dist', 'index.html'))
      })
    }

    // 404 handler for API routes
    this.app.use('/api/*', (req, res) => {
      res.status(404).json({
        error: 'API endpoint não encontrado',
        path: req.path,
        method: req.method,
        timestamp: new Date().toISOString()
      })
    })

    // Global error handler
    this.app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
      console.error('[AppServer] Global error:', err)
      
      res.status(err.status || 500).json({
        error: 'Erro interno do servidor',
        message: isDevelopment ? err.message : 'Erro interno',
        timestamp: new Date().toISOString()
      })
    })
  }

  public async start(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.app.listen(PORT, () => {
          console.log(`🚀 [AppServer] Aplicação iniciada na porta ${PORT}`)
          console.log(`📁 [AppServer] Servidor de arquivos integrado`)
          console.log(`🌍 [AppServer] Ambiente: ${NODE_ENV}`)
          console.log(`🔗 [AppServer] URL: http://localhost:${PORT}`)
          
          if (isDevelopment) {
            console.log(`📋 [AppServer] Health Check: http://localhost:${PORT}/api/health`)
            console.log(`💾 [AppServer] DB Status: http://localhost:${PORT}/api/db-status`)
            console.log(`📤 [AppServer] Upload API: http://localhost:${PORT}/api/upload`)
          }
          
          resolve()
        })
      } catch (error) {
        console.error('[AppServer] ❌ Erro ao iniciar servidor:', error)
        reject(error)
      }
    })
  }

  public getApp(): express.Application {
    return this.app
  }
}

// Export singleton instance
let appServerInstance: AppServer | null = null

export function getAppServer(): AppServer {
  if (!appServerInstance) {
    appServerInstance = new AppServer()
  }
  return appServerInstance
}

// Start server if this file is run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const server = getAppServer()
  server.start().catch(error => {
    console.error('Failed to start server:', error)
    process.exit(1)
  })
}

export default AppServer