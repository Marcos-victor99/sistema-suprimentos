import type { StatusSolicitacao, PrioridadeSolicitacao, Role, TipoCompra } from '@/shared/types'

// Configurações gerais do sistema
export const APP_CONFIG = {
  name: 'Sistema de Compras e Suprimentos',
  version: '1.0.0',
  description: 'Plataforma completa para gestão de solicitações, aprovações e pedidos de compra',
  supportEmail: 'suporte@sistema.com',
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedFileTypes: [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ],
  allowedFileExtensions: ['pdf', 'jpg', 'jpeg', 'png', 'gif', 'doc', 'docx', 'xls', 'xlsx'],
  pagination: {
    defaultPageSize: 10,
    maxPageSize: 100,
    pageSizeOptions: [10, 25, 50, 100]
  }
} as const

// Status das solicitações com informações de UI
export const STATUS_SOLICITACAO: Record<StatusSolicitacao, {
  label: string
  description: string
  color: string
  bgColor: string
  textColor: string
  icon: string
  order: number
}> = {
  fila_solicitacao: {
    label: 'Fila de Solicitação',
    description: 'Solicitação criada, aguardando validação',
    color: 'text-slate-600',
    bgColor: 'bg-slate-100',
    textColor: 'text-slate-700',
    icon: 'clock',
    order: 1
  },
  validacao: {
    label: 'Validação',
    description: 'Verificação de completude e conformidade',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-700',
    icon: 'check-circle',
    order: 2
  },
  cotacao: {
    label: 'Cotação',
    description: 'Busca de propostas de fornecedores',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-700',
    icon: 'search',
    order: 3
  },
  cotacao_ganhadora: {
    label: 'Cotação Ganhadora',
    description: 'Seleção da melhor proposta',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-100',
    textColor: 'text-indigo-700',
    icon: 'trophy',
    order: 4
  },
  homologacao_tecnica: {
    label: 'Homologação Técnica',
    description: 'Avaliação técnica da solução',
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-100',
    textColor: 'text-cyan-700',
    icon: 'cog',
    order: 5
  },
  homologacao_reprovada: {
    label: 'Homologação Reprovada',
    description: 'Falha na avaliação técnica',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    textColor: 'text-red-700',
    icon: 'x-circle',
    order: 6
  },
  aprovacao_solicitante: {
    label: 'Aprovação do Solicitante',
    description: 'Confirmação final do solicitante',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    textColor: 'text-orange-700',
    icon: 'user-check',
    order: 7
  },
  aprovacao_diretoria: {
    label: 'Aprovação da Diretoria',
    description: 'Aprovação gerencial/financeira',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-700',
    icon: 'shield-check',
    order: 8
  },
  pedido_aprovado: {
    label: 'Pedido Aprovado',
    description: 'Autorização para emitir OC',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    textColor: 'text-green-700',
    icon: 'check',
    order: 9
  },
  pedido_reprovado: {
    label: 'Pedido Reprovado',
    description: 'Reprovação em qualquer etapa',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    textColor: 'text-red-700',
    icon: 'x',
    order: 10
  },
  segunda_aprovacao: {
    label: 'Segunda Aprovação',
    description: 'Aprovação adicional para casos especiais',
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-700',
    icon: 'double-check',
    order: 11
  },
  contrato_oc: {
    label: 'Contrato/OC',
    description: 'Formalização da transação',
    color: 'text-teal-600',
    bgColor: 'bg-teal-100',
    textColor: 'text-teal-700',
    icon: 'file-text',
    order: 12
  },
  pagamento: {
    label: 'Pagamento',
    description: 'Execução do pagamento',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
    textColor: 'text-emerald-700',
    icon: 'credit-card',
    order: 13
  },
  recebimento: {
    label: 'Recebimento',
    description: 'Confirmação de entrega',
    color: 'text-lime-600',
    bgColor: 'bg-lime-100',
    textColor: 'text-lime-700',
    icon: 'package',
    order: 14
  },
  concluido: {
    label: 'Concluído',
    description: 'Processo finalizado com sucesso',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    textColor: 'text-green-700',
    icon: 'check-circle-2',
    order: 15
  },
  arquivado_concluido: {
    label: 'Arquivado - Concluído',
    description: 'Movido para histórico',
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
    textColor: 'text-gray-700',
    icon: 'archive',
    order: 16
  },
  arquivado_reprovado: {
    label: 'Arquivado - Reprovado',
    description: 'Solicitações reprovadas arquivadas',
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
    textColor: 'text-gray-700',
    icon: 'archive',
    order: 17
  }
}

