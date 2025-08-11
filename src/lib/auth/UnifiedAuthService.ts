import { MySQLAuthService } from '@/lib/database/MySQLAuthService'
import type { 
  Usuario, 
  Role, 
  Permission,
  CreateUserData,
  UpdateProfileData,
  AuthResult,
  AuthError,
  DatabaseError,
  SessionError
} from '@/features/auth/types'

/**
 * UnifiedAuthService - Versão MySQL Only
 * Servico simplificado que usa exclusivamente MySQL via MySQLAuthService
 */

// Interface para sessão MySQL simplificada
interface MySQLSession {
  access_token: string
  refresh_token: string
  expires_at: number
  token_type: 'Bearer'
}

// Tipo para listeners de mudança de estado
type AuthStateListener = (user: Usuario | null) => void

export class UnifiedAuthService {
  private static instance: UnifiedAuthService | null = null
  private readonly authService: MySQLAuthService
  
  // Estado interno
  private currentUser: Usuario | null = null
  private currentSession: MySQLSession | null = null
  private listeners: AuthStateListener[] = []
  private isInitialized: boolean = false
  
  // Padrão Singleton para garantir instância única
  static getInstance(): UnifiedAuthService {
    if (!this.instance) {
      this.instance = new UnifiedAuthService()
    }
    return this.instance
  }
  
  // Construtor privado para Singleton
  private constructor() {
    this.authService = new MySQLAuthService()
    this.setupDebug()
  }
  
  // Setup básico de debug
  private setupDebug(): void {
    if (import.meta.env.DEV) {
      // Tornar serviço acessível globalmente para debug
      (window as any).UnifiedAuthService = this
    }
  }
  
  // Método estático para verificar se está em modo demo (sempre false agora)
  static isDemoMode(): boolean {
    return false
  }
  
  // Inicializar serviço (verificar se existe token salvo)
  async initialize(): Promise<Usuario | null> {
    if (this.isInitialized) {
      return this.currentUser
    }
    
    console.log('🔄 Inicializando UnifiedAuthService MySQL...')
    
    try {
      // Verificar se existe token salvo no localStorage
      const savedToken = localStorage.getItem('auth_token')
      const savedRefreshToken = localStorage.getItem('refresh_token')
      
      if (savedToken) {
        // Verificar se o token ainda é válido
        const tokenData = await this.authService.verifyToken(savedToken)
        
        if (tokenData.success && tokenData.userId) {
          const userData = await this.authService.getUserById(tokenData.userId)
          
          if (userData) {
            this.currentSession = {
              access_token: savedToken,
              refresh_token: savedRefreshToken || '',
              expires_at: tokenData.expiresAt || Date.now() + 86400000,
              token_type: 'Bearer'
            }
            
            this.setAuthState(userData)
            console.log('✅ Sessão MySQL restaurada automaticamente')
            
            this.isInitialized = true
            return userData
          }
        } else {
          // Token inválido - limpar localStorage
          this.clearTokens()
        }
      }
      
      this.isInitialized = true
      return null
      
    } catch (error) {
      console.error('❌ Erro na inicialização do auth MySQL:', error)
      this.clearTokens()
      this.isInitialized = true
      return null
    }
  }
  
  // Login principal usando MySQL
  async signIn(email: string, password: string): Promise<AuthResult> {
    console.log('🔐 UnifiedAuth MySQL SignIn:', { email })
    
    try {
      // Fazer login usando MySQLAuthService
      const result = await this.authService.signIn(email, password)
      
      if (!result.success || !result.user) {
        return {
          success: false,
          error: result.error || new AuthError('Email ou senha incorretos')
        }
      }

      // Salvar tokens no localStorage
      if (result.tokens?.access_token) {
        localStorage.setItem('auth_token', result.tokens.access_token)
      }
      if (result.tokens?.refresh_token) {
        localStorage.setItem('refresh_token', result.tokens.refresh_token)
      }

      // Criar sessão MySQL
      this.currentSession = {
        access_token: result.tokens?.access_token || '',
        refresh_token: result.tokens?.refresh_token || '',
        expires_at: result.tokens?.expires_at || Date.now() + 86400000,
        token_type: 'Bearer'
      }

      // Atualizar estado local
      this.setAuthState(result.user)

      console.log('✅ Login MySQL realizado com sucesso')
      return {
        success: true,
        user: result.user,
        session: this.currentSession as any,
        message: 'Login realizado com sucesso'
      }

    } catch (error) {
      const authError = error instanceof Error ? 
        new AuthError(error.message) : 
        new AuthError('Erro inesperado no login')
      
      console.error('❌ Erro no login MySQL:', error)
      return { success: false, error: authError }
    }
  }
  
  // Logout - MySQL
  async signOut(): Promise<void> {
    console.log('🚪 UnifiedAuth MySQL SignOut')
    
    try {
      // Limpar tokens do localStorage
      this.clearTokens()

      // Reset do estado
      this.clearAuthState()

      console.log('✅ Logout MySQL realizado com sucesso')
      
    } catch (error) {
      console.error('❌ Erro no logout MySQL:', error)
      throw new AuthError('Erro ao fazer logout')
    }
  }
  
