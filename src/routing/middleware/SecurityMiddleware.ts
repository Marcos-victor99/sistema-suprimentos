/**
 * SecurityMiddleware - Middleware de segurança para diferentes domínios
 * Implementa rate limiting, auditoria e controle de acesso
 */

import { getCurrentAreaType } from '../AppRouter'

// Interfaces
interface RateLimitConfig {
  windowMs: number // janela de tempo em ms
  maxRequests: number // máximo de requests por janela
  blockDuration: number // tempo de bloqueio em ms após exceder
}

interface SecurityRule {
  path: string | RegExp
  method?: string[]
  rateLimit?: RateLimitConfig
  requiresAuth?: boolean
  allowedRoles?: string[]
  auditLevel?: 'none' | 'basic' | 'detailed'
  customValidation?: (request: SecurityRequest) => boolean
}

interface SecurityRequest {
  path: string
  method: string
  userAgent: string
  ip: string
  user?: {
    id: string
    email: string
    papel: string
  }
  timestamp: Date
}

interface AuditLog {
  id: string
  timestamp: Date
  area: 'public' | 'buyer'
  action: string
  path: string
  userId?: string
  userEmail?: string
  userRole?: string
  ip: string
  userAgent: string
  success: boolean
  details?: Record<string, any>
  riskLevel: 'low' | 'medium' | 'high'
}

// Rate limiting storage (em produção usar Redis)
const rateLimitStore = new Map<string, { count: number; resetTime: number; blocked?: number }>()

// Audit logs storage (em produção usar banco de dados)
const auditLogs: AuditLog[] = []

/**
 * Configurações de segurança por domínio
 */
const SECURITY_RULES: SecurityRule[] = [
  // Rotas públicas - rate limiting mais restritivo
  {
    path: '/solicitar',
    method: ['POST'],
    rateLimit: { windowMs: 60000, maxRequests: 5, blockDuration: 300000 }, // 5 requests/min, bloqueio de 5min
    auditLevel: 'detailed'
  },
  {
    path: /^\/rastrear/,
    method: ['GET'],
    rateLimit: { windowMs: 60000, maxRequests: 20, blockDuration: 60000 }, // 20 requests/min
    auditLevel: 'basic'
  },
  {
    path: '/',
    method: ['GET'],
    rateLimit: { windowMs: 60000, maxRequests: 100, blockDuration: 30000 }, // 100 requests/min
    auditLevel: 'none'
  },
  
  // Rotas de compradores - rate limiting moderado
  {
    path: /^\/compradores/,
    requiresAuth: true,
    allowedRoles: ['comprador', 'admin', 'aprovador'],
    rateLimit: { windowMs: 60000, maxRequests: 200, blockDuration: 60000 }, // 200 requests/min
    auditLevel: 'basic'
  },
  {
    path: /^\/compradores\/admin/,
    requiresAuth: true,
    allowedRoles: ['admin'],
    rateLimit: { windowMs: 60000, maxRequests: 100, blockDuration: 120000 }, // 100 requests/min, bloqueio de 2min
    auditLevel: 'detailed'
  },
  
  // Login - rate limiting rigoroso
  {
    path: '/login/comprador',
    method: ['POST'],
    rateLimit: { windowMs: 300000, maxRequests: 5, blockDuration: 900000 }, // 5 tentativas/5min, bloqueio de 15min
    auditLevel: 'detailed'
  }
]

/**
 * Classe principal do middleware de segurança
 */
export class SecurityMiddleware {
  private static instance: SecurityMiddleware
  private isEnabled = true
  
  static getInstance(): SecurityMiddleware {
    if (!this.instance) {
      this.instance = new SecurityMiddleware()
    }
    return this.instance
  }
  
