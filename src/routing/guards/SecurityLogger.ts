/**
 * SecurityLogger - Sistema de logs de segurança e auditoria
 * Registra tentativas de acesso, autenticações e ações sensíveis
 */

export interface SecurityEvent {
  id: string
  type: 'access_authorized' | 'access_denied' | 'authentication' | 'permission_check' | 'security_violation'
  severity: 'low' | 'medium' | 'high' | 'critical'
  timestamp: Date
  user?: {
    id: string
    email: string
    role: string
    ip?: string
    userAgent?: string
  }
  route?: string
  action?: string
  details: Record<string, any>
  metadata?: {
    sessionId?: string
    requestId?: string
    source?: string
  }
}

export interface UnauthorizedAccess {
  route: string
  reason: 'not_authenticated' | 'insufficient_permissions' | 'expired_session' | 'invalid_token'
  user?: {
    id: string
    email: string
    role: string
  }
  requiredRoles?: string[]
  requireAll?: boolean
  timestamp: Date
  ip?: string
  userAgent?: string
}

export interface AuthorizedAccess {
  route: string
  user: {
    id: string
    email: string
    role: string
  }
  allowedRoles?: string[]
  timestamp: Date
  ip?: string
  userAgent?: string
}

class SecurityLoggerService {
  private events: SecurityEvent[] = []
  private maxEvents = 1000 // Manter apenas os últimos 1000 eventos em memória
  private isEnabled = true
  
  constructor() {
    // Carregar configurações se disponíveis
    this.loadConfiguration()
    
    // Configurar coleta de IP e User Agent se no browser
    if (typeof window !== 'undefined') {
      this.collectBrowserInfo()
    }
  }
  
  /**
   * Carregar configuração de segurança
   */
  private loadConfiguration() {
    try {
      const config = localStorage.getItem('security_logger_config')
      if (config) {
        const parsed = JSON.parse(config)
        this.isEnabled = parsed.enabled ?? true
        this.maxEvents = parsed.maxEvents ?? 1000
      }
    } catch (error) {
      console.warn('[SecurityLogger] Erro ao carregar configuração:', error)
    }
  }
  
  /**
   * Coletar informações do browser
   */
  private collectBrowserInfo() {
    // Implementar coleta de IP via API externa se necessário
    // Por enquanto apenas User Agent
  }
  
