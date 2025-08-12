/**
 * UserRepository - Repository para gerenciar usuários
 * Operações específicas para a entidade Usuario
 */

import { Usuario } from '@prisma/client'
import { BaseRepository, FilterOptions, PaginatedResult } from './BaseRepository'

// Interfaces específicas para usuários
export interface UserWithRelations extends Usuario {
  centro_custo?: {
    id: string
    nome: string
    codigo: string
  }
}

export interface CreateUserData {
  nome: string
  email: string
  password_hash: string
  papel: 'admin' | 'comprador' | 'aprovador' | 'solicitante'
  telefone?: string
  centro_custo_id?: string
  ativo?: boolean
}

export interface UpdateUserData {
  nome?: string
  email?: string
  password_hash?: string
  papel?: 'admin' | 'comprador' | 'aprovador' | 'solicitante'
  telefone?: string
  centro_custo_id?: string
  ativo?: boolean
  ultimo_login?: Date
}

export interface UserFilters {
  email?: string
  papel?: 'admin' | 'comprador' | 'aprovador' | 'solicitante'
  ativo?: boolean
  centro_custo_id?: string
  nome?: string
}

export class UserRepository extends BaseRepository<Usuario> {
  constructor() {
    super('usuario')
  }

  /**
   * Buscar usuário por email
   */
  async findByEmail(email: string, includeRelations = false): Promise<UserWithRelations | null> {
    try {
      const options: FilterOptions = {
        where: { email }
      }

      if (includeRelations) {
        options.include = {
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        }
      }

      return await this.findFirst(options)
    } catch (error) {
      this.logger.error(`Erro ao buscar usuário por email ${email}:`, error)
      throw error
    }
  }

  /**
   * Buscar usuários por papel
   */
  async findByRole(papel: string, includeRelations = false): Promise<UserWithRelations[]> {
    try {
      const options: FilterOptions = {
        where: { papel }
      }

      if (includeRelations) {
        options.include = {
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        }
      }

      return await this.findMany(options)
    } catch (error) {
      this.logger.error(`Erro ao buscar usuários por papel ${papel}:`, error)
      throw error
    }
  }

  /**
   * Buscar usuários ativos
   */
  async findActive(includeRelations = false): Promise<UserWithRelations[]> {
    try {
      const options: FilterOptions = {
        where: { ativo: true },
        orderBy: { nome: 'asc' }
      }

      if (includeRelations) {
        options.include = {
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        }
      }

      return await this.findMany(options)
    } catch (error) {
      this.logger.error('Erro ao buscar usuários ativos:', error)
      throw error
    }
  }

  /**
   * Buscar usuários com filtros e paginação
   */
  async findWithFilters(
    filters: UserFilters = {},
    page = 1,
    pageSize = 10,
    includeRelations = false
  ): Promise<PaginatedResult<UserWithRelations>> {
    try {
      const where: any = {}

      // Aplicar filtros
      if (filters.email) {
        where.email = { contains: filters.email, mode: 'insensitive' }
      }
      
      if (filters.nome) {
        where.nome = { contains: filters.nome, mode: 'insensitive' }
      }

      if (filters.papel) {
        where.papel = filters.papel
      }

      if (filters.ativo !== undefined) {
        where.ativo = filters.ativo
      }

      if (filters.centro_custo_id) {
        where.centro_custo_id = filters.centro_custo_id
      }

      const options: FilterOptions = {
        where,
        orderBy: { nome: 'asc' }
      }

      if (includeRelations) {
        options.include = {
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        }
      }

      return await this.findManyPaginated(options, { page, pageSize })
    } catch (error) {
      this.logger.error('Erro ao buscar usuários com filtros:', error)
      throw error
    }
  }

  /**
   * Criar usuário
   */
  async createUser(userData: CreateUserData): Promise<UserWithRelations> {
    try {
      // Verificar se email já existe
      const existingUser = await this.findByEmail(userData.email)
      if (existingUser) {
        throw new Error(`Usuário com email ${userData.email} já existe`)
      }

      const user = await this.create(userData, {
        include: {
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        }
      })

      this.logger.info(`Usuário criado: ${user.email} (${user.papel})`)
      return user
    } catch (error) {
      this.logger.error('Erro ao criar usuário:', error)
      throw error
    }
  }

