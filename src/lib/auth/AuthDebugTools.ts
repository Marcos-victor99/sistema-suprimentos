/**
 * AuthDebugTools - Ferramentas avançadas de debug para autenticação
 * Sistema completo de diagnóstico, troubleshooting e monitoramento
 */

import { useQuery, useQueryClient } from '@tanstack/react-query'
import { UnifiedAuthService, AuthConfigManager, AuthErrorHandler } from '@/lib/auth'
import { AUTH_QUERY_KEYS } from './AuthQueries'
import type { Usuario } from '@/features/auth/types'

// Interface para informações de debug completas
export interface AuthDebugInfo {
  // Estado atual
  currentState: {
    user: Usuario | null
    session: any
    isAuthenticated: boolean
    isInitialized: boolean
    timestamp: string
  }
  
  // Configuração
  configuration: {
    mode: string
    isDemoEnabled: boolean
    isSupabaseEnabled: boolean
    shouldShowCredentials: boolean
    canAttemptLogin: boolean
    primaryMethod: string | null
    secondaryMethod: string | null
    config: any
  }
  
  // Cache e queries
  cacheInfo: {
    queryKeys: string[]
    cachedData: Record<string, any>
    cacheSize: number
    staleQueries: string[]
    invalidQueries: string[]
  }
  
  // Erros e estatísticas
  errorInfo: {
    recentErrors: Array<{
      operation: string
      type: string
      count: number
      lastSeen: Date
    }>
    totalErrors: number
    errorsByType: Record<string, number>
    mostCommonError: string | null
  }
  
  // Ambiente e sistema
  environment: {
    mode: string
    isDevelopment: boolean
    isProduction: boolean
    userAgent: string
    url: string
    timestamp: string
    supabaseConfig: {
      url: string
      hasValidKey: boolean
      isDemo: boolean
    }
  }
  
  // Performance
  performance: {
    lastLoginTime: number | null
    averageResponseTime: number
    queryTimes: Record<string, number>
    slowQueries: string[]
  }
  
  // Ações de debug disponíveis
  actions: string[]
}

// Classe principal para debug tools
export class AuthDebugTools {
  private static performanceTracker: Map<string, number[]> = new Map()
  private static lastOperationTimes: Map<string, number> = new Map()
  
  /**
   * Obter informações completas de debug
   */
  static getCompleteDebugInfo(): AuthDebugInfo {
    const configManager = AuthConfigManager
    const config = configManager.getConfig()
    
    return {
      currentState: {
        user: UnifiedAuthService.getCurrentUser(),
        session: UnifiedAuthService.getCurrentSession(),
        isAuthenticated: UnifiedAuthService.isAuthenticated(),
        isInitialized: UnifiedAuthService.isInitialized(),
        timestamp: new Date().toISOString(),
      },
      
      configuration: {
        mode: config.mode,
        isDemoEnabled: configManager.isDemoEnabled(),
        isSupabaseEnabled: configManager.isSupabaseEnabled(),
        shouldShowCredentials: configManager.shouldShowDemoCredentials(),
        canAttemptLogin: configManager.canAttemptLogin(),
        primaryMethod: configManager.getPrimaryLoginMethod(),
        secondaryMethod: configManager.getSecondaryLoginMethod(),
        config: config,
      },
      
      cacheInfo: this.getCacheInfo(),
      errorInfo: this.getErrorInfo(),
      environment: this.getEnvironmentInfo(),
      performance: this.getPerformanceInfo(),
      actions: this.getAvailableActions(),
    }
  }
  
  /**
   * Informações do cache React Query
   */
  private static getCacheInfo() {
    // Note: Esta implementação seria chamada dentro de um hook React
    // Por agora, retornamos dados mockados
    return {
      queryKeys: [],
      cachedData: {},
      cacheSize: 0,
      staleQueries: [],
      invalidQueries: [],
    }
  }
  
  /**
   * Informações de erro
   */
  private static getErrorInfo() {
    const errorStats = AuthErrorHandler.getErrorStats()
    const totalErrors = errorStats.reduce((sum, stat) => sum + stat.count, 0)
    
    const errorsByType: Record<string, number> = {}
    let mostCommonError: string | null = null
    let maxCount = 0
    
    errorStats.forEach(stat => {
      errorsByType[stat.type] = (errorsByType[stat.type] || 0) + stat.count
      
      if (stat.count > maxCount) {
        maxCount = stat.count
        mostCommonError = stat.type
      }
    })
    
    return {
      recentErrors: errorStats,
      totalErrors,
      errorsByType,
      mostCommonError,
    }
  }
  
  /**
   * Informações do ambiente
   */
  private static getEnvironmentInfo() {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''
    
    return {
      mode: import.meta.env.MODE || 'unknown',
      isDevelopment: import.meta.env.DEV === true,
      isProduction: import.meta.env.PROD === true,
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'Unknown',
      url: typeof window !== 'undefined' ? window.location.href : 'Unknown',
      timestamp: new Date().toISOString(),
      supabaseConfig: {
        url: supabaseUrl,
        hasValidKey: !!(supabaseKey && supabaseKey !== 'demo_anon_key_replace_with_real_key_in_production'),
        isDemo: supabaseUrl.includes('demo') || supabaseUrl === 'https://demo-project.supabase.co',
      },
    }
  }
  