  /**
   * Gerar ID único para evento
   */
  private generateEventId(): string {
    return `sec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }
  
  /**
   * Registrar evento de segurança
   */
  private logEvent(event: Omit<SecurityEvent, 'id'>): void {
    if (!this.isEnabled) return
    
    const fullEvent: SecurityEvent = {
      id: this.generateEventId(),
      ...event
    }
    
    // Adicionar ao array em memória
    this.events.push(fullEvent)
    
    // Manter apenas os eventos mais recentes
    if (this.events.length > this.maxEvents) {
      this.events = this.events.slice(-this.maxEvents)
    }
    
    // Log no console em desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      const logLevel = this.getConsoleLogLevel(event.severity)
      console[logLevel](`[SecurityLogger] ${event.type}:`, fullEvent)
    }
    
    // Enviar para servidor em produção
    if (process.env.NODE_ENV === 'production' && event.severity !== 'low') {
      this.sendToServer(fullEvent)
    }
    
    // Salvar em localStorage para persistência local
    this.saveToLocalStorage(fullEvent)
  }
  
  /**
   * Obter nível de log do console baseado na severidade
   */
  private getConsoleLogLevel(severity: SecurityEvent['severity']): 'log' | 'warn' | 'error' {
    switch (severity) {
      case 'critical':
      case 'high':
        return 'error'
      case 'medium':
        return 'warn'
      default:
        return 'log'
    }
  }
  
  /**
   * Enviar evento para servidor (implementar conforme API)
   */
  private async sendToServer(event: SecurityEvent): Promise<void> {
    try {
      // Implementar chamada para API de auditoria
      // await fetch('/api/security/events', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(event)
      // })
      
      console.log('[SecurityLogger] Evento enviaria para servidor:', event.type)
    } catch (error) {
      console.error('[SecurityLogger] Erro ao enviar para servidor:', error)
    }
  }
  
  /**
   * Salvar evento em localStorage
   */
  private saveToLocalStorage(event: SecurityEvent): void {
    try {
      const key = 'security_events'
      const stored = localStorage.getItem(key)
      let events: SecurityEvent[] = stored ? JSON.parse(stored) : []
      
      events.push(event)
      
      // Manter apenas os últimos 100 eventos no localStorage
      if (events.length > 100) {
        events = events.slice(-100)
      }
      
      localStorage.setItem(key, JSON.stringify(events))
    } catch (error) {
      console.warn('[SecurityLogger] Erro ao salvar no localStorage:', error)
    }
  }
  
  /**
   * Log de acesso autorizado
   */
  logAuthorizedAccess(access: AuthorizedAccess): void {
    this.logEvent({
      type: 'access_authorized',
      severity: 'low',
      timestamp: access.timestamp,
      user: access.user,
      route: access.route,
      details: {
        allowedRoles: access.allowedRoles,
        ip: access.ip,
        userAgent: access.userAgent
      }
    })
  }
  
  /**
   * Log de acesso negado
   */
  logUnauthorizedAccess(access: UnauthorizedAccess): void {
    const severity = this.determineSeverity(access.reason, access.user?.role)
    
    this.logEvent({
      type: 'access_denied',
      severity,
      timestamp: access.timestamp,
      user: access.user,
      route: access.route,
      details: {
        reason: access.reason,
        requiredRoles: access.requiredRoles,
        requireAll: access.requireAll,
        ip: access.ip,
        userAgent: access.userAgent
      }
    })
  }
  
  /**
   * Log de autenticação
   */
  logAuthentication(data: {
    success: boolean
    email: string
    reason?: string
    ip?: string
    userAgent?: string
    timestamp?: Date
  }): void {
    const severity = data.success ? 'low' : 'medium'
    
    this.logEvent({
      type: 'authentication',
      severity,
      timestamp: data.timestamp || new Date(),
      details: {
        success: data.success,
        email: data.email,
        reason: data.reason,
        ip: data.ip,
        userAgent: data.userAgent
      }
    })
  }
  
  /**
   * Log de verificação de permissão
   */
  logPermissionCheck(data: {
    user: { id: string; email: string; role: string }
    permission: string
    granted: boolean
    resource?: string
    timestamp?: Date
  }): void {
    this.logEvent({
      type: 'permission_check',
      severity: 'low',
      timestamp: data.timestamp || new Date(),
      user: data.user,
      details: {
        permission: data.permission,
        granted: data.granted,
        resource: data.resource
      }
    })
  }
  
  /**
   * Log de violação de segurança
   */
  logSecurityViolation(data: {
    type: 'brute_force' | 'sql_injection' | 'xss' | 'csrf' | 'rate_limit' | 'suspicious_activity'
    user?: { id: string; email: string; role: string }
    details: Record<string, any>
    timestamp?: Date
  }): void {
    this.logEvent({
      type: 'security_violation',
      severity: 'critical',
      timestamp: data.timestamp || new Date(),
      user: data.user,
      details: {
        violationType: data.type,
        ...data.details
      }
    })
  }
  
  /**
   * Determinar severidade baseada no motivo e perfil do usuário
   */
  private determineSeverity(
    reason: UnauthorizedAccess['reason'], 
    userRole?: string
  ): SecurityEvent['severity'] {
    switch (reason) {
      case 'not_authenticated':
        return 'low'
      case 'expired_session':
        return 'low'
      case 'invalid_token':
        return 'medium'
      case 'insufficient_permissions':
        // Tentativa de acesso admin por usuário comum é mais grave
        return userRole === 'solicitante' ? 'medium' : 'high'
      default:
        return 'medium'
    }
  }
  
  /**
   * Obter eventos de segurança
   */
  getEvents(filters?: {
    type?: SecurityEvent['type']
    severity?: SecurityEvent['severity']
    userId?: string
    dateFrom?: Date
    dateTo?: Date
    limit?: number
  }): SecurityEvent[] {
    let events = [...this.events]
    
    if (filters) {
      if (filters.type) {
        events = events.filter(e => e.type === filters.type)
      }
      if (filters.severity) {
        events = events.filter(e => e.severity === filters.severity)
      }
      if (filters.userId) {
        events = events.filter(e => e.user?.id === filters.userId)
      }
      if (filters.dateFrom) {
        events = events.filter(e => e.timestamp >= filters.dateFrom!)
      }
      if (filters.dateTo) {
        events = events.filter(e => e.timestamp <= filters.dateTo!)
      }
    }
    
    // Ordenar por timestamp desc
    events.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    
    if (filters?.limit) {
      events = events.slice(0, filters.limit)
    }
    
    return events
  }
  
  /**
   * Obter estatísticas de segurança
   */
  getSecurityStats(): {
    totalEvents: number
    eventsByType: Record<string, number>
    eventsBySeverity: Record<string, number>
    recentViolations: number
    topUsers: Array<{ userId: string; email: string; eventCount: number }>
  } {
    const stats = {
      totalEvents: this.events.length,
      eventsByType: {} as Record<string, number>,
      eventsBySeverity: {} as Record<string, number>,
      recentViolations: 0,
      topUsers: [] as Array<{ userId: string; email: string; eventCount: number }>
    }
    
    // Contar por tipo e severidade
    this.events.forEach(event => {
      stats.eventsByType[event.type] = (stats.eventsByType[event.type] || 0) + 1
      stats.eventsBySeverity[event.severity] = (stats.eventsBySeverity[event.severity] || 0) + 1
    })
    
    // Violações das últimas 24 horas
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000)
    stats.recentViolations = this.events.filter(
      e => e.type === 'security_violation' && e.timestamp >= yesterday
    ).length
    
    // Top usuários por eventos
    const userStats = new Map<string, { email: string; count: number }>()
    this.events.forEach(event => {
      if (event.user) {
        const current = userStats.get(event.user.id) || { email: event.user.email, count: 0 }
        userStats.set(event.user.id, { ...current, count: current.count + 1 })
      }
    })
    
    stats.topUsers = Array.from(userStats.entries())
      .map(([userId, data]) => ({ userId, email: data.email, eventCount: data.count }))
      .sort((a, b) => b.eventCount - a.eventCount)
      .slice(0, 10)
    
    return stats
  }
  
  /**
   * Limpar eventos antigos
   */
  clearOldEvents(olderThanDays: number = 30): number {
    const cutoffDate = new Date(Date.now() - olderThanDays * 24 * 60 * 60 * 1000)
    const initialCount = this.events.length
    
    this.events = this.events.filter(event => event.timestamp >= cutoffDate)
    
    return initialCount - this.events.length
  }
  
  /**
   * Exportar eventos para análise
   */
  exportEvents(format: 'json' | 'csv' = 'json'): string {
    if (format === 'csv') {
      const headers = ['id', 'type', 'severity', 'timestamp', 'userId', 'email', 'route', 'details']
      const rows = this.events.map(event => [
        event.id,
        event.type,
        event.severity,
        event.timestamp.toISOString(),
        event.user?.id || '',
        event.user?.email || '',
        event.route || '',
        JSON.stringify(event.details)
      ])
      
      return [headers, ...rows].map(row => row.join(',')).join('\n')
    }
    
    return JSON.stringify(this.events, null, 2)
  }
}

// Singleton instance
export const SecurityLogger = new SecurityLoggerService()

export default SecurityLogger