/**
 * Serviço de upload local para substituir Supabase Storage
 * Usa Multer para gerenciar uploads de arquivos no sistema local
 */

import multer from 'multer'
import path from 'path'
import fs from 'fs/promises'
import { existsSync } from 'fs'
import { ApiResponse } from '../../shared/types'

// Tipos para o sistema de upload
export interface UploadConfig {
  maxFileSize: number // em bytes
  allowedMimeTypes: string[]
  uploadPath: string
  generateFileName?: (originalName: string, fieldName: string) => string
}

export interface UploadedFile {
  id: string
  originalName: string
  fileName: string
  mimeType: string
  size: number
  path: string
  url: string
  uploadedAt: string
  metadata?: Record<string, any>
}

export interface UploadResult {
  file: UploadedFile
  success: boolean
  error?: string
}

/**
 * Configurações padrão para diferentes tipos de upload
 */
const DEFAULT_CONFIGS: Record<string, UploadConfig> = {
  documents: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedMimeTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ],
    uploadPath: 'uploads/documents',
    generateFileName: (originalName: string, fieldName: string) => {
      const timestamp = Date.now()
      const ext = path.extname(originalName)
      const baseName = path.basename(originalName, ext).replace(/[^a-zA-Z0-9]/g, '_')
      return `${fieldName}_${timestamp}_${baseName}${ext}`
    }
  },
  
  images: {
    maxFileSize: 5 * 1024 * 1024, // 5MB
    allowedMimeTypes: [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp'
    ],
    uploadPath: 'uploads/images',
    generateFileName: (originalName: string, fieldName: string) => {
      const timestamp = Date.now()
      const ext = path.extname(originalName)
      return `${fieldName}_${timestamp}${ext}`
    }
  },

  attachments: {
    maxFileSize: 20 * 1024 * 1024, // 20MB
    allowedMimeTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'image/jpeg',
      'image/png',
      'text/csv',
      'application/zip'
    ],
    uploadPath: 'uploads/attachments',
    generateFileName: (originalName: string, fieldName: string) => {
      const timestamp = Date.now()
      const ext = path.extname(originalName)
      const baseName = path.basename(originalName, ext).replace(/[^a-zA-Z0-9]/g, '_')
      return `${fieldName}_${timestamp}_${baseName}${ext}`
    }
  }
}

export class LocalFileStorage {
  private static instance: LocalFileStorage
  private baseUrl: string
  
  constructor(baseUrl: string = 'http://localhost:8080') {
    this.baseUrl = baseUrl
  }
  
  static getInstance(baseUrl?: string): LocalFileStorage {
    if (!LocalFileStorage.instance) {
      LocalFileStorage.instance = new LocalFileStorage(baseUrl)
    }
    return LocalFileStorage.instance
  }

  /**
   * Criar configuração de multer para um tipo específico
   */
  private createMulterConfig(configType: string = 'documents'): multer.Options {
    const config = DEFAULT_CONFIGS[configType] || DEFAULT_CONFIGS.documents
    
    const storage = multer.diskStorage({
      destination: async (req, file, cb) => {
        const uploadDir = path.resolve(config.uploadPath)
        
        // Criar diretório se não existir
        if (!existsSync(uploadDir)) {
          await fs.mkdir(uploadDir, { recursive: true })
        }
        
        cb(null, uploadDir)
      },
      filename: (req, file, cb) => {
        const fileName = config.generateFileName 
          ? config.generateFileName(file.originalname, file.fieldname)
          : `${Date.now()}_${file.originalname}`
        
        cb(null, fileName)
      }
    })

    return {
      storage,
      limits: {
        fileSize: config.maxFileSize
      },
      fileFilter: (req, file, cb) => {
        if (config.allowedMimeTypes.includes(file.mimetype)) {
          cb(null, true)
        } else {
          cb(new Error(`Tipo de arquivo não permitido: ${file.mimetype}`))
        }
      }
    }
  }

  /**
   * Criar middleware multer para upload
   */
  createUploadMiddleware(configType: string = 'documents', fieldName: string = 'file') {
    const config = this.createMulterConfig(configType)
    return multer(config).single(fieldName)
  }

  /**
   * Criar middleware multer para múltiplos arquivos
   */
  createMultipleUploadMiddleware(configType: string = 'documents', fieldName: string = 'files', maxCount: number = 5) {
    const config = this.createMulterConfig(configType)
    return multer(config).array(fieldName, maxCount)
  }

