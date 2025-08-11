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

// Imports para segurança
import PasswordService from './PasswordService'
import { authRateLimiter } from './RateLimiter'
import SecureCookieManager from './SecureCookieManager'
import CsrfProtection from '@/lib/security/CsrfProtection'

// Dados de demonstração para modo demo com senhas hashadas
// NOTA: Senhas são geradas automaticamente e exibidas no console em desenvolvimento
let DEMO_USERS: Array<{
  id: string
  email: string
  nome_completo: string
  telefone: string
  departamento: string
  centro_custo_id: string
  papel: Role
  ativo: boolean
  data_criacao: string
  data_atualizacao: string
  passwordHash: string
}> = []

// Inicializar usuários demo de forma assíncrona
let demoUsersInitialized = false

async function initializeDemoUsers() {
  if (demoUsersInitialized) return DEMO_USERS
  
  try {
    const hashes = await PasswordService.generateDemoPasswordHashes()
    
    DEMO_USERS = [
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
        passwordHash: hashes.admin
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
        passwordHash: hashes.comprador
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
        passwordHash: hashes.aprovador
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
        passwordHash: hashes.solicitante
      }
    ]
    
    demoUsersInitialized = true
    return DEMO_USERS
  } catch (error) {
    console.error('Erro ao inicializar usuários demo:', error)
    throw new AuthError('Falha na inicialização do modo demo')
  }
}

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
    // Chamar setupDebug no próximo tick usando arrow function
    setTimeout(() => {
      try {
        this.setupDebug()
      } catch (error) {
        console.warn('[UnifiedAuth] Erro no setupDebug ignorado:', error)
      }
    }, 0)
  }
  
  // Setup do sistema de debug (arrow function para preservar contexto)
  private setupDebug = (): void => {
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
  
  // Obter credenciais demo disponíveis (apenas emails em produção)
  static async getDemoCredentials() {
    await initializeDemoUsers()
    
    if (import.meta.env.PROD) {
      // Em produção, não expor senhas
      return DEMO_USERS.map(user => ({
        email: user.email,
        papel: user.papel,
        nome: user.nome_completo,
        note: 'Senhas disponíveis apenas em desenvolvimento'
      }))
    }
    
    // Em desenvolvimento, senhas são mostradas no console via PasswordService
    return DEMO_USERS.map(user => ({
      email: user.email,
      papel: user.papel,
      nome: user.nome_completo,
      note: 'Verifique o console para senhas atuais'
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
  
  // Inicializar modo demo com cookies seguros
  private async initializeDemo(): Promise<Usuario | null> {
    try {
      // Migrar de localStorage para cookies se necessário
      SecureCookieManager.migrateFromLocalStorage()
      
      const sessionData = SecureCookieManager.getAuthSession()
      const userData = SecureCookieManager.getUserData()

      if (!sessionData || !userData) {
        return null
      }

      const session: DemoSession = sessionData
      const user: Usuario = userData

      // Verificar se a sessão não expirou (verificação dupla)
      if (Date.now() > session.expires_at) {
        SecureCookieManager.removeAuthSession()
        SecureCookieManager.removeUserData()
        return null
      }

      this.setAuthState(user, session)
      this.log('✅ Sessão demo restaurada via cookies seguros', { userId: user.id })
      
      return user
    } catch (error) {
      this.logError('❌ Erro ao inicializar demo:', error)
      // Limpar cookies corrompidos
      SecureCookieManager.clearAllAuthCookies()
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
  
  // Login principal (modo unificado) com segurança avançada
  async signIn(email: string, password: string): Promise<AuthResult> {
    const mode = this.configManager.getMode()
    const clientIP = this.getClientIP()
    const userAgent = navigator.userAgent
    
    this.log('🔐 Login iniciado', { email, mode, clientIP })

    // Verificar se pode tentar login
    if (!this.configManager.canAttemptLogin()) {
      return {
        success: false,
        error: new AuthError('Nenhum método de login disponível')
      }
    }

    // Rate limiting - verificar se pode tentar
    const rateLimitResult = authRateLimiter.checkLoginAttempt(email, { ip: clientIP, userAgent })
    if (!rateLimitResult.allowed) {
      this.logSecurityEvent('RATE_LIMIT_BLOCK', { email, ip: clientIP })
      return {
        success: false,
        error: new AuthError(rateLimitResult.message)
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
      
      // Registrar tentativa no rate limiter
      authRateLimiter.recordLoginAttempt(email, result.success, { ip: clientIP, userAgent })
      
      if (result.success && result.user) {
        this.setAuthState(result.user, result.session || null)
        this.updateCache('current_user', result.user, result.session || null)
        
        // Gerar token CSRF para a sessão
        const sessionId = this.generateSessionId(result.user)
        CsrfProtection.generateToken(sessionId)
        
        this.logSecurityEvent('LOGIN_SUCCESS', { 
          userId: result.user.id, 
          email: result.user.email,
          ip: clientIP,
          method: primaryMethod
        })
      } else {
        this.logSecurityEvent('LOGIN_FAILURE', { 
          email, 
          ip: clientIP, 
          reason: result.error?.message || 'Unknown error'
        })
      }
      
      return result
      
    } catch (error) {
      const authError = error instanceof AuthError 
        ? error 
        : new AuthError('Erro inesperado no login')
      
      // Registrar tentativa falha no rate limiter
      authRateLimiter.recordLoginAttempt(email, false, { ip: clientIP, userAgent })
      
      this.logError('❌ Erro no login:', error)
      this.logSecurityEvent('LOGIN_ERROR', { email, ip: clientIP, error: error.message })
      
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
  
  // Login demo (simulado) com segurança melhorada
  private async demoSignIn(email: string, password: string): Promise<AuthResult> {
    // Simular delay de rede
    await this.delay(300)

    // Inicializar usuários demo se necessário
    const demoUsers = await initializeDemoUsers()
    
    const demoUser = demoUsers.find(user => user.email === email)

    if (!demoUser) {
      throw new AuthError('Email não encontrado (modo demo)')
    }

    // Verificar senha usando bcrypt
    const passwordValid = await PasswordService.verifyPassword(password, demoUser.passwordHash)
    
    if (!passwordValid) {
      throw new AuthError('Senha incorreta (modo demo)')
    }

    // Criar sessão simulada
    const sessionTimeout = this.configManager.getConfig().demo.sessionTimeout
    const demoSession: DemoSession = {
      user: {
        id: demoUser.id,
        email: demoUser.email
      },
      access_token: `demo_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      expires_at: Date.now() + sessionTimeout
    }

    // Remover passwordHash do objeto usuário
    const { passwordHash: _, ...userData } = demoUser

    // Persistir sessão usando cookies seguros
    SecureCookieManager.setAuthSession(demoSession, sessionTimeout / (60 * 1000))
    SecureCookieManager.setUserData(userData, sessionTimeout / (60 * 1000))

    return {
      success: true,
      user: userData as Usuario,
      session: demoSession as any,
      message: 'Login demo realizado com sucesso'
    }
  }
  
  // Logout unificado com limpeza completa de segurança
  async signOut(): Promise<void> {
    const mode = this.configManager.getMode()
    const currentUser = this.getCurrentUser()
    
    this.log('🚪 Logout iniciado', { mode, userId: currentUser?.id })
    
    try {
      if (this.configManager.isDemoEnabled() && mode === 'demo') {
        // Logout demo - limpar cookies seguros
        SecureCookieManager.clearAllAuthCookies()
      } else if (this.configManager.isSupabaseEnabled()) {
        // Logout Supabase
        const { error } = await supabase.auth.signOut()
        if (error) {
          throw new AuthError('Erro ao fazer logout', error.message)
        }
      }

      // Limpar tokens CSRF
      if (currentUser) {
        const sessionId = this.generateSessionId(currentUser)
        CsrfProtection.clearToken(sessionId)
      }

      // Limpar estado e cache
      this.clearAuthState()
      this.clearCache()
      
      // Log de auditoria
      this.logSecurityEvent('LOGOUT_SUCCESS', { 
        userId: currentUser?.id,
        email: currentUser?.email
      })
      
      this.log('✅ Logout realizado com sucesso')
      
    } catch (error) {
      this.logError('❌ Erro no logout:', error)
      
      this.logSecurityEvent('LOGOUT_ERROR', { 
        userId: currentUser?.id,
        error: error.message
      })
      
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
    const securityStats = this.getSecurityStats()
    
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
      },
      security: {
        rateLimiter: securityStats.rateLimitStats,
        cookies: securityStats.cookieStats,
        csrf: securityStats.csrfStats,
        recentSecurityEvents: securityStats.securityLogs.length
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
  
  // Log de eventos de segurança
  private logSecurityEvent(event: string, data: any): void {
    const timestamp = new Date().toISOString()
    const logEntry = {
      timestamp,
      event,
      service: 'UnifiedAuthService',
      ...data
    }
    
    // Em desenvolvimento, log no console
    if (import.meta.env.DEV) {
      console.warn(`[Security] ${event}:`, logEntry)
    }
    
    // Em produção, enviar para sistema de auditoria
    // TODO: Integrar com sistema de monitoring/SIEM
    
    // Armazenar localmente para debugging
    if (typeof window !== 'undefined') {
      const securityLogs = JSON.parse(localStorage.getItem('security_logs') || '[]')
      securityLogs.push(logEntry)
      
      // Manter apenas os últimos 100 eventos
      if (securityLogs.length > 100) {
        securityLogs.splice(0, securityLogs.length - 100)
      }
      
      localStorage.setItem('security_logs', JSON.stringify(securityLogs))
    }
  }
  
  // Gerar ID único para sessão
  private generateSessionId(user: Usuario): string {
    const timestamp = Date.now()
    const random = Math.random().toString(36).substr(2, 9)
    return `session_${user.id}_${timestamp}_${random}`
  }
  
  // Obter IP do cliente (simplificado)
  private getClientIP(): string {
    // Em ambiente real, isso viria do servidor
    // Para demo, usar identificador baseado em fingerprint
    const fingerprint = navigator.userAgent + navigator.language + screen.width + screen.height
    const hash = this.simpleHash(fingerprint)
    return `client_${hash.substr(0, 8)}`
  }
  
  // Hash simples para fingerprint
  private simpleHash(str: string): string {
    let hash = 0
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash // Convert to 32bit integer
    }
    return Math.abs(hash).toString(16)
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
      // Em modo demo, verificar e renovar cookies seguros
      const sessionData = SecureCookieManager.getAuthSession()
      
      if (sessionData && 'expires_at' in sessionData) {
        if (Date.now() < sessionData.expires_at) {
          // Renovar cookies para estender sessão
          const sessionTimeout = this.configManager.getConfig().demo.sessionTimeout
          const renewed = SecureCookieManager.renewAuthCookies(sessionTimeout / (60 * 1000))
          
          if (renewed) {
            this.log('✅ Sessão demo renovada via cookies seguros')
            return sessionData as any
          }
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
  
  // Obter estatísticas de segurança
  getSecurityStats(): {
    rateLimitStats: any
    cookieStats: any
    csrfStats: any
    securityLogs: any[]
  } {
    const rateLimitStats = authRateLimiter.getGlobalStats()
    const cookieStats = SecureCookieManager.getCookieStats()
    const csrfStats = CsrfProtection.getStats()
    
    let securityLogs: any[] = []
    if (typeof window !== 'undefined') {
      securityLogs = JSON.parse(localStorage.getItem('security_logs') || '[]')
    }
    
    return {
      rateLimitStats,
      cookieStats,
      csrfStats,
      securityLogs: securityLogs.slice(-10) // Últimos 10 eventos
    }
  }
  
  // Forçar limpeza de segurança
  async securityCleanup(): Promise<void> {
    // Limpar rate limiter
    authRateLimiter.cleanup()
    
    // Limpar tokens CSRF expirados
    CsrfProtection.cleanup()
    
    // Validar e limpar cookies corrompidos
    const cookieValidation = SecureCookieManager.validateAuthCookies()
    if (cookieValidation.issues.length > 0) {
      this.log('⚠️ Problemas encontrados nos cookies, limpando...', cookieValidation.issues)
      SecureCookieManager.clearAllAuthCookies()
    }
    
    this.log('🧹 Limpeza de segurança concluída')
  }
}

// Export da instância singleton como default
export default UnifiedAuthService.getInstance()