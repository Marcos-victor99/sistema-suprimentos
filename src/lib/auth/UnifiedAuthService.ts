import { DemoAuthService } from '@/lib/auth/DemoAuthService'
import { HttpAuthService } from '@/lib/auth/HttpAuthService'
import { serviceManager, type ServiceStatus } from '@/lib/services/ServiceManager'
import type { 
  Usuario, 
  Role, 
  Permission,
  CreateUserData,
  UpdateProfileData,
  AuthResult,
  AuthError,
  DatabaseError,
  SessionError,
  AuthSession,
  AuthStateListener,
  AuthServiceInterface
} from '@/lib/auth/types'

/**
 * UnifiedAuthService - Serviço de Autenticação Unificado
 * Detecta se API está disponível e usa HttpAuthService, senão fallback para DemoAuthService
 */

// Configurações do UnifiedAuthService
const UNIFIED_AUTH_CONFIG = {
  autoSwitchServices: true,
  syncWithServiceManager: true,
  debugMode: import.meta.env.DEV
}

export class UnifiedAuthService {
  private static instance: UnifiedAuthService | null = null
  private authService: DemoAuthService | typeof HttpAuthService
  
  // Estado interno
  private currentUser: Usuario | null = null
  private currentSession: AuthSession | null = null
  private listeners: AuthStateListener[] = []
  private isInitialized: boolean = false
  private isUsingHttpAuth: boolean = false
  private serviceStatusUnsubscribe: (() => void) | null = null
  
  // Padrão Singleton para garantir instância única
  static getInstance(): UnifiedAuthService {
    if (!this.instance) {
      this.instance = new UnifiedAuthService()
    }
    return this.instance
  }
  
  // Construtor privado para Singleton
  private constructor() {
    this.authService = new DemoAuthService() // Inicialização padrão
    this.setupDebug()
    this.setupServiceManagerIntegration()
  }
  
  // Setup básico de debug
  private setupDebug(): void {
    if (import.meta.env.DEV) {
      // Tornar serviço acessível globalmente para debug
      (window as any).UnifiedAuthService = this
    }
  }
  
  // Integração com ServiceManager
  private setupServiceManagerIntegration(): void {
    if (!UNIFIED_AUTH_CONFIG.syncWithServiceManager) return

    // Escutar mudanças no status do serviço
    this.serviceStatusUnsubscribe = serviceManager.addStatusListener((status: ServiceStatus) => {
      this.handleServiceStatusChange(status)
    })
  }

  // Reagir a mudanças no status do serviço
  private handleServiceStatusChange(status: ServiceStatus): void {
    if (!UNIFIED_AUTH_CONFIG.autoSwitchServices) return

    const shouldUseApi = status.apiAvailable && status.features.auth
    
    if (shouldUseApi !== this.isUsingHttpAuth) {
      console.log(`🔄 UnifiedAuth: Mudando serviço ${this.isUsingHttpAuth ? 'API' : 'Demo'} → ${shouldUseApi ? 'API' : 'Demo'}`)
      
      this.isUsingHttpAuth = shouldUseApi
      this.authService = shouldUseApi ? HttpAuthService : new DemoAuthService()
      
      // Se perdeu API, pode precisar re-autenticar
      if (!shouldUseApi && this.currentUser) {
        console.warn('⚠️ UnifiedAuth: API perdida, usuário pode precisar re-autenticar')
        // Manter usuário logado no modo demo, mas marcar para re-auth quando API voltar
      }
    }
  }

  // Detectar qual serviço usar baseado no ServiceManager
  private async detectAuthService(): Promise<void> {
    console.log('🔍 UnifiedAuth: Detectando serviço via ServiceManager...')
    
    const status = serviceManager.getStatus()
    const shouldUseApi = status.apiAvailable && status.features.auth
    
    if (shouldUseApi) {
      console.log('✅ UnifiedAuth: Usando HttpAuthService (API disponível)')
      this.authService = HttpAuthService
      this.isUsingHttpAuth = true
    } else {
      console.log('🎭 UnifiedAuth: Usando DemoAuthService (API indisponível)')
      this.authService = new DemoAuthService()
      this.isUsingHttpAuth = false
    }
  }