  /**
   * Processar arquivo único upload
   */
  async processFileUpload(file: Express.Multer.File, metadata?: Record<string, any>): Promise<UploadResult> {
    try {
      if (!file) {
        return {
          file: {} as UploadedFile,
          success: false,
          error: 'Nenhum arquivo fornecido'
        }
      }

      const uploadedFile: UploadedFile = {
        id: this.generateFileId(),
        originalName: file.originalname,
        fileName: file.filename,
        mimeType: file.mimetype,
        size: file.size,
        path: file.path,
        url: `${this.baseUrl}/uploads/${path.basename(path.dirname(file.path))}/${file.filename}`,
        uploadedAt: new Date().toISOString(),
        metadata
      }

      // Salvar informações do arquivo no banco de dados (via Prisma)
      await this.saveFileRecord(uploadedFile)

      return {
        file: uploadedFile,
        success: true
      }
    } catch (error) {
      console.error('Erro no processamento de upload:', error)
      return {
        file: {} as UploadedFile,
        success: false,
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      }
    }
  }

  /**
   * Processar múltiplos arquivos upload
   */
  async processMultipleUploads(files: Express.Multer.File[], metadata?: Record<string, any>): Promise<ApiResponse<UploadedFile[]>> {
    try {
      const results: UploadedFile[] = []
      const errors: string[] = []

      for (const file of files) {
        const result = await this.processFileUpload(file, metadata)
        
        if (result.success) {
          results.push(result.file)
        } else {
          errors.push(`${file.originalname}: ${result.error}`)
        }
      }

      return {
        data: results,
        success: errors.length === 0,
        error: errors.length > 0 ? errors.join('; ') : undefined,
        message: `${results.length} arquivo(s) processado(s) com sucesso`
      }
    } catch (error) {
      console.error('Erro no processamento de múltiplos uploads:', error)
      return {
        data: [],
        success: false,
        error: 'Erro ao processar uploads'
      }
    }
  }

  /**
   * Deletar arquivo
   */
  async deleteFile(fileId: string): Promise<ApiResponse<boolean>> {
    try {
      // Buscar informações do arquivo no banco
      const fileRecord = await this.getFileRecord(fileId)
      
      if (!fileRecord) {
        return {
          data: false,
          success: false,
          error: 'Arquivo não encontrado'
        }
      }

      // Deletar arquivo físico
      if (existsSync(fileRecord.path)) {
        await fs.unlink(fileRecord.path)
      }

      // Deletar registro do banco
      await this.deleteFileRecord(fileId)

      return {
        data: true,
        success: true,
        message: 'Arquivo deletado com sucesso'
      }
    } catch (error) {
      console.error('Erro ao deletar arquivo:', error)
      return {
        data: false,
        success: false,
        error: 'Erro ao deletar arquivo'
      }
    }
  }

  /**
   * Obter informações de um arquivo
   */
  async getFileInfo(fileId: string): Promise<ApiResponse<UploadedFile>> {
    try {
      const fileRecord = await this.getFileRecord(fileId)
      
      if (!fileRecord) {
        return {
          data: {} as UploadedFile,
          success: false,
          error: 'Arquivo não encontrado'
        }
      }

      return {
        data: fileRecord,
        success: true
      }
    } catch (error) {
      console.error('Erro ao buscar informações do arquivo:', error)
      return {
        data: {} as UploadedFile,
        success: false,
        error: 'Erro ao buscar arquivo'
      }
    }
  }

  /**
   * Listar arquivos por critérios
   */
  async listFiles(criteria?: {
    mimeType?: string
    uploadedAfter?: string
    uploadedBefore?: string
    limit?: number
    offset?: number
  }): Promise<ApiResponse<UploadedFile[]>> {
    try {
      const files = await this.queryFileRecords(criteria)
      
      return {
        data: files,
        success: true
      }
    } catch (error) {
      console.error('Erro ao listar arquivos:', error)
      return {
        data: [],
        success: false,
        error: 'Erro ao listar arquivos'
      }
    }
  }

  /**
   * Gerar download URL temporária
   */
  async generateDownloadUrl(fileId: string, expiresIn: number = 3600): Promise<ApiResponse<{ url: string; expiresAt: string }>> {
    try {
      const fileRecord = await this.getFileRecord(fileId)
      
      if (!fileRecord) {
        return {
          data: { url: '', expiresAt: '' },
          success: false,
          error: 'Arquivo não encontrado'
        }
      }

      // Gerar token temporário
      const token = this.generateTemporaryToken(fileId, expiresIn)
      const expiresAt = new Date(Date.now() + expiresIn * 1000).toISOString()
      
      const downloadUrl = `${this.baseUrl}/api/files/download/${fileId}?token=${token}`

      return {
        data: {
          url: downloadUrl,
          expiresAt
        },
        success: true
      }
    } catch (error) {
      console.error('Erro ao gerar URL de download:', error)
      return {
        data: { url: '', expiresAt: '' },
        success: false,
        error: 'Erro ao gerar URL'
      }
    }
  }