  /**
   * Verificar se uma request pode prosseguir
   */
  async checkSecurity(request: SecurityRequest): Promise<{
    allowed: boolean
    reason?: string
    blockDuration?: number
  }> {
    if (!this.isEnabled) {
      return { allowed: true }
    }
    
    try {
      // 1. Verificar rate limiting
      const rateLimitResult = this.checkRateLimit(request)
      if (!rateLimitResult.allowed) {
        await this.logAuditEvent(request, 'RATE_LIMIT_EXCEEDED', false, {
          reason: rateLimitResult.reason,
          blockDuration: rateLimitResult.blockDuration
        })
        return rateLimitResult
      }
      
      // 2. Verificar regras específicas
      const rule = this.findMatchingRule(request.path, request.method)
      if (rule) {
        // Verificar autenticação se necessária
        if (rule.requiresAuth && !request.user) {
          await this.logAuditEvent(request, 'AUTH_REQUIRED', false, { rule: rule.path })
          return { allowed: false, reason: 'Autenticação necessária' }
        }
        
        // Verificar roles permitidos
        if (rule.allowedRoles && request.user) {
          if (!rule.allowedRoles.includes(request.user.papel)) {
            await this.logAuditEvent(request, 'ROLE_NOT_ALLOWED', false, {
              userRole: request.user.papel,
              allowedRoles: rule.allowedRoles
            })
            return { allowed: false, reason: 'Papel insuficiente' }
          }
        }
        
        // Validação customizada
        if (rule.customValidation && !rule.customValidation(request)) {
          await this.logAuditEvent(request, 'CUSTOM_VALIDATION_FAILED', false)
          return { allowed: false, reason: 'Validação customizada falhou' }
        }
      }
      
      // 3. Log de acesso autorizado
      await this.logAuditEvent(request, 'ACCESS_GRANTED', true)
      
      return { allowed: true }
      
    } catch (error) {
      console.error('Erro no SecurityMiddleware:', error)
      await this.logAuditEvent(request, 'SECURITY_ERROR', false, { error: String(error) })
      return { allowed: false, reason: 'Erro interno de segurança' }
    }
  }
  
  /**
   * Verificar rate limiting
   */
  private checkRateLimit(request: SecurityRequest): {
    allowed: boolean
    reason?: string
    blockDuration?: number
  } {
    const rule = this.findMatchingRule(request.path, request.method)
    if (!rule?.rateLimit) {
      return { allowed: true }
    }
    
    const key = `${request.ip}:${request.path}`
    const now = Date.now()
    const config = rule.rateLimit
    
    // Verificar se está bloqueado
    const current = rateLimitStore.get(key)
    if (current?.blocked && now < current.blocked) {
      return {
        allowed: false,
        reason: 'IP temporariamente bloqueado',
        blockDuration: current.blocked - now
      }
    }
    
    // Verificar limite da janela atual
    if (!current || now > current.resetTime) {
      // Nova janela
      rateLimitStore.set(key, {
        count: 1,
        resetTime: now + config.windowMs
      })
      return { allowed: true }
    }
    
    // Incrementar contador
    current.count++
    
    // Verificar se excedeu o limite
    if (current.count > config.maxRequests) {
      current.blocked = now + config.blockDuration
      return {
        allowed: false,
        reason: `Limite de ${config.maxRequests} requests por ${config.windowMs/1000}s excedido`,
        blockDuration: config.blockDuration
      }
    }
    
    return { allowed: true }
  }
  
  /**
   * Encontrar regra que corresponde ao path
   */
  private findMatchingRule(path: string, method: string): SecurityRule | null {
    for (const rule of SECURITY_RULES) {
      const pathMatch = rule.path instanceof RegExp 
        ? rule.path.test(path)
        : rule.path === path
      
      const methodMatch = !rule.method || rule.method.includes(method)
      
      if (pathMatch && methodMatch) {
        return rule
      }
    }
    
    return null
  }
  
  /**
   * Registrar evento de auditoria
   */
  private async logAuditEvent(
    request: SecurityRequest,
    action: string,
    success: boolean,
    details?: Record<string, any>
  ): Promise<void> {
    const rule = this.findMatchingRule(request.path, request.method)
    
    // Só logar se o nível de auditoria permitir
    if (rule?.auditLevel === 'none') {
      return
    }
    
    const auditLog: AuditLog = {
      id: this.generateAuditId(),
      timestamp: request.timestamp,
      area: getCurrentAreaType(request.path) as 'public' | 'buyer',
      action,
      path: request.path,
      userId: request.user?.id,
      userEmail: request.user?.email,
      userRole: request.user?.papel,
      ip: request.ip,
      userAgent: request.userAgent,
      success,
      details: rule?.auditLevel === 'detailed' ? details : undefined,
      riskLevel: this.calculateRiskLevel(action, request, success)
    }
    
    // Armazenar log (em produção seria enviado para DB/serviço)
    auditLogs.push(auditLog)
    
    // Manter apenas os últimos 1000 logs em memória
    if (auditLogs.length > 1000) {
      auditLogs.shift()
    }
    
    // Log críticos no console
    if (auditLog.riskLevel === 'high' || !success) {
      console.warn('[SECURITY AUDIT]', auditLog)
    }
  }
  
