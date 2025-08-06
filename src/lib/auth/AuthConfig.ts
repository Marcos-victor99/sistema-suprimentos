/**
 * AuthConfig - Configuração centralizada para autenticação
 * Controla modo demo de forma determinística e segura
 */

export type AuthMode = 'supabase' | 'demo' | 'hybrid'

export interface AuthConfiguration {
  // Modo de operação principal
  mode: AuthMode
  
  // Configurações do modo demo
  demo: {
    enabled: boolean
    allowFallback: boolean // Se deve tentar demo quando Supabase falha
    showCredentials: boolean // Mostrar credenciais na tela de login
    sessionTimeout: number // Timeout da sessão demo em ms
  }
  
  // Configurações do Supabase
  supabase: {
    enabled: boolean
    requireValidConfig: boolean // Se deve validar URLs/keys obrigatoriamente
    maxRetries: number
    timeout: number
  }
  
  // Configurações de cache
  cache: {
    enabled: boolean
    timeout: number
    persistSession: boolean
  }
  
  // Configurações de debug
  debug: {
    enabled: boolean
    logLevel: 'minimal' | 'normal' | 'verbose'
    exposeGlobally: boolean // Expor UnifiedAuthService no window
  }
  
  // Configurações de segurança
  security: {
    requireHttps: boolean // Apenas em produção
    maxLoginAttempts: number
    lockoutDuration: number // em ms
  }
}

// Função para detectar configuração do ambiente
function detectEnvironmentConfig(): Partial<AuthConfiguration> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
  const isDemoPforced = import.meta.env.VITE_DEMO_MODE === 'true'
  const isProduction = import.meta.env.PROD
  const isDevelopment = import.meta.env.DEV
  
  // Verificar se tem configuração válida do Supabase
  const hasValidSupabaseConfig = !!(
    supabaseUrl && 
    supabaseKey && 
    !supabaseUrl.includes('demo') &&
    supabaseUrl !== 'https://demo-project.supabase.co' &&
    supabaseKey !== 'demo_anon_key_replace_with_real_key_in_production'
  )
  
  // Determinar modo baseado no ambiente
  let mode: AuthMode = 'demo' // padrão seguro
  
  if (isDemoPforced) {
    mode = 'demo'
  } else if (hasValidSupabaseConfig) {
    mode = 'supabase'
  } else if (isDevelopment) {
    // Em desenvolvimento, permitir hybrid mode
    mode = 'hybrid'
  }
  
  return {
    mode,
    demo: {
      enabled: mode === 'demo' || mode === 'hybrid',
      allowFallback: mode === 'hybrid' && isDevelopment,
      showCredentials: isDevelopment || mode === 'demo',
      sessionTimeout: isDevelopment ? 8 * 60 * 60 * 1000 : 1 * 60 * 60 * 1000, // 8h dev, 1h prod
    },
    supabase: {
      enabled: hasValidSupabaseConfig && (mode === 'supabase' || mode === 'hybrid'),
      requireValidConfig: isProduction,
      maxRetries: 3,
      timeout: 10000,
    },
    cache: {
      enabled: true,
      timeout: 5 * 60 * 1000, // 5 minutos
      persistSession: true,
    },
    debug: {
      enabled: isDevelopment,
      logLevel: isDevelopment ? 'verbose' : 'minimal',
      exposeGlobally: isDevelopment,
    },
    security: {
      requireHttps: isProduction && window.location.protocol === 'https:',
      maxLoginAttempts: 5,
      lockoutDuration: 15 * 60 * 1000, // 15 minutos
    }
  }
}

// Configuração padrão com valores seguros
const DEFAULT_CONFIG: AuthConfiguration = {
  mode: 'demo',
  demo: {
    enabled: true,
    allowFallback: false,
    showCredentials: false,
    sessionTimeout: 60 * 60 * 1000, // 1 hora
  },
  supabase: {
    enabled: false,
    requireValidConfig: true,
    maxRetries: 3,
    timeout: 10000,
  },
  cache: {
    enabled: true,
    timeout: 5 * 60 * 1000,
    persistSession: true,
  },
  debug: {
    enabled: false,
    logLevel: 'minimal',
    exposeGlobally: false,
  },
  security: {
    requireHttps: false,
    maxLoginAttempts: 5,
    lockoutDuration: 15 * 60 * 1000,
  }
}

// Classe para gerenciar configuração
export class AuthConfigManager {
  private static instance: AuthConfigManager | null = null
  private config: AuthConfiguration
  
  private constructor() {
    // Mesclar configuração padrão com detecção automática
    const envConfig = detectEnvironmentConfig()
    this.config = this.mergeConfig(DEFAULT_CONFIG, envConfig)
    
    // Validar configuração
    this.validateConfig()
    
    // Log da configuração detectada
    this.logConfig()
  }
  
  static getInstance(): AuthConfigManager {
    if (!this.instance) {
      this.instance = new AuthConfigManager()
    }
    return this.instance
  }
  
  getConfig(): AuthConfiguration {
    return { ...this.config }
  }
  
  getMode(): AuthMode {
    return this.config.mode
  }
  
  isDemoEnabled(): boolean {
    return this.config.demo.enabled
  }
  
