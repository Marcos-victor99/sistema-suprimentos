/**
 * Servidor de arquivos estáticos para substituir Supabase Storage
 * Express middleware para servir uploads locais
 */

import express from 'express'
import path from 'path'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import cors from 'cors'
import { getPrismaClient } from '../database/prisma-client'

export interface StaticFileServerConfig {
  port?: number
  baseUploadPath?: string
  enableSecurity?: boolean
  enableRateLimit?: boolean
  jwtSecret?: string
  corsOrigins?: string[]
  maxFileAge?: number
}

const defaultConfig: Required<StaticFileServerConfig> = {
  port: 8080,
  baseUploadPath: path.resolve('uploads'),
  enableSecurity: true,
  enableRateLimit: true,
  jwtSecret: process.env.JWT_SECRET || 'default_secret',
  corsOrigins: ['http://localhost:8080', 'http://localhost:3000'],
  maxFileAge: 86400000 // 24 hours in milliseconds
}

export class StaticFileServer {
  private app: express.Application
  private config: Required<StaticFileServerConfig>
  private prisma = getPrismaClient()

  constructor(config: StaticFileServerConfig = {}) {
    this.config = { ...defaultConfig, ...config }
    this.app = express()
    this.setupMiddleware()
    this.setupRoutes()
  }

