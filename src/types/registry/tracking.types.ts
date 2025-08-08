/**
 * Types para módulo de Rastreamento de Entregas
 * Sistema de Suprimentos/Compras
 */

export interface Delivery {
  id: string
  codigoRastreamento: string
  pedidoId: string
  fornecedorId: string
  transportadoraId: string
  status: DeliveryStatus
  
  // Dados do pedido
  pedido: {
    numero: string
    solicitanteNome: string
    solicitanteContato: string
    valorTotal: number
    itens: DeliveryItem[]
  }
  
  // Dados da entrega
  origem: DeliveryLocation
  destino: DeliveryLocation
  
  // Prazos e datas
  dataEnvio?: Date
  dataPrevisao: Date
  dataEntrega?: Date
  prazoOriginal: number // em horas
  prazoAtual: number // em horas (pode ser alterado)
  
  // Transportadora
  transportadora: {
    nome: string
    contato?: string
    modalidade: string
  }
  
  // Timeline de eventos
  eventos: DeliveryEvent[]
  
  // Documentos
  documentos: DeliveryDocument[]
  
  // Notificações
  notificacoes: DeliveryNotification[]
  
  // Observações e problemas
  observacoes?: string
  problemas: DeliveryProblem[]
  
  // Auditoria
  criadoEm: Date
  atualizadoEm: Date
}

export interface DeliveryItem {
  produtoId?: string
  descricao: string
  quantidade: number
  unidade: string
  valor: number
  peso?: number
  observacoes?: string
}

export interface DeliveryLocation {
  nome: string
  endereco: {
    logradouro: string
    numero: string
    complemento?: string
    bairro: string
    cidade: string
    estado: string
    cep: string
  }
  contato?: {
    nome: string
    telefone?: string
    email?: string
  }
  coordenadas?: {
    latitude: number
    longitude: number
  }
}

export interface DeliveryEvent {
  id: string
  data: Date
  status: DeliveryStatus
  localizacao?: string
  descricao: string
  observacoes?: string
  responsavel?: string
  automatico: boolean
  notificado: boolean
}

export interface DeliveryDocument {
  id: string
  tipo: DeliveryDocumentType
  nome: string
  arquivoUrl: string
  dataUpload: Date
  uploadedBy: string
}

export interface DeliveryNotification {
  id: string
  tipo: NotificationType
  destinatario: string
  canal: NotificationChannel
  conteudo: string
  enviadoEm: Date
  entregue: boolean
  visualizado: boolean
  erro?: string
}

export interface DeliveryProblem {
  id: string
  tipo: ProblemType
  descricao: string
  gravidade: ProblemSeverity
  status: ProblemStatus
  reportadoPor: string
  reportadoEm: Date
  resolvidoPor?: string
  resolvidoEm?: Date
  solucao?: string
}

export enum DeliveryStatus {
  AGUARDANDO_COLETA = 'aguardando_coleta',
  COLETADO = 'coletado',
  EM_TRANSITO = 'em_transito',
  SAIU_PARA_ENTREGA = 'saiu_para_entrega',
  ENTREGUE = 'entregue',
  TENTATIVA_ENTREGA = 'tentativa_entrega',
  REAGENDADO = 'reagendado',
  DEVOLVIDO = 'devolvido',
  EXTRAVIADO = 'extraviado',
  AVARIADO = 'avariado',
  CANCELADO = 'cancelado'
}

export enum DeliveryDocumentType {
  NOTA_FISCAL = 'nota_fiscal',
  ROMANEIO = 'romaneio',
  COMPROVANTE_ENTREGA = 'comprovante_entrega',
  FOTO_ENTREGA = 'foto_entrega',
  TERMO_AVARIA = 'termo_avaria',
  OUTROS = 'outros'
}

export enum NotificationType {
  STATUS_UPDATE = 'status_update',
  DELAY_ALERT = 'delay_alert',
  PROBLEM_ALERT = 'problem_alert',
  DELIVERY_CONFIRMATION = 'delivery_confirmation',
  SCHEDULE_REMINDER = 'schedule_reminder'
}

export enum NotificationChannel {
  EMAIL = 'email',
  SMS = 'sms',
  WHATSAPP = 'whatsapp',
  PUSH = 'push',
  IN_APP = 'in_app'
}

export enum ProblemType {
  ATRASO = 'atraso',
  AVARIA = 'avaria',
  EXTRAVIO = 'extravio',
  DESTINATARIO_AUSENTE = 'destinatario_ausente',
  ENDERECO_INCORRETO = 'endereco_incorreto',
  MERCADORIA_REJEITADA = 'mercadoria_rejeitada',
  OUTROS = 'outros'
}

export enum ProblemSeverity {
  BAIXA = 'baixa',
  MEDIA = 'media',
  ALTA = 'alta',
  CRITICA = 'critica'
}

