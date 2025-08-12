/**
 * RateLimiter - Sistema de rate limiting para proteger contra ataques de força bruta
 * Implementa estratégias de bloqueio progressivo e detecção de padrões suspeitos
 */

export interface RateLimitAttempt {
  timestamp: number
  success: boolean
  ip?: string
  userAgent?: string
}

export interface RateLimitResult {
  allowed: boolean
  remainingAttempts?: number
  blockedUntil?: number
  isBlocked: boolean
  message: string
}

export interface RateLimitConfig {
  maxAttempts: number
  windowMs: number // Janela de tempo para as tentativas
  blockDurationMs: number // Duração do bloqueio
  progressiveBlocking: boolean // Bloqueio progressivo (aumenta a cada bloqueio)
  cleanupIntervalMs: number // Intervalo para limpeza de dados antigos
}

export class RateLimiter {
  // Armazenamento em memória das tentativas
  private attempts = new Map<string, RateLimitAttempt[]>()
  private blockHistory = new Map<string, number>() // Conta quantas vezes foi bloqueado
  private cleanupTimer?: NodeJS.Timeout
  
  private config: RateLimitConfig
  
  constructor(config: Partial<RateLimitConfig> = {}) {
    this.config = {
      maxAttempts: 5, // 5 tentativas por padrão
      windowMs: 15 * 60 * 1000, // 15 minutos
      blockDurationMs: 15 * 60 * 1000, // 15 minutos de bloqueio
      progressiveBlocking: true,
      cleanupIntervalMs: 30 * 60 * 1000, // Limpeza a cada 30 minutos
      ...config
    }
    
    this.startCleanupTimer()
  }

  /**
   * Verifica se uma tentativa de login é permitida
   */
  checkLoginAttempt(identifier: string, additionalInfo?: {
    ip?: string
    userAgent?: string
  }): RateLimitResult {
    const now = Date.now()
    const attempts = this.attempts.get(identifier) || []
    
    // Limpar tentativas antigas (fora da janela de tempo)
    const validAttempts = attempts.filter(
      attempt => now - attempt.timestamp <= this.config.windowMs
    )
    
    // Verificar se está atualmente bloqueado
    if (validAttempts.length > 0) {
      const lastAttempt = validAttempts[validAttempts.length - 1]
      const blockDuration = this.calculateBlockDuration(identifier)
      
      if (validAttempts.length >= this.config.maxAttempts) {
        const blockedUntil = lastAttempt.timestamp + blockDuration
        
        if (now < blockedUntil) {
          return {
            allowed: false,
            isBlocked: true,
            blockedUntil,
            message: `Muitas tentativas de login. Tente novamente em ${Math.ceil((blockedUntil - now) / 60000)} minutos.`
          }
        }
        
        // Bloqueio expirou - limpar tentativas
        this.attempts.delete(identifier)
        return {
          allowed: true,
          isBlocked: false,
          remainingAttempts: this.config.maxAttempts,
          message: 'Tentativa permitida'
        }
      }
    }
    
    // Atualizar lista de tentativas válidas
    this.attempts.set(identifier, validAttempts)
    
    const remainingAttempts = this.config.maxAttempts - validAttempts.length
    
    return {
      allowed: true,
      isBlocked: false,
      remainingAttempts,
      message: remainingAttempts > 1 
        ? `${remainingAttempts} tentativas restantes`
        : 'Última tentativa antes do bloqueio'
    }
  }

  /**
   * Registra uma tentativa de login
   */
  recordLoginAttempt(identifier: string, success: boolean, additionalInfo?: {
    ip?: string
    userAgent?: string
  }): void {
    const now = Date.now()
    const attempts = this.attempts.get(identifier) || []
    
    // Adicionar nova tentativa
    const attempt: RateLimitAttempt = {
      timestamp: now,
      success,
      ip: additionalInfo?.ip,
      userAgent: additionalInfo?.userAgent
    }
    
    attempts.push(attempt)
    this.attempts.set(identifier, attempts)
    
    // Se login foi bem-sucedido, limpar tentativas
    if (success) {
      this.clearAttempts(identifier)
    } else {
      // Se atingiu o limite, incrementar histórico de bloqueios
      const validAttempts = attempts.filter(
        att => now - att.timestamp <= this.config.windowMs
      )
      
      if (validAttempts.length >= this.config.maxAttempts) {
        const currentBlocks = this.blockHistory.get(identifier) || 0
        this.blockHistory.set(identifier, currentBlocks + 1)
        
        // Log de segurança
        this.logSecurityEvent('RATE_LIMIT_EXCEEDED', {
          identifier,
          attempts: validAttempts.length,
          blockCount: currentBlocks + 1,
          ip: additionalInfo?.ip,
          userAgent: additionalInfo?.userAgent
        })
      }
    }
  }

