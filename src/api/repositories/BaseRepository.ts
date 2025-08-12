/**
 * BaseRepository - Classe base para todos os repositories
 * Fornece operações CRUD genéricas e métodos utilitários
 */

import { PrismaClient } from '@prisma/client'
import { LoggingMiddleware } from '../middleware'

// Configuração do Prisma Client
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
  errorFormat: 'minimal'
})

// Interface para filtros genéricos
export interface FilterOptions {
  where?: any
  orderBy?: any
  skip?: number
  take?: number
  include?: any
  select?: any
}

// Interface para paginação
export interface PaginationOptions {
  page?: number
  pageSize?: number
}

// Interface para resultado paginado
export interface PaginatedResult<T> {
  data: T[]
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Classe base para repositories
export abstract class BaseRepository<T = any> {
  protected prisma: PrismaClient
  protected modelName: string
  protected logger = LoggingMiddleware.getLogger()

  constructor(modelName: string) {
    this.prisma = prisma
    this.modelName = modelName
  }

  /**
   * Obter instância do modelo Prisma
   */
  protected getModel(): any {
    return (this.prisma as any)[this.modelName]
  }

  /**
   * Buscar por ID
   */
  async findById(id: string | number, options?: Pick<FilterOptions, 'include' | 'select'>): Promise<T | null> {
    try {
      this.logger.debug(`[${this.modelName}] Buscando por ID: ${id}`)
      
      const result = await this.getModel().findUnique({
        where: { id },
        ...options
      })

      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao buscar por ID ${id}:`, error)
      throw error
    }
  }

  /**
   * Buscar primeiro registro que atende aos critérios
   */
  async findFirst(options: FilterOptions = {}): Promise<T | null> {
    try {
      this.logger.debug(`[${this.modelName}] Buscando primeiro registro`)
      
      const result = await this.getModel().findFirst(options)
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao buscar primeiro registro:`, error)
      throw error
    }
  }

