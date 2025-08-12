// Tipos básicos do sistema

export type Role = 'solicitante' | 'aprovador' | 'comprador' | 'admin'

export type StatusSolicitacao = 
  | 'fila_solicitacao'
  | 'validacao'
  | 'cotacao'
  | 'cotacao_ganhadora'
  | 'homologacao_tecnica'
  | 'homologacao_reprovada'
  | 'aprovacao_solicitante'
  | 'aprovacao_diretoria'
  | 'pedido_aprovado'
  | 'pedido_reprovado'
  | 'segunda_aprovacao'
  | 'contrato_oc'
  | 'pagamento'
  | 'recebimento'
  | 'concluido'
  | 'arquivado_concluido'
  | 'arquivado_reprovado'

export type PrioridadeSolicitacao = 'baixa' | 'media' | 'alta' | 'urgente'

export type TipoCompra = 'material' | 'servico' | 'equipamento' | 'software' | 'outros'

// Interface base para entidades do banco
export interface BaseEntity {
  id: string
  data_criacao: string
  data_atualizacao: string
  criado_por?: string
  atualizado_por?: string
  ativo: boolean
}

// Usuário
export interface Usuario extends BaseEntity {
  email: string
  nome_completo: string
  telefone?: string
  departamento?: string
  centro_custo_id?: string
  papel: Role
  permissoes: Record<string, string[]>
}

// Centro de Custo
export interface CentroCusto extends BaseEntity {
  codigo: string
  nome: string
  descricao?: string
  responsavel_id?: string
  orcamento_mensal: number
  orcamento_anual: number
  centro_pai_id?: string
}

// Fornecedor
export interface Fornecedor extends BaseEntity {
  razao_social: string
  nome_fantasia?: string
  cnpj_cpf: string
  tipo_pessoa: 'juridica' | 'fisica'
  email?: string
  telefone?: string
  cidade?: string
  uf?: string
  categoria?: string
  homologado: boolean
}

// Solicitação
export interface Solicitacao extends BaseEntity {
  numero_solicitacao: string
  titulo: string
  descricao: string
  justificativa: string
  observacoes?: string
  prioridade: PrioridadeSolicitacao
  categoria?: string
  tipo_compra: TipoCompra
  data_necessidade: string
  valor_estimado?: number
  valor_aprovado?: number
  valor_final?: number
  status: StatusSolicitacao
  status_anterior?: StatusSolicitacao
  motivo_mudanca_status?: string
  solicitante_id: string
  centro_custo_id: string
  aprovador_atual_id?: string
  fornecedor_selecionado_id?: string
}

// Item da Solicitação
export interface ItemSolicitacao extends BaseEntity {
  solicitacao_id: string
  sequencial: number
  nome_item: string
  descricao_detalhada: string
  especificacao_tecnica?: string
  marca_referencia?: string
  modelo_referencia?: string
  quantidade: number
  unidade_medida: string
  valor_unitario_estimado?: number
  valor_total_estimado?: number
  categoria?: string
  urgente: boolean
  observacoes?: string
}

// Anexo
export interface Anexo extends BaseEntity {
  entidade_tipo: 'solicitacao' | 'item' | 'cotacao' | 'pedido' | 'aprovacao'
  entidade_id: string
  nome_original: string
  nome_arquivo: string
  caminho_arquivo: string
  tipo_mime: string
  tamanho_bytes: number
  tipo_documento: string
  categoria?: string
  descricao?: string
  versao: number
  eh_versao_atual: boolean
  publico: boolean
}

// Aprovação
export interface Aprovacao extends BaseEntity {
  solicitacao_id: string
  nivel_aprovacao: number
  aprovador_id: string
  aprovador_substituto_id?: string
  status_aprovacao: 'pendente' | 'aprovado' | 'rejeitado' | 'mais_informacoes' | 'delegado' | 'cancelado'
  data_decisao?: string
  motivo_decisao?: string
  observacoes?: string
  valor_limite?: number
  valor_solicitado?: number
  valor_aprovado?: number
  data_limite_aprovacao?: string
  prazo_horas: number
}

// Tipos para forms e DTOs
export interface CriarSolicitacaoDTO {
  titulo: string
  descricao: string
  justificativa: string
  prioridade: PrioridadeSolicitacao
  categoria?: string
  tipo_compra: TipoCompra
  data_necessidade: string
  centro_custo_id: string
  valor_estimado?: number
  itens: CriarItemSolicitacaoDTO[]
  anexos?: File[]
}

export interface CriarItemSolicitacaoDTO {
  nome_item: string
  descricao_detalhada: string
  especificacao_tecnica?: string
  marca_referencia?: string
  modelo_referencia?: string
  quantidade: number
  unidade_medida: string
  valor_unitario_estimado?: number
  categoria?: string
  urgente: boolean
  observacoes?: string
}

// Tipos para API responses
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  page: number
  per_page: number
  total_pages: number
}

// Tipos para métricas e dashboard
export interface DashboardMetrics {
  total_solicitacoes: number
  pendentes_aprovacao: number
  em_cotacao: number
  concluidas_mes: number
  valor_total_pendente: number
  tempo_medio_aprovacao: number
}

// Tipos para autenticação
export interface AuthUser extends Usuario {
  access_token?: string
  refresh_token?: string
  expires_at?: number
}

export interface LoginCredentials {
  email: string
  password: string
}

// Tipo para permissões RBAC
export type Permission = 
  | 'solicitation:create'
  | 'solicitation:read'
  | 'solicitation:update'
  | 'solicitation:delete'
  | 'approval:create'
  | 'approval:read'
  | 'approval:update'
  | 'approval:approve'
  | 'approval:reject'
  | 'order:create'
  | 'order:read'
  | 'order:update'
  | 'order:delete'
  | 'user:create'
  | 'user:read'
  | 'user:update'
  | 'user:delete'
  | 'supplier:create'
  | 'supplier:read'
  | 'supplier:update'
  | 'supplier:delete'
  | 'report:read'
  | 'report:export'
  | 'config:read'
  | 'config:update'

// Endereço completo
export interface EnderecoCompleto {
  cep: string
  logradouro: string
  numero: string
  complemento?: string
  bairro: string
  cidade: string
  uf: string
  pais: string
  referencia?: string
  tipo: 'residencial' | 'comercial' | 'entrega' | 'cobranca'
}

// Estados do Brasil
export type EstadoBrasil = 
  | 'AC' | 'AL' | 'AP' | 'AM' | 'BA' | 'CE' | 'DF' | 'ES' | 'GO' 
  | 'MA' | 'MT' | 'MS' | 'MG' | 'PA' | 'PB' | 'PR' | 'PE' | 'PI' 
  | 'RJ' | 'RN' | 'RS' | 'RO' | 'RR' | 'SC' | 'SP' | 'SE' | 'TO'

// Utilitários de tipos
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>