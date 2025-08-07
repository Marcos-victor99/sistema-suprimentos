/**
 * CsrfProtection - Sistema de proteção contra ataques Cross-Site Request Forgery
 * Implementa geração e validação de tokens CSRF seguros
 */

export interface CsrfToken {
  token: string
  sessionId: string
  timestamp: number
  expiresAt: number
}

export class CsrfProtection {
  private static tokens = new Map<string, CsrfToken>()
  private static readonly TOKEN_EXPIRY = 30 * 60 * 1000 // 30 minutos
  private static readonly TOKEN_LENGTH = 32
  private static cleanupTimer?: NodeJS.Timeout

  static {
    // Inicializar limpeza automática de tokens expirados
    this.startCleanupTimer()
  }

  /**
   * Gera um token CSRF único para a sessão
   */
  static generateToken(sessionId: string): string {
    if (!sessionId || typeof sessionId !== 'string') {
      throw new Error('Session ID é obrigatório para gerar token CSRF')
    }

    const now = Date.now()
    const token = this.generateSecureToken()
    
    const csrfToken: CsrfToken = {
      token,
      sessionId,
      timestamp: now,
      expiresAt: now + this.TOKEN_EXPIRY
    }

    // Armazenar token
    this.tokens.set(sessionId, csrfToken)
    
    // Log apenas em desenvolvimento
    if (import.meta.env.DEV) {
      console.log(`[CSRF] Token gerado para sessão: ${sessionId.slice(-8)}...`)
    }

    return token
  }

  /**
   * Valida um token CSRF contra a sessão
   */
  static validateToken(sessionId: string, providedToken: string): boolean {
    if (!sessionId || !providedToken || 
        typeof sessionId !== 'string' || 
        typeof providedToken !== 'string') {
      return false
    }

    const storedToken = this.tokens.get(sessionId)
    
    if (!storedToken) {
      if (import.meta.env.DEV) {
        console.warn(`[CSRF] Token não encontrado para sessão: ${sessionId.slice(-8)}...`)
      }
      return false
    }

    const now = Date.now()

    // Verificar se token expirou
    if (now > storedToken.expiresAt) {
      this.tokens.delete(sessionId)
      if (import.meta.env.DEV) {
        console.warn(`[CSRF] Token expirado para sessão: ${sessionId.slice(-8)}...`)
      }
      return false
    }

    // Comparação segura (constant-time para evitar timing attacks)
    const isValid = this.secureCompare(providedToken, storedToken.token)
    
    if (isValid) {
      // Token válido - gerar novo para próxima operação (token de uso único)
      this.refreshToken(sessionId)
      
      if (import.meta.env.DEV) {
        console.log(`[CSRF] Token válido para sessão: ${sessionId.slice(-8)}...`)
      }
    } else {
      if (import.meta.env.DEV) {
        console.warn(`[CSRF] Token inválido para sessão: ${sessionId.slice(-8)}...`)
      }
    }

    return isValid
  }

  /**
   * Renova o token para a sessão (após uso bem-sucedido)
   */
  static refreshToken(sessionId: string): string | null {
    const existingToken = this.tokens.get(sessionId)
    
    if (!existingToken) {
      return null
    }

    // Gerar novo token
    return this.generateToken(sessionId)
  }

  /**
   * Remove token da sessão (logout)
   */
  static clearToken(sessionId: string): void {
    this.tokens.delete(sessionId)
    
    if (import.meta.env.DEV) {
      console.log(`[CSRF] Token removido para sessão: ${sessionId.slice(-8)}...`)
    }
  }

  /**
   * Obtém token atual da sessão (sem gerar novo)
   */
  static getCurrentToken(sessionId: string): string | null {
    const token = this.tokens.get(sessionId)
    
    if (!token) {
      return null
    }

    // Verificar se não expirou
    if (Date.now() > token.expiresAt) {
      this.tokens.delete(sessionId)
      return null
    }

    return token.token
  }

  /**
   * Verifica se sessão tem token válido
   */
  static hasValidToken(sessionId: string): boolean {
    return this.getCurrentToken(sessionId) !== null
  }

  /**
   * Gera token seguro usando Web Crypto API quando disponível
   */
  private static generateSecureToken(): string {
    // Tentar usar Web Crypto API (mais seguro)
    if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
      const array = new Uint8Array(this.TOKEN_LENGTH)
      window.crypto.getRandomValues(array)
      return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
    }

