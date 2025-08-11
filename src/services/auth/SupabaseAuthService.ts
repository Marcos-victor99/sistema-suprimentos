// Serviço de Autenticação Supabase Otimizado
// Arquivo: src/services/auth/SupabaseAuthService.ts

import { supabase, isSupabaseAvailable } from '@/shared/lib/supabase'
import type { 
  Usuario, 
  AuthResult, 
  LoginCredentials, 
  AuthEventLog,
  AuthServiceConfig,
  UserRole,
  PermissionCheck
} from './AuthTypes'

export class SupabaseAuthService {
  private static instance: SupabaseAuthService
  private config: AuthServiceConfig
  private loginAttempts: Map<string, { count: number; lastAttempt: Date }> = new Map()

  constructor() {
    this.config = {
      enableLogs: import.meta.env.VITE_ENABLE_AUTH_LOGS !== 'false',
      sessionTimeout: Number(import.meta.env.VITE_SESSION_TIMEOUT_HOURS) || 8,
      maxLoginAttempts: Number(import.meta.env.VITE_MAX_LOGIN_ATTEMPTS) || 5,
      lockoutDuration: 15, // 15 minutos
      enableRateLimit: import.meta.env.VITE_ENABLE_RATE_LIMITING === 'true'
    }
  }

  static getInstance(): SupabaseAuthService {
    if (!SupabaseAuthService.instance) {
      SupabaseAuthService.instance = new SupabaseAuthService()
    }
    return SupabaseAuthService.instance
  }

