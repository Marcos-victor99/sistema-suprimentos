// Sistema de Prompts Inteligente
// Arquivo: src/lib/prompts/prompt-system.ts

export type UserRole = 'admin' | 'comprador' | 'aprovador' | 'solicitante'
export type LogLevel = 'VERBOSE' | 'DEBUG' | 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL'
export type AuthLoadingStage = 'initializing' | 'authenticating' | 'authorizing' | 'redirecting' | 'complete'

// Interface para configuração de prompts
interface PromptConfig {
  userRole: UserRole
  module?: string
  debug?: boolean
}

// Interface para mensagens estruturadas
interface StructuredMessage {
  title: string
  message: string
  solution?: string
  technical?: string
  icon?: string
}

// Interface para logs estruturados
interface StructuredLog {
  level: LogLevel
  timestamp: string
  module: string
  message: string
  data?: any
}

/**
 * Sistema Hierárquico de Prompts - Suprimentos
 * Centraliza todas as mensagens do sistema com contexto por usuário
 */
export class PromptSystem {
  private config: PromptConfig
  private startTime: Date

  constructor(config: PromptConfig) {
    this.config = config
    this.startTime = new Date()
  }

  // ================================
  // MENSAGENS DE AUTENTICAÇÃO
  // ================================

  auth = {
    // Estados de loading progressivos (7 etapas)
    getLoginLoadingMessage: (stage: AuthLoadingStage): string => {
      const stageMessages = {
        admin: {
          initializing: '🔐 Iniciando sistema de autenticação executiva...',
          authenticating: '🔍 Verificando credenciais administrativas...',
          authorizing: '✅ Validando permissões de sistema...',
          redirecting: '📊 Preparando painel de controle administrativo...',
          complete: '⚡ Dashboard executivo carregado com sucesso!'
        },
        comprador: {
          initializing: '🛒 Preparando área de compras...',
          authenticating: '🔑 Autenticando acesso operacional...',
          authorizing: '🛡️ Verificando permissões de comprador...',
          redirecting: '📈 Sincronizando dados de fornecedores...',
          complete: '✨ Dashboard de compras pronto para uso!'
        },
        aprovador: {
          initializing: '✅ Configurando sistema de aprovações...',
          authenticating: '🔐 Validando credenciais de aprovador...',
          authorizing: '⚖️ Carregando regras de aprovação...',
          redirecting: '📋 Preparando fila de solicitações...',
          complete: '🎯 Central de aprovações carregada!'
        },
        solicitante: {
          initializing: '📋 Inicializando portal de solicitações...',
          authenticating: '🔑 Verificando acesso de solicitante...',
          authorizing: '📝 Carregando suas solicitações...',
          redirecting: '🏠 Preparando área pessoal...',
          complete: '🌟 Portal de solicitações disponível!'
        }
      }

      return stageMessages[this.config.userRole][stage] || '🔄 Processando...'
    },

    // Mensagens de sucesso
    loginSuccess: {
      admin: '🎉 Bem-vindo, Administrador! Sistema sob seu controle.',
      comprador: '👋 Olá! Suas ferramentas de compra estão prontas.',
      aprovador: '✨ Bem-vindo! Você tem solicitações aguardando aprovação.',
      solicitante: '🌟 Bem-vindo! Pronto para criar suas solicitações.'
    },

    // Erros contextualizados
    getErrorMessage: (error: string): StructuredMessage => {
      const errorMap: Record<string, StructuredMessage> = {
        'INVALID_CREDENTIALS': {
          title: 'Credenciais Incorretas',
          message: 'Email ou senha não conferem.',
          solution: `Para ${this.config.userRole}: Verifique suas credenciais ou use as contas demo disponíveis.`,
          technical: 'AUTH_ERROR: Invalid email/password combination',
          icon: '🔐'
        },
        'ACCOUNT_LOCKED': {
          title: 'Conta Temporariamente Bloqueada',
          message: 'Muitas tentativas de login falharam.',
          solution: 'Aguarde 15 minutos ou contacte o administrador.',
          technical: 'SECURITY_ERROR: Account locked due to failed attempts',
          icon: '🔒'
        },
        'NETWORK_ERROR': {
          title: 'Problema de Conexão',
          message: 'Não foi possível conectar ao servidor.',
          solution: 'Verifique sua internet e tente novamente.',
          technical: 'NETWORK_ERROR: Connection timeout or offline',
          icon: '📡'
        },
        'SESSION_EXPIRED': {
          title: 'Sessão Expirada',
          message: 'Sua sessão foi encerrada por segurança.',
          solution: 'Faça login novamente para continuar.',
          technical: 'AUTH_ERROR: JWT token expired',
          icon: '⏰'
        }
      }

      return errorMap[error] || {
        title: 'Erro Inesperado',
        message: error,
        solution: 'Tente novamente ou contacte o suporte.',
        technical: `GENERIC_ERROR: ${error}`,
        icon: '⚠️'
      }
    }
  }

