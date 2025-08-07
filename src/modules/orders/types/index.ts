/**
 * Tipos específicos do Módulo de Pedidos de Compra
 */

import { BaseEntity, Fornecedor } from '@/shared/types'

// Status do pedido de compra
export type StatusPedido = 
  | 'rascunho'
  | 'aguardando_envio'
  | 'enviado'
  | 'confirmado_fornecedor'
  | 'em_producao'
  | 'em_transito'
  | 'entrega_parcial'
  | 'entregue'
  | 'faturado'
  | 'cancelado'
  | 'devolvido'

// Status de documento
export type StatusDocumento = 'pendente' | 'enviado' | 'confirmado' | 'rejeitado'

// Tipos de documento
export type TipoDocumento = 
  | 'pedido_compra'
  | 'nota_fiscal'
  | 'comprovante_entrega'
  | 'boleto'
  | 'contrato'
  | 'ata_registro_preco'

// Condições de pagamento
export interface CondicoesPagamento {
  forma_pagamento: 'boleto' | 'transferencia' | 'cartao' | 'dinheiro' | 'pix'
  prazo_dias: number
  parcelas: number
  desconto_antecipacao?: number
  multa_atraso?: number
  juros_mora?: number
  observacoes?: string
}

// Condições de entrega
export interface CondicoesEntrega {
  endereco: {
    cep: string
    logradouro: string
    numero: string
    complemento?: string
    bairro: string
    cidade: string
    uf: string
  }
  contato_recebimento: {
    nome: string
    telefone: string
    email?: string
  }
  prazo_entrega_dias: number
  horario_funcionamento: string
  instrucoes_especiais?: string
  frete_por_conta: 'comprador' | 'fornecedor'
  valor_frete?: number
}

// Pedido de compra principal
export interface PedidoCompra extends BaseEntity {
  numero_pedido: string
  solicitacao_ids: string[]
  fornecedor_id: string
  comprador_id: string
  status: StatusPedido
  valor_total: number
  valor_desconto?: number
  valor_frete?: number
  valor_impostos?: number
  valor_liquido: number
  
  condicoes_pagamento: CondicoesPagamento
  condicoes_entrega: CondicoesEntrega
  
  data_envio?: string
  data_confirmacao?: string
  data_entrega_prevista?: string
  data_entrega_real?: string
  
  observacoes?: string
  clausulas_especiais?: string
  
  // Documentos associados
  arquivo_pdf_path?: string
  enviado_por_email: boolean
  data_ultimo_envio?: string
  
  // Rastreamento
  codigo_rastreamento?: string
  transportadora?: string
  
  // Avaliação
  avaliacao_fornecedor?: number
  comentarios_avaliacao?: string
}

// Itens do pedido
export interface ItemPedidoCompra extends BaseEntity {
  pedido_id: string
  solicitacao_id: string
  item_solicitacao_id: string
  sequencial: number
  
  descricao: string
  especificacao?: string
  marca?: string
  modelo?: string
  
  quantidade_solicitada: number
  quantidade_cotada: number
  quantidade_entregue: number
  unidade_medida: string
  
  valor_unitario: number
  valor_total: number
  desconto_item?: number
  
  data_entrega_prevista?: string
  data_entrega_real?: string
  status_item: 'pendente' | 'confirmado' | 'em_producao' | 'enviado' | 'entregue' | 'devolvido'
  
  observacoes?: string
}

// Rastreamento do pedido
export interface RastreamentoPedido extends BaseEntity {
  pedido_id: string
  status: StatusPedido
  data_status: string
  localizacao?: string
  observacoes?: string
  responsavel?: string
  documento_anexo?: string
  notificou_solicitante: boolean
}

// Documento do pedido
export interface DocumentoPedido extends BaseEntity {
  pedido_id: string
  tipo_documento: TipoDocumento
  numero_documento?: string
  nome_arquivo: string
  caminho_arquivo: string
  tamanho_bytes: number
  mime_type: string
  status: StatusDocumento
  data_envio?: string
  data_confirmacao?: string
  observacoes?: string
  publico: boolean
}

// Avaliação do fornecedor
export interface AvaliacaoFornecedor extends BaseEntity {
  pedido_id: string
  fornecedor_id: string
  avaliador_id: string
  
  nota_qualidade: number
  nota_prazo: number
  nota_atendimento: number
  nota_preco: number
  nota_geral: number
  
  comentarios?: string
  recomenda: boolean
  problemas_encontrados?: string
  melhorias_sugeridas?: string
}

// Dashboard de pedidos
export interface OrdersDashboardData {
  metricas_gerais: {
    total_pedidos_abertos: number
    pedidos_vencidos: number
    valor_total_pedidos: number
    prazo_medio_entrega: number
    taxa_entrega_no_prazo: number
  }
  pedidos_por_status: Record<StatusPedido, number>
  entregas_proximos_dias: {
    hoje: number
    amanha: number
    esta_semana: number
    mes_atual: number
  }
  fornecedores_ranking: {
    fornecedor_id: string
    nome: string
    total_pedidos: number
    valor_total: number
    avaliacao_media: number
    taxa_pontualidade: number
  }[]
  ultimos_pedidos: PedidoResumo[]
}