  /**
   * Login com email/senha
   */
  async signIn(credentials: LoginCredentials): Promise<AuthResult> {
    try {
      console.log('[SupabaseAuth] 🔐 Iniciando login:', credentials.email)

      // Verificar rate limiting
      if (this.isRateLimited(credentials.email)) {
        const error = 'Muitas tentativas de login. Tente novamente em 15 minutos.'
        await this.logAuthEvent(null, credentials.email, 'login_failed', false, error)
        return { success: false, error, user: null }
      }

      // Se Supabase não está disponível, usar modo demo
      if (!isSupabaseAvailable()) {
        console.log('[SupabaseAuth] 🎭 Modo demo - simulando login')
        return await this.handleDemoLogin(credentials)
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      })

      if (error) {
        this.trackFailedLogin(credentials.email)
        await this.logAuthEvent(null, credentials.email, 'login_failed', false, error.message)
        return { success: false, error: this.translateAuthError(error.message), user: null }
      }

      if (!data.user) {
        return { success: false, error: 'Usuário não encontrado', user: null }
      }

      // Buscar perfil completo do usuário
      const userProfile = await this.getUserProfile(data.user.id)
      
      if (!userProfile) {
        return { success: false, error: 'Perfil de usuário não encontrado', user: null }
      }

      // Atualizar último login
      await this.updateLastLogin(userProfile.id)
      
      // Limpar tentativas de login
      this.loginAttempts.delete(credentials.email)

      // Log de sucesso
      await this.logAuthEvent(userProfile.id, credentials.email, 'login', true)

      console.log('[SupabaseAuth] ✅ Login realizado com sucesso:', userProfile.email)

      return { 
        success: true, 
        user: userProfile,
        session: data.session 
      }
    } catch (error) {
      console.error('[SupabaseAuth] ❌ Erro no login:', error)
      return { success: false, error: 'Erro interno do sistema', user: null }
    }
  }

  /**
   * Logout
   */
  async signOut(): Promise<boolean> {
    try {
      const currentUser = await this.getCurrentUser()
      
      if (!isSupabaseAvailable()) {
        console.log('[SupabaseAuth] 🎭 Modo demo - logout simulado')
        if (currentUser) {
          await this.logAuthEvent(currentUser.id, currentUser.email, 'logout', true)
        }
        return true
      }

      const { error } = await supabase.auth.signOut()
      
      if (currentUser) {
        await this.logAuthEvent(currentUser.id, currentUser.email, 'logout', !error)
      }
      
      if (error) {
        console.error('[SupabaseAuth] ❌ Erro no logout:', error)
        return false
      }

      console.log('[SupabaseAuth] 👋 Logout realizado com sucesso')
      return true
    } catch (error) {
      console.error('[SupabaseAuth] ❌ Erro no logout:', error)
      return false
    }
  }

  /**
   * Obter usuário atual
   */
  async getCurrentUser(): Promise<Usuario | null> {
    try {
      if (!isSupabaseAvailable()) {
        console.log('[SupabaseAuth] 🎭 Modo demo - retornando usuário demo')
        return this.getDemoUser()
      }

      const { data: { session }, error } = await supabase.auth.getSession()
      
      if (error || !session?.user) {
        return null
      }

      return await this.getUserProfile(session.user.id)
    } catch (error) {
      console.error('[SupabaseAuth] ❌ Erro ao obter usuário atual:', error)
      return null
    }
  }

  /**
   * Buscar perfil do usuário no banco
   */
  private async getUserProfile(authUserId: string): Promise<Usuario | null> {
    try {
      const { data, error } = await supabase
        .rpc('get_user_profile', { user_uuid: authUserId })
        .single()

      if (error || !data) {
        console.error('[SupabaseAuth] ⚠️ Perfil não encontrado:', error)
        
        // Tentar busca direta na tabela usuarios
        const { data: userData, error: userError } = await supabase
          .from('usuarios')
          .select('*')
          .eq('auth_user_id', authUserId)
          .single()

        if (userError || !userData) {
          return null
        }

        return this.mapUserData(userData)
      }

      return this.mapProfileData(data)
    } catch (error) {
      console.error('[SupabaseAuth] ❌ Erro ao buscar perfil:', error)
      return null
    }
  }

  /**
   * Mapear dados do perfil
   */
  private mapProfileData(data: any): Usuario {
    return {
      id: data.id,
      nome: data.nome || data.nome_completo,
      email: data.email,
      papel: data.papel as UserRole,
      departamento: data.departamento,
      cargo: data.cargo,
      ativo: data.ativo,
      ultimo_login: data.ultimo_login,
      data_criacao: data.data_criacao || new Date().toISOString(),
      data_atualizacao: data.data_atualizacao || new Date().toISOString(),
    }
  }

  /**
   * Mapear dados do usuário (fallback)
   */
  private mapUserData(data: any): Usuario {
    return {
      id: data.id,
      nome: data.nome_completo,
      email: data.email,
      papel: data.papel as UserRole,
      departamento: data.departamento,
      cargo: data.cargo,
      ativo: data.ativo,
      ultimo_login: data.ultimo_login,
      data_criacao: data.data_criacao,
      data_atualizacao: data.data_atualizacao,
      auth_user_id: data.auth_user_id,
    }
  }

  /**
   * Atualizar último login
   */
  private async updateLastLogin(usuarioId: string): Promise<void> {
    try {
      if (!isSupabaseAvailable()) return

      await supabase
        .from('usuarios')
        .update({ ultimo_login: new Date().toISOString() })
        .eq('id', usuarioId)
    } catch (error) {
      console.error('[SupabaseAuth] ⚠️ Erro ao atualizar último login:', error)
    }
  }

  /**
   * Log de eventos de autenticação
   */
  private async logAuthEvent(
    usuarioId: string | null, 
    email: string, 
    evento: AuthEventLog['evento'], 
    sucesso: boolean, 
    detalhes?: string
  ): Promise<void> {
    if (!this.config.enableLogs || !isSupabaseAvailable()) return

    try {
      const logEntry: Omit<AuthEventLog, 'data_evento'> = {
        usuario_id: usuarioId,
        email,
        evento,
        sucesso,
        ip_address: await this.getClientIP(),
        user_agent: navigator.userAgent,
        detalhes: detalhes ? { message: detalhes } : undefined
      }

      await supabase.from('auth_logs').insert([logEntry])
    } catch (error) {
      console.error('[SupabaseAuth] ⚠️ Erro ao registrar log:', error)
    }
  }

  /**
   * Obter IP do cliente
   */
  private async getClientIP(): Promise<string | null> {
    try {
      const response = await fetch('https://api.ipify.org?format=json')
      const data = await response.json()
      return data.ip
    } catch (error) {
      return null
    }
  }

  /**
   * Verificar rate limiting
   */
  private isRateLimited(email: string): boolean {
    if (!this.config.enableRateLimit) return false

    const attempt = this.loginAttempts.get(email)
    if (!attempt) return false

    const now = new Date()
    const timeDiff = now.getTime() - attempt.lastAttempt.getTime()
    const lockoutTime = this.config.lockoutDuration * 60 * 1000 // minutos para ms

    // Se passou o tempo de lockout, resetar contador
    if (timeDiff > lockoutTime) {
      this.loginAttempts.delete(email)
      return false
    }

    return attempt.count >= this.config.maxLoginAttempts
  }

  /**
   * Rastrear login falhado
   */
  private trackFailedLogin(email: string): void {
    if (!this.config.enableRateLimit) return

    const now = new Date()
    const attempt = this.loginAttempts.get(email)

    if (attempt) {
      attempt.count++
      attempt.lastAttempt = now
    } else {
      this.loginAttempts.set(email, { count: 1, lastAttempt: now })
    }
  }

  /**
   * Traduzir erros de auth para português
   */
  private translateAuthError(error: string): string {
    const errorMap: Record<string, string> = {
      'Invalid login credentials': 'Email ou senha incorretos',
      'Email not confirmed': 'Email não confirmado',
      'Too many requests': 'Muitas tentativas. Tente novamente mais tarde.',
      'User not found': 'Usuário não encontrado',
      'Invalid email': 'Email inválido',
      'Password should be at least 6 characters': 'Senha deve ter pelo menos 6 caracteres'
    }

    return errorMap[error] || 'Erro na autenticação'
  }

  /**
   * Handle login em modo demo
   */
  private async handleDemoLogin(credentials: LoginCredentials): Promise<AuthResult> {
    const demoUsers = {
      'admin@empresa.com': 'admin123',
      'comprador@empresa.com': 'comprador123',
      'aprovador@empresa.com': 'aprovador123',
      'solicitante@empresa.com': 'solicitante123'
    }

    const expectedPassword = demoUsers[credentials.email as keyof typeof demoUsers]
    
    if (!expectedPassword || credentials.password !== expectedPassword) {
      await this.logAuthEvent(null, credentials.email, 'login_failed', false, 'Credenciais inválidas (demo)')
      return { success: false, error: 'Email ou senha incorretos', user: null }
    }

    const demoUser = await this.getDemoUser(credentials.email)
    
    if (demoUser) {
      await this.logAuthEvent(demoUser.id, credentials.email, 'login', true, 'Login demo')
      return { success: true, user: demoUser, session: null }
    }

    return { success: false, error: 'Usuário demo não encontrado', user: null }
  }

  /**
   * Obter usuário demo
   */
  private async getDemoUser(email?: string): Promise<Usuario | null> {
    const targetEmail = email || 'comprador@empresa.com' // usuário padrão

    try {
      // Tentar buscar do Supabase primeiro, mesmo em modo demo
      if (isSupabaseAvailable()) {
        const { data, error } = await supabase
          .from('usuarios')
          .select('*')
          .eq('email', targetEmail)
          .single()

        if (!error && data) {
          return this.mapUserData(data)
        }
      }

      // Fallback para usuário demo hardcoded
      const demoUserMap: Record<string, Usuario> = {
        'admin@empresa.com': {
          id: 'demo-admin-id',
          nome: 'Administrador Sistema',
          email: 'admin@empresa.com',
          papel: 'admin',
          departamento: 'TI',
          cargo: 'Administrador de Sistema',
          ativo: true,
          ultimo_login: new Date().toISOString(),
          data_criacao: new Date().toISOString(),
          data_atualizacao: new Date().toISOString(),
        },
        'comprador@empresa.com': {
          id: 'demo-comprador-id',
          nome: 'João Silva Santos',
          email: 'comprador@empresa.com',
          papel: 'comprador',
          departamento: 'Compras',
          cargo: 'Comprador Senior',
          ativo: true,
          ultimo_login: new Date().toISOString(),
          data_criacao: new Date().toISOString(),
          data_atualizacao: new Date().toISOString(),
        },
        'aprovador@empresa.com': {
          id: 'demo-aprovador-id',
          nome: 'Maria Santos Oliveira',
          email: 'aprovador@empresa.com',
          papel: 'aprovador',
          departamento: 'Financeiro',
          cargo: 'Gerente Financeiro',
          ativo: true,
          ultimo_login: new Date().toISOString(),
          data_criacao: new Date().toISOString(),
          data_atualizacao: new Date().toISOString(),
        },
        'solicitante@empresa.com': {
          id: 'demo-solicitante-id',
          nome: 'Pedro Costa Silva',
          email: 'solicitante@empresa.com',
          papel: 'solicitante',
          departamento: 'Operações',
          cargo: 'Analista Operacional',
          ativo: true,
          ultimo_login: new Date().toISOString(),
          data_criacao: new Date().toISOString(),
          data_atualizacao: new Date().toISOString(),
        }
      }

      return demoUserMap[targetEmail] || demoUserMap['comprador@empresa.com']
    } catch (error) {
      console.error('[SupabaseAuth] ❌ Erro ao obter usuário demo:', error)
      return null
    }
  }

  /**
   * Verificar permissões do usuário
   */
  async checkPermissions(user?: Usuario | null): Promise<PermissionCheck> {
    const currentUser = user || await this.getCurrentUser()
    
    if (!currentUser) {
      return {
        canAccessBuyerArea: false,
        canAccessAdminArea: false,
        canApprove: false,
        canManageUsers: false
      }
    }

    return {
      canAccessBuyerArea: ['comprador', 'admin', 'aprovador'].includes(currentUser.papel),
      canAccessAdminArea: currentUser.papel === 'admin',
      canApprove: ['aprovador', 'admin'].includes(currentUser.papel),
      canManageUsers: currentUser.papel === 'admin'
    }
  }

  /**
   * Verificar se usuário pode acessar área de compradores
   */
  async canAccessBuyerArea(): Promise<boolean> {
    try {
      const user = await this.getCurrentUser()
      return user ? ['comprador', 'admin', 'aprovador'].includes(user.papel) : false
    } catch (error) {
      return false
    }
  }

  /**
   * Listener para mudanças de autenticação
   */
  onAuthStateChange(callback: (user: Usuario | null) => void) {
    if (!isSupabaseAvailable()) {
      console.log('[SupabaseAuth] 🎭 Modo demo - listener desabilitado')
      return { data: { subscription: null } }
    }

    return supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('[SupabaseAuth] 🔄 Auth state change:', event, session?.user?.email)
      
      if (event === 'SIGNED_IN' && session?.user) {
        const userProfile = await this.getUserProfile(session.user.id)
        callback(userProfile)
      } else if (event === 'SIGNED_OUT') {
        callback(null)
      }
    })
  }

  /**
   * Refresh do token de sessão
   */
  async refreshSession(): Promise<boolean> {
    try {
      if (!isSupabaseAvailable()) return true

      const { data, error } = await supabase.auth.refreshSession()
      
      if (error) {
        console.error('[SupabaseAuth] ❌ Erro ao renovar sessão:', error)
        return false
      }

      console.log('[SupabaseAuth] ✅ Sessão renovada com sucesso')
      return true
    } catch (error) {
      console.error('[SupabaseAuth] ❌ Erro ao renovar sessão:', error)
      return false
    }
  }

  /**
   * Verificar se há sessão ativa
   */
  async hasActiveSession(): Promise<boolean> {
    try {
      if (!isSupabaseAvailable()) return true // Em modo demo sempre tem sessão

      const { data: { session } } = await supabase.auth.getSession()
      return !!session
    } catch (error) {
      return false
    }
  }
}

// Instância singleton
export const supabaseAuthService = SupabaseAuthService.getInstance()