  /**
   * Limpa tentativas de um identificador específico
   */
  clearAttempts(identifier: string): void {
    this.attempts.delete(identifier)
  }

  /**
   * Calcula duração do bloqueio (com bloqueio progressivo se habilitado)
   */
  private calculateBlockDuration(identifier: string): number {
    if (!this.config.progressiveBlocking) {
      return this.config.blockDurationMs
    }
    
    const blockCount = this.blockHistory.get(identifier) || 0
    
    // Bloqueio progressivo: 15min, 30min, 1h, 2h, 4h (máximo)
    const multipliers = [1, 2, 4, 8, 16]
    const multiplier = multipliers[Math.min(blockCount, multipliers.length - 1)]
    
    return this.config.blockDurationMs * multiplier
  }

  /**
   * Obtém estatísticas de tentativas
   */
  getAttemptStats(identifier: string): {
    totalAttempts: number
    failedAttempts: number
    successfulAttempts: number
    isBlocked: boolean
    blockCount: number
    lastAttemptTime?: Date
  } {
    const attempts = this.attempts.get(identifier) || []
    const now = Date.now()
    
    // Filtrar apenas tentativas válidas (dentro da janela)
    const validAttempts = attempts.filter(
      attempt => now - attempt.timestamp <= this.config.windowMs
    )
    
    const failedAttempts = validAttempts.filter(att => !att.success).length
    const successfulAttempts = validAttempts.filter(att => att.success).length
    const isBlocked = failedAttempts >= this.config.maxAttempts
    const blockCount = this.blockHistory.get(identifier) || 0
    const lastAttemptTime = validAttempts.length > 0 
      ? new Date(validAttempts[validAttempts.length - 1].timestamp)
      : undefined
    
    return {
      totalAttempts: validAttempts.length,
      failedAttempts,
      successfulAttempts,
      isBlocked,
      blockCount,
      lastAttemptTime
    }
  }

  /**
   * Detecta padrões suspeitos
   */
  detectSuspiciousPatterns(identifier: string): {
    isSuspicious: boolean
    reasons: string[]
    riskLevel: 'low' | 'medium' | 'high'
  } {
    const stats = this.getAttemptStats(identifier)
    const reasons: string[] = []
    let riskLevel: 'low' | 'medium' | 'high' = 'low'
    
    // Muitas tentativas falhadas
    if (stats.failedAttempts >= this.config.maxAttempts) {
      reasons.push('Múltiplas tentativas de login falhadas')
      riskLevel = 'medium'
    }
    
    // Múltiplos bloqueios
    if (stats.blockCount >= 3) {
      reasons.push('Múltiplos bloqueios de conta')
      riskLevel = 'high'
    }
    
    // Tentativas muito frequentes
    const attempts = this.attempts.get(identifier) || []
    if (attempts.length >= 2) {
      const recentAttempts = attempts
        .filter(att => Date.now() - att.timestamp <= 60000) // Último minuto
        .length
      
      if (recentAttempts >= 3) {
        reasons.push('Tentativas muito frequentes (possível bot)')
        riskLevel = riskLevel === 'high' ? 'high' : 'medium'
      }
    }
    
    // Verificar padrões de User-Agent (tentativas automatizadas)
    const userAgents = attempts
      .filter(att => att.userAgent)
      .map(att => att.userAgent)
    
    const uniqueUserAgents = new Set(userAgents).size
    if (userAgents.length >= 3 && uniqueUserAgents <= 1) {
      reasons.push('Padrão de User-Agent suspeito')
      riskLevel = riskLevel === 'high' ? 'high' : 'medium'
    }
    
    return {
      isSuspicious: reasons.length > 0,
      reasons,
      riskLevel
    }
  }

