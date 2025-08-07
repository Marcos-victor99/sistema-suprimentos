/**
 * Tipos específicos do Módulo de Relatórios e Dashboard
 */

import { PrioridadeSolicitacao, StatusSolicitacao, Role } from '@/shared/types'
import { StatusAprovacao } from '@/modules/approval/types'
import { StatusPedido } from '@/modules/orders/types'

// Tipos de relatório disponíveis
export type TipoRelatorio = 
  | 'solicitacoes_por_periodo'
  | 'aprovacoes_por_usuario'
  | 'pedidos_por_fornecedor'
  | 'gastos_por_centro_custo'
  | 'performance_aprovadores'
  | 'tempo_processos'
  | 'economia_compras'
  | 'fornecedores_ranking'
  | 'auditoria_completa'
  | 'customizado'

// Formatos de exportação
export type FormatoExportacao = 'excel' | 'pdf' | 'csv' | 'json'

// Período para relatórios
export interface PeriodoRelatorio {
  data_inicio: string
  data_fim: string
  tipo: 'custom' | 'hoje' | 'ontem' | 'esta_semana' | 'semana_passada' | 
        'este_mes' | 'mes_passado' | 'este_ano' | 'ano_passado'
}

// Filtros gerais para relatórios
export interface FiltrosRelatorio {
  periodo: PeriodoRelatorio
  centro_custo_ids?: string[]
  solicitante_ids?: string[]
  aprovador_ids?: string[]
  fornecedor_ids?: string[]
  status_solicitacao?: StatusSolicitacao[]
  status_aprovacao?: StatusAprovacao[]
  status_pedido?: StatusPedido[]
  prioridade?: PrioridadeSolicitacao[]
  valor_minimo?: number
  valor_maximo?: number
  apenas_com_atraso?: boolean
  incluir_cancelados?: boolean
}

// Configuração de relatório customizado
export interface ConfiguracaoRelatorio {
  id?: string
  nome: string
  descricao?: string
  tipo: TipoRelatorio
  filtros: FiltrosRelatorio
  colunas_selecionadas: string[]
  agrupamento?: {
    campo: string
    funcao_agregacao: 'count' | 'sum' | 'avg' | 'min' | 'max'
  }[]
  ordenacao?: {
    campo: string
    direcao: 'asc' | 'desc'
  }[]
  incluir_graficos: boolean
  tipos_graficos: TipoGrafico[]
  formato_padrao: FormatoExportacao
  agendamento?: AgendamentoRelatorio
  compartilhamento?: CompartilhamentoRelatorio
  criado_por: string
  publico: boolean
  favorito: boolean
}

// Agendamento de relatórios
export interface AgendamentoRelatorio {
  ativo: boolean
  frequencia: 'diario' | 'semanal' | 'mensal' | 'trimestral'
  dia_mes?: number
  dia_semana?: number
  horario: string
  destinatarios: string[]
  formato: FormatoExportacao
  assunto_email: string
  corpo_email?: string
}

// Compartilhamento de relatórios
export interface CompartilhamentoRelatorio {
  usuarios_ids: string[]
  roles: Role[]
  link_publico?: string
  expira_em?: string
  permite_edicao: boolean
  notificar_alteracoes: boolean
}

// Tipo de gráfico
export type TipoGrafico = 
  | 'linha'
  | 'barra'
  | 'pizza'
  | 'rosquinha'
  | 'area'
  | 'scatter'
  | 'gauge'
  | 'treemap'
  | 'heatmap'

// Configuração de gráfico
export interface ConfiguracaoGrafico {
  tipo: TipoGrafico
  titulo: string
  campo_x: string
  campo_y: string
  campo_agrupamento?: string
  cores?: string[]
  mostrar_legenda: boolean
  mostrar_valores: boolean
  altura?: number
  largura?: number
}

