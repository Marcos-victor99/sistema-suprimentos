import { supabase } from '@/shared/lib/supabase'
import AuthConfigManager from './AuthConfig'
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
} from '@/features/auth/types'
import type { Session, User as SupabaseUser } from '@supabase/supabase-js'

/**
 * UnifiedAuthService - Serviço unificado de autenticação
 * Consolida funcionalidades de ambos AuthServices anteriores
 * Elimina duplicações e inconsistências
 */

// Dados de demonstração para modo demo
const DEMO_USERS = [
  {
    id: 'demo-admin-123',
    email: 'admin@empresa.com',
    nome_completo: 'Administrador Sistema',
    telefone: '(11) 99999-0000',
    departamento: 'Administração',
    centro_custo_id: 'centro-adm-123',
    papel: 'admin' as const,
    ativo: true,
    data_criacao: new Date().toISOString(),
    data_atualizacao: new Date().toISOString(),
    password: 'admin123'
  },
  {
    id: 'demo-comprador-123',
    email: 'comprador@empresa.com',
    nome_completo: 'Carlos Comprador Silva',
    telefone: '(11) 98765-4321',
    departamento: 'Compras',
    centro_custo_id: 'centro-compras-123',
    papel: 'comprador' as const,
    ativo: true,
    data_criacao: new Date().toISOString(),
    data_atualizacao: new Date().toISOString(),
    password: 'comprador123'
  },
  {
    id: 'demo-aprovador-123',
    email: 'aprovador@empresa.com',
    nome_completo: 'Ana Aprovadora Santos',
    telefone: '(11) 91234-5678',
    departamento: 'Administração',
    centro_custo_id: 'centro-adm-123',
    papel: 'aprovador' as const,
    ativo: true,
    data_criacao: new Date().toISOString(),
    data_atualizacao: new Date().toISOString(),
    password: 'aprovador123'
  },
  {
    id: 'demo-solicitante-123',
    email: 'solicitante@empresa.com',
    nome_completo: 'João Solicitante Costa',
    telefone: '(11) 95678-1234',
    departamento: 'Tecnologia da Informação',
    centro_custo_id: 'centro-ti-123',
    papel: 'solicitante' as const,
    ativo: true,
    data_criacao: new Date().toISOString(),
    data_atualizacao: new Date().toISOString(),
    password: 'solicitante123'
  }
] as const

// Interface para sessão demo
interface DemoSession {
  user: {
    id: string
    email: string
  }
  access_token: string
  expires_at: number
}

// Interface para cache de autenticação
interface AuthCache {
  user: Usuario | null
  session: Session | DemoSession | null
  timestamp: number
  expiresAt: number
}

// Tipo para listeners de mudança de estado
type AuthStateListener = (user: Usuario | null, session: Session | DemoSession | null) => void

export class UnifiedAuthService {
  private static instance: UnifiedAuthService | null = null
  private readonly configManager: typeof AuthConfigManager
  