// Prioridades das solicitações
export const PRIORIDADE_SOLICITACAO: Record<PrioridadeSolicitacao, {
  label: string
  description: string
  color: string
  bgColor: string
  textColor: string
  icon: string
  order: number
}> = {
  baixa: {
    label: 'Baixa',
    description: 'Sem pressa, pode aguardar',
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
    textColor: 'text-gray-700',
    icon: 'minus',
    order: 1
  },
  media: {
    label: 'Média',
    description: 'Prioridade normal',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-700',
    icon: 'equal',
    order: 2
  },
  alta: {
    label: 'Alta',
    description: 'Necessário com brevidade',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    textColor: 'text-orange-700',
    icon: 'chevron-up',
    order: 3
  },
  urgente: {
    label: 'Urgente',
    description: 'Máxima prioridade, tratar imediatamente',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    textColor: 'text-red-700',
    icon: 'alert-triangle',
    order: 4
  }
}

// Papéis de usuários
export const ROLES: Record<Role, {
  label: string
  description: string
  permissions: string[]
  color: string
}> = {
  solicitante: {
    label: 'Solicitante',
    description: 'Usuário que pode criar e gerenciar suas solicitações',
    permissions: ['solicitation:create', 'solicitation:read', 'solicitation:update'],
    color: 'text-blue-600'
  },
  aprovador: {
    label: 'Aprovador',
    description: 'Usuário responsável por aprovar solicitações',
    permissions: ['approval:read', 'approval:approve', 'approval:reject', 'solicitation:read'],
    color: 'text-green-600'
  },
  comprador: {
    label: 'Comprador',
    description: 'Usuário responsável por compras e fornecedores',
    permissions: [
      'order:create', 'order:read', 'order:update', 'supplier:create', 
      'supplier:read', 'supplier:update', 'solicitation:read'
    ],
    color: 'text-purple-600'
  },
  admin: {
    label: 'Administrador',
    description: 'Acesso completo ao sistema',
    permissions: ['*'],
    color: 'text-red-600'
  }
}

// Tipos de compra
export const TIPOS_COMPRA: Record<TipoCompra, {
  label: string
  description: string
  icon: string
}> = {
  material: {
    label: 'Material',
    description: 'Materiais físicos e consumíveis',
    icon: 'package'
  },
  servico: {
    label: 'Serviço',
    description: 'Prestação de serviços',
    icon: 'wrench'
  },
  equipamento: {
    label: 'Equipamento',
    description: 'Equipamentos e máquinas',
    icon: 'monitor'
  },
  software: {
    label: 'Software',
    description: 'Licenças e sistemas',
    icon: 'code'
  },
  outros: {
    label: 'Outros',
    description: 'Outros tipos não categorizados',
    icon: 'more-horizontal'
  }
}

