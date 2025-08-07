/**
 * Tipos específicos do Módulo de Aprovação
 */

import { BaseEntity, StatusSolicitacao, PrioridadeSolicitacao } from '@/shared/types'

// Status específicos de aprovação
export type StatusAprovacao = 
  | 'pendente'
  | 'aprovado' 
  | 'rejeitado'
  | 'mais_informacoes'
  | 'delegado'
  | 'cancelado'
  | 'expirado'

// Ações de aprovação
export type AcaoAprovacao = 'aprovar' | 'rejeitar' | 'solicitar_informacoes' | 'delegar'

// Regras de aprovação
export interface RegraAprovacao extends BaseEntity {
  nome: string
  descricao?: string
  condicoes: {
    valor_minimo?: number
    valor_maximo?: number
    centro_custo_ids?: string[]
    categoria_compra?: string[]
    prioridade?: PrioridadeSolicitacao[]
  }
  fluxo_aprovacao_id: string
  ordem_prioridade: number
  ativa: boolean
}

// Fluxo de aprovação
export interface FluxoAprovacao extends BaseEntity {
  nome: string
  descricao?: string
  etapas: EtapaAprovacao[]
  regras_ativacao: RegraAprovacao['condicoes']
  eh_fluxo_padrao: boolean
  ativo: boolean
}

// Etapa do fluxo de aprovação
export interface EtapaAprovacao {
  numero_etapa: number
  nome_etapa: string
  descricao?: string
  aprovadores: {
    aprovador_id: string
    eh_obrigatorio: boolean
    pode_delegar: boolean
    substitutos?: string[]
  }[]
  tipo_aprovacao: 'qualquer_um' | 'todos' | 'maioria' | 'sequencial'
  prazo_horas?: number
  pode_pular_se_mesmo_usuario: boolean
  notificar_quando: ('inicio' | 'lembrete' | 'prazo_vencendo' | 'expirou')[]
}

// Aprovação individual (instância)
export interface AprovacaoInstancia extends BaseEntity {
  solicitacao_id: string
  fluxo_aprovacao_id: string
  etapa_atual: number
  status_global: StatusAprovacao
  iniciada_em: string
  finalizada_em?: string
  tempo_total_horas?: number
  historico_etapas: HistoricoEtapaAprovacao[]
}

// Histórico de cada etapa
export interface HistoricoEtapaAprovacao {
  etapa_numero: number
  aprovador_id: string
  acao: AcaoAprovacao
  status: StatusAprovacao
  comentarios?: string
  anexos?: string[]
  data_decisao: string
  tempo_decisao_horas: number
  ip_address?: string
  user_agent?: string
}

// Dashboard de aprovações
export interface ApprovalDashboardData {
  metricas_gerais: {
    total_pendentes: number
    total_vencidas: number
    total_do_dia: number
    valor_total_pendente: number
    tempo_medio_aprovacao_horas: number
  }
  pendentes_por_prioridade: {
    urgente: number
    alta: number
    media: number
    baixa: number
  }
  distribuicao_por_valor: {
    ate_1000: number
    ate_5000: number
    ate_20000: number
    acima_20000: number
  }
  ultimas_aprovacoes: AprovacaoResumo[]
}

// Resumo para listas
export interface AprovacaoResumo {
  solicitacao_id: string
  numero_solicitacao: string
  titulo: string
  solicitante_nome: string
  valor_total: number
  prioridade: PrioridadeSolicitacao
  status: StatusAprovacao
  etapa_atual: number
  etapa_nome: string
  prazo_vencimento?: string
  dias_pendente: number
  pode_aprovar: boolean
  pode_rejeitar: boolean
  pode_solicitar_info: boolean
  requer_comentario: boolean
}

// Filtros para a fila de aprovação
export interface ApprovalFilters {
  status?: StatusAprovacao[]
  prioridade?: PrioridadeSolicitacao[]
  valor_minimo?: number
  valor_maximo?: number
  data_inicio?: string
  data_fim?: string
  centro_custo_ids?: string[]
  solicitante_ids?: string[]
  vencidas?: boolean
  palavras_chave?: string
  apenas_minhas?: boolean
}

// Formulário de aprovação
export interface FormularioAprovacao {
  acao: AcaoAprovacao
  comentarios?: string
  condicoes_especiais?: {
    valor_maximo_aprovado?: number
    observacoes_orcamento?: string
    prazo_entrega_sugerido?: string
    fornecedor_sugerido_id?: string
  }
  anexos?: File[]
  notificar_solicitante: boolean
  delegado_para?: string
}

// Notificação de aprovação
export interface NotificacaoAprovacao extends BaseEntity {
  tipo: 'nova_aprovacao' | 'lembrete' | 'prazo_vencendo' | 'expirada' | 'aprovada' | 'rejeitada'
  solicitacao_id: string
  aprovador_id: string
  titulo: string
  conteudo: string
  lida: boolean
  lida_em?: string
  data_envio_email?: string
  enviado_email: boolean
  urgente: boolean
}

// Métricas de performance do aprovador
export interface MetricasAprovador {
  aprovador_id: string
  periodo_inicio: string
  periodo_fim: string
  total_aprovacoes: number
  total_rejeicoes: number
  total_info_solicitadas: number
  tempo_medio_decisao_horas: number
  aprovacoes_no_prazo: number
  aprovacoes_vencidas: number
  valor_total_aprovado: number
  taxa_aprovacao: number
}

// Configurações de notificação
export interface ConfiguracaoNotificacao {
  usuario_id: string
  email_nova_aprovacao: boolean
  email_lembrete_horas: number[]
  email_prazo_vencendo_horas: number
  push_nova_aprovacao: boolean
  push_lembrete: boolean
  horario_nao_disturb_inicio?: string
  horario_nao_disturb_fim?: string
  dias_semana_ativo: number[]
}

// Auditoria de aprovação
export interface AuditoriaAprovacao extends BaseEntity {
  solicitacao_id: string
  aprovacao_id: string
  acao: string
  dados_anteriores?: any
  dados_novos?: any
  observacoes?: string
  ip_address: string
  user_agent: string
}

// Tipos para hooks e componentes
export interface UseApprovalQueueParams {
  filtros?: ApprovalFilters
  pagina?: number
  itens_por_pagina?: number
  ordenacao?: {
    campo: keyof AprovacaoResumo
    direcao: 'asc' | 'desc'
  }
}

export interface UseApprovalDashboardParams {
  periodo_dias?: number
  centro_custo_id?: string
  atualizar_automaticamente?: boolean
}

// Ações em lote
export interface AcaoLoteAprovacao {
  solicitacao_ids: string[]
  acao: AcaoAprovacao
  comentarios?: string
  aplicar_para_todas_pendentes?: boolean
}

export interface ResultadoAcaoLote {
  total_processadas: number
  sucessos: number
  erros: {
    solicitacao_id: string
    motivo: string
  }[]
  tempo_processamento_ms: number
}

// Timeline visual do workflow
export interface TimelineEtapa {
  etapa_numero: number
  etapa_nome: string
  status: 'pendente' | 'atual' | 'concluida' | 'pulada' | 'erro'
  aprovador_nome?: string
  data_conclusao?: string
  comentarios?: string
  tempo_gasto_horas?: number
  pode_editar: boolean
}

export interface WorkflowTimeline {
  solicitacao_id: string
  fluxo_nome: string
  status_geral: StatusAprovacao
  etapas: TimelineEtapa[]
  progresso_percentual: number
  tempo_total_estimado_horas?: number
  tempo_decorrido_horas: number
}