  /**
   * Atualizar usuário
   */
  async updateUser(
    id: string,
    updateData: UpdateUserData
  ): Promise<UserWithRelations> {
    try {
      // Se está atualizando email, verificar se já existe
      if (updateData.email) {
        const existingUser = await this.findByEmail(updateData.email)
        if (existingUser && existingUser.id !== id) {
          throw new Error(`Email ${updateData.email} já está em uso`)
        }
      }

      const user = await this.update(id, updateData, {
        include: {
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        }
      })

      this.logger.info(`Usuário atualizado: ${user.email}`)
      return user
    } catch (error) {
      this.logger.error(`Erro ao atualizar usuário ${id}:`, error)
      throw error
    }
  }

  /**
   * Ativar/desativar usuário
   */
  async toggleUserStatus(id: string, ativo: boolean): Promise<Usuario> {
    try {
      const user = await this.update(id, { ativo })
      
      this.logger.info(`Usuário ${id} ${ativo ? 'ativado' : 'desativado'}`)
      return user
    } catch (error) {
      this.logger.error(`Erro ao alterar status do usuário ${id}:`, error)
      throw error
    }
  }

  /**
   * Atualizar último login
   */
  async updateLastLogin(id: string): Promise<Usuario> {
    try {
      const user = await this.update(id, {
        ultimo_login: new Date()
      })

      this.logger.debug(`Último login atualizado para usuário ${id}`)
      return user
    } catch (error) {
      this.logger.error(`Erro ao atualizar último login do usuário ${id}:`, error)
      throw error
    }
  }

  /**
   * Buscar aprovadores disponíveis
   */
  async findApprovers(centro_custo_id?: string): Promise<UserWithRelations[]> {
    try {
      const where: any = {
        papel: 'aprovador',
        ativo: true
      }

      if (centro_custo_id) {
        where.centro_custo_id = centro_custo_id
      }

      return await this.findMany({
        where,
        include: {
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        },
        orderBy: { nome: 'asc' }
      })
    } catch (error) {
      this.logger.error('Erro ao buscar aprovadores:', error)
      throw error
    }
  }

  /**
   * Buscar compradores disponíveis
   */
  async findBuyers(): Promise<UserWithRelations[]> {
    try {
      return await this.findMany({
        where: {
          papel: 'comprador',
          ativo: true
        },
        include: {
          centro_custo: {
            select: {
              id: true,
              nome: true,
              codigo: true
            }
          }
        },
        orderBy: { nome: 'asc' }
      })
    } catch (error) {
      this.logger.error('Erro ao buscar compradores:', error)
      throw error
    }
  }

  /**
   * Verificar se usuário tem permissão para acessar centro de custo
   */
  async hasAccessToCostCenter(userId: string, centroCustoId: string): Promise<boolean> {
    try {
      const user = await this.findById(userId)
      if (!user) return false

      // Admin tem acesso a todos
      if (user.papel === 'admin') return true

      // Verificar se pertence ao centro de custo
      return user.centro_custo_id === centroCustoId
    } catch (error) {
      this.logger.error(`Erro ao verificar acesso ao centro de custo:`, error)
      return false
    }
  }

  /**
   * Estatísticas de usuários
   */
  async getUserStats(): Promise<{
    total: number
    ativos: number
    inativos: number
    porPapel: Record<string, number>
  }> {
    try {
      const [total, ativos, users] = await Promise.all([
        this.count(),
        this.count({ ativo: true }),
        this.findMany({ select: { papel: true, ativo: true } })
      ])

      const porPapel: Record<string, number> = {}
      users.forEach(user => {
        porPapel[user.papel] = (porPapel[user.papel] || 0) + 1
      })

      return {
        total,
        ativos,
        inativos: total - ativos,
        porPapel
      }
    } catch (error) {
      this.logger.error('Erro ao buscar estatísticas de usuários:', error)
      throw error
    }
  }
}

export default UserRepository