// Unidades de medida comuns
export const UNIDADES_MEDIDA = [
  { value: 'UN', label: 'Unidade' },
  { value: 'PC', label: 'Peça' },
  { value: 'KG', label: 'Quilograma' },
  { value: 'G', label: 'Grama' },
  { value: 'L', label: 'Litro' },
  { value: 'ML', label: 'Mililitro' },
  { value: 'M', label: 'Metro' },
  { value: 'CM', label: 'Centímetro' },
  { value: 'M2', label: 'Metro quadrado' },
  { value: 'M3', label: 'Metro cúbico' },
  { value: 'CX', label: 'Caixa' },
  { value: 'PT', label: 'Pacote' },
  { value: 'GL', label: 'Galão' },
  { value: 'SC', label: 'Saco' },
  { value: 'RL', label: 'Rolo' },
  { value: 'FD', label: 'Fardo' },
  { value: 'TON', label: 'Tonelada' },
  { value: 'H', label: 'Hora' },
  { value: 'DIA', label: 'Dia' },
  { value: 'MES', label: 'Mês' },
  { value: 'ANO', label: 'Ano' }
] as const

// Tipos de documentos para anexos
export const TIPOS_DOCUMENTO = [
  { value: 'cotacao', label: 'Cotação' },
  { value: 'especificacao', label: 'Especificação Técnica' },
  { value: 'desenho', label: 'Desenho/Projeto' },
  { value: 'manual', label: 'Manual/Instruções' },
  { value: 'certificado', label: 'Certificado/Laudo' },
  { value: 'contrato', label: 'Contrato' },
  { value: 'nota_fiscal', label: 'Nota Fiscal' },
  { value: 'comprovante', label: 'Comprovante' },
  { value: 'outros', label: 'Outros' }
] as const

// Categorias de produtos/serviços (exemplo inicial)
export const CATEGORIAS_PRODUTO = [
  'Material de Escritório',
  'Equipamentos de TI',
  'Mobiliário',
  'Material de Limpeza',
  'Material de Construção',
  'Equipamentos de Segurança',
  'Material Elétrico',
  'Serviços de Manutenção',
  'Serviços de TI',
  'Serviços de Consultoria',
  'Material Médico',
  'Combustível',
  'Uniformes e EPIs',
  'Material Gráfico',
  'Ferramentas',
  'Veículos',
  'Outros'
] as const

// Configurações de API
export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 30000,
  retryAttempts: 3,
  retryDelay: 1000,
} as const

// Configurações de cache
export const CACHE_CONFIG = {
  defaultStaleTime: 5 * 60 * 1000, // 5 minutos
  defaultGcTime: 10 * 60 * 1000, // 10 minutos
  shortStaleTime: 30 * 1000, // 30 segundos
  longStaleTime: 30 * 60 * 1000, // 30 minutos
} as const

// Padrões de validação
export const VALIDATION_PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^(\+55\s?)?(\(\d{2}\)\s?)?\d{4,5}-?\d{4}$/,
  cnpj: /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/,
  cpf: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
  cep: /^\d{5}-?\d{3}$/,
  currency: /^\d{1,3}(\.\d{3})*,\d{2}$/,
  positiveNumber: /^[1-9]\d*$/,
  decimalNumber: /^\d+([.,]\d{1,2})?$/
} as const

// Mensagens padrão
export const MESSAGES = {
  success: {
    create: 'Registro criado com sucesso!',
    update: 'Registro atualizado com sucesso!',
    delete: 'Registro excluído com sucesso!',
    upload: 'Arquivo enviado com sucesso!'
  },
  error: {
    generic: 'Ocorreu um erro inesperado. Tente novamente.',
    network: 'Erro de conexão. Verifique sua internet.',
    unauthorized: 'Acesso negado. Faça login novamente.',
    forbidden: 'Você não tem permissão para esta ação.',
    notFound: 'Registro não encontrado.',
    validation: 'Verifique os campos obrigatórios.',
    fileSize: 'Arquivo muito grande. Tamanho máximo: 10MB',
    fileType: 'Tipo de arquivo não permitido.'
  },
  confirmation: {
    delete: 'Tem certeza que deseja excluir este registro?',
    cancel: 'Tem certeza que deseja cancelar? As alterações serão perdidas.',
    approve: 'Tem certeza que deseja aprovar esta solicitação?',
    reject: 'Tem certeza que deseja rejeitar esta solicitação?'
  }
} as const