// Resumo para listas
export interface PedidoResumo {
  id: string
  numero_pedido: string
  fornecedor_nome: string
  valor_total: number
  status: StatusPedido
  data_criacao: string
  data_entrega_prevista?: string
  dias_em_aberto: number
  progresso_entrega: number
  possui_atraso: boolean
  pode_editar: boolean
  pode_cancelar: boolean
}

// Filtros para pedidos
export interface OrdersFilters {
  status?: StatusPedido[]
  fornecedor_ids?: string[]
  comprador_ids?: string[]
  valor_minimo?: number
  valor_maximo?: number
  data_inicio?: string
  data_fim?: string
  com_atraso?: boolean
  palavras_chave?: string
}

// Formulário de criação de pedido
export interface FormularioPedido {
  solicitacao_ids: string[]
  fornecedor_id: string
  itens: {
    item_solicitacao_id: string
    quantidade: number
    valor_unitario: number
    observacoes?: string
  }[]
  condicoes_pagamento: CondicoesPagamento
  condicoes_entrega: CondicoesEntrega
  observacoes?: string
  clausulas_especiais?: string
  enviar_automaticamente: boolean
}

// Conversor de solicitações
export interface ConversaoSolicitacao {
  solicitacao_id: string
  numero_solicitacao: string
  titulo: string
  solicitante_nome: string
  centro_custo: string
  valor_total: number
  itens_count: number
  data_aprovacao: string
  selecionada: boolean
  motivo_nao_conversao?: string
}

// Agrupamento por fornecedor
export interface GrupoFornecedor {
  fornecedor: Fornecedor
  solicitacoes: ConversaoSolicitacao[]
  valor_total: number
  pode_agrupar: boolean
  motivo_nao_agrupamento?: string
}

// Geração de PDF
export interface ConfiguracaoPDF {
  incluir_especificacoes: boolean
  incluir_observacoes: boolean
  incluir_clausulas: boolean
  template: 'padrao' | 'simples' | 'detalhado'
  logomarca: boolean
  assinatura_digital: boolean
}

// Email para fornecedor
export interface EmailFornecedor {
  destinatario: string
  copia?: string[]
  assunto: string
  corpo_mensagem: string
  anexar_pdf: boolean
  solicitar_confirmacao: boolean
  template_usado: string
}

// Histórico de comunicação
export interface ComunicacaoFornecedor extends BaseEntity {
  pedido_id: string
  tipo: 'email' | 'telefone' | 'whatsapp' | 'portal'
  assunto: string
  conteudo: string
  anexos: string[]
  remetente_id: string
  data_resposta?: string
  respondido: boolean
  urgente: boolean
}

// Configuração de alertas
export interface AlertasPedido {
  usuario_id: string
  alerta_prazo_vencendo: boolean
  antecedencia_dias: number
  alerta_pedido_enviado: boolean
  alerta_confirmacao_fornecedor: boolean
  alerta_entrega_realizada: boolean
  alerta_documento_pendente: boolean
  horarios_envio: string[]
}

// Análise de performance
export interface PerformancePedidos {
  periodo_inicio: string
  periodo_fim: string
  total_pedidos: number
  valor_total: number
  tempo_medio_processamento: number
  taxa_sucesso_entrega: number
  economia_obtida: number
  fornecedores_utilizados: number
  problemas_identificados: {
    tipo: string
    frequencia: number
    impacto: 'baixo' | 'medio' | 'alto'
  }[]
}

// Integração com estoque
export interface IntegracaoEstoque {
  pedido_id: string
  item_id: string
  codigo_produto?: string
  movimentar_estoque: boolean
  local_estoque: string
  quantidade_recebida: number
  data_recebimento: string
  responsavel_recebimento: string
  observacoes_recebimento?: string
}

// Tipos para hooks e componentes
export interface UseOrdersParams {
  filtros?: OrdersFilters
  pagina?: number
  itens_por_pagina?: number
  auto_refresh?: boolean
}

export interface UseOrderTrackingParams {
  pedido_id: string
  incluir_historico?: boolean
  atualizar_automaticamente?: boolean
}

// Workflow de aprovação de alterações
export interface AlteracaoPedido extends BaseEntity {
  pedido_id: string
  tipo_alteracao: 'valor' | 'prazo' | 'fornecedor' | 'item' | 'cancelamento'
  valores_anteriores: any
  valores_novos: any
  justificativa: string
  solicitante_id: string
  status_aprovacao: 'pendente' | 'aprovada' | 'rejeitada'
  aprovador_id?: string
  data_aprovacao?: string
  motivo_rejeicao?: string
}