import { useMemo, useCallback } from 'react'
import { useAuthContext } from '../components/AuthProvider'
import { PermissionService } from '../services/PermissionService'
import type { Usuario, Role, Permission } from '@/shared/types'

/**
 * Context interface para verificações de permissão mais específicas
 */
interface PermissionContext {
  userId?: string
  resource?: any
  action?: string
  metadata?: Record<string, any>
}

/**
 * Hook para gerenciamento granular de permissões RBAC
 * Integra com o PermissionService para verificações contextuais
 */
export function usePermissions() {
  const context = useAuthContext()

  if (!context) {
    throw new Error('usePermissions deve ser usado dentro de um AuthProvider')
  }

  const { user, isAuthenticated } = context

  // Verificação básica de permissão
  const hasPermission = useCallback((permission: Permission | string): boolean => {
    return PermissionService.hasPermission(user, permission)
  }, [user])

  // Verificação de múltiplas permissões (AND)
  const hasAllPermissions = useCallback((permissions: (Permission | string)[]): boolean => {
    return permissions.every(permission => hasPermission(permission))
  }, [hasPermission])

  // Verificação de múltiplas permissões (OR)
  const hasAnyPermission = useCallback((permissions: (Permission | string)[]): boolean => {
    return permissions.some(permission => hasPermission(permission))
  }, [hasPermission])

  // Verificação de papel
  const hasRole = useCallback((role: Role | Role[]): boolean => {
    return PermissionService.hasRole(user, role)
  }, [user])

  // Verificação de acesso a recurso específico
  const canAccess = useCallback((
    resource: string, 
    action: string, 
    context?: PermissionContext
  ): boolean => {
    return PermissionService.canAccess(user, resource, action, context)
  }, [user])

  // Verificações específicas de solicitação
  const solicitation = useMemo(() => ({
    canCreate: () => hasPermission('solicitations.create'),
    canRead: (solicitacao?: any) => canAccess('solicitations', 'read', { resource: solicitacao }),
    canUpdate: (solicitacao?: any) => canAccess('solicitations', 'update', { resource: solicitacao }),
    canDelete: (solicitacao?: any) => canAccess('solicitations', 'delete', { resource: solicitacao }),
    canViewAll: () => hasRole(['admin', 'comprador']),
    canEditOwn: (solicitacao?: any) => {
      if (!user || !solicitacao) return false
      return solicitacao.solicitante_id === user.id && 
             ['fila_solicitacao', 'validacao'].includes(solicitacao.status)
    }
  }), [hasPermission, canAccess, hasRole, user])

  // Verificações específicas de aprovação
  const approval = useMemo(() => ({
    canApprove: () => hasAnyPermission(['approvals.create', 'approvals.update']),
    canApproveThis: (aprovacao?: any) => canAccess('approvals', 'update', { resource: aprovacao }),
    canViewPending: () => hasRole(['admin', 'aprovador']),
    canViewAll: () => hasRole(['admin', 'comprador']),
    canDelegate: () => hasRole(['admin', 'aprovador']),
    canBulkApprove: () => hasRole(['admin', 'aprovador']) && hasPermission('approvals.update')
  }), [hasAnyPermission, canAccess, hasRole, hasPermission])

  // Verificações específicas de pedidos
  const orders = useMemo(() => ({
    canCreate: () => hasPermission('orders.create'),
    canView: () => hasPermission('orders.read'),
    canUpdate: () => hasPermission('orders.update'),
    canViewAll: () => hasRole(['admin', 'comprador']),
    canManage: () => hasRole(['admin', 'comprador']),
    canConfirmDelivery: () => hasRole(['admin', 'comprador'])
  }), [hasPermission, hasRole])

  // Verificações específicas de fornecedores
  const suppliers = useMemo(() => ({
    canCreate: () => hasPermission('suppliers.create'),
    canUpdate: () => hasPermission('suppliers.update'),
    canDelete: () => hasPermission('suppliers.delete'),
    canView: () => hasPermission('suppliers.read'),
    canManage: () => hasRole(['admin', 'comprador'])
  }), [hasPermission, hasRole])

  // Verificações específicas de usuários
  const users = useMemo(() => ({
    canCreate: () => hasPermission('users.create'),
    canUpdate: () => hasPermission('users.update'),
    canDelete: () => hasPermission('users.delete'),
    canView: () => hasPermission('users.read'),
    canManage: () => hasRole('admin'),
    canUpdateProfile: (targetUser?: Usuario) => {
      if (!user) return false
      if (hasRole('admin')) return true
      return targetUser?.id === user.id
    },
    canChangeRole: () => hasRole('admin')
  }), [hasPermission, hasRole, user])

  // Verificações de relatórios
  const reports = useMemo(() => ({
    canView: () => hasPermission('reports.read'),
    canExport: () => hasPermission('reports.read'),
    canViewFinancial: () => hasRole(['admin', 'comprador']),
    canViewAll: () => hasRole(['admin', 'comprador']),
    canSchedule: () => hasRole(['admin', 'comprador'])
  }), [hasPermission, hasRole])

  // Verificações de configurações
  const settings = useMemo(() => ({
    canView: () => hasPermission('settings.read'),
    canUpdate: () => hasPermission('settings.update'),
    canManageUsers: () => hasRole('admin'),
    canConfigureWorkflow: () => hasRole('admin'),
    canManageIntegrations: () => hasRole('admin')
  }), [hasPermission, hasRole])

  // Função para filtrar listas baseado em permissões
  const filterByPermission = useCallback(<T>(
    items: T[],
    resource: string,
    action: string,
    getContext?: (item: T) => PermissionContext
  ): T[] => {
    if (!isAuthenticated) return []
    
    return PermissionService.filterByPermissions(
      user,
      items,
      resource,
      action,
      getContext
    )
  }, [user, isAuthenticated])

  // Helper para verificar permissão com fallback
  const canOrFallback = useCallback(<T>(
    permission: Permission | string,
    allowedValue: T,
    fallbackValue: T
  ): T => {
    return hasPermission(permission) ? allowedValue : fallbackValue
  }, [hasPermission])

  // Informações do usuário atual
  const currentUser = useMemo(() => ({
    role: PermissionService.getUserRole(user),
    permissions: PermissionService.getUserPermissions(user),
    isAdmin: PermissionService.isAdmin(user),
    isComprador: PermissionService.isComprador(user),
    isAprovador: PermissionService.isAprovador(user),
    isSolicitante: PermissionService.isSolicitante(user),
  }), [user])

  // Summary de permissões para debug/UI
  const permissionSummary = useMemo(() => 
    PermissionService.getPermissionSummary(user)
  , [user])

  // Verificações de contexto específico
  const contextual = useMemo(() => ({
    canViewSolicitationDetails: (solicitacao: any) => {
      if (!user || !solicitacao) return false
      
      // Admin e comprador podem ver todas
      if (hasRole(['admin', 'comprador'])) return true
      
      // Aprovador pode ver as que precisa aprovar
      if (hasRole('aprovador') && solicitacao.aprovador_atual_id === user.id) return true
      
      // Solicitante pode ver próprias
      if (hasRole('solicitante') && solicitacao.solicitante_id === user.id) return true
      
      return false
    },

    canEditSolicitationStatus: (solicitacao: any, newStatus: string) => {
      if (!user || !solicitacao) return false
      
      // Verificar se o usuário tem permissão para esta transição específica
      // (isso seria integrado com o sistema de state machine na FASE 4.1)
      return hasRole(['admin', 'comprador'])
    },

    canAccessCostCenter: (centroCustoId: string) => {
      if (!user) return false
      if (hasRole(['admin', 'comprador'])) return true
      return user.centro_custo_id === centroCustoId
    }
  }), [user, hasRole])

  // Debug info para desenvolvimento
  const debugInfo = useMemo(() => {
    if (process.env.NODE_ENV !== 'development') return null
    
    return {
      userId: user?.id,
      userRole: currentUser.role,
      permissions: currentUser.permissions.slice(0, 5), // Primeiras 5 para não poluir
      totalPermissions: currentUser.permissions.length,
      isAuthenticated
    }
  }, [user, currentUser, isAuthenticated])

  return {
    // Verificações básicas
    hasPermission,
    hasAllPermissions,
    hasAnyPermission,
    hasRole,
    canAccess,

    // Verificações por módulo
    solicitation,
    approval,
    orders,
    suppliers,
    users,
    reports,
    settings,

    // Verificações contextuais
    contextual,

    // Utilitários
    filterByPermission,
    canOrFallback,

    // Informações do usuário
    currentUser,
    permissionSummary,

    // Debug
    debugInfo
  }
}

// Type helpers para melhor DX
export type UsePermissionsReturn = ReturnType<typeof usePermissions>
export type SolicitationPermissions = UsePermissionsReturn['solicitation']
export type ApprovalPermissions = UsePermissionsReturn['approval']
export type ContextualPermissions = UsePermissionsReturn['contextual']