  // Criar novo usuário
  async signUp(credentials: {
    email: string
    password: string
    nome_completo: string
    telefone?: string
    departamento?: string
    centro_custo_id: string
    papel?: Role
  }): Promise<AuthResult> {
    console.log('📝 UnifiedAuth MySQL SignUp:', { email: credentials.email })
    
    try {
      const result = await this.authService.createUser(credentials)

      if (!result.success || !result.user) {
        return {
          success: false,
          error: result.error || new AuthError('Erro ao criar usuário')
        }
      }

      return {
        success: true,
        user: result.user,
        session: null, // Usuário precisa fazer login após criação
        message: 'Conta criada com sucesso. Faça login para continuar.'
      }

    } catch (error) {
      const authError = error instanceof Error ? 
        new AuthError(error.message) : 
        new AuthError('Erro inesperado no cadastro')
      
      return { success: false, error: authError }
    }
  }
  
  // Atualizar senha
  async updatePassword(newPassword: string): Promise<void> {
    if (!this.currentUser) {
      throw new SessionError('Usuário não autenticado')
    }

    console.log('🔑 Update Password MySQL:', { userId: this.currentUser.id })
    
    const result = await this.authService.updatePassword(this.currentUser.id, newPassword)
    
    if (!result.success) {
      throw new AuthError('Erro ao atualizar senha')
    }

    console.log('✅ Senha MySQL atualizada com sucesso')
  }
  
  // Renovar sessão
  async refreshSession(): Promise<MySQLSession | null> {
    const refreshToken = localStorage.getItem('refresh_token')
    if (!refreshToken) {
      throw new SessionError('Refresh token não encontrado')
    }

    console.log('🔄 Refresh Session MySQL')
    
    const result = await this.authService.refreshToken(refreshToken)
    
    if (!result.success || !result.tokens) {
      throw new SessionError('Erro ao renovar sessão')
    }

    // Atualizar tokens no localStorage
    localStorage.setItem('auth_token', result.tokens.access_token)
    if (result.tokens.refresh_token) {
      localStorage.setItem('refresh_token', result.tokens.refresh_token)
    }

    // Atualizar sessão no estado
    this.currentSession = {
      access_token: result.tokens.access_token,
      refresh_token: result.tokens.refresh_token || refreshToken,
      expires_at: result.tokens.expires_at || Date.now() + 86400000,
      token_type: 'Bearer'
    }
    
    console.log('✅ Sessão MySQL renovada com sucesso')
    return this.currentSession
  }
  
  // Atualizar perfil do usuário
  async updateProfile(data: {
    nome_completo?: string
    telefone?: string
    departamento?: string
  }): Promise<Usuario> {
    if (!this.currentUser) {
      throw new SessionError('Usuário não autenticado')
    }

    console.log('👤 Update Profile MySQL:', { userId: this.currentUser.id })

    const result = await this.authService.updateUser(this.currentUser.id, data)

    if (!result.success || !result.user) {
      throw new DatabaseError('Erro ao atualizar perfil')
    }

    this.setAuthState(result.user)
    console.log('✅ Perfil MySQL atualizado com sucesso')
    
    return result.user
  }
  
  // Gerenciar estado de autenticação
  private setAuthState(user: Usuario): void {
    this.currentUser = user
    this.notifyListeners(user)
  }
  
  private clearAuthState(): void {
    this.currentUser = null
    this.currentSession = null
    this.notifyListeners(null)
  }
  
  private clearTokens(): void {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('refresh_token')
  }
  
  // Sistema de listeners
  addListener(callback: AuthStateListener): () => void {
    this.listeners.push(callback)
    
    // Retorna função para remover o listener
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback)
    }
  }
  
  private notifyListeners(user: Usuario | null): void {
    this.listeners.forEach(listener => {
      try {
        listener(user)
      } catch (error) {
        console.error('❌ Erro em auth listener:', error)
      }
    })
  }
  
  // Getters para estado atual
  getCurrentUser(): Usuario | null {
    return this.currentUser
  }
  
  getCurrentSession(): MySQLSession | null {
    return this.currentSession
  }
  
  isAuthenticated(): boolean {
    return this.currentUser !== null
  }
  
  isInitialized(): boolean {
    return this.isInitialized
  }
  
  // Utilitários de debug
  getDebugInfo() {
    return {
      mode: 'mysql',
      isInitialized: this.isInitialized,
      currentUser: this.currentUser ? {
        id: this.currentUser.id,
        email: this.currentUser.email,
        papel: this.currentUser.papel
      } : null,
      hasSession: !!this.currentSession,
      listenersCount: this.listeners.length,
      environment: import.meta.env.MODE
    }
  }
}

// Export da instância singleton como default
export default UnifiedAuthService.getInstance()