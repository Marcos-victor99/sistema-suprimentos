/**
 * Serviço para gerenciamento de aprovações - Interface Legacy
 * NOTA: Este serviço agora funciona como adapter para ApprovalAPI
 */

import { approvalAPI } from './ApprovalAPI'
import type { 
  ApprovalDashboardData,
  AprovacaoResumo,
  ApprovalFilters,
  FormularioAprovacao,
  AcaoLoteAprovacao,
  ResultadoAcaoLote,
  UseApprovalQueueParams,
  WorkflowTimeline,
  NotificacaoAprovacao,
  MetricasAprovador,
  FiltroAprovacao,
  ItemAprovacao
} from '../types'
import { ApiResponse, PaginatedResponse } from '@/shared/types'

export class ApprovalService {
  
  /**
   * Buscar dados do dashboard de aprovações
   */
  static async getDashboardData(filtros: Partial<FiltroAprovacao> = {}): Promise<ApiResponse<ApprovalDashboardData>> {
    return approvalAPI.getDashboardData(filtros)
  }

  /**
   * Buscar fila de aprovações
   */
  static async getApprovalQueue(params: UseApprovalQueueParams): Promise<ApiResponse<PaginatedResponse<ItemAprovacao>>> {
    // Converter parâmetros legacy para novo formato
    const filtros: FiltroAprovacao = {
      status: params.filtros?.status || ['pendente'],
      prioridade: params.filtros?.prioridade,
      valor_min: params.filtros?.valor_minimo,
      valor_max: params.filtros?.valor_maximo,
      data_inicio: params.filtros?.data_inicio,
      data_fim: params.filtros?.data_fim,
      centro_custo: params.filtros?.centro_custo_ids,
      search: params.filtros?.palavras_chave,
      sort_by: params.ordenacao?.campo || 'data_criacao',
      sort_direction: params.ordenacao?.direcao || 'desc',
      page: params.pagina || 1,
      limit: params.itens_por_pagina || 20,
      aprovador: 'me'
    }

    return approvalAPI.getApprovalQueue(filtros)
  }

  /**
   * Aprovar solicitação
   */
  static async approveRequest(solicitacaoId: string, form: FormularioAprovacao): Promise<ApiResponse<any>> {
    return approvalAPI.executeApprovalAction({
      id: solicitacaoId,
      acao: 'aprovar',
      comentario: form.comentarios || '',
      notificar_solicitante: form.notificar_solicitante
    })
  }

  /**
   * Rejeitar solicitação
   */
  static async rejectRequest(solicitacaoId: string, form: FormularioAprovacao): Promise<ApiResponse<any>> {
    return approvalAPI.executeApprovalAction({
      id: solicitacaoId,
      acao: 'rejeitar',
      comentario: form.comentarios || '',
      notificar_solicitante: form.notificar_solicitante
    })
  }

  /**
   * Solicitar mais informações
   */
  static async requestMoreInfo(solicitacaoId: string, form: FormularioAprovacao): Promise<ApiResponse<any>> {
    return approvalAPI.executeApprovalAction({
      id: solicitacaoId,
      acao: 'mais_informacoes',
      comentario: form.comentarios || '',
      prazo_resposta: form.prazo_resposta,
      notificar_solicitante: form.notificar_solicitante
    })
  }

  /**
   * Delegar aprovação
   */
  static async delegateRequest(solicitacaoId: string, form: FormularioAprovacao & { delegado_para: string }): Promise<ApiResponse<any>> {
    return approvalAPI.executeApprovalAction({
      id: solicitacaoId,
      acao: 'delegar',
      comentario: form.comentarios || '',
      delegado_para: form.delegado_para,
      notificar_solicitante: form.notificar_solicitante
    })
  }

  /**
   * Buscar timeline do workflow
   */
  static async getWorkflowTimeline(solicitacaoId: string, options: { view_mode?: string; time_range?: string } = {}): Promise<ApiResponse<any>> {
    return approvalAPI.getApprovalTimeline(solicitacaoId, options)
  }

  /**
   * Buscar detalhes da aprovação
   */
  static async getApprovalDetails(solicitacaoId: string): Promise<ApiResponse<ItemAprovacao>> {
    return approvalAPI.getApprovalDetails(solicitacaoId)
  }

  /**
   * Buscar estatísticas do workflow
   */
  static async getWorkflowStats(solicitacaoId: string): Promise<ApiResponse<any>> {
    return approvalAPI.getWorkflowStats(solicitacaoId)
  }

  /**
   * Ações em lote
   */
  static async bulkAction(acao: AcaoLoteAprovacao): Promise<ApiResponse<any>> {
    // Converter formato legacy para novo formato
    const operacao = {
      acao: acao.acao === 'solicitar_informacoes' ? 'mais_informacoes' : acao.acao,
      ids: acao.solicitacao_ids,
      comentario: acao.comentarios,
      notificar_solicitantes: true
    }

    return approvalAPI.executeBulkAction(operacao)
  }

  /**
   * Buscar métricas do aprovador
   */
  static async getApproverMetrics(approverId: string, periodo: { inicio: string; fim: string }): Promise<ApiResponse<any>> {
    return approvalAPI.getPerformanceMetrics({
      periodo_inicio: periodo.inicio,
      periodo_fim: periodo.fim,
      aprovador_id: approverId
    })
  }

  /**
   * Exportar dados da fila
   */
  static async exportQueueData(filtros: Partial<FiltroAprovacao>, formato: 'xlsx' | 'csv' | 'pdf' = 'xlsx'): Promise<ApiResponse<{ download_url: string; expires_at: string }>> {
    return approvalAPI.exportQueueData(filtros, formato)
  }

  /**
   * Obter aprovadores disponíveis
   */
  static async getAvailableApprovers(options: {
    solicitacao_id?: string
    centro_custo?: string
    valor?: number
  } = {}): Promise<ApiResponse<Array<{ id: string; nome: string; cargo: string; disponivel: boolean }>>> {
    return approvalAPI.getAvailableApprovers(options)
  }

  /**
   * Upload de anexo
   */
  static async uploadAttachment(solicitacaoId: string, file: File, tipo: 'comprovante' | 'cotacao' | 'especificacao' | 'outros' = 'outros'): Promise<ApiResponse<{ attachment_id: string; url: string }>> {
    return approvalAPI.uploadAttachment(solicitacaoId, file, tipo)
  }

  /**
   * Download de anexo
   */
  static async downloadAttachment(attachmentId: string): Promise<{ success: boolean; blob?: Blob; filename?: string; error?: string }> {
    return approvalAPI.downloadAttachment(attachmentId)
  }

  /**
   * Reenviar notificação
   */
  static async resendNotification(solicitacaoId: string): Promise<ApiResponse<{ success: boolean }>> {
    return approvalAPI.resendNotification(solicitacaoId)
  }

  /**
   * Pular etapa do workflow
   */
  static async skipStep(data: {
    id: string
    etapa_id: string
    motivo: string
  }): Promise<ApiResponse<{ success: boolean; message: string }>> {
    return approvalAPI.skipStep(data)
  }

  /**
   * Obter histórico de ações
   */
  static async getActionHistory(
    solicitacaoId: string, 
    options: { limit?: number; offset?: number } = {}
  ): Promise<ApiResponse<any>> {
    return approvalAPI.getActionHistory(solicitacaoId, options)
  }
}