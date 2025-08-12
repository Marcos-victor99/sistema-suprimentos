/**
 * Types para módulo de Cadastro de Transportadoras
 * Sistema de Suprimentos/Compras
 */

export interface Carrier {
  id: string
  razaoSocial: string
  nomeFantasia?: string
  cnpj: string
  inscricaoEstadual?: string
  antt?: string // Registro ANTT para transportadoras
  status: CarrierStatus
  
  // Dados de contato
  contatos: CarrierContact[]
  endereco: CarrierAddress
  
  // Modalidades de transporte
  modalidades: TransportMode[]
  
  // Áreas de cobertura
  areasCobertura: CoverageArea[]
  
  // Tabela de preços
  tabelaPrecos: CarrierPricing[]
  
  // SLAs de entrega
  slas: DeliverySLA[]
  
  // Métricas e avaliação
  metricas: CarrierMetrics
  avaliacao: CarrierRating
  
  // Integração com APIs
  integracaoRastreamento: TrackingIntegration
  
  // Documentos e certificações
  documentos: CarrierDocument[]
  
  // Observações e auditoria
  observacoes?: string
  criadoPor: string
  criadoEm: Date
  atualizadoPor?: string
  atualizadoEm?: Date
}

export interface CarrierContact {
  id: string
  nome: string
  cargo?: string
  telefone?: string
  celular?: string
  email?: string
  whatsapp?: string
  setor: ContactSector
  principal: boolean
  ativo: boolean
}

export interface CarrierAddress {
  cep: string
  logradouro: string
  numero: string
  complemento?: string
  bairro: string
  cidade: string
  estado: string
  pais: string
}

export interface CoverageArea {
  id: string
  tipo: CoverageType
  origem?: string // Estado/cidade origem
  destino: string // Estado/cidade destino
  tempoEntrega: number // em horas
  diasUteis: boolean
  ativo: boolean
}

export interface CarrierPricing {
  id: string
  origem: string
  destino: string
  modalidade: TransportMode
  criterio: PricingCriterion
  valorBase: number
  valorKg?: number
  valorM3?: number
  taxaUrgencia?: number
  taxaSeguro?: number
  pesoMinimo?: number
  pesoMaximo?: number
  vigencia: {
    inicio: Date
    fim?: Date
  }
  ativo: boolean
}

export interface DeliverySLA {
  id: string
  origem: string
  destino: string
  modalidade: TransportMode
  tempoNormal: number // em horas
  tempoUrgente?: number // em horas
  horarioCorte: string // HH:MM
  diasUteis: boolean
  garantia: boolean
  ativo: boolean
}

export interface CarrierMetrics {
  totalEntregas: number
  entregasNoTempo: number
  entregasAtrasadas: number
  entregasPerdidas: number
  percentualPontualidade: number
  tempoMedioEntrega: number // em horas
  custoMedioKg: number
  ultimaEntrega?: Date
  ativo: boolean
}

export interface CarrierRating {
  geral: number // 1-5
  pontualidade: number // 1-5
  cuidadoMercadoria: number // 1-5
  atendimento: number // 1-5
  custobeneficio: number // 1-5
  rastreamento: number // 1-5
  totalAvaliacoes: number
  ultimaAvaliacao?: Date
}

export interface TrackingIntegration {
  ativo: boolean
  tipoAPI: TrackingAPIType
  endpoint?: string
  apiKey?: string
  usuario?: string
  senha?: string
  formatoResposta: 'json' | 'xml' | 'custom'
  configuracoes?: Record<string, any>
  ultimoTeste?: Date
  funcionando: boolean
}

export interface CarrierDocument {
  id: string
  tipo: CarrierDocumentType
  nome: string
  descricao?: string
  arquivoUrl: string
  dataVencimento?: Date
  vencido: boolean
  obrigatorio: boolean
  validado: boolean
}

export enum CarrierStatus {
  ATIVO = 'ativo',
  INATIVO = 'inativo',
  BLOQUEADO = 'bloqueado',
  EM_ANALISE = 'em_analise',
  SUSPENSO = 'suspenso'
}

