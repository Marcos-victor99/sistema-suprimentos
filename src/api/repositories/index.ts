/**
 * Repositories Index - Exporta todos os repositories
 * Ponto central para importação de repositories
 */

// Exportar classe base
export { 
  BaseRepository, 
  prisma,
  type FilterOptions,
  type PaginationOptions,
  type PaginatedResult
} from './BaseRepository'

// Exportar repositories específicos
export { 
  UserRepository,
  type UserWithRelations,
  type CreateUserData,
  type UpdateUserData,
  type UserFilters
} from './UserRepository'

export { 
  SolicitationRepository,
  type SolicitationWithRelations,
  type CreateSolicitationData,
  type UpdateSolicitationData,
  type SolicitationFilters
} from './SolicitationRepository'

export { 
  ApprovalRepository,
  type ApprovalWithRelations,
  type CreateApprovalData,
  type UpdateApprovalData,
  type ApprovalFilters
} from './ApprovalRepository'

// Instâncias dos repositories para uso direto
import UserRepository from './UserRepository'
import SolicitationRepository from './SolicitationRepository'
import ApprovalRepository from './ApprovalRepository'

export const userRepository = new UserRepository()
export const solicitationRepository = new SolicitationRepository()
export const approvalRepository = new ApprovalRepository()

// Factory para criar repositories
export class RepositoryFactory {
  private static userRepo: UserRepository
  private static solicitationRepo: SolicitationRepository
  private static approvalRepo: ApprovalRepository

  /**
   * Obter instância do UserRepository (singleton)
   */
  static getUserRepository(): UserRepository {
    if (!this.userRepo) {
      this.userRepo = new UserRepository()
    }
    return this.userRepo
  }

  /**
   * Obter instância do SolicitationRepository (singleton)
   */
  static getSolicitationRepository(): SolicitationRepository {
    if (!this.solicitationRepo) {
      this.solicitationRepo = new SolicitationRepository()
    }
    return this.solicitationRepo
  }

  /**
   * Obter instância do ApprovalRepository (singleton)
   */
  static getApprovalRepository(): ApprovalRepository {
    if (!this.approvalRepo) {
      this.approvalRepo = new ApprovalRepository()
    }
    return this.approvalRepo
  }

  /**
   * Resetar todas as instâncias (útil para testes)
   */
  static reset(): void {
    this.userRepo = null as any
    this.solicitationRepo = null as any
    this.approvalRepo = null as any
  }
}

// Interface para repositório genérico
export interface IRepository<T> {
  findById(id: string | number): Promise<T | null>
  findMany(options?: any): Promise<T[]>
  create(data: any): Promise<T>
  update(id: string | number, data: any): Promise<T>
  delete(id: string | number): Promise<T>
  count(where?: any): Promise<number>
}

// Tipos utilitários para repositories
export type RepositoryResult<T> = T | null
export type RepositoryListResult<T> = T[]
export type RepositoryCountResult = number

// Constantes para queries comuns
export const COMMON_INCLUDES = {
  USER_WITH_COST_CENTER: {
    centro_custo: {
      select: {
        id: true,
        nome: true,
        codigo: true
      }
    }
  },
  
  SOLICITATION_FULL: {
    solicitante: {
      select: {
        id: true,
        nome: true,
        email: true
      }
    },
    centro_custo: {
      select: {
        id: true,
        nome: true,
        codigo: true
      }
    },
    aprovacoes: {
      include: {
        aprovador: {
          select: {
            nome: true,
            email: true
          }
        }
      },
      orderBy: {
        criado_em: 'asc'
      }
    },
    itens: {
      select: {
        id: true,
        descricao: true,
        quantidade: true,
        valor_unitario: true,
        valor_total: true
      }
    }
  },
  
  APPROVAL_FULL: {
    solicitacao: {
      include: {
        solicitante: {
          select: {
            nome: true,
            email: true
          }
        },
        centro_custo: {
          select: {
            nome: true,
            codigo: true
          }
        }
      }
    },
    aprovador: {
      select: {
        id: true,
        nome: true,
        email: true,
        papel: true
      }
    }
  }
} as const

// Utilitários para ordenação
export const COMMON_ORDER_BY = {
  CREATED_DESC: { criado_em: 'desc' },
  CREATED_ASC: { criado_em: 'asc' },
  UPDATED_DESC: { atualizado_em: 'desc' },
  NAME_ASC: { nome: 'asc' },
  PRIORITY_DESC: { prioridade: 'desc' }
} as const

// Utilitários para paginação
export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100
} as const

// Helper para validar paginação
export function validatePagination(page?: number, pageSize?: number) {
  const validPage = Math.max(1, page || PAGINATION_DEFAULTS.PAGE)
  const validPageSize = Math.min(
    PAGINATION_DEFAULTS.MAX_PAGE_SIZE, 
    Math.max(1, pageSize || PAGINATION_DEFAULTS.PAGE_SIZE)
  )
  
  return {
    page: validPage,
    pageSize: validPageSize
  }
}

// Helper para criar filtros de data
export function createDateFilter(startDate?: Date, endDate?: Date) {
  const filter: any = {}
  
  if (startDate || endDate) {
    filter.criado_em = {}
    if (startDate) {
      filter.criado_em.gte = startDate
    }
    if (endDate) {
      filter.criado_em.lte = endDate
    }
  }
  
  return filter
}

// Helper para criar filtros de valor
export function createValueFilter(minValue?: number, maxValue?: number) {
  const filter: any = {}
  
  if (minValue !== undefined || maxValue !== undefined) {
    filter.valor_total = {}
    if (minValue !== undefined) {
      filter.valor_total.gte = minValue
    }
    if (maxValue !== undefined) {
      filter.valor_total.lte = maxValue
    }
  }
  
  return filter
}

// Helper para criar filtros de texto
export function createTextFilter(searchTerm?: string, fields: string[] = ['nome', 'titulo']) {
  if (!searchTerm) return {}
  
  return {
    OR: fields.map(field => ({
      [field]: {
        contains: searchTerm,
        mode: 'insensitive'
      }
    }))
  }
}

export default {
  RepositoryFactory,
  userRepository,
  solicitationRepository,
  approvalRepository,
  COMMON_INCLUDES,
  COMMON_ORDER_BY,
  PAGINATION_DEFAULTS,
  validatePagination,
  createDateFilter,
  createValueFilter,
  createTextFilter
}