  /**
   * Calcular nível de risco
   */
  private calculateRiskLevel(action: string, request: SecurityRequest, success: boolean): AuditLog['riskLevel'] {
    if (!success) {
      if (action === 'RATE_LIMIT_EXCEEDED' || action === 'ROLE_NOT_ALLOWED') {
        return 'high'
      }
      return 'medium'
    }
    
    // Ações administrativas são sempre de alto risco
    if (request.path.includes('/admin')) {
      return 'high'
    }
    
    // Logins e mudanças são de médio risco
    if (action === 'ACCESS_GRANTED' && request.path.includes('/login')) {
      return 'medium'
    }
    
    return 'low'
  }
  
  /**
   * Gerar ID único para auditoria
   */
  private generateAuditId(): string {
    return `aud_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }
  
  /**
   * Obter estatísticas de segurança
   */
  getSecurityStats(): {
    totalRequests: number
    blockedRequests: number
    rateLimitedIPs: number
    auditLogs: number
    topBlockedPaths: Array<{ path: string; count: number }>
    riskDistribution: Record<AuditLog['riskLevel'], number>
  } {
    const totalRequests = auditLogs.length
    const blockedRequests = auditLogs.filter(log => !log.success).length
    const rateLimitedIPs = new Set(
      auditLogs
        .filter(log => log.action === 'RATE_LIMIT_EXCEEDED')
        .map(log => log.ip)
    ).size
    
    // Top paths bloqueados
    const blockedPaths = auditLogs
      .filter(log => !log.success)
      .reduce((acc, log) => {
        acc[log.path] = (acc[log.path] || 0) + 1
        return acc
      }, {} as Record<string, number>)
    
    const topBlockedPaths = Object.entries(blockedPaths)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([path, count]) => ({ path, count }))
    
    // Distribuição de risco
    const riskDistribution = auditLogs.reduce((acc, log) => {
      acc[log.riskLevel] = (acc[log.riskLevel] || 0) + 1
      return acc
    }, {} as Record<AuditLog['riskLevel'], number>)
    
    return {
      totalRequests,
      blockedRequests,
      rateLimitedIPs,
      auditLogs: auditLogs.length,
      topBlockedPaths,
      riskDistribution
    }
  }
  
  /**
   * Obter logs de auditoria com filtros
   */
  getAuditLogs(filters?: {
    area?: 'public' | 'buyer'
    userId?: string
    success?: boolean
    riskLevel?: AuditLog['riskLevel']
    since?: Date
    limit?: number
  }): AuditLog[] {
    let filtered = [...auditLogs]
    
    if (filters?.area) {
      filtered = filtered.filter(log => log.area === filters.area)
    }
    
    if (filters?.userId) {
      filtered = filtered.filter(log => log.userId === filters.userId)
    }
    
    if (filters?.success !== undefined) {
      filtered = filtered.filter(log => log.success === filters.success)
    }
    
    if (filters?.riskLevel) {
      filtered = filtered.filter(log => log.riskLevel === filters.riskLevel)
    }
    
    if (filters?.since) {
      filtered = filtered.filter(log => log.timestamp >= filters.since!)
    }
    
    // Ordenar por timestamp (mais recentes primeiro)
    filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    
    // Limitar resultados
    if (filters?.limit) {
      filtered = filtered.slice(0, filters.limit)
    }
    
    return filtered
  }
  
  /**
   * Limpar dados antigos
   */
  cleanup(olderThanHours: number = 24): void {
    const cutoff = new Date(Date.now() - olderThanHours * 60 * 60 * 1000)
    
    // Remover logs antigos
    const initialCount = auditLogs.length
    for (let i = auditLogs.length - 1; i >= 0; i--) {
      if (auditLogs[i].timestamp < cutoff) {
        auditLogs.splice(i, 1)
      }
    }
    
    // Limpar rate limit cache antigo
    const now = Date.now()
    for (const [key, value] of rateLimitStore.entries()) {
      if (value.resetTime < now && (!value.blocked || value.blocked < now)) {
        rateLimitStore.delete(key)
      }
    }
    
    console.log(`[SecurityMiddleware] Cleanup: Removidos ${initialCount - auditLogs.length} logs antigos`)
  }
  
  /**
   * Habilitar/desabilitar middleware
   */
  setEnabled(enabled: boolean): void {
    this.isEnabled = enabled
  }
}

// Instância singleton
export const securityMiddleware = SecurityMiddleware.getInstance()

// Utilidades para usar nos componentes
export function useSecurityContext() {
  return {
    checkAccess: (path: string, method: string = 'GET') => {
      // Simulação - em produção seria uma call real
      return true
    },
    getStats: () => securityMiddleware.getSecurityStats(),
    getLogs: (filters?: any) => securityMiddleware.getAuditLogs(filters)
  }
}