export enum TransportMode {
  RODOVIARIO = 'rodoviario',
  AEREO = 'aereo',
  MARITIMO = 'maritimo',
  FERROVIARIO = 'ferroviario',
  MOTOBOY = 'motoboy',
  DRONE = 'drone'
}

export enum CoverageType {
  NACIONAL = 'nacional',
  REGIONAL = 'regional',
  ESTADUAL = 'estadual',
  MUNICIPAL = 'municipal',
  PERSONALIZADO = 'personalizado'
}

export enum PricingCriterion {
  PESO = 'peso',
  VOLUME = 'volume',
  VALOR = 'valor',
  DISTANCIA = 'distancia',
  FIXO = 'fixo'
}

export enum ContactSector {
  VENDAS = 'vendas',
  OPERACIONAL = 'operacional',
  FINANCEIRO = 'financeiro',
  ATENDIMENTO = 'atendimento',
  RASTREAMENTO = 'rastreamento'
}

export enum TrackingAPIType {
  CORREIOS = 'correios',
  CUSTOM = 'custom',
  WEBHOOK = 'webhook',
  MANUAL = 'manual'
}

export enum CarrierDocumentType {
  ANTT = 'antt',
  CERTIDAO_REGULARIDADE = 'certidao_regularidade',
  APOLICE_SEGURO = 'apolice_seguro',
  LICENCA_OPERACAO = 'licenca_operacao',
  CERTIFICADO_QUALIDADE = 'certificado_qualidade',
  OUTROS = 'outros'
}

// DTOs para API
export interface CreateCarrierRequest {
  razaoSocial: string
  nomeFantasia?: string
  cnpj: string
  inscricaoEstadual?: string
  antt?: string
  contatos: Omit<CarrierContact, 'id'>[]
  endereco: CarrierAddress
  modalidades: TransportMode[]
  areasCobertura: Omit<CoverageArea, 'id'>[]
  observacoes?: string
}

export interface UpdateCarrierRequest extends Partial<CreateCarrierRequest> {
  status?: CarrierStatus
}

export interface CarrierSearchFilters {
  razaoSocial?: string
  cnpj?: string
  cidade?: string
  estado?: string
  modalidade?: TransportMode
  status?: CarrierStatus
  cobertura?: string
  avaliacaoMin?: number
}

export interface CarrierListResponse {
  data: Carrier[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface CarrierQuoteRequest {
  origem: string
  destino: string
  peso: number
  volume?: number
  valor?: number
  urgente: boolean
  modalidades?: TransportMode[]
}

export interface CarrierQuote {
  transportadoraId: string
  transportadoraNome: string
  modalidade: TransportMode
  valor: number
  prazoEntrega: number // em horas
  prazoColeta?: number // em horas
  observacoes?: string
  valido: boolean
  validadeAte: Date
}

export interface CarrierPerformanceReport {
  transportadoraId: string
  periodo: {
    inicio: Date
    fim: Date
  }
  totalEntregas: number
  pontualidade: number
  custoMedio: number
  avaliacaoMedia: number
  problemas: number
  recomendada: boolean
}

// Form validation schemas
export interface CarrierFormData extends CreateCarrierRequest {
  id?: string
  documentos?: File[]
}

export interface PricingFormData {
  transportadoraId: string
  tabelaPrecos: Omit<CarrierPricing, 'id'>[]
}

export interface SLAFormData {
  transportadoraId: string
  slas: Omit<DeliverySLA, 'id'>[]
}

// Hooks types
export interface UseCarriersOptions {
  filters?: CarrierSearchFilters
  page?: number
  limit?: number
  enabled?: boolean
}

export interface UseCarriersReturn {
  carriers: Carrier[]
  total: number
  isLoading: boolean
  error: Error | null
  refetch: () => void
  hasNextPage: boolean
  fetchNextPage: () => void
}

export interface UseCarrierQuotesOptions {
  request: CarrierQuoteRequest
  enabled?: boolean
}

export interface UseCarrierQuotesReturn {
  quotes: CarrierQuote[]
  isLoading: boolean
  error: Error | null
  refetch: () => void
}