// Dashboard principal - métricas executivas
export interface DashboardExecutivo {
  periodo: PeriodoRelatorio
  metricas_principais: {
    total_solicitacoes: number
    variacao_solicitacoes: number
    valor_total_solicitado: number
    variacao_valor: number
    tempo_medio_aprovacao_horas: number
    variacao_tempo_aprovacao: number
    taxa_aprovacao: number
    variacao_taxa_aprovacao: number
    economia_obtida: number
    variacao_economia: number
  }
  distribuicao_status: {
    status: StatusSolicitacao
    quantidade: number
    percentual: number
    valor_total: number
  }[]
  gastos_por_mes: {
    mes: string
    valor_solicitado: number
    valor_aprovado: number
    valor_gasto: number
    economia: number
  }[]
  top_centros_custo: {
    centro_custo_id: string
    nome: string
    total_solicitacoes: number
    valor_total: number
    percentual_budget: number
  }[]
  performance_aprovadores: {
    aprovador_id: string
    nome: string
    total_aprovacoes: number
    tempo_medio_horas: number
    taxa_aprovacao: number
    pendentes: number
  }[]
}

// Dashboard de compras
export interface DashboardCompras {
  periodo: PeriodoRelatorio
  metricas_compras: {
    total_pedidos: number
    variacao_pedidos: number
    valor_total_pedidos: number
    variacao_valor_pedidos: number
    prazo_medio_entrega: number
    variacao_prazo: number
    taxa_entrega_prazo: number
    variacao_taxa_entrega: number
  }
  pedidos_por_status: {
    status: StatusPedido
    quantidade: number
    valor_total: number
  }[]
  fornecedores_destaque: {
    fornecedor_id: string
    nome: string
    total_pedidos: number
    valor_total: number
    avaliacao_media: number
    taxa_pontualidade: number
  }[]
  entregas_cronograma: {
    data: string
    pedidos_programados: number
    valor_programado: number
    pedidos_entregues: number
    valor_entregue: number
  }[]
  economia_negociacao: {
    categoria: string
    valor_inicial: number
    valor_negociado: number
    economia_absoluta: number
    economia_percentual: number
  }[]
}

// Relatório de auditoria
export interface RelatorioAuditoria {
  periodo: PeriodoRelatorio
  usuario_id?: string
  acao?: string
  entidade?: string
  eventos: {
    id: string
    timestamp: string
    usuario_nome: string
    acao: string
    entidade_tipo: string
    entidade_id: string
    ip_address: string
    detalhes: any
    criticidade: 'baixa' | 'media' | 'alta'
  }[]
  resumo_atividades: {
    total_eventos: number
    usuarios_ativos: number
    acoes_criticas: number
    tentativas_nao_autorizadas: number
  }
  atividades_por_usuario: {
    usuario_id: string
    nome: string
    total_acoes: number
    ultima_atividade: string
    acoes_criticas: number
  }[]
}

// Relatório de performance
export interface RelatorioPerformance {
  periodo: PeriodoRelatorio
  metricas_processo: {
    tempo_medio_criacao_solicitacao: number
    tempo_medio_aprovacao_total: number
    tempo_medio_por_etapa_aprovacao: {
      etapa: string
      tempo_medio_horas: number
    }[]
    tempo_medio_geracao_pedido: number
    tempo_medio_entrega: number
    ciclo_completo_medio: number
  }
  gargalos_identificados: {
    processo: string
    tempo_maximo: number
    tempo_medio: number
    casos_problema: number
    impacto: 'baixo' | 'medio' | 'alto'
  }[]
  melhorias_sugeridas: {
    area: string
    problema: string
    solucao_sugerida: string
    impacto_estimado: string
    prioridade: number
  }[]
}

// Dados para gráficos
export interface DadosGrafico {
  id: string
  titulo: string
  tipo: TipoGrafico
  dados: {
    labels: string[]
    datasets: {
      label: string
      data: number[]
      backgroundColor?: string[]
      borderColor?: string
      fill?: boolean
    }[]
  }
  opcoes?: any
}