export enum ProblemStatus {
  ABERTO = 'aberto',
  EM_ANDAMENTO = 'em_andamento',
  RESOLVIDO = 'resolvido',
  CANCELADO = 'cancelado'
}

// DTOs para API
export interface CreateDeliveryRequest {
  pedidoId: string
  transportadoraId: string
  codigoRastreamento: string
  dataPrevisao: Date
  origem: DeliveryLocation
  destino: DeliveryLocation
  observacoes?: string
}

export interface UpdateDeliveryStatusRequest {
  status: DeliveryStatus
  localizacao?: string
  observacoes?: string
  dataEvento?: Date
}

export interface DeliverySearchFilters {
  codigoRastreamento?: string
  pedidoNumero?: string
  status?: DeliveryStatus
  transportadora?: string
  solicitante?: string
  cidade?: string
  estado?: string
  dataEnvioInicio?: Date
  dataEnvioFim?: Date
  dataPrevisaoInicio?: Date
  dataPrevisaoFim?: Date
  atrasado?: boolean
  problema?: boolean
}

export interface DeliveryListResponse {
  data: Delivery[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface DeliveryTrackingResponse {
  codigoRastreamento: string
  status: DeliveryStatus
  ultimaAtualizacao: Date
  eventos: DeliveryEvent[]
  previsaoEntrega?: Date
  localizacaoAtual?: string
}

export interface DeliveryMapData {
  entregas: {
    id: string
    codigoRastreamento: string
    status: DeliveryStatus
    origem: {
      nome: string
      coordenadas: { latitude: number; longitude: number }
    }
    destino: {
      nome: string
      coordenadas: { latitude: number; longitude: number }
    }
    transportadora: string
    atraso: boolean
  }[]
  estatisticas: {
    total: number
    emTransito: number
    entregues: number
    atrasadas: number
    comProblema: number
  }
}

export interface DeliveryDashboardStats {
  hoje: {
    entregas: number
    coletasAgendadas: number
    entregasRealizadas: number
    problemas: number
  }
  semana: {
    entregas: number
    pontualidade: number
    custoMedio: number
    satisfacao: number
  }
  alertas: {
    atrasadas: number
    semPrevisao: number
    comProblema: number
    vencendoSLA: number
  }
}

// Webhooks e integrações
export interface DeliveryWebhookPayload {
  codigoRastreamento: string
  status: DeliveryStatus
  data: Date
  localizacao?: string
  observacoes?: string
  transportadora: string
}

export interface TrackingAPIConfig {
  transportadoraId: string
  tipo: 'correios' | 'custom' | 'webhook'
  endpoint?: string
  apiKey?: string
  configuracoes?: Record<string, any>
}

// Form schemas
export interface DeliveryFormData extends CreateDeliveryRequest {
  id?: string
}

export interface DeliveryProblemFormData {
  tipo: ProblemType
  descricao: string
  gravidade: ProblemSeverity
  observacoes?: string
}

export interface DeliveryNotificationConfig {
  canal: NotificationChannel
  destinatarios: string[]
  eventos: NotificationType[]
  ativo: boolean
}

// Hooks types
export interface UseDeliveriesOptions {
  filters?: DeliverySearchFilters
  page?: number
  limit?: number
  realtime?: boolean
  enabled?: boolean
}

export interface UseDeliveriesReturn {
  deliveries: Delivery[]
  total: number
  isLoading: boolean
  error: Error | null
  refetch: () => void
  hasNextPage: boolean
  fetchNextPage: () => void
}

export interface UseDeliveryTrackingOptions {
  codigoRastreamento: string
  enabled?: boolean
  refetchInterval?: number
}

export interface UseDeliveryTrackingReturn {
  tracking: DeliveryTrackingResponse | null
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

export interface UseDeliveryMapOptions {
  filters?: Pick<DeliverySearchFilters, 'status' | 'transportadora' | 'cidade' | 'estado'>
  enabled?: boolean
}

export interface UseDeliveryMapReturn {
  mapData: DeliveryMapData | null
  isLoading: boolean
  error: Error | null
  refetch: () => void
}

// Analytics types
export interface DeliveryAnalytics {
  periodo: {
    inicio: Date
    fim: Date
  }
  metricas: {
    totalEntregas: number
    entregasNoTempo: number
    entregasAtrasadas: number
    tempoMedioEntrega: number
    custoMedioEntrega: number
    satisfacaoCliente: number
  }
  performancePorTransportadora: {
    transportadoraId: string
    nome: string
    entregas: number
    pontualidade: number
    custo: number
    problemas: number
  }[]
  tendencias: {
    data: Date
    entregas: number
    pontualidade: number
    custoMedio: number
  }[]
}