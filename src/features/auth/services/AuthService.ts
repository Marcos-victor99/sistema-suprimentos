import { supabase } from '@/shared/lib/supabase'
import type { 
  Usuario, 
  Role, 
  Permission,
  CreateUserData,
  UpdateProfileData,
  AuthResult,
  LoginCredentials,
  SignupCredentials,
  ResetPasswordData,
  UpdatePasswordData,
  AuthError,
  DatabaseError,
  SessionError
} from '../types'
import type { Session, User as SupabaseUser } from '@supabase/supabase-js'

/**
 * Service para operações de autenticação
 * Centraliza todas as operações relacionadas ao Supabase Auth e tabela usuarios
 */
export class AuthService {
  
  /**
   * Fazer login com email e senha
   */
  static async signIn(credentials: LoginCredentials): Promise<AuthResult> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      })

      if (error) {
        throw new AuthError(
          error.message === 'Invalid login credentials' 
            ? 'Email ou senha incorretos' 
            : 'Erro ao fazer login',
          error.message
        )
      }

      if (!data.session || !data.user) {
        throw new SessionError('Sessão inválida após login')
      }

      // Buscar dados completos do usuário
      const userData = await this.getUserData(data.user.id)
      if (!userData) {
        throw new DatabaseError('Usuário não encontrado na base de dados')
      }

      return {
        success: true,
        user: userData,
        session: data.session,
        message: 'Login realizado com sucesso'
      }

    } catch (error) {
      const authError = error instanceof AuthError 
        ? error 
        : new AuthError('Erro inesperado no login')

      return { success: false, error: authError }
    }
  }

  /**
   * Fazer logout
   */
  static async signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut()
    
    if (error) {
      throw new AuthError('Erro ao fazer logout', error.message)
    }
  }

  /**
   * Criar nova conta de usuário
   */
  static async signUp(credentials: SignupCredentials): Promise<AuthResult> {
    try {
      // Criar conta no Supabase Auth
      const { data, error } = await supabase.auth.signUp({
        email: credentials.email,
        password: credentials.password,
        options: {
          data: {
            nome_completo: credentials.nome_completo,
            telefone: credentials.telefone,
            departamento: credentials.departamento,
          }
        }
      })

      if (error) {
        throw new AuthError('Erro ao criar conta', error.message)
      }

      if (!data.user) {
        throw new AuthError('Usuário não criado')
      }

      // Criar perfil na tabela usuarios
      const userProfile = await this.createUserProfile(data.user.id, {
        nome_completo: credentials.nome_completo,
        telefone: credentials.telefone,
        departamento: credentials.departamento,
        centro_custo_id: credentials.centro_custo_id,
        papel: 'solicitante', // Padrão para novos usuários
      })

      return {
        success: true,
        user: userProfile,
        session: data.session,
        message: data.session 
          ? 'Conta criada com sucesso' 
          : 'Conta criada. Verifique seu email para confirmar'
      }

    } catch (error) {
      const authError = error instanceof AuthError 
        ? error 
        : new AuthError('Erro inesperado no cadastro')

      return { success: false, error: authError }
    }
  }

  /**
   * Recuperação de senha
   */
  static async resetPassword(data: ResetPasswordData): Promise<void> {
    const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
      redirectTo: data.redirectTo || `${window.location.origin}/reset-password`,
    })

    if (error) {
      throw new AuthError('Erro ao enviar email de recuperação', error.message)
    }
  }

  /**
   * Atualizar senha do usuário logado
   */
  static async updatePassword(data: UpdatePasswordData): Promise<void> {
    const { error } = await supabase.auth.updateUser({ 
      password: data.newPassword 
    })

    if (error) {
      throw new AuthError('Erro ao atualizar senha', error.message)
    }
  }

  /**
   * Renovar sessão atual
   */
  static async refreshSession(): Promise<Session | null> {
    const { data, error } = await supabase.auth.refreshSession()

    if (error) {
      throw new SessionError('Erro ao renovar sessão')
    }

    return data.session
  }

  /**
   * Obter sessão atual
   */
  static async getCurrentSession(): Promise<Session | null> {
    const { data, error } = await supabase.auth.getSession()

    if (error) {
      throw new SessionError('Erro ao obter sessão')
    }

    return data.session
  }

  /**
   * Obter usuário atual do Supabase Auth
   */
  static async getCurrentSupabaseUser(): Promise<SupabaseUser | null> {
    const { data, error } = await supabase.auth.getUser()

    if (error) {
      throw new AuthError('Erro ao obter usuário', error.message)
    }

    return data.user
  }

  /**
   * Buscar dados completos do usuário na tabela usuarios
   */
  static async getUserData(userId: string): Promise<Usuario | null> {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select(`
          *,
          centro_custo:centros_custo(
            id,
            codigo,
            nome,
            descricao
          )
        `)
        .eq('id', userId)
        .eq('ativo', true)
        .single()

      if (error) {
        if (error.code === 'PGRST116') { // Não encontrado
          return null
        }
        throw new DatabaseError('Erro ao buscar dados do usuário', error.code)
      }

      return data
    } catch (error) {
      if (error instanceof DatabaseError) throw error
      
      console.error('Erro inesperado ao buscar usuário:', error)
      return null
    }
  }

  /**
   * Criar perfil do usuário na tabela usuarios
   */
  static async createUserProfile(userId: string, userData: CreateUserData): Promise<Usuario> {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .insert({
          id: userId,
          email: '', // Será preenchido via trigger ou atualização posterior
          nome_completo: userData.nome_completo,
          telefone: userData.telefone,
          departamento: userData.departamento,
          centro_custo_id: userData.centro_custo_id,
          papel: userData.papel || 'solicitante',
          ativo: true,
        })
        .select(`
          *,
          centro_custo:centros_custo(
            id,
            codigo,
            nome,
            descricao
          )
        `)
        .single()

      if (error) {
        throw new DatabaseError('Erro ao criar perfil do usuário', error.code)
      }

      return data
    } catch (error) {
      if (error instanceof DatabaseError) throw error
      
      console.error('Erro inesperado ao criar perfil:', error)
      throw new DatabaseError('Erro inesperado ao criar perfil')
    }
  }

  /**
   * Atualizar perfil do usuário
   */
  static async updateProfile(userId: string, data: UpdateProfileData): Promise<Usuario> {
    try {
      const { data: updatedUser, error } = await supabase
        .from('usuarios')
        .update({
          ...data,
          data_atualizacao: new Date().toISOString(),
        })
        .eq('id', userId)
        .select(`
          *,
          centro_custo:centros_custo(
            id,
            codigo,
            nome,
            descricao
          )
        `)
        .single()

      if (error) {
        throw new DatabaseError('Erro ao atualizar perfil', error.code)
      }

      return updatedUser
    } catch (error) {
      if (error instanceof DatabaseError) throw error
      
      console.error('Erro inesperado ao atualizar perfil:', error)
      throw new DatabaseError('Erro inesperado ao atualizar perfil')
    }
  }

  /**
   * Listar todos os usuários (apenas para admins)
   */
  static async listUsers(filters?: {
    ativo?: boolean
    papel?: Role
    departamento?: string
    centro_custo_id?: string
  }): Promise<Usuario[]> {
    try {
      let query = supabase
        .from('usuarios')
        .select(`
          *,
          centro_custo:centros_custo(
            id,
            codigo,
            nome,
            descricao
          )
        `)

      // Aplicar filtros
      if (filters?.ativo !== undefined) {
        query = query.eq('ativo', filters.ativo)
      }

      if (filters?.papel) {
        query = query.eq('papel', filters.papel)
      }

      if (filters?.departamento) {
        query = query.eq('departamento', filters.departamento)
      }

      if (filters?.centro_custo_id) {
        query = query.eq('centro_custo_id', filters.centro_custo_id)
      }

      const { data, error } = await query.order('nome_completo')

      if (error) {
        throw new DatabaseError('Erro ao listar usuários', error.code)
      }

      return data || []
    } catch (error) {
      if (error instanceof DatabaseError) throw error
      
      console.error('Erro inesperado ao listar usuários:', error)
      return []
    }
  }

  /**
   * Atualizar papel do usuário (apenas para admins)
   */
  static async updateUserRole(userId: string, newRole: Role): Promise<Usuario> {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .update({ 
          papel: newRole,
          data_atualizacao: new Date().toISOString()
        })
        .eq('id', userId)
        .select(`
          *,
          centro_custo:centros_custo(
            id,
            codigo,
            nome,
            descricao
          )
        `)
        .single()

      if (error) {
        throw new DatabaseError('Erro ao atualizar papel do usuário', error.code)
      }

      return data
    } catch (error) {
      if (error instanceof DatabaseError) throw error
      
      console.error('Erro inesperado ao atualizar papel:', error)
      throw new DatabaseError('Erro inesperado ao atualizar papel')
    }
  }

  /**
   * Desativar usuário (soft delete)
   */
  static async deactivateUser(userId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('usuarios')
        .update({ 
          ativo: false,
          data_atualizacao: new Date().toISOString()
        })
        .eq('id', userId)

      if (error) {
        throw new DatabaseError('Erro ao desativar usuário', error.code)
      }
    } catch (error) {
      if (error instanceof DatabaseError) throw error
      
      console.error('Erro inesperado ao desativar usuário:', error)
      throw new DatabaseError('Erro inesperado ao desativar usuário')
    }
  }

  /**
   * Verificar se email já existe
   */
  static async checkEmailExists(email: string): Promise<boolean> {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('id')
        .eq('email', email)
        .limit(1)

      if (error && error.code !== 'PGRST116') {
        throw new DatabaseError('Erro ao verificar email', error.code)
      }

      return !!data && data.length > 0
    } catch (error) {
      console.error('Erro ao verificar email:', error)
      return false
    }
  }

  /**
   * Obter estatísticas de usuários (para dashboard)
   */
  static async getUserStats(): Promise<{
    total: number
    ativos: number
    por_papel: Record<Role, number>
    novos_ultimo_mes: number
  }> {
    try {
      const [totalResult, ativosResult, papeisResult, novosResult] = await Promise.all([
        // Total de usuários
        supabase
          .from('usuarios')
          .select('id', { count: 'exact' }),

        // Usuários ativos
        supabase
          .from('usuarios')
          .select('id', { count: 'exact' })
          .eq('ativo', true),

        // Por papel
        supabase
          .from('usuarios')
          .select('papel')
          .eq('ativo', true),

        // Novos no último mês
        supabase
          .from('usuarios')
          .select('id', { count: 'exact' })
          .gte('data_criacao', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString())
      ])

      const por_papel: Record<Role, number> = {
        admin: 0,
        comprador: 0,
        aprovador: 0,
        solicitante: 0,
      }

      if (papeisResult.data) {
        papeisResult.data.forEach(user => {
          por_papel[user.papel as Role] = (por_papel[user.papel as Role] || 0) + 1
        })
      }

      return {
        total: totalResult.count || 0,
        ativos: ativosResult.count || 0,
        por_papel,
        novos_ultimo_mes: novosResult.count || 0,
      }
    } catch (error) {
      console.error('Erro ao obter estatísticas:', error)
      return {
        total: 0,
        ativos: 0,
        por_papel: { admin: 0, comprador: 0, aprovador: 0, solicitante: 0 },
        novos_ultimo_mes: 0,
      }
    }
  }
}