  // ================================
  // MENSAGENS DO SISTEMA DE COMPRAS
  // ================================

  solicitation = {
    // Criação de solicitações
    creating: {
      admin: '📋 Criando solicitação como administrador...',
      comprador: '🛒 Gerando nova solicitação de compra...',
      aprovador: '✅ Criando solicitação para aprovação...',
      solicitante: '📝 Preparando sua nova solicitação...'
    },

    // Erros de orçamento
    budgetExceeded: (value: number): StructuredMessage => ({
      title: 'Orçamento Excedido',
      message: `Valor total excede o orçamento disponível em R$ ${value.toLocaleString('pt-BR')}.`,
      solution: this.config.userRole === 'admin' 
        ? 'Como admin, você pode aprovar valores acima do orçamento.'
        : 'Reduza itens ou solicite aprovação especial.',
      technical: `BUDGET_ERROR: Exceeded by ${value}`,
      icon: '💰'
    }),

    // Validação de campos
    fieldValidation: {
      title: {
        empty: 'Título é obrigatório',
        tooShort: 'Título deve ter pelo menos 3 caracteres',
        tooLong: 'Título muito longo (máximo 100 caracteres)'
      },
      description: {
        empty: 'Descrição é obrigatória',
        tooShort: 'Descrição muito breve (mínimo 10 caracteres)'
      },
      value: {
        invalid: 'Valor deve ser um número positivo',
        zero: 'Valor deve ser maior que zero'
      }
    }
  }

  // ================================
  // MENSAGENS DE APROVAÇÃO
  // ================================

  approval = {
    // Notificações de aprovação
    pending: (requestId: string): string => {
      const messages = {
        admin: `🔔 Nova solicitação ${requestId} aguarda sua análise administrativa`,
        aprovador: `⏰ Solicitação ${requestId} precisa de sua aprovação urgente`,
        comprador: `📊 Solicitação ${requestId} foi enviada para aprovação`,
        solicitante: `🕐 Sua solicitação ${requestId} está sendo analisada`
      }
      return messages[this.config.userRole]
    },

    // Confirmação de aprovação
    confirmApprove: (requestId: string): StructuredMessage => ({
      title: 'Confirmar Aprovação',
      message: `Deseja aprovar a solicitação ${requestId}?`,
      solution: this.config.userRole === 'admin' 
        ? 'Como admin, sua aprovação é final e libera o pedido.'
        : 'Sua aprovação enviará para próxima etapa do fluxo.',
      icon: '✅'
    }),

    // Status de aprovação
    approved: '✅ Solicitação aprovada com sucesso!',
    rejected: '❌ Solicitação rejeitada. Motivo será enviado por email.',
    pending: '⏳ Aguardando aprovação de nível superior...'
  }

  // ================================
  // SISTEMA DE LOGS ESTRUTURADOS
  // ================================

  log = {
    // Criar log estruturado
    create: (level: LogLevel, message: string, data?: any): StructuredLog => ({
      level,
      timestamp: new Date().toISOString(),
      module: this.config.module || 'System',
      message,
      data
    }),

    // Formatadores por nível
    format: (log: StructuredLog): string => {
      const icons = {
        VERBOSE: '🔍',
        DEBUG: '🐛', 
        INFO: 'ℹ️',
        WARNING: '⚠️',
        ERROR: '❌',
        CRITICAL: '🔴'
      }

      const timestamp = new Date(log.timestamp).toLocaleTimeString('pt-BR')
      return `${icons[log.level]} [${log.level}] [${timestamp}] ${log.message}`
    },

    // Logs específicos para auth
    authLogin: (email: string, success: boolean) => 
      this.log.create(success ? 'INFO' : 'WARNING', `Login attempt for ${email}: ${success ? 'SUCCESS' : 'FAILED'}`),

    authLogout: (email: string) => 
      this.log.create('INFO', `User logged out: ${email}`),

    sessionExpired: () => 
      this.log.create('WARNING', 'Session expired - redirecting to login'),

    permissionDenied: (resource: string) => 
      this.log.create('ERROR', `Permission denied for resource: ${resource}`)
  }

  // ================================
  // PROMPTS PARA CONFIRMAÇÃO
  // ================================

  confirm = {
    // Confirmação de deletar
    delete: (itemType: string, itemName: string): StructuredMessage => ({
      title: `Confirmar Exclusão`,
      message: `Deseja realmente excluir ${itemType}: "${itemName}"?`,
      solution: 'Esta ação não pode ser desfeita.',
      icon: '🗑️'
    }),

    // Confirmação de salvar
    save: (itemType: string): StructuredMessage => ({
      title: 'Salvar Alterações',
      message: `Deseja salvar as alterações em ${itemType}?`,
      solution: 'As mudanças serão aplicadas imediatamente.',
      icon: '💾'
    }),

    // Confirmação de cancelar
    cancel: (): StructuredMessage => ({
      title: 'Cancelar Operação',
      message: 'Deseja cancelar? Alterações não salvas serão perdidas.',
      solution: 'Você pode salvar antes de sair.',
      icon: '↩️'
    })
  }