  // Obter expiração do token
  private getTokenExpiration(): number {
    const expiresAt = localStorage.getItem('token_expires_at')
    if (expiresAt) {
      return new Date(expiresAt).getTime()
    }
    return Date.now() + 86400000 // 24 horas como fallback
  }

  // Método estático para verificar se está em modo demo
  static isDemoMode(): boolean {
    const instance = UnifiedAuthService.getInstance()
    return !instance.isUsingHttpAuth
  }

  // Método estático para obter status do serviço
  static getServiceStatus() {
    return serviceManager.getStatus()
  }

  // Método estático para forçar verificação da API
  static async forceApiCheck(): Promise<boolean> {
    return serviceManager.forceHealthCheck()
  }
  
  // Inicializar serviço (verificar se existe token salvo)
  async initialize(): Promise<Usuario | null> {
    if (this.isInitialized) {
      return this.currentUser
    }
    
    console.log('🔄 Inicializando UnifiedAuthService...')
    
    try {
      // 1. Detectar qual serviço usar (API HTTP ou Demo)
      await this.detectAuthService()
      
      // 2. Verificar se existe token salvo no localStorage
      const savedToken = localStorage.getItem('access_token') || localStorage.getItem('auth_token')
      const savedRefreshToken = localStorage.getItem('refresh_token')
      
      if (savedToken) {
        // Verificar usuário atual dependendo do serviço
        if (this.isUsingHttpAuth) {
          const userResult = await HttpAuthService.getCurrentUser()
          
          if (userResult.user) {
            this.currentUser = userResult.user
            this.currentSession = {
              access_token: savedToken,
              refresh_token: savedRefreshToken || '',
              expires_at: this.getTokenExpiration(),
              token_type: 'Bearer'
            }
            
            this.notifyListeners(this.currentUser)
            console.log('✅ Sessão HTTP restaurada automaticamente')
            
            this.isInitialized = true
            return this.currentUser
          }
        } else {
          // Usar DemoAuthService para verificar token
          const tokenData = await (this.authService as DemoAuthService).verifyToken(savedToken)
          
          if (tokenData.success && tokenData.userId) {
            const userData = await (this.authService as DemoAuthService).getUserById(tokenData.userId)
            
            if (userData) {
              this.currentUser = userData
              this.currentSession = {
                access_token: savedToken,
                refresh_token: savedRefreshToken || '',
                expires_at: tokenData.expiresAt || Date.now() + 86400000,
                token_type: 'Bearer'
              }
              
              this.notifyListeners(this.currentUser)
              console.log('✅ Sessão demo restaurada automaticamente')
              
              this.isInitialized = true
              return userData
            }
          }
        }
        
        // Token inválido - limpar localStorage
        this.clearTokens()
      }
      
      this.isInitialized = true
      return null
      
    } catch (error) {
      console.error('❌ Erro na inicialização do auth:', error)
      this.clearTokens()
      this.isInitialized = true
      return null
    }
  }
  