  /**
   * Informações de performance
   */
  private static getPerformanceInfo() {
    const loginTime = this.lastOperationTimes.get('login')
    const queryTimes: Record<string, number> = {}
    const slowQueries: string[] = []
    
    // Calcular tempo médio de resposta
    let totalTime = 0
    let totalOperations = 0
    
    for (const [operation, times] of this.performanceTracker.entries()) {
      const avgTime = times.reduce((sum, time) => sum + time, 0) / times.length
      queryTimes[operation] = avgTime
      
      totalTime += times.reduce((sum, time) => sum + time, 0)
      totalOperations += times.length
      
      // Considerar queries lentas (>2s)
      if (avgTime > 2000) {
        slowQueries.push(operation)
      }
    }
    
    const averageResponseTime = totalOperations > 0 ? totalTime / totalOperations : 0
    
    return {
      lastLoginTime: loginTime || null,
      averageResponseTime,
      queryTimes,
      slowQueries,
    }
  }
  
  /**
   * Ações de debug disponíveis
   */
  private static getAvailableActions(): string[] {
    return [
      'clearErrorStats',
      'clearCache',
      'refreshSession',
      'testConnection',
      'validateConfig',
      'exportLogs',
      'simulateError',
      'benchmarkLogin',
    ]
  }
  
  /**
   * Rastrear performance de operação
   */
  static trackPerformance(operation: string, startTime: number): void {
    const endTime = performance.now()
    const duration = endTime - startTime
    
    if (!this.performanceTracker.has(operation)) {
      this.performanceTracker.set(operation, [])
    }
    
    const times = this.performanceTracker.get(operation)!
    times.push(duration)
    
    // Manter apenas os últimos 10 tempos
    if (times.length > 10) {
      times.shift()
    }
    
    this.lastOperationTimes.set(operation, duration)
  }
  
  /**
   * Executar ação de debug
   */
  static async executeDebugAction(action: string, ...args: any[]): Promise<any> {
    switch (action) {
      case 'clearErrorStats':
        AuthErrorHandler.clearErrorCounts()
        return { success: true, message: 'Estatísticas de erro limpas' }
        
      case 'clearCache':
        // Seria implementado dentro de um hook com acesso ao QueryClient
        return { success: false, message: 'Use useAuthDebug().clearCache()' }
        
      case 'refreshSession':
        try {
          await UnifiedAuthService.refreshSession()
          return { success: true, message: 'Sessão renovada com sucesso' }
        } catch (error) {
          return { 
            success: false, 
            message: `Erro ao renovar sessão: ${error instanceof Error ? error.message : 'Desconhecido'}` 
          }
        }
        
      case 'testConnection':
        return await this.testConnection()
        
      case 'validateConfig':
        return this.validateConfiguration()
        
      case 'exportLogs':
        return this.exportDebugLogs()
        
      case 'simulateError':
        return this.simulateError(args[0] || 'NETWORK_ERROR')
        
      case 'benchmarkLogin':
        return await this.benchmarkLogin()
        
      default:
        return { success: false, message: `Ação desconhecida: ${action}` }
    }
  }
  
  /**
   * Testar conexão com serviços
   */
  private static async testConnection() {
    const results = {
      supabase: { success: false, time: 0, error: null },
      demo: { success: true, time: 0, error: null },
    }
    
    // Teste Supabase
    if (AuthConfigManager.isSupabaseEnabled()) {
      const startTime = performance.now()
      try {
        // Teste simples de conexão
        await fetch(import.meta.env.VITE_SUPABASE_URL + '/rest/v1/', {
          method: 'HEAD',
          headers: {
            'apikey': import.meta.env.VITE_SUPABASE_ANON_KEY,
          },
        })
        results.supabase.success = true
        results.supabase.time = performance.now() - startTime
      } catch (error) {
        results.supabase.error = error instanceof Error ? error.message : 'Erro desconhecido'
        results.supabase.time = performance.now() - startTime
      }
    }
    
    return results
  }
  
  /**
   * Validar configuração
   */
  private static validateConfiguration() {
    const config = AuthConfigManager.getConfig()
    const issues: string[] = []
    const warnings: string[] = []
    
    // Validações
    if (config.mode === 'supabase' && !AuthConfigManager.isSupabaseEnabled()) {
      issues.push('Modo Supabase selecionado mas Supabase não está habilitado')
    }
    
    if (config.mode === 'demo' && !AuthConfigManager.isDemoEnabled()) {
      issues.push('Modo Demo selecionado mas Demo não está habilitado')
    }
    
    if (import.meta.env.PROD && config.mode === 'demo') {
      warnings.push('Aplicação em produção usando modo demo')
    }
    
    if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL.includes('demo')) {
      warnings.push('URL do Supabase não configurada ou usando valores demo')
    }
    
