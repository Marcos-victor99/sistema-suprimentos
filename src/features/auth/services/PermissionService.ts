import type { Usuario, Role, Permission } from '@/shared/types'

/**
 * Mapeamento completo de permissões por papel
 * Define exatamente quais ações cada tipo de usuário pode realizar
 */
const PERMISSIONS_BY_ROLE: Record<Role, Permission[]> = {
  admin: [
    // Gestão de usuários
    'users.read',
    'users.create', 
    'users.update',
    'users.delete',

    // Solicitações (acesso total)
    'solicitations.read',
    'solicitations.create',
    'solicitations.update', 
    'solicitations.delete',

    // Aprovações (pode ver e gerenciar)
    'approvals.read',
    'approvals.create',
    'approvals.update',
    'approvals.delete',

    // Pedidos (acesso total)
    'orders.read',
    'orders.create',
    'orders.update',
    'orders.delete',

    // Fornecedores (acesso total)
    'suppliers.read',
    'suppliers.create',
    'suppliers.update', 
    'suppliers.delete',

    // Relatórios e configurações
    'reports.read',
    'settings.read',
    'settings.update',

    // Cadastros gerais
    'registry.read',
    'registry.create',
    'registry.update',
    'registry.delete',
  ],

  comprador: [
    // Usuários (apenas leitura para solicitantes)
    'users.read',

    // Solicitações (leitura e edição)
    'solicitations.read',
    'solicitations.update',

    // Pedidos (acesso total)
    'orders.read',
    'orders.create',
    'orders.update',

    // Fornecedores (acesso total)
    'suppliers.read',
    'suppliers.create',
    'suppliers.update',

    // Relatórios
    'reports.read',

    // Cadastros (centros de custo, categorias)
    'registry.read',
    'registry.create',
    'registry.update',
  ],

  aprovador: [
    // Usuários (apenas leitura)
    'users.read',

    // Solicitações (leitura)
    'solicitations.read',

    // Aprovações (acesso total para suas aprovações)
    'approvals.read',
    'approvals.create',
    'approvals.update',

    // Relatórios
    'reports.read',

    // Cadastros (apenas leitura)
    'registry.read',
  ],

  solicitante: [
    // Solicitações (criar e ver próprias)
    'solicitations.read',
    'solicitations.create',
    'solicitations.update',

    // Cadastros (apenas leitura para centros de custo e fornecedores)
    'registry.read',
  ],
}

/**
 * Contextos especiais que definem regras mais granulares
 */
interface PermissionContext {
  userId?: string
  resource?: any
  action?: string
  metadata?: Record<string, any>
}

/**
 * Service para gerenciamento de permissões e controle de acesso
 */
export class PermissionService {

  /**
   * Verificar se um usuário tem uma permissão específica
   */
  static hasPermission(user: Usuario | null, permission: Permission | string): boolean {
    if (!user || !user.ativo) return false

    const userPermissions = PERMISSIONS_BY_ROLE[user.papel] || []
    return userPermissions.includes(permission as Permission)
  }

  /**
   * Verificar se um usuário tem um papel específico
   */
  static hasRole(user: Usuario | null, role: Role | Role[]): boolean {
    if (!user || !user.ativo) return false

    const roles = Array.isArray(role) ? role : [role]
    return roles.includes(user.papel)
  }

  /**
   * Verificar se um usuário tem qualquer um dos papeis especificados
   */
  static hasAnyRole(user: Usuario | null, roles: Role[]): boolean {
    return this.hasRole(user, roles)
  }

  /**
   * Verificar se um usuário pode acessar um recurso com uma ação específica
   */
  static canAccess(user: Usuario | null, resource: string, action: string, context?: PermissionContext): boolean {
    const permission = `${resource}.${action}` as Permission
    
    // Verificação básica de permissão
    if (!this.hasPermission(user, permission)) {
      return false
    }

    // Aplicar regras contextuais específicas
    return this.checkContextualPermissions(user, resource, action, context)
  }

  /**
   * Obter todas as permissões de um usuário
   */
  static getUserPermissions(user: Usuario | null): Permission[] {
    if (!user || !user.ativo) return []
    return PERMISSIONS_BY_ROLE[user.papel] || []
  }

