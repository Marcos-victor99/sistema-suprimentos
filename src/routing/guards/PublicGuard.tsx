/**
 * PublicGuard - Guard para área pública com proteção contra spam e abuse
 * Implementa rate limiting e detecta atividade suspeita
 */

import React, { ReactNode, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { SecurityLogger } from './SecurityLogger'

export interface PublicGuardProps {
  children: ReactNode
  rateLimitConfig?: {
    maxRequests: number
    windowMs: number
    message?: string
  }
  enableDDoSProtection?: boolean
  blockSuspiciousActivity?: boolean
  allowedCountries?: string[]
  blockedUserAgents?: string[]
  className?: string
}

interface RateLimitEntry {
  count: number
  resetTime: number
  blocked: boolean
  firstRequest: number
}

interface SuspiciousActivityPattern {
  type: 'rapid_form_submission' | 'multiple_tracking_queries' | 'bot_pattern' | 'unusual_navigation'
  count: number
  timestamps: number[]
  score: number
}

class PublicSecurityService {
  private static instance: PublicSecurityService
  private rateLimitMap = new Map<string, RateLimitEntry>()
  private suspiciousActivityMap = new Map<string, SuspiciousActivityPattern[]>()
  private blockedIPs = new Set<string>()
  private allowedPaths = new Set([
    '/',
    '/solicitar',
    '/rastrear',
    '/sobre',
    '/contato',
    '/login/comprador',
    '/api/health'
  ])
  
  static getInstance(): PublicSecurityService {
    if (!PublicSecurityService.instance) {
      PublicSecurityService.instance = new PublicSecurityService()
    }
    return PublicSecurityService.instance
  }
  
  constructor() {
    // Limpar dados antigos periodicamente
    setInterval(() => this.cleanup(), 5 * 60 * 1000) // A cada 5 minutos
  }
  
  /**
   * Verificar rate limiting
   */
  checkRateLimit(
    identifier: string, 
    maxRequests: number = 100, 
    windowMs: number = 60000
  ): { allowed: boolean; remaining: number; resetTime: number } {
    const now = Date.now()
    const entry = this.rateLimitMap.get(identifier)
    
    if (!entry || now > entry.resetTime) {
      // Nova janela de tempo
      const newEntry: RateLimitEntry = {
        count: 1,
        resetTime: now + windowMs,
        blocked: false,
        firstRequest: now
      }
      this.rateLimitMap.set(identifier, newEntry)
      
      return {
        allowed: true,
        remaining: maxRequests - 1,
        resetTime: newEntry.resetTime
      }
    }
    
    // Incrementar contador
    entry.count++
    
    if (entry.count > maxRequests) {
      entry.blocked = true
      
      // Log como violação de segurança se passar muito do limite
      if (entry.count > maxRequests * 2) {
        SecurityLogger.logSecurityViolation({
          type: 'rate_limit',
          details: {
            identifier,
            requests: entry.count,
            maxAllowed: maxRequests,
            windowMs,
            duration: now - entry.firstRequest
          }
        })
      }
      
      return {
        allowed: false,
        remaining: 0,
        resetTime: entry.resetTime
      }
    }
    
    return {
      allowed: true,
      remaining: maxRequests - entry.count,
      resetTime: entry.resetTime
    }
  }
  
  /**
   * Detectar atividade suspeita
   */
  detectSuspiciousActivity(
    identifier: string, 
    activityType: SuspiciousActivityPattern['type'],
    metadata?: Record<string, any>
  ): { suspicious: boolean; score: number; shouldBlock: boolean } {
    const now = Date.now()
    const activities = this.suspiciousActivityMap.get(identifier) || []
    
    // Encontrar ou criar padrão de atividade
    let pattern = activities.find(a => a.type === activityType)
    if (!pattern) {
      pattern = {
        type: activityType,
        count: 0,
        timestamps: [],
        score: 0
      }
      activities.push(pattern)
      this.suspiciousActivityMap.set(identifier, activities)
    }
    
    // Adicionar timestamp e calcular score
    pattern.count++
    pattern.timestamps.push(now)
    
    // Manter apenas timestamps dos últimos 10 minutos
    const tenMinutesAgo = now - 10 * 60 * 1000
    pattern.timestamps = pattern.timestamps.filter(t => t > tenMinutesAgo)
    pattern.count = pattern.timestamps.length
    
    // Calcular score baseado no tipo de atividade e frequência
    pattern.score = this.calculateSuspiciousScore(pattern, metadata)
    
    const suspicious = pattern.score > 50
    const shouldBlock = pattern.score > 80
    
    if (suspicious) {
      SecurityLogger.logSecurityViolation({
        type: 'suspicious_activity',
        details: {
          identifier,
          activityType,
          count: pattern.count,
          score: pattern.score,
          blocked: shouldBlock,
          metadata
        }
      })
    }
    
    if (shouldBlock) {
      this.blockedIPs.add(identifier)
    }
    
    return { suspicious, score: pattern.score, shouldBlock }
  }
  
  /**
   * Calcular score de suspeição
   */
  private calculateSuspiciousScore(
    pattern: SuspiciousActivityPattern, 
    metadata?: Record<string, any>
  ): number {
    let score = 0
    const now = Date.now()
    
    // Score base por tipo de atividade
    const baseScores = {
      'rapid_form_submission': 30,
      'multiple_tracking_queries': 20,
      'bot_pattern': 40,
      'unusual_navigation': 15
    }
    
    score += baseScores[pattern.type] || 10
    
    // Score por frequência
    if (pattern.count > 20) score += 30
    else if (pattern.count > 10) score += 15
    else if (pattern.count > 5) score += 5
    
    // Score por intervalo entre requests
    if (pattern.timestamps.length >= 2) {
      const intervals = pattern.timestamps
        .slice(-10) // Últimos 10 requests
        .reduce((acc, curr, index, arr) => {
          if (index === 0) return acc
          acc.push(curr - arr[index - 1])
          return acc
        }, [] as number[])
      
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length
      
      // Muito rápido = suspeito
      if (avgInterval < 1000) score += 25 // < 1 segundo
      else if (avgInterval < 5000) score += 15 // < 5 segundos
      else if (avgInterval < 10000) score += 5 // < 10 segundos
    }
    
    // Score adicional baseado em metadata
    if (metadata) {
      if (metadata.userAgent && this.isSuspiciousUserAgent(metadata.userAgent)) {
        score += 20
      }
      
      if (metadata.referer && this.isSuspiciousReferer(metadata.referer)) {
        score += 15
      }
      
      if (metadata.formData && this.hasSuspiciousFormData(metadata.formData)) {
        score += 25
      }
    }
    
    return Math.min(score, 100) // Cap em 100
  }
  
  /**
   * Verificar se User Agent é suspeito
   */
  private isSuspiciousUserAgent(userAgent: string): boolean {
    const suspiciousPatterns = [
      /bot/i,
      /crawler/i,
      /spider/i,
      /scraper/i,
      /python-requests/i,
      /curl/i,
      /wget/i,
      /postman/i
    ]
    
    return suspiciousPatterns.some(pattern => pattern.test(userAgent))
  }
  
  /**
   * Verificar se referer é suspeito
   */
  private isSuspiciousReferer(referer: string): boolean {
    // Implementar lógica baseada em referers maliciosos conhecidos
    const suspiciousDomains = ['malicious-site.com', 'spam-domain.net']
    return suspiciousDomains.some(domain => referer.includes(domain))
  }
  
  /**
   * Verificar se dados do form são suspeitos
   */
  private hasSuspiciousFormData(formData: Record<string, any>): boolean {
    const suspiciousPatterns = [
      /<script/i,
      /javascript:/i,
      /onload=/i,
      /onclick=/i,
      /eval\(/i,
      /union select/i,
      /drop table/i
    ]
    
    const dataString = JSON.stringify(formData).toLowerCase()
    return suspiciousPatterns.some(pattern => pattern.test(dataString))
  }
  
  /**
   * Verificar se IP está bloqueado
   */
  isBlocked(identifier: string): boolean {
    return this.blockedIPs.has(identifier)
  }
  
  /**
   * Limpar dados antigos
   */
  private cleanup(): void {
    const now = Date.now()
    
    // Limpar rate limits expirados
    for (const [key, entry] of this.rateLimitMap.entries()) {
      if (now > entry.resetTime) {
        this.rateLimitMap.delete(key)
      }
    }
    
    // Limpar atividades antigas (mais de 1 hora)
    const oneHourAgo = now - 60 * 60 * 1000
    for (const [key, activities] of this.suspiciousActivityMap.entries()) {
      const filteredActivities = activities
        .map(activity => ({
          ...activity,
          timestamps: activity.timestamps.filter(t => t > oneHourAgo)
        }))
        .filter(activity => activity.timestamps.length > 0)
      
      if (filteredActivities.length === 0) {
        this.suspiciousActivityMap.delete(key)
      } else {
        this.suspiciousActivityMap.set(key, filteredActivities)
      }
    }
  }
  
  /**
   * Obter estatísticas
   */
  getStats() {
    return {
      activeSessions: this.rateLimitMap.size,
      blockedIPs: this.blockedIPs.size,
      suspiciousActivities: Array.from(this.suspiciousActivityMap.values())
        .reduce((acc, activities) => acc + activities.length, 0)
    }
  }
}

export function PublicGuard({
  children,
  rateLimitConfig = {
    maxRequests: 100,
    windowMs: 60000,
    message: 'Muitas solicitações. Tente novamente em alguns minutos.'
  },
  enableDDoSProtection = true,
  blockSuspiciousActivity = true,
  className = ''
}: PublicGuardProps) {
  const location = useLocation()
  const [blocked, setBlocked] = useState(false)
  const [blockReason, setBlockReason] = useState('')
  const [retryAfter, setRetryAfter] = useState(0)
  
  const securityService = PublicSecurityService.getInstance()
  
  useEffect(() => {
    // Obter identificador do cliente (IP simulado + fingerprint)
    const getClientIdentifier = () => {
      const fingerprint = [
        navigator.userAgent,
        navigator.language,
        screen.width + 'x' + screen.height,
        new Date().getTimezoneOffset()
      ].join('|')
      
      return btoa(fingerprint).slice(0, 16)
    }
    
    const clientId = getClientIdentifier()
    
    // Verificar se está bloqueado
    if (securityService.isBlocked(clientId)) {
      setBlocked(true)
      setBlockReason('Atividade suspeita detectada')
      return
    }
    
    // Verificar rate limiting
    const rateLimit = securityService.checkRateLimit(
      clientId,
      rateLimitConfig.maxRequests,
      rateLimitConfig.windowMs
    )
    
    if (!rateLimit.allowed) {
      setBlocked(true)
      setBlockReason(rateLimitConfig.message || 'Rate limit excedido')
      setRetryAfter(Math.ceil((rateLimit.resetTime - Date.now()) / 1000))
      return
    }
    
    // Detectar atividade suspeita se habilitado
    if (blockSuspiciousActivity) {
      const suspiciousCheck = securityService.detectSuspiciousActivity(
        clientId,
        'unusual_navigation',
        {
          path: location.pathname,
          userAgent: navigator.userAgent,
          timestamp: Date.now()
        }
      )
      
      if (suspiciousCheck.shouldBlock) {
        setBlocked(true)
        setBlockReason('Atividade suspeita detectada')
        return
      }
    }
    
    // Se chegou até aqui, não está bloqueado
    setBlocked(false)
    
  }, [location.pathname, rateLimitConfig, blockSuspiciousActivity])
  
  if (blocked) {
    return (
      <div className={`flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 ${className}`}>
        <div className="text-center max-w-md">
          <div className="text-8xl mb-6">🛡️</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Acesso Bloqueado</h1>
          <p className="text-gray-600 mb-6">
            {blockReason}
          </p>
          
          {retryAfter > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-yellow-800">
                Tente novamente em <strong>{retryAfter}</strong> segundos
              </p>
            </div>
          )}
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-2">Por que fui bloqueado?</p>
              <ul className="text-left space-y-1">
                <li>• Muitas solicitações em pouco tempo</li>
                <li>• Navegação suspeita detectada</li>
                <li>• Proteção contra atividades automatizadas</li>
              </ul>
            </div>
          </div>
          
          <div className="space-y-3">
            <button
              onClick={() => window.location.reload()}
              className="block w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Tentar Novamente
            </button>
            
            <button
              onClick={() => window.location.href = '/contato'}
              className="block w-full px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Entrar em Contato
            </button>
          </div>
        </div>
      </div>
    )
  }
  
  return <>{children}</>
}

/**
 * Hook para usar funcionalidades de segurança pública
 */
export function usePublicSecurity() {
  const securityService = PublicSecurityService.getInstance()
  
  const reportSuspiciousActivity = (
    activityType: SuspiciousActivityPattern['type'],
    metadata?: Record<string, any>
  ) => {
    const clientId = btoa([
      navigator.userAgent,
      navigator.language,
      screen.width + 'x' + screen.height
    ].join('|')).slice(0, 16)
    
    return securityService.detectSuspiciousActivity(clientId, activityType, metadata)
  }
  
  const checkRateLimit = (maxRequests?: number, windowMs?: number) => {
    const clientId = btoa(navigator.userAgent).slice(0, 16)
    return securityService.checkRateLimit(clientId, maxRequests, windowMs)
  }
  
  return {
    reportSuspiciousActivity,
    checkRateLimit,
    getStats: () => securityService.getStats()
  }
}

export default PublicGuard