    return {
      isValid: issues.length === 0,
      issues,
      warnings,
      config,
    }
  }
  
  /**
   * Exportar logs de debug
   */
  private static exportDebugLogs() {
    const debugInfo = this.getCompleteDebugInfo()
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const filename = `auth-debug-${timestamp}.json`
    
    const logData = {
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      debugInfo,
    }
    
    if (typeof window !== 'undefined') {
      const blob = new Blob([JSON.stringify(logData, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }
    
    return {
      success: true,
      filename,
      size: JSON.stringify(logData).length,
    }
  }
  
  /**
   * Simular erro para teste
   */
  private static simulateError(errorType: string) {
    const context = AuthErrorHandler.createContext('debug_simulation')
    const error = new Error(`Erro simulado: ${errorType}`)
    
    AuthErrorHandler.handle(error, context)
    
    return {
      success: true,
      message: `Erro ${errorType} simulado com sucesso`,
      context,
    }
  }
  
  /**
   * Benchmark de performance de login
   */
  private static async benchmarkLogin() {
    if (!AuthConfigManager.isDemoEnabled()) {
      return {
        success: false,
        message: 'Benchmark disponível apenas em modo demo',
      }
    }
    
    const credentials = { email: 'admin@empresa.com', password: 'admin123' }
    const results = []
    
    for (let i = 0; i < 5; i++) {
      const startTime = performance.now()
      
      try {
        await UnifiedAuthService.signIn(credentials.email, credentials.password)
        await UnifiedAuthService.signOut()
        
        const time = performance.now() - startTime
        results.push({ success: true, time })
      } catch (error) {
        results.push({ 
          success: false, 
          time: performance.now() - startTime,
          error: error instanceof Error ? error.message : 'Desconhecido'
        })
      }
    }
    
    const successfulRuns = results.filter(r => r.success)
    const avgTime = successfulRuns.length > 0 
      ? successfulRuns.reduce((sum, r) => sum + r.time, 0) / successfulRuns.length 
      : 0
    
    return {
      success: true,
      runs: results.length,
      successfulRuns: successfulRuns.length,
      averageTime: avgTime,
      results,
    }
  }
}

/**
 * Hook para usar ferramentas de debug (versão React)
 */
export function useAuthDebug() {
  const queryClient = useQueryClient()
  
  // Query para obter informações de debug em tempo real
  const debugQuery = useQuery({
    queryKey: ['auth', 'debug', 'info'],
    queryFn: () => AuthDebugTools.getCompleteDebugInfo(),
    refetchInterval: AuthConfigManager.isDebugEnabled() ? 2000 : false, // Atualizar a cada 2s em debug
    enabled: AuthConfigManager.isDebugEnabled(),
  })
  
  // Função para obter informações do cache React Query
  const getCacheInfo = () => {
    const queryCache = queryClient.getQueryCache()
    const queries = queryCache.getAll()
    
    const queryKeys = queries.map(query => JSON.stringify(query.queryKey))
    const cachedData: Record<string, any> = {}
    const staleQueries: string[] = []
    const invalidQueries: string[] = []
    
    queries.forEach(query => {
      const key = JSON.stringify(query.queryKey)
      cachedData[key] = {
        data: query.state.data,
        status: query.state.status,
        dataUpdatedAt: query.state.dataUpdatedAt,
        error: query.state.error,
      }
      
      if (query.isStale()) {
        staleQueries.push(key)
      }
      
      if (query.state.status === 'error') {
        invalidQueries.push(key)
      }
    })
    
    return {
      queryKeys,
      cachedData,
      cacheSize: queries.length,
      staleQueries,
      invalidQueries,
    }
  }
  
  // Ações específicas do React Query
  const clearCache = () => {
    queryClient.clear()
    return { success: true, message: 'Cache limpo com sucesso' }
  }
  
  const invalidateAllQueries = () => {
    queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEYS.all })
    return { success: true, message: 'Queries invalidadas com sucesso' }
  }
  
  const refetchAllQueries = () => {
    queryClient.refetchQueries({ queryKey: AUTH_QUERY_KEYS.all })
    return { success: true, message: 'Queries atualizadas com sucesso' }
  }
  
  // Executar ações de debug com suporte ao QueryClient
  const executeAction = async (action: string, ...args: any[]) => {
    if (action === 'clearCache') {
      return clearCache()
    } else if (action === 'invalidateQueries') {
      return invalidateAllQueries()
    } else if (action === 'refetchQueries') {
      return refetchAllQueries()
    } else {
      return AuthDebugTools.executeDebugAction(action, ...args)
    }
  }
  
  return {
    // Dados de debug
    debugInfo: debugQuery.data,
    isLoading: debugQuery.isLoading,
    error: debugQuery.error,
    refetch: debugQuery.refetch,
    
    // Informações específicas do cache
    cacheInfo: getCacheInfo(),
    
    // Ações
    executeAction,
    clearCache,
    invalidateAllQueries,
    refetchAllQueries,
    
    // Utilitários
    exportLogs: () => AuthDebugTools.executeDebugAction('exportLogs'),
    validateConfig: () => AuthDebugTools.executeDebugAction('validateConfig'),
    testConnection: () => AuthDebugTools.executeDebugAction('testConnection'),
    
    // Ferramentas diretas
    AuthDebugTools,
  }
}