  /**
   * Obter papel do usuário
   */
  static getUserRole(user: Usuario | null): Role | null {
    return user?.papel || null
  }

  /**
   * Verificar se é administrador
   */
  static isAdmin(user: Usuario | null): boolean {
    return this.hasRole(user, 'admin')
  }

  /**
   * Verificar se é comprador
   */
  static isComprador(user: Usuario | null): boolean {
    return this.hasRole(user, 'comprador')
  }

  /**
   * Verificar se é aprovador
   */
  static isAprovador(user: Usuario | null): boolean {
    return this.hasRole(user, 'aprovador')
  }

  /**
   * Verificar se é solicitante
   */
  static isSolicitante(user: Usuario | null): boolean {
    return this.hasRole(user, 'solicitante')
  }

  /**
   * Verificar se pode gerenciar usuários
   */
  static canManageUsers(user: Usuario | null): boolean {
    return this.hasRole(user, 'admin')
  }

  /**
   * Verificar se pode aprovar solicitações
   */
  static canApprove(user: Usuario | null): boolean {
    return this.hasRole(user, ['admin', 'aprovador'])
  }

  /**
   * Verificar se pode criar pedidos de compra
   */
  static canCreateOrders(user: Usuario | null): boolean {
    return this.hasRole(user, ['admin', 'comprador'])
  }

  /**
   * Verificar se pode gerenciar fornecedores
   */
  static canManageSuppliers(user: Usuario | null): boolean {
    return this.hasRole(user, ['admin', 'comprador'])
  }

  /**
   * Verificar se pode ver relatórios
   */
  static canViewReports(user: Usuario | null): boolean {
    return this.hasPermission(user, 'reports.read')
  }

  /**
   * Verificar se pode configurar sistema
   */
  static canConfigureSystem(user: Usuario | null): boolean {
    return this.hasPermission(user, 'settings.update')
  }

  /**
   * Regras contextuais específicas para recursos
   */
  private static checkContextualPermissions(
    user: Usuario | null,
    resource: string,
    action: string,
    context?: PermissionContext
  ): boolean {
    if (!user) return false

    // Regras específicas para solicitações
    if (resource === 'solicitations') {
      return this.checkSolicitationPermissions(user, action, context)
    }

    // Regras específicas para aprovações
    if (resource === 'approvals') {
      return this.checkApprovalPermissions(user, action, context)
    }

    // Regras específicas para usuários
    if (resource === 'users') {
      return this.checkUserPermissions(user, action, context)
    }

    // Para outros recursos, usar apenas a verificação básica
    return true
  }

  /**
   * Regras contextuais para solicitações
   */
  private static checkSolicitationPermissions(
    user: Usuario,
    action: string,
    context?: PermissionContext
  ): boolean {
    const solicitacao = context?.resource

    switch (action) {
      case 'read':
        // Admin e comprador: podem ver todas
        if (this.hasRole(user, ['admin', 'comprador'])) return true
        
        // Aprovador: pode ver solicitações que precisa aprovar
        if (this.hasRole(user, 'aprovador')) return true
        
        // Solicitante: pode ver apenas próprias solicitações
        if (this.hasRole(user, 'solicitante')) {
          return !solicitacao || solicitacao.solicitante_id === user.id
        }
        return false

      case 'create':
        // Todos podem criar, mas solicitante apenas para si mesmo
        return true

      case 'update':
        // Admin e comprador: podem editar qualquer uma
        if (this.hasRole(user, ['admin', 'comprador'])) return true
        
        // Solicitante: pode editar apenas próprias e se estiver em status editável
        if (this.hasRole(user, 'solicitante')) {
          if (!solicitacao) return true // Criação
          if (solicitacao.solicitante_id !== user.id) return false
          
          // Verificar se status permite edição
          const statusEditaveis = ['fila_solicitacao', 'validacao']
          return statusEditaveis.includes(solicitacao.status)
        }
        return false

      case 'delete':
        // Apenas admin pode deletar
        if (this.hasRole(user, 'admin')) return true
        
        // Solicitante pode deletar próprias se em status inicial
        if (this.hasRole(user, 'solicitante')) {
          if (!solicitacao) return false
          return (
            solicitacao.solicitante_id === user.id &&
            solicitacao.status === 'fila_solicitacao'
          )
        }
        return false

      default:
        return false
    }
  }