  /**
   * Força bloqueio de um identificador
   */
  forceBlock(identifier: string, durationMs?: number): void {
    const blockDuration = durationMs || this.config.blockDurationMs
    const now = Date.now()
    
    // Criar tentativas suficientes para forçar bloqueio
    const fakeAttempts: RateLimitAttempt[] = []
    for (let i = 0; i < this.config.maxAttempts; i++) {
      fakeAttempts.push({
        timestamp: now - i,
        success: false
      })
    }
    
    this.attempts.set(identifier, fakeAttempts)
    const currentBlocks = this.blockHistory.get(identifier) || 0
    this.blockHistory.set(identifier, currentBlocks + 1)
    
    this.logSecurityEvent('FORCE_BLOCK', { 
      identifier, 
      durationMs: blockDuration,
      reason: 'Manual block triggered'
    })
  }

  /**
   * Remove bloqueio de um identificador
   */
  unblock(identifier: string): void {
    this.attempts.delete(identifier)
    this.blockHistory.delete(identifier)
    
    this.logSecurityEvent('MANUAL_UNBLOCK', { identifier })
  }

  /**
   * Limpeza automática de dados antigos
   */
  private startCleanupTimer(): void {
    this.cleanupTimer = setInterval(() => {
      this.cleanup()
    }, this.config.cleanupIntervalMs)
  }

  /**
   * Executa limpeza de dados antigos
   */
  cleanup(): void {
    const now = Date.now()
    const maxAge = this.config.windowMs * 2 // Manter por 2x a janela de tempo
    
    for (const [identifier, attempts] of this.attempts.entries()) {
      const validAttempts = attempts.filter(
        attempt => now - attempt.timestamp <= maxAge
      )
      
      if (validAttempts.length === 0) {
        this.attempts.delete(identifier)
      } else {
        this.attempts.set(identifier, validAttempts)
      }
    }
    
    // Limpar histórico de bloqueios muito antigos (após 24h)
    const blockHistoryMaxAge = 24 * 60 * 60 * 1000
    for (const [identifier, blockCount] of this.blockHistory.entries()) {
      const attempts = this.attempts.get(identifier)
      if (!attempts || attempts.length === 0) {
        // Verificar se não há tentativas recentes
        const hasRecentActivity = attempts?.some(
          att => now - att.timestamp <= blockHistoryMaxAge
        )
        
        if (!hasRecentActivity) {
          this.blockHistory.delete(identifier)
        }
      }
    }
  }

  /**
   * Obtém estatísticas gerais do rate limiter
   */
  getGlobalStats(): {
    totalTrackedIdentifiers: number
    totalBlockedIdentifiers: number
    totalAttempts: number
    averageAttemptsPerIdentifier: number
  } {
    const totalTrackedIdentifiers = this.attempts.size
    const totalBlockedIdentifiers = Array.from(this.attempts.entries())
      .filter(([_, attempts]) => {
        const validAttempts = attempts.filter(
          att => Date.now() - att.timestamp <= this.config.windowMs
        )
        return validAttempts.length >= this.config.maxAttempts
      }).length
    
    const totalAttempts = Array.from(this.attempts.values())
      .reduce((sum, attempts) => sum + attempts.length, 0)
    
    const averageAttemptsPerIdentifier = totalTrackedIdentifiers > 0 
      ? totalAttempts / totalTrackedIdentifiers 
      : 0
    
    return {
      totalTrackedIdentifiers,
      totalBlockedIdentifiers,
      totalAttempts,
      averageAttemptsPerIdentifier
    }
  }

  /**
   * Registra eventos de segurança
   */
  private logSecurityEvent(event: string, data: any): void {
    // Em desenvolvimento, apenas log no console
    if (import.meta.env.DEV) {
      console.warn(`[RateLimiter] ${event}:`, data)
    }
    
    // Em produção, seria enviado para sistema de monitoramento
    // TODO: Integrar com sistema de auditoria/logging
  }

  /**
   * Destrói o rate limiter (limpa timers)
   */
  destroy(): void {
    if (this.cleanupTimer) {
      clearInterval(this.cleanupTimer)
      this.cleanupTimer = undefined
    }
    
    this.attempts.clear()
    this.blockHistory.clear()
  }
}

// Instância global para autenticação
export const authRateLimiter = new RateLimiter({
  maxAttempts: 5,
  windowMs: 15 * 60 * 1000, // 15 minutos
  blockDurationMs: 15 * 60 * 1000, // 15 minutos
  progressiveBlocking: true,
  cleanupIntervalMs: 30 * 60 * 1000 // 30 minutos
})

export default RateLimiter