  // ================================
  // MENSAGENS DE LOADING CONTEXTUAL
  // ================================

  loading = {
    // Loading genérico contextualizado
    generic: {
      admin: '⚙️ Configurando sistema...',
      comprador: '📦 Carregando dados de compras...',
      aprovador: '📋 Sincronizando aprovações...',
      solicitante: '📝 Preparando suas solicitações...'
    },

    // Loading para operações específicas
    saving: {
      admin: '💾 Salvando configurações do sistema...',
      comprador: '🛒 Salvando dados da compra...',
      aprovador: '✅ Registrando aprovação...',
      solicitante: '📝 Salvando solicitação...'
    },

    // Loading para busca
    searching: {
      admin: '🔍 Buscando em todos os dados...',
      comprador: '📊 Consultando fornecedores...',
      aprovador: '📋 Localizando solicitações...',
      solicitante: '🔎 Buscando suas solicitações...'
    }
  }

  // ================================
  // MENSAGENS DE SUCESSO
  // ================================

  success = {
    // Operações básicas
    saved: 'Salvo com sucesso! ✅',
    deleted: 'Excluído com sucesso! 🗑️',
    updated: 'Atualizado com sucesso! ✏️',
    created: 'Criado com sucesso! ✨',

    // Contextualizadas por papel
    contextual: {
      admin: {
        userCreated: '👤 Usuário criado e notificado por email',
        systemConfigured: '⚙️ Sistema configurado com sucesso',
        backupCompleted: '💾 Backup realizado automaticamente'
      },
      comprador: {
        orderPlaced: '🛒 Pedido enviado ao fornecedor',
        supplierAdded: '🏢 Fornecedor cadastrado no sistema',
        priceNegotiated: '💰 Preço negociado com sucesso'
      },
      aprovador: {
        requestApproved: '✅ Solicitação aprovada e liberada',
        budgetAllocated: '💰 Orçamento aprovado e reservado',
        teamNotified: '📧 Equipe notificada automaticamente'
      },
      solicitante: {
        requestSubmitted: '📝 Solicitação enviada para aprovação',
        statusUpdated: '🔄 Status atualizado com sucesso',
        documentUploaded: '📎 Documento anexado com sucesso'
      }
    }
  }

  // ================================
  // UTILITÁRIOS
  // ================================

  utils = {
    // Obter saudação contextual
    getGreeting: (): string => {
      const hour = new Date().getHours()
      const timeGreeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite'
      
      const roleGreetings = {
        admin: `${timeGreeting}, Administrador!`,
        comprador: `${timeGreeting}! Vamos às compras?`,
        aprovador: `${timeGreeting}! Há solicitações aguardando.`,
        solicitante: `${timeGreeting}! O que precisa solicitar hoje?`
      }
      
      return roleGreetings[this.config.userRole]
    },

    // Formatador de tempo decorrido
    getElapsedTime: (): string => {
      const elapsed = Date.now() - this.startTime.getTime()
      const seconds = Math.floor(elapsed / 1000)
      const minutes = Math.floor(seconds / 60)
      
      if (minutes > 0) {
        return `${minutes} minuto${minutes !== 1 ? 's' : ''}`
      }
      return `${seconds} segundo${seconds !== 1 ? 's' : ''}`
    },

    // Status badge para UI
    getStatusBadge: (status: string) => {
      const badges = {
        ativo: { color: 'green', label: 'Ativo', icon: '✅' },
        inativo: { color: 'red', label: 'Inativo', icon: '❌' },
        pendente: { color: 'yellow', label: 'Pendente', icon: '⏳' },
        aprovado: { color: 'green', label: 'Aprovado', icon: '✅' },
        rejeitado: { color: 'red', label: 'Rejeitado', icon: '❌' },
        concluido: { color: 'blue', label: 'Concluído', icon: '🏁' }
      }
      
      return badges[status] || { color: 'gray', label: status, icon: '❓' }
    }
  }
}

// Factory function para criar instâncias
export function createPromptSystem(config: PromptConfig): PromptSystem {
  return new PromptSystem(config)
}

// Instâncias predefinidas para cada papel
export const AdminPrompts = createPromptSystem({ userRole: 'admin', module: 'Admin' })
export const CompradorPrompts = createPromptSystem({ userRole: 'comprador', module: 'Compras' })
export const AprovadorPrompts = createPromptSystem({ userRole: 'aprovador', module: 'Aprovacao' })
export const SolicitantePrompts = createPromptSystem({ userRole: 'solicitante', module: 'Solicitacao' })