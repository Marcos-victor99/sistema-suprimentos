/**
 * HttpAuthService - Serviço de autenticação via API HTTP
 * Substitui o DemoAuthService por chamadas reais à API
 */

import { 
  LoginCredentials, 
  Usuario, 
  User,
  AuthTokens, 
  AuthResult, 
  ApiResponse,
  LoginResponse,
  ProfileResponse,
  PermissionsResponse,
  Permission,
  Role,
  UpdateProfileData,
  AuthServiceInterface,
  HttpAuthConfig
} from './types'
import { apiClient } from '@/lib/api/ApiClient'
import { API_ENDPOINTS, API_CONFIG } from '@/config/api.config'

// Endpoints específicos para autenticação
const AUTH_ENDPOINTS = API_ENDPOINTS.AUTH

export class HttpAuthService implements Partial<AuthServiceInterface> {
  /**
   * Fazer login via API
   */
  static async login(credentials: LoginCredentials): Promise<AuthResult> {
    try {
      console.log('[HttpAuthService] Iniciando login via API:', { 
        email: credentials.email,
        remember: credentials.remember 
      })

      const response = await apiClient.post<LoginResponse>(AUTH_ENDPOINTS.LOGIN, {
        email: credentials.email,
        password: credentials.password,
        remember: credentials.remember || false
      })

      if (!response.success || !response.data) {
        throw new Error(response.error || 'Falha no login')
      }

      const { user, tokens } = response.data

      // Armazenar tokens
      localStorage.setItem('access_token', tokens.access_token)
      localStorage.setItem('refresh_token', tokens.refresh_token)
      localStorage.setItem('token_expires_at', new Date(Date.now() + tokens.expires_in * 1000).toISOString())

      // Armazenar dados do usuário
      localStorage.setItem('user_data', JSON.stringify(user))

      console.log('[HttpAuthService] Login realizado com sucesso:', {
        userId: user.id,
        email: user.email,
        role: user.papel
      })

      return {
        success: true,
        user,
        tokens
      }
    } catch (error) {
      console.error('[HttpAuthService] Erro no login:', error)
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro desconhecido no login'
      }
    }
  }

  /**
   * Fazer logout via API
   */
  static async logout(): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('[HttpAuthService] Iniciando logout via API')

      // Tentar fazer logout na API (mesmo se falhar, limpar dados locais)
      try {
        await apiClient.post(AUTH_ENDPOINTS.LOGOUT, {})
      } catch (apiError) {
        console.warn('[HttpAuthService] Erro no logout da API (continuando):', apiError)
      }

      // Limpar dados locais
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      localStorage.removeItem('token_expires_at')
      localStorage.removeItem('user_data')

      console.log('[HttpAuthService] Logout realizado com sucesso')

      return { success: true }
    } catch (error) {
      console.error('[HttpAuthService] Erro no logout:', error)
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro desconhecido no logout'
      }
    }
  }

  /**
   * Obter usuário atual via API
   */
  static async getCurrentUser(): Promise<{ user: Usuario | null; error?: string }> {
    try {
      // Verificar se há token
      const token = localStorage.getItem('access_token')
      if (!token) {
        return { user: null }
      }

      // Verificar se token está expirado
      const expiresAt = localStorage.getItem('token_expires_at')
      if (expiresAt && new Date(expiresAt) <= new Date()) {
        console.log('[HttpAuthService] Token expirado, tentando refresh')
        const refreshed = await this.refreshToken()
        if (!refreshed.success) {
          return { user: null }
        }
      }

      console.log('[HttpAuthService] Buscando usuário atual via API')

      const response = await apiClient.get<ProfileResponse>(AUTH_ENDPOINTS.PROFILE)

      if (!response.success || !response.data) {
        throw new Error(response.error || 'Falha ao buscar usuário')
      }

      const user = response.data

      // Atualizar dados do usuário no localStorage
      localStorage.setItem('user_data', JSON.stringify(user))

      console.log('[HttpAuthService] Usuário atual obtido com sucesso:', {
        userId: user.id,
        email: user.email,
        role: user.papel
      })

      return { user }
    } catch (error) {
      console.error('[HttpAuthService] Erro ao buscar usuário atual:', error)
      
      // Se erro de autenticação, limpar dados
      if (error.message.includes('401') || error.message.includes('token')) {
        this.clearAuthData()
      }

      return {
        user: null,
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      }
    }
  }

  /**
   * Refresh token via API
   */
  static async refreshToken(): Promise<{ success: boolean; error?: string }> {
    try {
      const refreshToken = localStorage.getItem('refresh_token')
      if (!refreshToken) {
        throw new Error('Refresh token não encontrado')
      }

      console.log('[HttpAuthService] Fazendo refresh do token via API')

      const response = await apiClient.post<{ tokens: AuthTokens }>(AUTH_ENDPOINTS.REFRESH, {
        refresh_token: refreshToken
      })

      if (!response.success || !response.data) {
        throw new Error(response.error || 'Falha no refresh token')
      }

      const { tokens } = response.data

      // Atualizar tokens
      localStorage.setItem('access_token', tokens.access_token)
      localStorage.setItem('refresh_token', tokens.refresh_token)
      localStorage.setItem('token_expires_at', new Date(Date.now() + tokens.expires_in * 1000).toISOString())

      console.log('[HttpAuthService] Token refreshed com sucesso')

      return { success: true }
    } catch (error) {
      console.error('[HttpAuthService] Erro no refresh token:', error)
      
      // Se refresh falhou, limpar tudo
      this.clearAuthData()

      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro no refresh token'
      }
    }
  }

  /**
   * Obter permissões do usuário via API
   */
  static async getUserPermissions(): Promise<{ permissions: string[]; role: string }> {
    try {
      console.log('[HttpAuthService] Buscando permissões via API')

      const response = await apiClient.get<PermissionsResponse>(AUTH_ENDPOINTS.PERMISSIONS)

      if (!response.success || !response.data) {
        throw new Error(response.error || 'Falha ao buscar permissões')
      }

      const { permissions, role } = response.data

      console.log('[HttpAuthService] Permissões obtidas:', { permissions, role })

      return { permissions, role }
    } catch (error) {
      console.error('[HttpAuthService] Erro ao buscar permissões:', error)
      
      // Fallback para dados locais se disponível
      const userData = localStorage.getItem('user_data')
      if (userData) {
        const user = JSON.parse(userData) as Usuario
        return {
          permissions: this.getDefaultPermissions(user.papel),
          role: user.papel
        }
      }

      return { permissions: [], role: 'guest' }
    }
  }

  /**
   * Atualizar perfil via API
   */
  static async updateProfile(updates: UpdateProfileData): Promise<{ success: boolean; user?: Usuario; error?: string }> {
    try {
      console.log('[HttpAuthService] Atualizando perfil via API:', updates)

      const response = await apiClient.put<ProfileResponse>(AUTH_ENDPOINTS.UPDATE_PROFILE, updates)

      if (!response.success || !response.data) {
        throw new Error(response.error || 'Falha ao atualizar perfil')
      }

      const user = response.data

      // Atualizar dados locais
      localStorage.setItem('user_data', JSON.stringify(user))

      console.log('[HttpAuthService] Perfil atualizado com sucesso')

      return { success: true, user }
    } catch (error) {
      console.error('[HttpAuthService] Erro ao atualizar perfil:', error)
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao atualizar perfil'
      }
    }
  }

  /**
   * Alterar senha via API
   */
  static async changePassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('[HttpAuthService] Alterando senha via API')

      const response = await apiClient.put(AUTH_ENDPOINTS.CHANGE_PASSWORD, {
        currentPassword,
        newPassword,
        confirmPassword: newPassword
      })

      if (!response.success) {
        throw new Error(response.error || 'Falha ao alterar senha')
      }

      console.log('[HttpAuthService] Senha alterada com sucesso')

      return { success: true }
    } catch (error) {
      console.error('[HttpAuthService] Erro ao alterar senha:', error)
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao alterar senha'
      }
    }
  }

  /**
   * Verificar se usuário está logado
   */
  static isAuthenticated(): boolean {
    const token = localStorage.getItem('access_token')
    const expiresAt = localStorage.getItem('token_expires_at')
    
    if (!token || !expiresAt) {
      return false
    }

    // Verificar se token não está expirado
    return new Date(expiresAt) > new Date()
  }

  /**
   * Obter token de acesso
   */
  static getAccessToken(): string | null {
    return localStorage.getItem('access_token')
  }

  /**
   * Limpar dados de autenticação
   */
  static clearAuthData(): void {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('token_expires_at')
    localStorage.removeItem('user_data')
  }

  /**
   * Obter permissões padrão por papel
   */
  private static getDefaultPermissions(papel: Role): Permission[] {
    const defaultPermissions: Record<Role, Permission[]> = {
      admin: ['*'],
      comprador: [
        'solicitation:read',
        'solicitation:create',
        'solicitation:update',
        'order:create',
        'order:read',
        'order:update',
        'supplier:manage',
        'reports:read'
      ],
      aprovador: [
        'solicitation:read',
        'approval:read',
        'approval:approve',
        'approval:reject',
        'reports:read'
      ],
      solicitante: [
        'solicitation:create',
        'solicitation:read:own',
        'solicitation:update:own'
      ]
    }

    return defaultPermissions[papel] || []
  }

  /**
   * Obter configurações da API
   */
  static getApiConfig() {
    return apiClient.getConfig()
  }

  /**
   * Verificar saúde da API
   */
  static async checkApiHealth(): Promise<boolean> {
    return apiClient.healthCheck()
  }

  // ===== MÉTODOS PARA COMPATIBILIDADE COM AuthServiceInterface =====

  /**
   * Implementação do signIn para compatibilidade
   */
  static async signIn(email: string, password: string): Promise<AuthResult> {
    return this.login({ email, password })
  }

  /**
   * Implementação do signOut para compatibilidade
   */
  static async signOut(): Promise<void> {
    await this.logout()
  }

  /**
   * Verificar token (para compatibilidade com DemoAuthService)
   */
  static async verifyToken(token: string): Promise<{ success: boolean; userId?: string; expiresAt?: number; error?: string }> {
    try {
      // Verificar se token existe no localStorage
      const storedToken = localStorage.getItem('access_token')
      if (storedToken !== token) {
        return { success: false, error: 'Token inválido' }
      }

      // Verificar expiração
      const expiresAt = localStorage.getItem('token_expires_at')
      if (!expiresAt || new Date(expiresAt) <= new Date()) {
        return { success: false, error: 'Token expirado' }
      }

      // Tentar buscar usuário atual para validar token
      const userResult = await this.getCurrentUser()
      if (!userResult.user) {
        return { success: false, error: 'Token inválido' }
      }

      return {
        success: true,
        userId: userResult.user.id,
        expiresAt: new Date(expiresAt).getTime()
      }
    } catch (error) {
      console.error('[HttpAuthService] Erro na verificação de token:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro na verificação'
      }
    }
  }

  /**
   * Buscar usuário por ID (para compatibilidade)
   */
  static async getUserById(id: string): Promise<Usuario | null> {
    try {
      const currentUser = await this.getCurrentUser()
      
      // Se o ID bate com o usuário atual, retornar
      if (currentUser.user && currentUser.user.id === id) {
        return currentUser.user
      }

      // Caso contrário, retornar null (API não tem endpoint para buscar usuário por ID)
      return null
    } catch (error) {
      console.error('[HttpAuthService] Erro ao buscar usuário por ID:', error)
      return null
    }
  }

  /**
   * Criar usuário (admin only)
   */
  static async createUser(data: {
    email: string
    password: string
    nome_completo: string
    telefone?: string
    departamento?: string
    centro_custo_id: string
    papel?: Role
  }): Promise<AuthResult> {
    try {
      console.log('[HttpAuthService] Criando usuário via API:', { email: data.email })

      const response = await apiClient.post<{ user: Usuario }>(AUTH_ENDPOINTS.REGISTER, data)

      if (!response.success || !response.data) {
        throw new Error(response.error || 'Falha ao criar usuário')
      }

      const user = response.data.user

      console.log('[HttpAuthService] Usuário criado com sucesso:', {
        userId: user.id,
        email: user.email,
        role: user.papel
      })

      return {
        success: true,
        user,
        message: 'Usuário criado com sucesso'
      }
    } catch (error) {
      console.error('[HttpAuthService] Erro ao criar usuário:', error)
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao criar usuário'
      }
    }
  }

  /**
   * Atualizar usuário por ID
   */
  static async updateUser(id: string, data: UpdateProfileData): Promise<AuthResult> {
    try {
      // Por enquanto, só permite atualizar o próprio perfil
      const currentUser = await this.getCurrentUser()
      
      if (!currentUser.user || currentUser.user.id !== id) {
        throw new Error('Não é possível atualizar perfil de outro usuário')
      }

      const result = await this.updateProfile(data)
      
      if (!result.success || !result.user) {
        throw new Error(result.error || 'Falha na atualização')
      }

      return {
        success: true,
        user: result.user,
        message: 'Perfil atualizado com sucesso'
      }
    } catch (error) {
      console.error('[HttpAuthService] Erro ao atualizar usuário:', error)
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro na atualização'
      }
    }
  }

  /**
   * Atualizar senha do usuário
   */
  static async updatePassword(id: string, newPassword: string): Promise<AuthResult> {
    try {
      // Por segurança, sempre exigir senha atual
      throw new Error('Para alterar senha, use changePassword com senha atual')
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao alterar senha'
      }
    }
  }
}

export default HttpAuthService