  /**
   * Buscar múltiplos registros
   */
  async findMany(options: FilterOptions = {}): Promise<T[]> {
    try {
      this.logger.debug(`[${this.modelName}] Buscando múltiplos registros`)
      
      const result = await this.getModel().findMany(options)
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao buscar múltiplos registros:`, error)
      throw error
    }
  }

  /**
   * Buscar com paginação
   */
  async findManyPaginated(
    options: FilterOptions = {},
    pagination: PaginationOptions = {}
  ): Promise<PaginatedResult<T>> {
    try {
      const page = pagination.page || 1
      const pageSize = pagination.pageSize || 10
      const skip = (page - 1) * pageSize

      this.logger.debug(`[${this.modelName}] Buscando com paginação - Página: ${page}, Tamanho: ${pageSize}`)

      // Buscar dados
      const [data, total] = await Promise.all([
        this.getModel().findMany({
          ...options,
          skip,
          take: pageSize
        }),
        this.getModel().count({
          where: options.where
        })
      ])

      const totalPages = Math.ceil(total / pageSize)

      return {
        data,
        pagination: {
          page,
          pageSize,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      }
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao buscar com paginação:`, error)
      throw error
    }
  }

  /**
   * Contar registros
   */
  async count(where?: any): Promise<number> {
    try {
      this.logger.debug(`[${this.modelName}] Contando registros`)
      
      const result = await this.getModel().count({ where })
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao contar registros:`, error)
      throw error
    }
  }

  /**
   * Criar registro
   */
  async create(data: any, options?: Pick<FilterOptions, 'include' | 'select'>): Promise<T> {
    try {
      this.logger.debug(`[${this.modelName}] Criando registro`)
      
      const result = await this.getModel().create({
        data,
        ...options
      })

      this.logger.info(`[${this.modelName}] Registro criado com ID: ${result.id}`)
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao criar registro:`, error)
      throw error
    }
  }

  /**
   * Atualizar registro por ID
   */
  async update(
    id: string | number,
    data: any,
    options?: Pick<FilterOptions, 'include' | 'select'>
  ): Promise<T> {
    try {
      this.logger.debug(`[${this.modelName}] Atualizando registro ID: ${id}`)
      
      const result = await this.getModel().update({
        where: { id },
        data,
        ...options
      })

      this.logger.info(`[${this.modelName}] Registro ${id} atualizado com sucesso`)
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao atualizar registro ${id}:`, error)
      throw error
    }
  }

  /**
   * Atualizar múltiplos registros
   */
  async updateMany(where: any, data: any): Promise<{ count: number }> {
    try {
      this.logger.debug(`[${this.modelName}] Atualizando múltiplos registros`)
      
      const result = await this.getModel().updateMany({
        where,
        data
      })

      this.logger.info(`[${this.modelName}] ${result.count} registros atualizados`)
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao atualizar múltiplos registros:`, error)
      throw error
    }
  }

  /**
   * Deletar registro por ID
   */
  async delete(id: string | number): Promise<T> {
    try {
      this.logger.debug(`[${this.modelName}] Deletando registro ID: ${id}`)
      
      const result = await this.getModel().delete({
        where: { id }
      })

      this.logger.info(`[${this.modelName}] Registro ${id} deletado com sucesso`)
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao deletar registro ${id}:`, error)
      throw error
    }
  }

  /**
   * Deletar múltiplos registros
   */
  async deleteMany(where: any): Promise<{ count: number }> {
    try {
      this.logger.debug(`[${this.modelName}] Deletando múltiplos registros`)
      
      const result = await this.getModel().deleteMany({ where })

      this.logger.info(`[${this.modelName}] ${result.count} registros deletados`)
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao deletar múltiplos registros:`, error)
      throw error
    }
  }

  /**
   * Upsert - criar ou atualizar
   */
  async upsert(
    where: any,
    update: any,
    create: any,
    options?: Pick<FilterOptions, 'include' | 'select'>
  ): Promise<T> {
    try {
      this.logger.debug(`[${this.modelName}] Executando upsert`)
      
      const result = await this.getModel().upsert({
        where,
        update,
        create,
        ...options
      })

      this.logger.info(`[${this.modelName}] Upsert executado com sucesso`)
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao executar upsert:`, error)
      throw error
    }
  }

  /**
   * Verificar se registro existe
   */
  async exists(where: any): Promise<boolean> {
    try {
      const count = await this.getModel().count({ where })
      return count > 0
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao verificar existência:`, error)
      throw error
    }
  }

  /**
   * Executar transação
   */
  async transaction<R>(callback: (tx: PrismaClient) => Promise<R>): Promise<R> {
    try {
      this.logger.debug(`[${this.modelName}] Iniciando transação`)
      
      const result = await this.prisma.$transaction(callback)
      
      this.logger.info(`[${this.modelName}] Transação executada com sucesso`)
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro na transação:`, error)
      throw error
    }
  }

  /**
   * Executar query SQL raw
   */
  async executeRaw(sql: string, values?: any[]): Promise<any> {
    try {
      this.logger.debug(`[${this.modelName}] Executando query raw`)
      
      const result = await this.prisma.$executeRaw`${sql}` 
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao executar query raw:`, error)
      throw error
    }
  }

  /**
   * Buscar com query SQL raw
   */
  async queryRaw<R = any>(sql: string, values?: any[]): Promise<R[]> {
    try {
      this.logger.debug(`[${this.modelName}] Executando query raw`)
      
      const result = await this.prisma.$queryRaw`${sql}` as R[]
      return result
    } catch (error) {
      this.logger.error(`[${this.modelName}] Erro ao executar query raw:`, error)
      throw error
    }
  }

  /**
   * Desconectar do banco
   */
  async disconnect(): Promise<void> {
    await this.prisma.$disconnect()
  }
}

// Exportar instância do Prisma para uso direto quando necessário
export { prisma }
export default BaseRepository