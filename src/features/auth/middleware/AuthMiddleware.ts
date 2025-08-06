import type { Usuario } from '@/shared/types'
import type { Location } from 'react-router-dom'

/**
 * Interface para middleware de autenticação
 */
export interface AuthMiddleware {
  name: string
  execute: (user: Usuario, location: Location) => boolean | Promise<boolean>
  priority?: number // Para ordenação de execução
  description?: string
}

/**
 * Middleware para verificar se o usuário está ativo
 */
export const activeUserMiddleware: AuthMiddleware = {
  name: 'activeUser',
  description: 'Verifica se o usuário está ativo no sistema',
  priority: 1,
  execute: (user: Usuario) => {
    return user.ativo === true
  }
}

/**
 * Middleware para verificar se o usuário tem centro de custo definido
 */
export const costCenterMiddleware: AuthMiddleware = {
  name: 'costCenter',
  description: 'Verifica se o usuário possui centro de custo associado',
  priority: 2,
  execute: (user: Usuario) => {
    // Admins podem não ter centro de custo específico
    if (user.papel === 'admin') return true
    
    return Boolean(user.centro_custo_id)
  }
}

/**
 * Middleware para verificar horário comercial (exemplo de middleware temporal)
 */
export const businessHoursMiddleware: AuthMiddleware = {
  name: 'businessHours',
  description: 'Restringe acesso a horário comercial (8h-18h)',
  priority: 3,
  execute: (user: Usuario) => {
    // Admins sempre podem acessar
    if (user.papel === 'admin') return true
    
    const now = new Date()
    const hour = now.getHours()
    
    // Permitir acesso das 8h às 18h em dias úteis
    const isWeekday = now.getDay() >= 1 && now.getDay() <= 5
    const isBusinessHours = hour >= 8 && hour < 18
    
    return isWeekday && isBusinessHours
  }
}

/**
 * Middleware para verificar se o usuário pode acessar módulo específico
 */
export const moduleAccessMiddleware = (moduleName: string): AuthMiddleware => ({
  name: `moduleAccess_${moduleName}`,
  description: `Controla acesso ao módulo ${moduleName}`,
  priority: 4,
  execute: (user: Usuario, location: Location) => {
    const path = location.pathname
    
    // Regras específicas por módulo
    switch (moduleName) {
      case 'admin':
        return user.papel === 'admin'
      
      case 'approval':
        return ['admin', 'aprovador'].includes(user.papel)
      
      case 'orders':
        return ['admin', 'comprador'].includes(user.papel)
      
      case 'reports':
        // Todos podem ver relatórios básicos
        if (path.includes('financial')) {
          return ['admin', 'comprador'].includes(user.papel)
        }
        return true
      
      default:
        return true
    }
  }
})

/**
 * Middleware para verificar tentativas de login em excesso
 */
export const rateLimitMiddleware: AuthMiddleware = {
  name: 'rateLimit',
  description: 'Verifica tentativas de acesso excessivas',
  priority: 5,
  execute: async (user: Usuario) => {
    // Implementar lógica de rate limiting
    // Por enquanto, sempre permitir
    // TODO: Integrar com sistema de rate limiting
    return true
  }
}

/**
 * Middleware para verificar se o perfil do usuário está completo
 */
export const profileCompletionMiddleware: AuthMiddleware = {
  name: 'profileCompletion',
  description: 'Verifica se o perfil do usuário está completo',
  priority: 6,
  execute: (user: Usuario, location: Location) => {
    // Permitir acesso à página de perfil mesmo se incompleto
    if (location.pathname.includes('profile')) {
      return true
    }

    const requiredFields = [
      'nome_completo',
      'email',
      'papel',
      'departamento'
    ]

    return requiredFields.every(field => 
      user[field as keyof Usuario] !== null && 
      user[field as keyof Usuario] !== undefined && 
      String(user[field as keyof Usuario]).trim() !== ''
    )
  }
}

/**
 * Middleware para verificar mudanças pendentes que precisam de aprovação
 */
export const pendingChangesMiddleware: AuthMiddleware = {
  name: 'pendingChanges',
  description: 'Verifica se há mudanças pendentes no perfil',
  priority: 7,
  execute: async (user: Usuario) => {
    // TODO: Verificar na API se há mudanças pendentes
    // Por enquanto, sempre permitir
    return true
  }
}

/**
 * Middleware para verificar sessões simultâneas
 */
export const concurrentSessionMiddleware: AuthMiddleware = {
  name: 'concurrentSession',
  description: 'Controla sessões simultâneas por usuário',
  priority: 8,
  execute: async (user: Usuario) => {
    // TODO: Verificar número de sessões ativas
    // Implementar na API com Redis ou similar
    return true
  }
}