    // Fallback para Math.random (menos seguro, apenas desenvolvimento)
    if (import.meta.env.DEV) {
      console.warn('[CSRF] Usando Math.random como fallback - não seguro para produção!')
    }
    
    let token = ''
    const chars = 'abcdef0123456789'
    for (let i = 0; i < this.TOKEN_LENGTH * 2; i++) {
      token += chars[Math.floor(Math.random() * chars.length)]
    }
    return token
  }

  /**
   * Comparação segura de strings (constant-time) para evitar timing attacks
   */
  private static secureCompare(a: string, b: string): boolean {
    if (a.length !== b.length) {
      return false
    }

    let result = 0
    for (let i = 0; i < a.length; i++) {
      result |= a.charCodeAt(i) ^ b.charCodeAt(i)
    }

    return result === 0
  }

  /**
   * Limpeza automática de tokens expirados
   */
  private static startCleanupTimer(): void {
    // Limpeza a cada 10 minutos
    this.cleanupTimer = setInterval(() => {
      this.cleanup()
    }, 10 * 60 * 1000)
  }

  /**
   * Remove tokens expirados
   */
  static cleanup(): void {
    const now = Date.now()
    let removedCount = 0

    for (const [sessionId, token] of this.tokens.entries()) {
      if (now > token.expiresAt) {
        this.tokens.delete(sessionId)
        removedCount++
      }
    }

    if (import.meta.env.DEV && removedCount > 0) {
      console.log(`[CSRF] Limpeza: removidos ${removedCount} tokens expirados`)
    }
  }

  /**
   * Middleware para validação automática em requests
   */
  static createValidationMiddleware() {
    return (sessionId: string, token: string) => {
      return {
        isValid: this.validateToken(sessionId, token),
        newToken: this.getCurrentToken(sessionId)
      }
    }
  }

  /**
   * Hook para React - gerar e gerenciar token CSRF
   */
  static createReactHook() {
    return (sessionId: string) => {
      // Em um hook real, isso seria useState/useEffect
      const token = this.getCurrentToken(sessionId) || this.generateToken(sessionId)
      
      return {
        token,
        validateAndRefresh: (providedToken: string) => this.validateToken(sessionId, providedToken),
        refresh: () => this.refreshToken(sessionId),
        clear: () => this.clearToken(sessionId)
      }
    }
  }

  /**
   * Utilitário para adicionar token a formulários HTML
   */
  static injectTokenIntoForm(form: HTMLFormElement, sessionId: string): void {
    const token = this.getCurrentToken(sessionId)
    
    if (!token) {
      console.warn('[CSRF] Não foi possível injetar token - token não encontrado')
      return
    }

    // Remover input CSRF existente
    const existingInput = form.querySelector('input[name="csrf_token"]') as HTMLInputElement
    if (existingInput) {
      existingInput.value = token
    } else {
      // Criar novo input hidden
      const input = document.createElement('input')
      input.type = 'hidden'
      input.name = 'csrf_token'
      input.value = token
      form.appendChild(input)
    }
  }

  /**
   * Utilitário para headers HTTP
   */
  static getTokenHeaders(sessionId: string): { 'X-CSRF-Token': string } | {} {
    const token = this.getCurrentToken(sessionId)
    
    return token ? { 'X-CSRF-Token': token } : {}
  }

  /**
   * Estatísticas do sistema CSRF
   */
  static getStats(): {
    totalTokens: number
    expiredTokens: number
    averageTokenAge: number
  } {
    const now = Date.now()
    let expiredTokens = 0
    let totalAge = 0

    for (const token of this.tokens.values()) {
      const age = now - token.timestamp
      totalAge += age

      if (now > token.expiresAt) {
        expiredTokens++
      }
    }

    return {
      totalTokens: this.tokens.size,
      expiredTokens,
      averageTokenAge: this.tokens.size > 0 ? totalAge / this.tokens.size : 0
    }
  }

  /**
   * Destrói todas as instâncias (cleanup completo)
   */
  static destroy(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer)
      this.cleanupTimer = undefined
    }
    
    this.tokens.clear()
    
    if (import.meta.env.DEV) {
      console.log('[CSRF] Sistema CSRF destruído')
    }
  }
}

export default CsrfProtection