  isSupabaseEnabled(): boolean {
    return this.config.supabase.enabled
  }
  
  shouldShowDemoCredentials(): boolean {
    return this.config.demo.enabled && this.config.demo.showCredentials
  }
  
  shouldAllowFallback(): boolean {
    return this.config.demo.allowFallback
  }
  
  isDebugEnabled(): boolean {
    return this.config.debug.enabled
  }
  
  getLogLevel(): 'minimal' | 'normal' | 'verbose' {
    return this.config.debug.logLevel
  }
  
  // Atualizar configuração (para testes ou configuração dinâmica)
  updateConfig(updates: Partial<AuthConfiguration>): void {
    this.config = this.mergeConfig(this.config, updates)
    this.validateConfig()
  }
  
  // Mesclar configurações
  private mergeConfig(base: AuthConfiguration, updates: Partial<AuthConfiguration>): AuthConfiguration {
    return {
      mode: updates.mode ?? base.mode,
      demo: { ...base.demo, ...updates.demo },
      supabase: { ...base.supabase, ...updates.supabase },
      cache: { ...base.cache, ...updates.cache },
      debug: { ...base.debug, ...updates.debug },
      security: { ...base.security, ...updates.security },
    }
  }
  
  // Validar configuração
  private validateConfig(): void {
    const { mode, demo, supabase, security } = this.config
    
    // Validações básicas
    if (mode === 'supabase' && !supabase.enabled) {
      console.warn('⚠️ Modo Supabase selecionado mas Supabase está desabilitado')
    }
    
    if (mode === 'demo' && !demo.enabled) {
      console.warn('⚠️ Modo Demo selecionado mas Demo está desabilitado')
    }
    
    if (supabase.requireValidConfig && supabase.enabled) {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
      const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
      
      if (!supabaseUrl || !supabaseKey) {
        throw new Error('❌ Configuração Supabase requerida mas não encontrada')
      }
    }
    
    if (security.requireHttps && window.location.protocol !== 'https:') {
      console.warn('⚠️ HTTPS requerido para produção mas não detectado')
    }
    
    // Validar timeouts
    if (demo.sessionTimeout < 60000) { // Mínimo 1 minuto
      console.warn('⚠️ Timeout de sessão demo muito baixo, ajustando para 1 minuto')
      this.config.demo.sessionTimeout = 60000
    }
    
    if (security.lockoutDuration < 30000) { // Mínimo 30 segundos
      console.warn('⚠️ Duração de lockout muito baixa, ajustando para 30 segundos')
      this.config.security.lockoutDuration = 30000
    }
  }
  
  // Log da configuração
  private logConfig(): void {
    if (!this.config.debug.enabled) return
    
    const logLevel = this.config.debug.logLevel
    
    if (logLevel === 'minimal') {
      console.log(`🔧 Auth configurado em modo: ${this.config.mode.toUpperCase()}`)
      return
    }
    
    console.group('🔧 Configuração de Autenticação')
    console.log('Modo:', this.config.mode.toUpperCase())
    console.log('Demo habilitado:', this.config.demo.enabled)
    console.log('Supabase habilitado:', this.config.supabase.enabled)
    console.log('Cache habilitado:', this.config.cache.enabled)
    console.log('Debug habilitado:', this.config.debug.enabled)
    
    if (logLevel === 'verbose') {
      console.log('Configuração completa:', this.config)
      console.log('Variáveis de ambiente:', {
        VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
        VITE_DEMO_MODE: import.meta.env.VITE_DEMO_MODE,
        NODE_ENV: import.meta.env.MODE,
        PROD: import.meta.env.PROD,
        DEV: import.meta.env.DEV,
      })
    }
    
    console.groupEnd()
  }
  
  // Método para exportar configuração (útil para debug)
  exportConfig(): string {
    return JSON.stringify(this.config, null, 2)
  }
  
  // Método para verificar se pode fazer login
  canAttemptLogin(): boolean {
    return this.config.demo.enabled || this.config.supabase.enabled
  }
  
  // Verificar qual método de login tentar primeiro
  getPrimaryLoginMethod(): 'demo' | 'supabase' | null {
    const { mode, demo, supabase } = this.config
    
    switch (mode) {
      case 'demo':
        return demo.enabled ? 'demo' : null
      case 'supabase':
        return supabase.enabled ? 'supabase' : null
      case 'hybrid':
        // Priorizar Supabase se disponível, senão demo
        if (supabase.enabled) return 'supabase'
        if (demo.enabled) return 'demo'
        return null
      default:
        return null
    }
  }
  
  // Verificar se deve tentar método secundário em caso de falha
  getSecondaryLoginMethod(): 'demo' | 'supabase' | null {
    const { mode, demo, supabase } = this.config
    
    if (mode !== 'hybrid' || !demo.allowFallback) {
      return null
    }
    
    const primary = this.getPrimaryLoginMethod()
    
    if (primary === 'supabase' && demo.enabled) {
      return 'demo'
    }
    
    if (primary === 'demo' && supabase.enabled) {
      return 'supabase'
    }
    
    return null
  }
}

// Export da instância singleton
export default AuthConfigManager.getInstance()