  private setupMiddleware() {
    // Security middleware
    if (this.config.enableSecurity) {
      this.app.use(helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" },
        contentSecurityPolicy: false // Allow inline scripts for file viewing
      }))
    }

    // CORS configuration
    this.app.use(cors({
      origin: this.config.corsOrigins,
      credentials: true,
      methods: ['GET', 'HEAD', 'OPTIONS']
    }))

    // Rate limiting
    if (this.config.enableRateLimit) {
      const limiter = rateLimit({
        windowMs: 15 * 60 * 1000, // 15 minutes
        max: 100, // limit each IP to 100 requests per windowMs
        message: 'Muitas solicitações de arquivo, tente novamente mais tarde',
        standardHeaders: true,
        legacyHeaders: false,
      })
      this.app.use('/uploads', limiter)
    }

    // Request logging
    this.app.use('/uploads', (req, res, next) => {
      console.log(`[FileServer] ${req.method} ${req.url} - ${req.ip}`)
      next()
    })

    // JSON parsing for API endpoints
    this.app.use(express.json())
  }

  private setupRoutes() {
    // Public file serving (for images that don't need authentication)
    this.app.use('/uploads/public', 
      express.static(path.join(this.config.baseUploadPath, 'public'), {
        maxAge: this.config.maxFileAge,
        etag: true,
        lastModified: true,
        setHeaders: (res, filePath) => {
          // Add appropriate headers for different file types
          const ext = path.extname(filePath).toLowerCase()
          if (['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext)) {
            res.setHeader('Content-Type', `image/${ext.slice(1)}`)
          } else if (ext === '.pdf') {
            res.setHeader('Content-Type', 'application/pdf')
          }
          res.setHeader('Cache-Control', 'public, max-age=86400') // 1 day cache
        }
      })
    )

    // Protected file download with JWT token
    this.app.get('/api/files/download/:fileId', this.authenticateFileDownload.bind(this))

    // File information endpoint
    this.app.get('/api/files/info/:fileId', this.getFileInfo.bind(this))

    // Protected file serving (requires authentication)
    this.app.use('/uploads/protected', this.authenticateRequest.bind(this), 
      express.static(path.join(this.config.baseUploadPath, 'documents'), {
        maxAge: this.config.maxFileAge / 10, // Shorter cache for protected files
        etag: true,
        lastModified: true
      })
    )

    this.app.use('/uploads/attachments', this.authenticateRequest.bind(this), 
      express.static(path.join(this.config.baseUploadPath, 'attachments'), {
        maxAge: this.config.maxFileAge / 10,
        etag: true,
        lastModified: true
      })
    )

    // Health check endpoint
    this.app.get('/api/files/health', (req, res) => {
      res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        config: {
          baseUploadPath: this.config.baseUploadPath,
          enableSecurity: this.config.enableSecurity,
          enableRateLimit: this.config.enableRateLimit
        }
      })
    })

    // File listing endpoint (protected)
    this.app.get('/api/files/list', this.authenticateRequest.bind(this), this.listFiles.bind(this))

    // File deletion endpoint (protected)
    this.app.delete('/api/files/:fileId', this.authenticateRequest.bind(this), this.deleteFile.bind(this))

    // 404 handler for file requests
    this.app.use('/uploads', (req, res) => {
      res.status(404).json({
        error: 'Arquivo não encontrado',
        path: req.path,
        timestamp: new Date().toISOString()
      })
    })

    // Global error handler
    this.app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
      console.error('[FileServer] Erro:', err)
      res.status(500).json({
        error: 'Erro interno do servidor',
        message: err.message,
        timestamp: new Date().toISOString()
      })
    })
  }

  private async authenticateRequest(req: express.Request, res: express.Response, next: express.NextFunction) {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '') || req.query.token as string

      if (!token) {
        return res.status(401).json({ error: 'Token de autenticação requerido' })
      }

      const decoded = jwt.verify(token, this.config.jwtSecret) as any
      req.user = decoded
      next()
    } catch (error) {
      console.error('[FileServer] Erro de autenticação:', error)
      return res.status(401).json({ error: 'Token inválido ou expirado' })
    }
  }

  private async authenticateFileDownload(req: express.Request, res: express.Response) {
    try {
      const { fileId } = req.params
      const token = req.query.token as string

      if (!token) {
        return res.status(401).json({ error: 'Token requerido para download' })
      }

      // Verify JWT token
      const decoded = jwt.verify(token, this.config.jwtSecret) as any
      
      if (decoded.fileId !== fileId) {
        return res.status(403).json({ error: 'Token inválido para este arquivo' })
      }

      // Get file info from database
      const fileRecord = await this.prisma.arquivo.findUnique({
        where: { id: fileId }
      })

      if (!fileRecord) {
        return res.status(404).json({ error: 'Arquivo não encontrado' })
      }

      // Set appropriate headers
      res.setHeader('Content-Type', fileRecord.tipo_mime)
      res.setHeader('Content-Disposition', `attachment; filename="${fileRecord.nome_original}"`)
      res.setHeader('Cache-Control', 'private, no-cache')

      // Send file
      res.sendFile(fileRecord.caminho_arquivo)

    } catch (error) {
      console.error('[FileServer] Erro no download:', error)
      if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
        return res.status(401).json({ error: 'Token inválido ou expirado' })
      }
      return res.status(500).json({ error: 'Erro interno no download' })
    }
  }

  private async getFileInfo(req: express.Request, res: express.Response) {
    try {
      const { fileId } = req.params

      const fileRecord = await this.prisma.arquivo.findUnique({
        where: { id: fileId },
        select: {
          id: true,
          nome_original: true,
          nome_arquivo: true,
          tamanho: true,
          tipo_mime: true,
          data_upload: true,
          metadata: true
        }
      })

      if (!fileRecord) {
        return res.status(404).json({ error: 'Arquivo não encontrado' })
      }

      res.json({
        data: fileRecord,
        success: true
      })

    } catch (error) {
      console.error('[FileServer] Erro ao buscar info do arquivo:', error)
      res.status(500).json({ error: 'Erro interno' })
    }
  }

  private async listFiles(req: express.Request, res: express.Response) {
    try {
      const {
        tipo_mime,
        data_upload_apos,
        data_upload_antes,
        limit = '20',
        offset = '0'
      } = req.query

      const where: any = {}
      
      if (tipo_mime) {
        where.tipo_mime = { contains: tipo_mime as string }
      }
      
      if (data_upload_apos) {
        where.data_upload = { ...where.data_upload, gte: new Date(data_upload_apos as string) }
      }
      
      if (data_upload_antes) {
        where.data_upload = { ...where.data_upload, lte: new Date(data_upload_antes as string) }
      }

      const [files, total] = await Promise.all([
        this.prisma.arquivo.findMany({
          where,
          select: {
            id: true,
            nome_original: true,
            nome_arquivo: true,
            tamanho: true,
            tipo_mime: true,
            data_upload: true,
            url_acesso: true
          },
          skip: parseInt(offset as string),
          take: parseInt(limit as string),
          orderBy: { data_upload: 'desc' }
        }),
        this.prisma.arquivo.count({ where })
      ])

      res.json({
        data: files,
        total,
        success: true
      })

    } catch (error) {
      console.error('[FileServer] Erro ao listar arquivos:', error)
      res.status(500).json({ error: 'Erro interno' })
    }
  }

  private async deleteFile(req: express.Request, res: express.Response) {
    try {
      const { fileId } = req.params

      const fileRecord = await this.prisma.arquivo.findUnique({
        where: { id: fileId }
      })

      if (!fileRecord) {
        return res.status(404).json({ error: 'Arquivo não encontrado' })
      }

      // Delete physical file
      const fs = require('fs/promises')
      try {
        await fs.unlink(fileRecord.caminho_arquivo)
      } catch (error) {
        console.warn('[FileServer] Arquivo físico não encontrado:', fileRecord.caminho_arquivo)
      }

      // Delete database record
      await this.prisma.arquivo.delete({
        where: { id: fileId }
      })

      res.json({
        success: true,
        message: 'Arquivo deletado com sucesso'
      })

    } catch (error) {
      console.error('[FileServer] Erro ao deletar arquivo:', error)
      res.status(500).json({ error: 'Erro interno' })
    }
  }

  public start(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.app.listen(this.config.port, () => {
          console.log(`[FileServer] 🚀 Servidor de arquivos iniciado na porta ${this.config.port}`)
          console.log(`[FileServer] 📁 Diretório base: ${this.config.baseUploadPath}`)
          console.log(`[FileServer] 🔒 Segurança ativada: ${this.config.enableSecurity}`)
          console.log(`[FileServer] ⏱️  Rate limiting: ${this.config.enableRateLimit}`)
          resolve()
        })
      } catch (error) {
        console.error('[FileServer] ❌ Erro ao iniciar servidor:', error)
        reject(error)
      }
    })
  }

  public getApp(): express.Application {
    return this.app
  }
}

// Export singleton instance
let fileServerInstance: StaticFileServer | null = null

export function getFileServer(config?: StaticFileServerConfig): StaticFileServer {
  if (!fileServerInstance) {
    fileServerInstance = new StaticFileServer(config)
  }
  return fileServerInstance
}

export default StaticFileServer