// Resultado de relatório gerado
export interface RelatorioGerado {
  id: string
  nome: string
  tipo: TipoRelatorio
  periodo: PeriodoRelatorio
  total_registros: number
  dados: any[]
  graficos?: DadosGrafico[]
  metadados: {
    gerado_em: string
    gerado_por: string
    tempo_processamento_ms: number
    filtros_aplicados: FiltrosRelatorio
    formato_exportacao?: FormatoExportacao
    tamanho_arquivo?: number
  }
  cache_key?: string
  cache_expira_em?: string
}

// Histórico de relatórios
export interface HistoricoRelatorio {
  id: string
  configuracao_id: string
  nome: string
  tipo: TipoRelatorio
  usuario_id: string
  usuario_nome: string
  data_geracao: string
  periodo_aplicado: PeriodoRelatorio
  total_registros: number
  formato: FormatoExportacao
  tamanho_arquivo: number
  caminho_arquivo: string
  compartilhado: boolean
  downloads: number
  ultimo_download?: string
  expirado: boolean
}

// Alertas baseados em métricas
export interface AlertaMetrica {
  id: string
  nome: string
  descricao: string
  metrica: string
  condicao: 'maior_que' | 'menor_que' | 'igual_a' | 'diferente_de'
  valor_referencia: number
  ativo: boolean
  usuarios_notificar: string[]
  frequencia_verificacao: 'tempo_real' | 'diario' | 'semanal'
  ultima_verificacao?: string
  ultimo_disparo?: string
  historico_disparos: {
    data: string
    valor_encontrado: number
    usuarios_notificados: string[]
  }[]
}

// Bookmark de filtros
export interface BookmarkFiltro {
  id: string
  nome: string
  descricao?: string
  filtros: FiltrosRelatorio
  usuario_id: string
  publico: boolean
  usado_contagem: number
  ultima_utilizacao?: string
}

// Comparativo de períodos
export interface ComparativoPeriodos {
  periodo_atual: PeriodoRelatorio
  periodo_anterior: PeriodoRelatorio
  metricas_comparativas: {
    metrica: string
    valor_atual: number
    valor_anterior: number
    variacao_absoluta: number
    variacao_percentual: number
    tendencia: 'crescimento' | 'declinio' | 'estavel'
  }[]
  analise_detalhada: {
    categoria: string
    insights: string[]
    recomendacoes: string[]
  }[]
}

// Tipos para hooks e componentes
export interface UseReportsParams {
  auto_refresh?: boolean
  cache_time?: number
  filters?: FiltrosRelatorio
}

export interface UseDashboardParams {
  tipo: 'executivo' | 'compras' | 'aprovacao'
  periodo?: PeriodoRelatorio
  refresh_interval?: number
}

// Configuração de widgets do dashboard
export interface WidgetDashboard {
  id: string
  tipo: 'metrica' | 'grafico' | 'tabela' | 'lista'
  titulo: string
  posicao: {
    x: number
    y: number
    width: number
    height: number
  }
  configuracao: {
    fonte_dados: string
    filtros?: any
    formatacao?: any
  }
  visivel: boolean
  ordem: number
}

// Layout personalizado do dashboard
export interface LayoutDashboard {
  id: string
  nome: string
  widgets: WidgetDashboard[]
  usuario_id: string
  publico: boolean
  padrao: boolean
}

// Exportação avançada
export interface ConfiguracaoExportacao {
  formato: FormatoExportacao
  incluir_graficos: boolean
  incluir_metadados: boolean
  template_personalizado?: string
  opcoes_pdf?: {
    orientacao: 'portrait' | 'landscape'
    tamanho_papel: 'A4' | 'A3' | 'letter'
    incluir_cabecalho: boolean
    incluir_rodape: boolean
    logomarca: boolean
  }
  opcoes_excel?: {
    incluir_formatacao: boolean
    criar_abas_separadas: boolean
    proteger_planilha: boolean
    incluir_formulas: boolean
  }
}