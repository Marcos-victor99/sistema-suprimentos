/**
 * Types para módulo de Cadastro de Fornecedores
 * Sistema de Suprimentos/Compras
 */

export interface Supplier {
  id: string
  razaoSocial: string
  nomeFantasia?: string
  cnpj: string
  cpf?: string // Para fornecedores pessoa física
  inscricaoEstadual?: string
  inscricaoMunicipal?: string
  tipo: SupplierType
  status: SupplierStatus
  
  // Contatos
  contatos: SupplierContact[]
  
  // Endereços
  enderecos: SupplierAddress[]
  
  // Dados bancários
  dadosBancarios?: SupplierBankData[]
  
  // Categorias fornecidas
  categorias: SupplierCategory[]
  
  // Avaliação e métricas
  avaliacao: SupplierRating
  metricas: SupplierMetrics
  
  // Documentos
  documentos: SupplierDocument[]
  
  // Dados de auditoria
  observacoes?: string
  criadoPor: string
  criadoEm: Date
  atualizadoPor?: string
  atualizadoEm?: Date
}

export interface SupplierContact {
  id: string
  nome: string
  cargo?: string
  telefone?: string
  celular?: string
  email?: string
  whatsapp?: string
  principal: boolean
  ativo: boolean
}

export interface SupplierAddress {
  id: string
  tipo: AddressType
  cep: string
  logradouro: string
  numero: string
  complemento?: string
  bairro: string
  cidade: string
  estado: string
  pais: string
  principal: boolean
}

export interface SupplierBankData {
  id: string
  banco: string
  agencia: string
  conta: string
  tipoConta: AccountType
  pix?: string
  principal: boolean
}

export interface SupplierCategory {
  categoriaId: string
  categoriaNome: string
  especialista: boolean // Especialista nesta categoria
  certificado: boolean // Possui certificação
  experienciaAnos?: number
}

export interface SupplierRating {
  geral: number // 1-5
  qualidade: number // 1-5
  prazoEntrega: number // 1-5
  atendimento: number // 1-5
  preco: number // 1-5
  totalAvaliacoes: number
  ultimaAvaliacao?: Date
}

export interface SupplierMetrics {
  totalPedidos: number
  valorTotalPedidos: number
  pedidosNoTempo: number
  pedidosAtrasados: number
  percentualPontualidade: number
  tempoMedioEntrega: number // em dias
  ultimoPedido?: Date
  fornecimentoAtivo: boolean
}

export interface SupplierDocument {
  id: string
  tipo: DocumentType
  nome: string
  descricao?: string
  arquivoUrl: string
  dataVencimento?: Date
  vencido: boolean
  obrigatorio: boolean
  validado: boolean
  validadoPor?: string
  validadoEm?: Date
}

export enum SupplierType {
  PESSOA_JURIDICA = 'pj',
  PESSOA_FISICA = 'pf',
  MEI = 'mei',
  COOPERATIVA = 'cooperativa',
  ORGAO_PUBLICO = 'orgao_publico'
}

export enum SupplierStatus {
  ATIVO = 'ativo',
  INATIVO = 'inativo',
  BLOQUEADO = 'bloqueado',
  EM_ANALISE = 'em_analise',
  SUSPENSO = 'suspenso'
}

export enum AddressType {
  COMERCIAL = 'comercial',
  COBRANCA = 'cobranca',
  ENTREGA = 'entrega',
  FISCAL = 'fiscal'
}

export enum AccountType {
  CORRENTE = 'corrente',
  POUPANCA = 'poupanca',
  SALARIO = 'salario'
}

export enum DocumentType {
  CONTRATO_SOCIAL = 'contrato_social',
  CARTAO_CNPJ = 'cartao_cnpj',
  INSCRICAO_ESTADUAL = 'inscricao_estadual',
  CERTIDAO_REGULARIDADE_FGTS = 'certidao_fgts',
  CERTIDAO_REGULARIDADE_INSS = 'certidao_inss',
  CERTIDAO_NEGATIVA_FEDERAL = 'certidao_federal',
  CERTIDAO_NEGATIVA_ESTADUAL = 'certidao_estadual',
  CERTIDAO_NEGATIVA_MUNICIPAL = 'certidao_municipal',
  CERTIFICADO_QUALIDADE = 'certificado_qualidade',
  APOLICE_SEGURO = 'apolice_seguro',
  OUTROS = 'outros'
}

// DTOs para API
export interface CreateSupplierRequest {
  razaoSocial: string
  nomeFantasia?: string
  cnpj: string
  cpf?: string
  inscricaoEstadual?: string
  inscricaoMunicipal?: string
  tipo: SupplierType
  contatos: Omit<SupplierContact, 'id'>[]
  enderecos: Omit<SupplierAddress, 'id'>[]
  dadosBancarios?: Omit<SupplierBankData, 'id'>[]
  categorias: string[] // IDs das categorias
  observacoes?: string
}

export interface UpdateSupplierRequest extends Partial<CreateSupplierRequest> {
  status?: SupplierStatus
}

export interface SupplierSearchFilters {
  razaoSocial?: string
  cnpj?: string
  cidade?: string
  estado?: string
  categoria?: string
  status?: SupplierStatus
  avaliacaoMin?: number
  ativo?: boolean
}

export interface SupplierListResponse {
  data: Supplier[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Validação CNPJ API Response
export interface CNPJValidationResponse {
  cnpj: string
  razaoSocial: string
  nomeFantasia?: string
  situacao: string
  endereco: {
    logradouro: string
    numero: string
    complemento?: string
    bairro: string
    cidade: string
    estado: string
    cep: string
  }
  contatos: {
    telefone?: string
    email?: string
  }
  atividades: {
    principal: string
    secundarias: string[]
  }
  valid: boolean
  error?: string
}

export interface SupplierEvaluationRequest {
  fornecedorId: string
  pedidoId?: string
  qualidade: number
  prazoEntrega: number
  atendimento: number
  preco: number
  comentarios?: string
  avaliadorId: string
}

export interface SupplierPerformanceReport {
  fornecedorId: string
  periodo: {
    inicio: Date
    fim: Date
  }
  totalPedidos: number
  valorTotal: number
  pontualidade: number
  qualidadeMedia: number
  problemasReportados: number
  recomendado: boolean
}

// Form validation schemas
export interface SupplierFormData extends CreateSupplierRequest {
  id?: string
  documentos?: File[]
}

// Hooks types
export interface UseSuppliersOptions {
  filters?: SupplierSearchFilters
  page?: number
  limit?: number
  enabled?: boolean
}

export interface UseSuppliersReturn {
  suppliers: Supplier[]
  total: number
  isLoading: boolean
  error: Error | null
  refetch: () => void
  hasNextPage: boolean
  fetchNextPage: () => void
}