  // Métodos privados que seriam implementados com Prisma

  private generateFileId(): string {
    return `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private generateTemporaryToken(fileId: string, expiresIn: number): string {
    const jwt = require('jsonwebtoken')
    return jwt.sign(
      { fileId, exp: Math.floor(Date.now() / 1000) + expiresIn },
      process.env.JWT_SECRET || 'default_secret'
    )
  }

  private async saveFileRecord(file: UploadedFile): Promise<void> {
    try {
      const { getPrismaClient } = await import('../database/prisma-client')
      const prisma = getPrismaClient()
      
      await prisma.arquivo.create({
        data: {
          id: file.id,
          nome_original: file.originalName,
          nome_arquivo: file.fileName,
          tipo_mime: file.mimeType,
          tamanho: file.size,
          caminho_arquivo: file.path,
          url_acesso: file.url,
          data_upload: new Date(file.uploadedAt),
          metadata: file.metadata || {}
        }
      })
      
      console.log('[LocalFileStorage] Arquivo registrado no banco:', file.id)
    } catch (error) {
      console.error('[LocalFileStorage] Erro ao salvar registro:', error)
      throw error
    }
  }

  private async getFileRecord(fileId: string): Promise<UploadedFile | null> {
    try {
      const { getPrismaClient } = await import('../database/prisma-client')
      const prisma = getPrismaClient()
      
      const record = await prisma.arquivo.findUnique({ 
        where: { id: fileId } 
      })
      
      if (!record) {
        return null
      }
      
      return {
        id: record.id,
        originalName: record.nome_original,
        fileName: record.nome_arquivo,
        mimeType: record.tipo_mime,
        size: record.tamanho,
        path: record.caminho_arquivo,
        url: record.url_acesso,
        uploadedAt: record.data_upload.toISOString(),
        metadata: record.metadata as Record<string, any>
      }
    } catch (error) {
      console.error('[LocalFileStorage] Erro ao buscar arquivo:', error)
      return null
    }
  }

  private async deleteFileRecord(fileId: string): Promise<void> {
    try {
      const { getPrismaClient } = await import('../database/prisma-client')
      const prisma = getPrismaClient()
      
      await prisma.arquivo.delete({ 
        where: { id: fileId } 
      })
      
      console.log('[LocalFileStorage] Registro deletado do banco:', fileId)
    } catch (error) {
      console.error('[LocalFileStorage] Erro ao deletar registro:', error)
      throw error
    }
  }

  private async queryFileRecords(criteria?: {
    mimeType?: string
    uploadedAfter?: string
    uploadedBefore?: string
    limit?: number
    offset?: number
  }): Promise<UploadedFile[]> {
    try {
      const { getPrismaClient } = await import('../database/prisma-client')
      const prisma = getPrismaClient()
      
      const where: any = {}
      
      if (criteria?.mimeType) {
        where.tipo_mime = { contains: criteria.mimeType }
      }
      
      if (criteria?.uploadedAfter) {
        where.data_upload = { 
          ...where.data_upload, 
          gte: new Date(criteria.uploadedAfter) 
        }
      }
      
      if (criteria?.uploadedBefore) {
        where.data_upload = { 
          ...where.data_upload, 
          lte: new Date(criteria.uploadedBefore) 
        }
      }
      
      const records = await prisma.arquivo.findMany({
        where,
        skip: criteria?.offset || 0,
        take: criteria?.limit || 50,
        orderBy: { data_upload: 'desc' }
      })
      
      return records.map(record => ({
        id: record.id,
        originalName: record.nome_original,
        fileName: record.nome_arquivo,
        mimeType: record.tipo_mime,
        size: record.tamanho,
        path: record.caminho_arquivo,
        url: record.url_acesso,
        uploadedAt: record.data_upload.toISOString(),
        metadata: record.metadata as Record<string, any>
      }))
    } catch (error) {
      console.error('[LocalFileStorage] Erro ao consultar arquivos:', error)
      return []
    }
  }
}

// Export de instância singleton
export const fileStorage = LocalFileStorage.getInstance()
export default LocalFileStorage