  /**
   * Regras contextuais para aprovações
   */
  private static checkApprovalPermissions(
    user: Usuario,
    action: string,
    context?: PermissionContext
  ): boolean {
    const aprovacao = context?.resource

    switch (action) {
      case 'read':
        // Admin: pode ver todas
        if (this.hasRole(user, 'admin')) return true
        
        // Aprovador: pode ver apenas suas aprovações
        if (this.hasRole(user, 'aprovador')) {
          return !aprovacao || aprovacao.aprovador_id === user.id
        }
        
        // Comprador: pode ver aprovações relacionadas às suas solicitações
        if (this.hasRole(user, 'comprador')) return true
        
        return false

      case 'create':
      case 'update':
        // Admin: pode gerenciar qualquer aprovação
        if (this.hasRole(user, 'admin')) return true
        
        // Aprovador: pode gerenciar apenas suas próprias aprovações
        if (this.hasRole(user, 'aprovador')) {
          return !aprovacao || aprovacao.aprovador_id === user.id
        }
        return false

      default:
        return false
    }
  }

  /**
   * Regras contextuais para usuários
   */
  private static checkUserPermissions(
    user: Usuario,
    action: string,
    context?: PermissionContext
  ): boolean {
    const targetUser = context?.resource

    switch (action) {
      case 'read':
        // Admin: pode ver todos
        if (this.hasRole(user, 'admin')) return true
        
        // Outros: podem ver dados básicos de usuários do mesmo centro de custo
        if (targetUser && user.centro_custo_id === targetUser.centro_custo_id) return true
        
        // Pode ver próprios dados
        return !targetUser || targetUser.id === user.id

      case 'update':
        // Admin: pode editar qualquer usuário
        if (this.hasRole(user, 'admin')) return true
        
        // Usuário: pode editar apenas próprios dados (exceto papel)
        if (targetUser && targetUser.id === user.id) {
          // Verificar se está tentando alterar papel
          const updateData = context?.metadata
          if (updateData && 'papel' in updateData) return false
          return true
        }
        return false

      case 'create':
      case 'delete':
        // Apenas admin
        return this.hasRole(user, 'admin')

      default:
        return false
    }
  }

  /**
   * Filtrar lista baseada em permissões do usuário
   */
  static filterByPermissions<T>(
    user: Usuario | null,
    items: T[],
    resource: string,
    action: string = 'read',
    getContext?: (item: T) => PermissionContext
  ): T[] {
    if (!user) return []

    return items.filter(item => {
      const context = getContext ? getContext(item) : { resource: item }
      return this.canAccess(user, resource, action, context)
    })
  }

  /**
   * Obter permissões resumidas para UI
   */
  static getPermissionSummary(user: Usuario | null): {
    canManageUsers: boolean
    canApprove: boolean
    canCreateOrders: boolean
    canManageSuppliers: boolean
    canViewReports: boolean
    canConfigureSystem: boolean
    role: Role | null
    permissions: Permission[]
  } {
    return {
      canManageUsers: this.canManageUsers(user),
      canApprove: this.canApprove(user),
      canCreateOrders: this.canCreateOrders(user),
      canManageSuppliers: this.canManageSuppliers(user),
      canViewReports: this.canViewReports(user),
      canConfigureSystem: this.canConfigureSystem(user),
      role: this.getUserRole(user),
      permissions: this.getUserPermissions(user),
    }
  }

  /**
   * Validar se mudança de papel é permitida
   */
  static canChangeRole(currentUser: Usuario | null, targetUser: Usuario, newRole: Role): boolean {
    // Apenas admin pode alterar papeis
    if (!this.hasRole(currentUser, 'admin')) return false

    // Admin não pode alterar próprio papel (segurança)
    if (currentUser?.id === targetUser.id) return false

    // Não pode remover último admin (implementar verificação se necessário)
    // if (targetUser.papel === 'admin' && newRole !== 'admin') {
    //   // Verificar se existe outro admin ativo
    // }

    return true
  }
}