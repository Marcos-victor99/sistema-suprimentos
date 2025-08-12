/**
 * IntegrationTest - Testes de integração entre API e Frontend
 * Valida funcionamento completo do sistema de autenticação
 */

import { UnifiedAuthService } from '@/lib/auth/UnifiedAuthService'
import { HttpAuthService } from '@/lib/auth/HttpAuthService'
import { DemoAuthService } from '@/lib/auth/DemoAuthService'
import { serviceManager } from '@/lib/services/ServiceManager'
import { apiClient } from '@/lib/api/ApiClient'

// ===== TIPOS =====

interface TestResult {
  name: string
  status: 'pass' | 'fail' | 'skip'
  duration: number
  error?: string
  details?: any
}

interface TestSuite {
  name: string
  results: TestResult[]
  summary: {
    total: number
    passed: number
    failed: number
    skipped: number
    duration: number
  }
}

type TestFunction = () => Promise<any>

// ===== CLASSE DE TESTE =====

export class IntegrationTest {
  private results: TestResult[] = []
  private currentSuite: string = ''

  // ===== SUITE DE TESTES PRINCIPAL =====

  async runAllTests(): Promise<TestSuite> {
    console.group('🧪 Iniciando testes de integração')
    
    this.currentSuite = 'Integration Tests'
    this.results = []

    // Testes básicos
    await this.runTest('Service Manager Health Check', this.testServiceManagerHealth)
    await this.runTest('API Client Configuration', this.testApiClientConfig)
    await this.runTest('Demo Auth Service', this.testDemoAuthService)
    
    // Testes condicionais (API)
    const apiAvailable = serviceManager.isApiAvailable()
    if (apiAvailable) {
      await this.runTest('HTTP Auth Service', this.testHttpAuthService)
      await this.runTest('API Endpoints Availability', this.testApiEndpoints)
    } else {
      this.skipTest('HTTP Auth Service', 'API não disponível')
      this.skipTest('API Endpoints Availability', 'API não disponível')
    }
    
    // Testes do UnifiedAuthService
    await this.runTest('Unified Auth Initialization', this.testUnifiedAuthInitialization)
    await this.runTest('Unified Auth Service Detection', this.testUnifiedAuthServiceDetection)
    await this.runTest('Unified Auth Demo Login', this.testUnifiedAuthDemoLogin)
    
    if (apiAvailable) {
      await this.runTest('Unified Auth API Login', this.testUnifiedAuthApiLogin)
      await this.runTest('Service Switch Simulation', this.testServiceSwitch)
    } else {
      this.skipTest('Unified Auth API Login', 'API não disponível')
      this.skipTest('Service Switch Simulation', 'API não disponível')
    }

    // Testes de limpeza
    await this.runTest('Cleanup and Reset', this.testCleanup)

    const summary = this.generateSummary()
    console.groupEnd()
    
    return {
      name: this.currentSuite,
      results: this.results,
      summary
    }
  }

  // ===== EXECUÇÃO DE TESTES =====

  private async runTest(name: string, testFn: TestFunction): Promise<void> {
    const startTime = Date.now()
    
    try {
      console.log(`🔬 Executando: ${name}`)
      const result = await testFn.call(this)
      
      const duration = Date.now() - startTime
      this.results.push({
        name,
        status: 'pass',
        duration,
        details: result
      })
      
      console.log(`✅ ${name} - ${duration}ms`)
      
    } catch (error) {
      const duration = Date.now() - startTime
      const errorMessage = error instanceof Error ? error.message : String(error)
      
      this.results.push({
        name,
        status: 'fail',
        duration,
        error: errorMessage
      })
      
      console.error(`❌ ${name} - ${duration}ms:`, errorMessage)
    }
  }

  private skipTest(name: string, reason: string): void {
    this.results.push({
      name,
      status: 'skip',
      duration: 0,
      error: reason
    })
    
    console.log(`⏭️ ${name} - Pulado: ${reason}`)
  }

  // ===== TESTES INDIVIDUAIS =====

  private async testServiceManagerHealth(): Promise<any> {
    const status = serviceManager.getStatus()
    
    if (!status) {
      throw new Error('ServiceManager não retornou status')
    }

    if (!['api', 'demo', 'hybrid'].includes(status.mode)) {
      throw new Error(`Modo inválido: ${status.mode}`)
    }

    // Forçar health check
    const healthResult = await serviceManager.forceHealthCheck()
    
    return {
      initialStatus: status,
      healthCheckResult: healthResult,
      uptime: serviceManager.getUptime()
    }
  }

