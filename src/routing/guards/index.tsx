/**
 * Route Guards - Exports
 * Sistema completo de proteção de rotas e auditoria de segurança
 */

import React from 'react'

// Core guards
export { BuyerGuard, useBuyerPermissions } from './BuyerGuard'
export { AdminGuard, useAdminPermissions, withAdminAccess, AdminOnly } from './AdminGuard'
export { AuthGuard } from './AuthGuard'

// Advanced guards
export { 
  RoleGuard, 
  useRolePermissions, 
  withRoleAccess, 
  RoleOnly 
} from './RoleGuard'
export { 
  PublicGuard, 
  usePublicSecurity 
} from './PublicGuard'

// Security logging
export { SecurityLogger } from './SecurityLogger'

// Types
export type { 
  SecurityEvent, 
  UnauthorizedAccess, 
  AuthorizedAccess 
} from './SecurityLogger'
export type { RoleGuardProps } from './RoleGuard'
export type { PublicGuardProps } from './PublicGuard'

// Utilities and helpers
export const GuardUtils = {
  /**
   * Verificar se usuário tem algum dos roles especificados
   */
  hasAnyRole: (userRole: string | undefined, allowedRoles: string[]): boolean => {
    if (!userRole) return false
    return allowedRoles.includes(userRole)
  },
  
  /**
   * Verificar se usuário tem todos os roles especificados
   */
  hasAllRoles: (userRoles: string[] | undefined, requiredRoles: string[]): boolean => {
    if (!userRoles || userRoles.length === 0) return false
    return requiredRoles.every(role => userRoles.includes(role))
  },
  
  /**
   * Obter nível de permissão baseado no role
   */
  getPermissionLevel: (role: string | undefined): number => {
    const levels: Record<string, number> = {
      'solicitante': 1,
      'aprovador': 2,
      'comprador': 3,
      'admin': 4
    }
    return levels[role || ''] || 0
  },
  
  /**
   * Verificar se tem permissão mínima necessária
   */
  hasMinimumPermission: (userRole: string | undefined, minimumLevel: number): boolean => {
    return GuardUtils.getPermissionLevel(userRole) >= minimumLevel
  },
  
  /**
   * Gerar mensagem de erro personalizada baseada no contexto
   */
  getAccessDeniedMessage: (
    userRole: string | undefined, 
    requiredRoles: string[], 
    context?: string
  ): string => {
    if (!userRole) {
      return 'É necessário fazer login para acessar esta área.'
    }
    
    const contextMessages: Record<string, string> = {
      'admin': 'Esta funcionalidade requer privilégios de administrador.',
      'buyer': 'Esta área é restrita para compradores e gestores.',
      'approval': 'Apenas aprovadores podem acessar esta seção.',
      'reports': 'Acesso a relatórios requer permissões especiais.'
    }
    
    const specificMessage = context && contextMessages[context]
    if (specificMessage) {
      return specificMessage
    }
    
    return `Seu perfil (${userRole}) não tem permissão para acessar esta área. Perfis necessários: ${requiredRoles.join(', ')}.`
  }
}

// Common role configurations
export const RoleConfigs = {
  // Roles que podem acessar área de compradores
  BUYER_AREA: ['comprador', 'admin', 'aprovador'],
  
  // Apenas administradores
  ADMIN_ONLY: ['admin'],
  
  // Roles de aprovação
  APPROVERS: ['aprovador', 'admin'],
  
  // Roles de gestão de compras
  PURCHASE_MANAGERS: ['comprador', 'admin'],
  
  // Todos os roles autenticados
  AUTHENTICATED: ['solicitante', 'aprovador', 'comprador', 'admin'],
  
  // Roles para relatórios
  REPORT_VIEWERS: ['aprovador', 'comprador', 'admin'],
  
  // Roles para gestão de fornecedores
  SUPPLIER_MANAGERS: ['comprador', 'admin']
} as const

// Guard factories for common use cases
export const GuardFactories = {
  /**
   * Criar guard para área de compradores
   */
  createBuyerAreaGuard: (fallback?: React.ReactNode) => (
    ({ children }: { children: React.ReactNode }) => (
      <RoleGuard 
        allowedRoles={RoleConfigs.BUYER_AREA} 
        fallback={fallback}
        errorMessage="Esta área é restrita para compradores e gestores de compras."
      >
        {children}
      </RoleGuard>
    )
  ),
  
  /**
   * Criar guard para administradores
   */
  createAdminGuard: (fallback?: React.ReactNode) => (
    ({ children }: { children: React.ReactNode }) => (
      <RoleGuard 
        allowedRoles={RoleConfigs.ADMIN_ONLY} 
        fallback={fallback}
        errorMessage="Esta funcionalidade requer privilégios de administrador."
      >
        {children}
      </RoleGuard>
    )
  ),
  
  /**
   * Criar guard para aprovadores
   */
  createApprovalGuard: (fallback?: React.ReactNode) => (
    ({ children }: { children: React.ReactNode }) => (
      <RoleGuard 
        allowedRoles={RoleConfigs.APPROVERS} 
        fallback={fallback}
        errorMessage="Apenas aprovadores podem acessar esta funcionalidade."
      >
        {children}
      </RoleGuard>
    )
  )
}