  // Estado interno
  private currentUser: Usuario | null = null
  private currentSession: Session | DemoSession | null = null
  private listeners: AuthStateListener[] = []
  private cache: Map<string, AuthCache> = new Map()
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
    this.configManager = AuthConfigManager
    this.setupDebug()
  }
  
  // Setup do sistema de debug
  private setupDebug(): void {
    if (!this.configManager || typeof this.configManager.getConfig !== 'function') {
      console.warn('setupDebug: configManager não inicializado corretamente')
      return
    }
    
    try {
      const config = this.configManager.getConfig()
      
      if (!config.debug.enabled) return
      
      // Tornar serviço acessível globalmente para debug se configurado
      if (config.debug.exposeGlobally && typeof window !== 'undefined') {
        (window as any).UnifiedAuthService = this
        (window as any).AuthConfig = this.configManager
      }
    } catch (error) {
      console.error('Erro no setupDebug:', error)
    }
  }
  
  // Verificar se está em modo demo
  static isDemoMode(): boolean {
    return AuthConfigManager.isDemoEnabled()
  }
  
  // Obter configuração atual
  static getConfig() {
    return AuthConfigManager.getConfig()
  }
  
  // Obter credenciais demo disponíveis
  static getDemoCredentials() {
    return DEMO_USERS.map(user => ({
      email: user.email,
      password: user.password,
      papel: user.papel,
      nome: user.nome_completo
    }))
  }
  
  // Inicializar serviço (verificar sessão existente)
  async initialize(): Promise<Usuario | null> {
    if (this.isInitialized) {
      return this.currentUser
    }
    
    const mode = this.configManager.getMode()
    this.log('🔄 Inicializando UnifiedAuthService...', { mode })
    
    try {
      let user: Usuario | null = null
      
      // Usar configuração controlada para determinar método de inicialização
      const primaryMethod = this.configManager.getPrimaryLoginMethod()
      
      if (primaryMethod === 'demo') {
        user = await this.initializeDemo()
      } else if (primaryMethod === 'supabase') {
        user = await this.initializeSupabase()
      } else {
        this.log('⚠️ Nenhum método de inicialização disponível')
      }
      
      this.isInitialized = true
      return user
      
    } catch (error) {
      this.logError('❌ Erro na inicialização:', error)
      
      // Tentar método secundário apenas se configurado para fallback
      const secondaryMethod = this.configManager.getSecondaryLoginMethod()
      
      if (secondaryMethod && this.configManager.shouldAllowFallback()) {
        this.log(`🔄 Tentando fallback para ${secondaryMethod}...`)
        try {
          let user: Usuario | null = null
          
          if (secondaryMethod === 'demo') {
            user = await this.initializeDemo()
          } else if (secondaryMethod === 'supabase') {
            user = await this.initializeSupabase()
          }
          
          this.isInitialized = true
          return user
        } catch (fallbackError) {
          this.logError(`❌ Fallback ${secondaryMethod} também falhou:`, fallbackError)
        }
      }
      
      this.isInitialized = true
      return null
    }
  }
  
  // Inicializar modo demo
  private async initializeDemo(): Promise<Usuario | null> {
    try {
      const savedSession = localStorage.getItem('unified_auth_demo_session')
      const savedUser = localStorage.getItem('unified_auth_demo_user')

      if (!savedSession || !savedUser) {
        return null
      }

      const session: DemoSession = JSON.parse(savedSession)
      const user: Usuario = JSON.parse(savedUser)

      // Verificar se a sessão não expirou
      if (Date.now() > session.expires_at) {
        localStorage.removeItem('unified_auth_demo_session')
        localStorage.removeItem('unified_auth_demo_user')
        return null
      }

      this.setAuthState(user, session)
      this.log('✅ Sessão demo restaurada', { userId: user.id })
      
      return user
    } catch (error) {
      this.logError('❌ Erro ao inicializar demo:', error)
      return null
    }
  }
  
  // Inicializar modo Supabase
  private async initializeSupabase(): Promise<Usuario | null> {
    try {
      const { data: { session }, error } = await supabase.auth.getSession()
      
      if (error) {
        throw new SessionError('Erro ao obter sessão inicial')
      }
      
      if (!session?.user) {
        return null
      }

      const userData = await this.fetchUserData(session.user.id)
      if (!userData) {
        throw new DatabaseError('Dados do usuário não encontrados')
      }

      this.setAuthState(userData, session)
      this.log('✅ Sessão Supabase restaurada', { userId: userData.id })
      
      return userData
    } catch (error) {
      this.logError('❌ Erro ao inicializar Supabase:', error)
      throw error
    }
  }
  
  // Login principal (modo unificado)
  async signIn(email: string, password: string): Promise<AuthResult> {
    const mode = this.configManager.getMode()
    this.log('🔐 Login iniciado', { email, mode })

    // Verificar se pode tentar login
    if (!this.configManager.canAttemptLogin()) {
      return {
        success: false,
        error: new AuthError('Nenhum método de login disponível')
      }
    }

    try {
      let result: AuthResult
      
      // Determinar método primário de login
      const primaryMethod = this.configManager.getPrimaryLoginMethod()
      
      if (primaryMethod === 'demo') {
        result = await this.demoSignIn(email, password)
      } else if (primaryMethod === 'supabase') {
        result = await this.supabaseSignIn(email, password)
      } else {
        throw new AuthError('Método de login não configurado')
      }
      
      // Se falhar e tivermos fallback, tentar método secundário
      if (!result.success) {
        const secondaryMethod = this.configManager.getSecondaryLoginMethod()
        
        if (secondaryMethod && this.configManager.shouldAllowFallback()) {
          this.log(`🔄 Tentando login via ${secondaryMethod} como fallback...`)
          
          if (secondaryMethod === 'demo') {
            result = await this.demoSignIn(email, password)
          } else if (secondaryMethod === 'supabase') {
            result = await this.supabaseSignIn(email, password)
          }
        }
      }
      
      if (result.success && result.user) {
        this.setAuthState(result.user, result.session || null)
        this.updateCache('current_user', result.user, result.session || null)
      }
      
      return result
      
    } catch (error) {
      const authError = error instanceof AuthError 
        ? error 
        : new AuthError('Erro inesperado no login')
      
      this.logError('❌ Erro no login:', error)
      return { success: false, error: authError }
    }
  }
  
  // Login via Supabase
  private async supabaseSignIn(email: string, password: string): Promise<AuthResult> {
    try {
      const credentials: LoginCredentials = { email, password }
      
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
      const userData = await this.fetchUserData(data.user.id)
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
        : new AuthError('Erro inesperado no login Supabase')

      return { success: false, error: authError }
    }
  }
  
  // Login demo (simulado)
  private async demoSignIn(email: string, password: string): Promise<AuthResult> {
    // Simular delay de rede
    await this.delay(300)

    const demoUser = DEMO_USERS.find(user => 
      user.email === email && user.password === password
    )

    if (!demoUser) {
      throw new AuthError('Email ou senha incorretos (modo demo)')
    }

    // Criar sessão simulada
    const demoSession: DemoSession = {
      user: {
        id: demoUser.id,
        email: demoUser.email
      },
      access_token: `demo_token_${Date.now()}`,
      expires_at: Date.now() + (3600 * 1000) // 1 hora
    }

    // Remover password do objeto usuário
    const { password: _, ...userData } = demoUser

    // Persistir sessão demo
    localStorage.setItem('unified_auth_demo_session', JSON.stringify(demoSession))
    localStorage.setItem('unified_auth_demo_user', JSON.stringify(userData))

    return {
      success: true,
      user: userData as Usuario,
      session: demoSession as any,
      message: 'Login demo realizado com sucesso'
    }
  }
  
  // Logout unificado
  async signOut(): Promise<void> {
    const mode = this.configManager.getMode()
    this.log('🚪 Logout iniciado', { mode })
    
    try {
      if (this.configManager.isDemoEnabled() && mode === 'demo') {
        // Logout demo
        localStorage.removeItem('unified_auth_demo_session')
        localStorage.removeItem('unified_auth_demo_user')
      } else if (this.configManager.isSupabaseEnabled()) {
        // Logout Supabase
        const { error } = await supabase.auth.signOut()
        if (error) {
          throw new AuthError('Erro ao fazer logout', error.message)
        }
      }

      // Limpar estado e cache
      this.clearAuthState()
      this.clearCache()
      
      this.log('✅ Logout realizado com sucesso')
      
    } catch (error) {
      this.logError('❌ Erro no logout:', error)
      throw error
    }
  }
  
  // Buscar dados do usuário no Supabase
  private async fetchUserData(userId: string): Promise<Usuario | null> {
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
      
      this.logError('❌ Erro inesperado ao buscar usuário:', error)
      return null
    }
  }
  
  // Gerenciar estado de autenticação
  private setAuthState(user: Usuario, session: Session | DemoSession | null): void {
    this.currentUser = user
    this.currentSession = session
    this.notifyListeners(user, session)
  }
  
  private clearAuthState(): void {
    this.currentUser = null
    this.currentSession = null
    this.notifyListeners(null, null)
  }
  
  // Sistema de listeners
  addListener(callback: AuthStateListener): () => void {
    this.listeners.push(callback)
    
    // Retorna função para remover o listener
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback)
    }
  }
  
  private notifyListeners(user: Usuario | null, session: Session | DemoSession | null): void {
    this.listeners.forEach(listener => {
      try {
        listener(user, session)
      } catch (error) {
        this.logError('❌ Erro em auth listener:', error)
      }
    })
  }
  
  // Sistema de cache
  private updateCache(key: string, user: Usuario | null, session: Session | DemoSession | null): void {
    const config = this.configManager.getConfig()
    if (!config.cache.enabled) return
    
    const cache: AuthCache = {
      user,
      session,
      timestamp: Date.now(),
      expiresAt: Date.now() + config.cache.timeout
    }
    
    this.cache.set(key, cache)
  }
  
  private getCache(key: string): AuthCache | null {
    const config = this.configManager.getConfig()
    if (!config.cache.enabled) return null
    
    const cache = this.cache.get(key)
    if (!cache || Date.now() > cache.expiresAt) {
      this.cache.delete(key)
      return null
    }
    
    return cache
  }
  
  private clearCache(): void {
    this.cache.clear()
  }
  
  // Getters para estado atual
  getCurrentUser(): Usuario | null {
    return this.currentUser
  }
  
  getCurrentSession(): Session | DemoSession | null {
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
    const config = this.configManager.getConfig()
    
    return {
      mode: config.mode,
      isInitialized: this.isInitialized,
      currentUser: this.currentUser ? {
        id: this.currentUser.id,
        email: this.currentUser.email,
        papel: this.currentUser.papel
      } : null,
      hasSession: !!this.currentSession,
      listenersCount: this.listeners.length,
      cacheSize: this.cache.size,
      environment: import.meta.env.MODE,
      config: config,
      configManager: {
        primaryMethod: this.configManager.getPrimaryLoginMethod(),
        secondaryMethod: this.configManager.getSecondaryLoginMethod(),
        shouldShowCredentials: this.configManager.shouldShowDemoCredentials(),
        canAttemptLogin: this.configManager.canAttemptLogin(),
      }
    }
  }
  
  // Logging interno
  private log(message: string, data?: any): void {
    const config = this.configManager.getConfig()
    if (!config.debug.enabled) return
    
    const logLevel = config.debug.logLevel
    
    if (logLevel === 'minimal' && !message.includes('❌') && !message.includes('✅')) {
      return
    }
    
    console.log(`[UnifiedAuth] ${message}`, data || '')
  }
  
  private logError(message: string, error: any): void {
    const config = this.configManager.getConfig()
    if (!config.debug.enabled) return
    
    console.error(`[UnifiedAuth] ${message}`, error)
  }
  
  // Utilitários
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
  
  // Métodos adicionais (mantendo compatibilidade com AuthService anterior)
  
  async signUp(credentials: SignupCredentials): Promise<AuthResult> {
    if (!this.configManager.isSupabaseEnabled()) {
      return {
        success: false,
        error: new AuthError('Signup não disponível - apenas modo Supabase suportado')
      }
    }
    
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
  
  private async createUserProfile(userId: string, userData: CreateUserData): Promise<Usuario> {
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
      
      this.logError('❌ Erro inesperado ao criar perfil:', error)
      throw new DatabaseError('Erro inesperado ao criar perfil')
    }
  }
  
  async resetPassword(data: ResetPasswordData): Promise<void> {
    if (!this.configManager.isSupabaseEnabled()) {
      throw new AuthError('Reset de senha não disponível - apenas modo Supabase suportado')
    }
    
    const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
      redirectTo: data.redirectTo || `${window.location.origin}/reset-password`,
    })

    if (error) {
      throw new AuthError('Erro ao enviar email de recuperação', error.message)
    }
  }
  
  async updatePassword(data: UpdatePasswordData): Promise<void> {
    if (!this.configManager.isSupabaseEnabled()) {
      throw new AuthError('Atualização de senha não disponível - apenas modo Supabase suportado')
    }
    
    const { error } = await supabase.auth.updateUser({ 
      password: data.newPassword 
    })

    if (error) {
      throw new AuthError('Erro ao atualizar senha', error.message)
    }
  }
  
  async refreshSession(): Promise<Session | null> {
    if (this.configManager.isDemoEnabled() && this.configManager.getMode() === 'demo') {
      // Em modo demo, apenas verificar se a sessão ainda é válida
      const cache = this.getCache('current_user')
      if (cache?.session && 'expires_at' in cache.session) {
        if (Date.now() < cache.session.expires_at) {
          return cache.session as any
        }
      }
      return null
    }
    
    if (!this.configManager.isSupabaseEnabled()) {
      throw new AuthError('Refresh de sessão não disponível - Supabase não configurado')
    }
    
    const { data, error } = await supabase.auth.refreshSession()

    if (error) {
      throw new SessionError('Erro ao renovar sessão')
    }

    return data.session
  }
}

// Export da instância singleton como default
export default UnifiedAuthService.getInstance()