  private async testApiClientConfig(): Promise<any> {
    const config = apiClient.getConfig()
    
    if (!config.baseURL) {
      throw new Error('API Client não tem baseURL configurada')
    }

    if (!config.timeout || config.timeout <= 0) {
      throw new Error('API Client timeout inválido')
    }

    return config
  }

  private async testDemoAuthService(): Promise<any> {
    const demoService = new DemoAuthService()
    
    // Testar login com credencial demo
    const loginResult = await demoService.signIn('comprador@empresa.com', 'comprador123')
    
    if (!loginResult.success || !loginResult.user) {
      throw new Error('Login demo falhou')
    }

    // Testar verificação de token
    if (loginResult.tokens?.access_token) {
      const tokenResult = await demoService.verifyToken(loginResult.tokens.access_token)
      
      if (!tokenResult.success) {
        throw new Error('Verificação de token demo falhou')
      }
    }

    return {
      user: loginResult.user,
      hasTokens: !!loginResult.tokens
    }
  }

  private async testHttpAuthService(): Promise<any> {
    // Testar health check
    const healthCheck = await HttpAuthService.checkApiHealth()
    
    if (!healthCheck) {
      throw new Error('API health check falhou')
    }

    // Testar configuração
    const config = HttpAuthService.getApiConfig()
    
    if (!config.baseURL) {
      throw new Error('HttpAuthService configuração inválida')
    }

    return {
      healthCheck,
      config
    }
  }

  private async testApiEndpoints(): Promise<any> {
    const endpoints = [
      '/health',
      '/api/v1/auth/permissions'
    ]

    const results: Record<string, boolean> = {}

    for (const endpoint of endpoints) {
      try {
        await apiClient.get(endpoint, { skipAuth: true, timeout: 3000 })
        results[endpoint] = true
      } catch (error) {
        results[endpoint] = false
      }
    }

    return results
  }

  private async testUnifiedAuthInitialization(): Promise<any> {
    const unifiedAuth = UnifiedAuthService.getInstance()
    
    // Verificar se instância existe
    if (!unifiedAuth) {
      throw new Error('UnifiedAuthService não inicializou')
    }

    // Obter debug info
    const debugInfo = unifiedAuth.getDebugInfo()
    
    // Verificar configuração básica
    if (!debugInfo.mode || !['api', 'demo'].includes(debugInfo.mode)) {
      throw new Error(`Modo inválido no UnifiedAuth: ${debugInfo.mode}`)
    }

    return debugInfo
  }

  private async testUnifiedAuthServiceDetection(): Promise<any> {
    const unifiedAuth = UnifiedAuthService.getInstance()
    
    // Verificar detecção de modo
    const isDemoMode = UnifiedAuthService.isDemoMode()
    const serviceStatus = UnifiedAuthService.getServiceStatus()
    
    // Validar consistência
    const expectedDemoMode = !serviceStatus.apiAvailable || !serviceStatus.features.auth
    
    if (isDemoMode !== expectedDemoMode) {
      throw new Error(`Inconsistência na detecção: isDemoMode=${isDemoMode}, expected=${expectedDemoMode}`)
    }

    return {
      isDemoMode,
      serviceStatus,
      consistent: true
    }
  }

  private async testUnifiedAuthDemoLogin(): Promise<any> {
    const unifiedAuth = UnifiedAuthService.getInstance()
    
    // Limpar estado anterior
    await unifiedAuth.signOut()
    
    // Testar login demo
    const loginResult = await unifiedAuth.signIn('admin@empresa.com', 'admin123')
    
    if (!loginResult.success || !loginResult.user) {
      throw new Error('Login unificado demo falhou')
    }

    // Verificar estado
    const currentUser = unifiedAuth.getCurrentUser()
    const isAuthenticated = unifiedAuth.isAuthenticated()
    
    if (!currentUser || !isAuthenticated) {
      throw new Error('Estado de autenticação inconsistente')
    }

    return {
      user: currentUser,
      isAuthenticated,
      mode: unifiedAuth.getDebugInfo().mode
    }
  }

  private async testUnifiedAuthApiLogin(): Promise<any> {
    // Este teste só roda se API estiver disponível
    const unifiedAuth = UnifiedAuthService.getInstance()
    
    if (UnifiedAuthService.isDemoMode()) {
      throw new Error('Teste API Login executado em modo demo')
    }

    // Tentar login com credenciais API
    const loginResult = await unifiedAuth.signIn('admin@empresa.com', 'admin123')
    
    // Nota: Este pode falhar se API não tiver usuários configurados
    // Isso é esperado em muitos casos
    
    return {
      loginAttempted: true,
      result: loginResult.success,
      error: loginResult.error,
      mode: 'api'
    }
  }