  // Login principal usando serviço detectado (HTTP ou Demo)
  async signIn(email: string, password: string): Promise<AuthResult> {
    console.log(`🔐 UnifiedAuth SignIn (${this.isUsingHttpAuth ? 'HTTP' : 'Demo'}):`, { email })
    
    try {
      let result: AuthResult
      
      if (this.isUsingHttpAuth) {
        // Usar HttpAuthService
        result = await HttpAuthService.signIn(email, password)
      } else {
        // Usar DemoAuthService
        result = await (this.authService as DemoAuthService).signIn(email, password)
      }
      
      if (!result.success || !result.user) {
        return {
          success: false,
          error: result.error || new AuthError('Email ou senha incorretos')
        }
      }

      // Salvar tokens no localStorage (diferentes keys para HTTP vs Demo)
      if (this.isUsingHttpAuth) {
        if (result.tokens?.access_token) {
          localStorage.setItem('access_token', result.tokens.access_token)
        }
        if (result.tokens?.refresh_token) {
          localStorage.setItem('refresh_token', result.tokens.refresh_token)
        }
        if (result.tokens?.expires_in) {
          const expiresAt = new Date(Date.now() + result.tokens.expires_in * 1000)
          localStorage.setItem('token_expires_at', expiresAt.toISOString())
        }
      } else {
        if (result.tokens?.access_token) {
          localStorage.setItem('auth_token', result.tokens.access_token)
        }
        if (result.tokens?.refresh_token) {
          localStorage.setItem('refresh_token', result.tokens.refresh_token)
        }
      }

      // Criar sessão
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
  
  // Logout usando serviço detectado
  async signOut(): Promise<void> {
    console.log(`🚪 UnifiedAuth SignOut (${this.isUsingHttpAuth ? 'HTTP' : 'Demo'})`)
    
    try {
      if (this.isUsingHttpAuth) {
        // Usar HttpAuthService
        await HttpAuthService.signOut()
      } else {
        // DemoAuthService não tem logout específico, só limpar local
        console.log('🎭 DemoAuthService - logout local apenas')
      }

      // Limpar tokens do localStorage
      this.clearTokens()

      // Reset do estado
      this.clearAuthState()

      console.log('✅ Logout realizado com sucesso')
      
    } catch (error) {
      console.error('❌ Erro no logout:', error)
      // Mesmo com erro, limpar dados locais
      this.clearTokens()
      this.clearAuthState()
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
      let result: AuthResult
    
    if (this.isUsingHttpAuth) {
      result = await HttpAuthService.createUser(credentials)
    } else {
      result = await (this.authService as DemoAuthService).createUser(credentials)
    }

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
    
    let result: AuthResult
    
    if (this.isUsingHttpAuth) {
      result = await HttpAuthService.updatePassword(this.currentUser.id, newPassword)
    } else {
      result = await (this.authService as DemoAuthService).updatePassword(this.currentUser.id, newPassword)
    }
    
    if (!result.success) {
      throw new AuthError('Erro ao atualizar senha')
    }

    console.log('✅ Senha MySQL atualizada com sucesso')
  }
  
  // Renovar sessão
  async refreshSession(): Promise<AuthSession | null> {
    const refreshToken = localStorage.getItem('refresh_token')
    if (!refreshToken) {
      throw new SessionError('Refresh token não encontrado')
    }

    console.log('🔄 Refresh Session MySQL')
    
    let result: AuthResult
    
    if (this.isUsingHttpAuth) {
      // HttpAuthService.refreshToken retorna { success: boolean; error?: string }
      const refreshResult = await HttpAuthService.refreshToken()
      if (refreshResult.success) {
        // Buscar tokens atualizados do localStorage
        const accessToken = localStorage.getItem('access_token')
        const newRefreshToken = localStorage.getItem('refresh_token')
        const expiresAt = localStorage.getItem('token_expires_at')
        
        result = {
          success: true,
          tokens: {
            access_token: accessToken || '',
            refresh_token: newRefreshToken || refreshToken,
            expires_in: 3600, // 1 hora default
            expires_at: expiresAt ? new Date(expiresAt).getTime() : Date.now() + 3600000,
            token_type: 'Bearer'
          }
        }
      } else {
        result = {
          success: false,
          error: refreshResult.error || 'Erro no refresh token'
        }
      }
    } else {
      result = await (this.authService as DemoAuthService).refreshToken(refreshToken)
    }
    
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

    let result: AuthResult
    
    if (this.isUsingHttpAuth) {
      result = await HttpAuthService.updateUser(this.currentUser.id, data)
    } else {
      result = await (this.authService as DemoAuthService).updateUser(this.currentUser.id, data)
    }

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
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('token_expires_at')
    localStorage.removeItem('user_data')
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
  
  getCurrentSession(): AuthSession | null {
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
      mode: this.isUsingHttpAuth ? 'api' : 'demo',
      isInitialized: this.isInitialized,
      currentUser: this.currentUser ? {
        id: this.currentUser.id,
        email: this.currentUser.email,
        papel: this.currentUser.papel
      } : null,
      hasSession: !!this.currentSession,
      listenersCount: this.listeners.length,
      environment: import.meta.env.MODE,
      serviceStatus: serviceManager.getStatus(),
      config: UNIFIED_AUTH_CONFIG
    }
  }

  // Limpar recursos
  destroy(): void {
    if (this.serviceStatusUnsubscribe) {
      this.serviceStatusUnsubscribe()
      this.serviceStatusUnsubscribe = null
    }
    
    this.listeners = []
    this.currentUser = null
    this.currentSession = null
    this.isInitialized = false
    
    console.log('🗑️ UnifiedAuthService: Recursos limpos')
  }
}

// Export da instância singleton como default
export default UnifiedAuthService.getInstance()