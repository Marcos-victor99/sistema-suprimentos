/**
 * SecureCookieManager - Gerenciador de cookies seguros para armazenamento de sessões
 * Substitui localStorage inseguro por cookies com flags de segurança adequadas
 */

export interface CookieOptions {
  maxAge?: number // Tempo de vida em segundos
  httpOnly?: boolean // Acessível apenas via HTTP (não JavaScript)
  secure?: boolean // Apenas HTTPS
  sameSite?: 'Strict' | 'Lax' | 'None'
  domain?: string
  path?: string
}

export interface SessionCookie {
  value: string
  encrypted: boolean
  timestamp: number
  expiresAt: number
}

export class SecureCookieManager {
  private static readonly ENCRYPTION_KEY = 'unified_auth_key_v1' // Em produção, usar env variable
  private static readonly DEFAULT_PATH = '/'
  private static readonly DEFAULT_DOMAIN = undefined // Auto-detectar

  /**
   * Define um cookie seguro
   */
  static setCookie(
    name: string, 
    value: string, 
    options: CookieOptions = {}
  ): void {
    const defaultOptions: CookieOptions = {
      maxAge: 24 * 60 * 60, // 24 horas por padrão
      httpOnly: false, // False para permitir acesso via JavaScript
      secure: this.shouldUseSecureFlag(),
      sameSite: 'Strict',
      path: this.DEFAULT_PATH,
      domain: this.DEFAULT_DOMAIN
    }

    const cookieOptions = { ...defaultOptions, ...options }

    // Construir string do cookie
    let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`

    if (cookieOptions.maxAge !== undefined) {
      cookieString += `; Max-Age=${cookieOptions.maxAge}`
    }

    if (cookieOptions.httpOnly) {
      cookieString += '; HttpOnly'
    }

    if (cookieOptions.secure) {
      cookieString += '; Secure'
    }

    if (cookieOptions.sameSite) {
      cookieString += `; SameSite=${cookieOptions.sameSite}`
    }

    if (cookieOptions.path) {
      cookieString += `; Path=${cookieOptions.path}`
    }

    if (cookieOptions.domain) {
      cookieString += `; Domain=${cookieOptions.domain}`
    }

    document.cookie = cookieString

    if (import.meta.env.DEV) {
      console.log(`[SecureCookie] Set: ${name} (secure: ${cookieOptions.secure})`)
    }
  }

  /**
   * Obtém valor de um cookie
   */
  static getCookie(name: string): string | null {
    if (typeof document === 'undefined') {
      return null // SSR safety
    }

    const nameEQ = `${encodeURIComponent(name)}=`
    const cookies = document.cookie.split(';')

    for (let cookie of cookies) {
      cookie = cookie.trim()
      if (cookie.indexOf(nameEQ) === 0) {
        const value = cookie.substring(nameEQ.length)
        return decodeURIComponent(value)
      }
    }

    return null
  }

  /**
   * Remove um cookie
   */
  static removeCookie(name: string, options: Partial<CookieOptions> = {}): void {
    this.setCookie(name, '', {
      ...options,
      maxAge: -1 // Expira imediatamente
    })

    if (import.meta.env.DEV) {
      console.log(`[SecureCookie] Removed: ${name}`)
    }
  }

  /**
   * Verifica se um cookie existe
   */
  static hasCookie(name: string): boolean {
    return this.getCookie(name) !== null
  }

  /**
   * Define sessão de autenticação com configurações seguras
   */
  static setAuthSession(sessionData: any, maxAgeMinutes: number = 1440): void { // 24h por padrão
    const sessionCookie: SessionCookie = {
      value: JSON.stringify(sessionData),
      encrypted: false, // TODO: Implementar criptografia
      timestamp: Date.now(),
      expiresAt: Date.now() + (maxAgeMinutes * 60 * 1000)
    }

    this.setCookie('unified_auth_session', JSON.stringify(sessionCookie), {
      maxAge: maxAgeMinutes * 60,
      secure: this.shouldUseSecureFlag(),
      sameSite: 'Strict',
      httpOnly: false // Precisa ser acessível via JavaScript para gerenciar estado
    })
  }

  /**
   * Obtém dados da sessão de autenticação
   */
  static getAuthSession(): any | null {
    const cookieValue = this.getCookie('unified_auth_session')
    
    if (!cookieValue) {
      return null
    }

    try {
      const sessionCookie: SessionCookie = JSON.parse(cookieValue)
      
      // Verificar se não expirou
      if (Date.now() > sessionCookie.expiresAt) {
        this.removeAuthSession()
        return null
      }

      return JSON.parse(sessionCookie.value)
    } catch (error) {
      console.error('[SecureCookie] Erro ao parsear sessão:', error)
      this.removeAuthSession() // Remover cookie corrupto
      return null
    }
  }

  /**
   * Remove sessão de autenticação
   */
  static removeAuthSession(): void {
    this.removeCookie('unified_auth_session')
  }

  /**
   * Define dados do usuário com configurações seguras
   */
  static setUserData(userData: any, maxAgeMinutes: number = 1440): void {
    const userCookie: SessionCookie = {
      value: JSON.stringify(userData),
      encrypted: false,
      timestamp: Date.now(),
      expiresAt: Date.now() + (maxAgeMinutes * 60 * 1000)
    }

    this.setCookie('unified_auth_user', JSON.stringify(userCookie), {
      maxAge: maxAgeMinutes * 60,
      secure: this.shouldUseSecureFlag(),
      sameSite: 'Strict',
      httpOnly: false
    })
  }

  /**
   * Obtém dados do usuário
   */
  static getUserData(): any | null {
    const cookieValue = this.getCookie('unified_auth_user')
    
    if (!cookieValue) {
      return null
    }

    try {
      const userCookie: SessionCookie = JSON.parse(cookieValue)
      
      // Verificar se não expirou
      if (Date.now() > userCookie.expiresAt) {
        this.removeUserData()
        return null
      }

      return JSON.parse(userCookie.value)
    } catch (error) {
      console.error('[SecureCookie] Erro ao parsear dados do usuário:', error)
      this.removeUserData()
      return null
    }
  }

  /**
   * Remove dados do usuário
   */
  static removeUserData(): void {
    this.removeCookie('unified_auth_user')
  }

  /**
   * Limpa todos os cookies de autenticação
   */
  static clearAllAuthCookies(): void {
    this.removeAuthSession()
    this.removeUserData()
    
    // Limpar outros cookies relacionados se existirem
    const additionalCookies = ['unified_auth_csrf', 'unified_auth_preferences']
    additionalCookies.forEach(cookieName => {
      if (this.hasCookie(cookieName)) {
        this.removeCookie(cookieName)
      }
    })

    if (import.meta.env.DEV) {
      console.log('[SecureCookie] Todos os cookies de auth foram removidos')
    }
  }

  /**
   * Determina se deve usar flag Secure baseado no ambiente
   */
  private static shouldUseSecureFlag(): boolean {
    // Em produção, sempre usar Secure se HTTPS
    if (import.meta.env.PROD) {
      return window.location.protocol === 'https:'
    }
    
    // Em desenvolvimento, permitir HTTP
    return window.location.protocol === 'https:'
  }

  /**
   * Migra dados do localStorage para cookies (utilitário de migração)
   */
  static migrateFromLocalStorage(): {
    migrated: boolean
    sessionMigrated: boolean
    userMigrated: boolean
  } {
    let sessionMigrated = false
    let userMigrated = false

    try {
      // Migrar sessão demo se existir
      const demoSession = localStorage.getItem('unified_auth_demo_session')
      if (demoSession) {
        const sessionData = JSON.parse(demoSession)
        this.setAuthSession(sessionData)
        localStorage.removeItem('unified_auth_demo_session')
        sessionMigrated = true
      }

      // Migrar dados do usuário se existir
      const demoUser = localStorage.getItem('unified_auth_demo_user')
      if (demoUser) {
        const userData = JSON.parse(demoUser)
        this.setUserData(userData)
        localStorage.removeItem('unified_auth_demo_user')
        userMigrated = true
      }

    } catch (error) {
      console.error('[SecureCookie] Erro na migração do localStorage:', error)
    }

    const migrated = sessionMigrated || userMigrated

    if (migrated && import.meta.env.DEV) {
      console.log(`[SecureCookie] Migração concluída - Sessão: ${sessionMigrated}, Usuário: ${userMigrated}`)
    }

    return { migrated, sessionMigrated, userMigrated }
  }

  /**
   * Valida integridade dos cookies de autenticação
   */
  static validateAuthCookies(): {
    sessionValid: boolean
    userValid: boolean
    issues: string[]
  } {
    const issues: string[] = []
    
    const sessionData = this.getAuthSession()
    const userData = this.getUserData()
    
    const sessionValid = sessionData !== null
    const userValid = userData !== null

    if (!sessionValid) {
      issues.push('Sessão inválida ou expirada')
    }

    if (!userValid) {
      issues.push('Dados do usuário inválidos ou expirados')
    }

    // Verificar consistência
    if (sessionValid && userValid) {
      if (sessionData.user?.id !== userData.id) {
        issues.push('Inconsistência entre sessão e dados do usuário')
      }
    }

    return { sessionValid, userValid, issues }
  }

  /**
   * Renova cookies de autenticação (extend session)
   */
  static renewAuthCookies(extendMinutes: number = 1440): boolean {
    const sessionData = this.getAuthSession()
    const userData = this.getUserData()

    if (!sessionData || !userData) {
      return false
    }

    try {
      this.setAuthSession(sessionData, extendMinutes)
      this.setUserData(userData, extendMinutes)
      
      if (import.meta.env.DEV) {
        console.log(`[SecureCookie] Cookies renovados por ${extendMinutes} minutos`)
      }
      
      return true
    } catch (error) {
      console.error('[SecureCookie] Erro ao renovar cookies:', error)
      return false
    }
  }

  /**
   * Obtém estatísticas dos cookies
   */
  static getCookieStats(): {
    totalAuthCookies: number
    sessionExpiry?: Date
    userExpiry?: Date
    sizesBytes: { session?: number, user?: number }
  } {
    const sessionData = this.getAuthSession()
    const userData = this.getUserData()
    
    let totalAuthCookies = 0
    let sessionExpiry: Date | undefined
    let userExpiry: Date | undefined
    const sizesBytes: { session?: number, user?: number } = {}

    if (sessionData) {
      totalAuthCookies++
      const sessionCookieStr = this.getCookie('unified_auth_session')
      if (sessionCookieStr) {
        const sessionCookie: SessionCookie = JSON.parse(sessionCookieStr)
        sessionExpiry = new Date(sessionCookie.expiresAt)
        sizesBytes.session = new Blob([sessionCookieStr]).size
      }
    }

    if (userData) {
      totalAuthCookies++
      const userCookieStr = this.getCookie('unified_auth_user')
      if (userCookieStr) {
        const userCookie: SessionCookie = JSON.parse(userCookieStr)
        userExpiry = new Date(userCookie.expiresAt)
        sizesBytes.user = new Blob([userCookieStr]).size
      }
    }

    return {
      totalAuthCookies,
      sessionExpiry,
      userExpiry,
      sizesBytes
    }
  }
}

export default SecureCookieManager