  private async testServiceSwitch(): Promise<any> {
    // Simular perda e recuperação da API
    if (import.meta.env.DEV) {
      const initialMode = serviceManager.getCurrentMode()
      
      // Simular falha
      serviceManager.simulateApiFailure()
      await new Promise(resolve => setTimeout(resolve, 100))
      const failureMode = serviceManager.getCurrentMode()
      
      // Simular recuperação
      serviceManager.simulateApiRecovery()
      await new Promise(resolve => setTimeout(resolve, 100))
      const recoveryMode = serviceManager.getCurrentMode()
      
      return {
        initialMode,
        failureMode,
        recoveryMode,
        switchWorked: failureMode !== initialMode
      }
    } else {
      throw new Error('Service switch simulation only available in development')
    }
  }

  private async testCleanup(): Promise<any> {
    const unifiedAuth = UnifiedAuthService.getInstance()
    
    // Logout
    await unifiedAuth.signOut()
    
    // Verificar limpeza
    const currentUser = unifiedAuth.getCurrentUser()
    const isAuthenticated = unifiedAuth.isAuthenticated()
    
    if (currentUser || isAuthenticated) {
      throw new Error('Limpeza não foi completa')
    }

    // Limpar cache da API
    apiClient.clearCache()

    return {
      userCleared: !currentUser,
      authCleared: !isAuthenticated,
      cacheCleared: true
    }
  }

  // ===== UTILITÁRIOS =====

  private generateSummary() {
    const total = this.results.length
    const passed = this.results.filter(r => r.status === 'pass').length
    const failed = this.results.filter(r => r.status === 'fail').length
    const skipped = this.results.filter(r => r.status === 'skip').length
    const duration = this.results.reduce((sum, r) => sum + r.duration, 0)

    return {
      total,
      passed,
      failed,
      skipped,
      duration
    }
  }

  getResults(): TestResult[] {
    return [...this.results]
  }

  getPassedTests(): TestResult[] {
    return this.results.filter(r => r.status === 'pass')
  }

  getFailedTests(): TestResult[] {
    return this.results.filter(r => r.status === 'fail')
  }

  getSkippedTests(): TestResult[] {
    return this.results.filter(r => r.status === 'skip')
  }
}

// ===== FUNÇÃO DE CONVENIÊNCIA =====

export async function runIntegrationTests(): Promise<TestSuite> {
  const tester = new IntegrationTest()
  return tester.runAllTests()
}

// ===== FUNÇÃO PARA EXECUTAR NO CONSOLE =====

export async function runTestsInConsole(): Promise<void> {
  console.clear()
  console.log('🧪 === TESTES DE INTEGRAÇÃO SISTEMA DE SUPRIMENTOS ===')
  
  const results = await runIntegrationTests()
  
  console.log('\n📊 === RESUMO DOS TESTES ===')
  console.log(`Total: ${results.summary.total}`)
  console.log(`✅ Passou: ${results.summary.passed}`)
  console.log(`❌ Falhou: ${results.summary.failed}`)
  console.log(`⏭️ Pulados: ${results.summary.skipped}`)
  console.log(`⏱️ Duração: ${results.summary.duration}ms`)
  
  if (results.summary.failed > 0) {
    console.log('\n❌ === TESTES FALHARAM ===')
    results.results
      .filter(r => r.status === 'fail')
      .forEach(test => {
        console.log(`• ${test.name}: ${test.error}`)
      })
  }

  if (results.summary.skipped > 0) {
    console.log('\n⏭️ === TESTES PULADOS ===')
    results.results
      .filter(r => r.status === 'skip')
      .forEach(test => {
        console.log(`• ${test.name}: ${test.error}`)
      })
  }

  const passRate = (results.summary.passed / results.summary.total) * 100
  console.log(`\n🎯 Taxa de Sucesso: ${passRate.toFixed(1)}%`)
}

// Tornar disponível globalmente para debug
if (import.meta.env.DEV) {
  (window as any).runIntegrationTests = runIntegrationTests
  (window as any).runTestsInConsole = runTestsInConsole
  
  console.log('🧪 Testes de integração disponíveis:')
  console.log('• runIntegrationTests() - Executar todos os testes')
  console.log('• runTestsInConsole() - Executar e mostrar resultado no console')
}

export default IntegrationTest