/**
 * Middleware para verificar IP autorizado (para usuários críticos)
 */
export const ipWhitelistMiddleware: AuthMiddleware = {
  name: 'ipWhitelist',
  description: 'Verifica se o IP está autorizado para usuários críticos',
  priority: 9,
  execute: async (user: Usuario) => {
    // Aplicar apenas para admins ou usuários específicos
    if (user.papel !== 'admin') return true
    
    // TODO: Implementar verificação de IP
    // Por enquanto, sempre permitir
    return true
  }
}

/**
 * Middleware para verificar MFA quando necessário
 */
export const mfaRequiredMiddleware: AuthMiddleware = {
  name: 'mfaRequired',
  description: 'Verifica se MFA é necessário para a operação',
  priority: 10,
  execute: (user: Usuario, location: Location) => {
    // MFA obrigatório para admins em áreas críticas
    if (user.papel === 'admin') {
      const criticalPaths = [
        '/admin/users',
        '/admin/settings',
        '/admin/reports/financial'
      ]
      
      if (criticalPaths.some(path => location.pathname.includes(path))) {
        // TODO: Verificar se MFA foi confirmado recentemente
        // Por enquanto, sempre permitir
        return true
      }
    }
    
    return true
  }
}

/**
 * Gerenciador de middleware
 */
export class AuthMiddlewareManager {
  private middleware: AuthMiddleware[] = []

  /**
   * Adicionar middleware
   */
  add(middleware: AuthMiddleware): void {
    this.middleware.push(middleware)
    this.sort()
  }

  /**
   * Remover middleware por nome
   */
  remove(name: string): boolean {
    const index = this.middleware.findIndex(m => m.name === name)
    if (index >= 0) {
      this.middleware.splice(index, 1)
      return true
    }
    return false
  }

  /**
   * Obter middleware por nome
   */
  get(name: string): AuthMiddleware | undefined {
    return this.middleware.find(m => m.name === name)
  }

  /**
   * Listar todos os middleware
   */
  list(): AuthMiddleware[] {
    return [...this.middleware]
  }

  /**
   * Executar todos os middleware em ordem de prioridade
   */
  async executeAll(user: Usuario, location: Location): Promise<{
    allowed: boolean
    failedMiddleware?: string
    error?: string
  }> {
    for (const middleware of this.middleware) {
      try {
        const result = await middleware.execute(user, location)
        
        if (!result) {
          return {
            allowed: false,
            failedMiddleware: middleware.name,
            error: middleware.description || `Middleware ${middleware.name} negou acesso`
          }
        }
      } catch (error) {
        console.error(`Erro no middleware ${middleware.name}:`, error)
        
        return {
          allowed: false,
          failedMiddleware: middleware.name,
          error: `Erro interno no middleware ${middleware.name}`
        }
      }
    }

    return { allowed: true }
  }

  /**
   * Ordenar middleware por prioridade
   */
  private sort(): void {
    this.middleware.sort((a, b) => (a.priority || 99) - (b.priority || 99))
  }
}

/**
 * Instância padrão do gerenciador
 */
export const authMiddlewareManager = new AuthMiddlewareManager()

// Adicionar middleware padrão
authMiddlewareManager.add(activeUserMiddleware)
authMiddlewareManager.add(costCenterMiddleware)
authMiddlewareManager.add(profileCompletionMiddleware)

/**
 * Middleware pré-configurados para casos comuns
 */
export const commonMiddleware = {
  // Middleware básico para usuários logados
  basic: [
    activeUserMiddleware,
    profileCompletionMiddleware
  ],

  // Middleware para áreas administrativas
  admin: [
    activeUserMiddleware,
    profileCompletionMiddleware,
    moduleAccessMiddleware('admin'),
    mfaRequiredMiddleware
  ],

  // Middleware para operações críticas
  critical: [
    activeUserMiddleware,
    profileCompletionMiddleware,
    rateLimitMiddleware,
    ipWhitelistMiddleware,
    mfaRequiredMiddleware
  ],

  // Middleware para módulo de compras
  procurement: [
    activeUserMiddleware,
    costCenterMiddleware,
    profileCompletionMiddleware
  ]
}

/**
 * Função helper para criar middleware customizado
 */
export function createCustomMiddleware(
  name: string,
  checkFn: (user: Usuario, location: Location) => boolean | Promise<boolean>,
  options: {
    description?: string
    priority?: number
  } = {}
): AuthMiddleware {
  return {
    name,
    execute: checkFn,
    description: options.description || `Middleware customizado: ${name}`,
    priority: options.priority || 50
  }
}