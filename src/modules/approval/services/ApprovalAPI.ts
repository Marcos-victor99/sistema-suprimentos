/**
 * API real para integração com backend de aprovações
 */

import { ApiResponse, PaginatedResponse } from '@/shared/types/api'
import type { 
  ItemAprovacao, 
  FiltroAprovacao, 
  AcaoAprovacao,
  ApprovalDashboardData,
  TimelineAprovacao,
  OperacaoLoteAprovacao,
  WorkflowEtapa
} from '../types'

class ApprovalAPI {
  private baseURL = process.env.VITE_API_URL || 'http://localhost:3000/api'
  private token: string | null = null

  constructor() {
    // Recuperar token do localStorage ou context de auth
    this.token = localStorage.getItem('auth_token')
  }

  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
    }

    try {
      const response = await fetch(url, config)
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()
      return {
        success: true,
        data,
        message: data.message
      }
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      }
    }
  }

  // Dashboard de aprovações
  async getDashboardData(filtros: Partial<FiltroAprovacao> = {}): Promise<ApiResponse<ApprovalDashboardData>> {
    const params = new URLSearchParams()
    
    Object.entries(filtros).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach(v => params.append(key, String(v)))
        } else {
          params.append(key, String(value))
        }
      }
    })

    return this.request<ApprovalDashboardData>(`/approval/dashboard?${params.toString()}`)
  }

  // Fila de aprovações
  async getApprovalQueue(filtros: FiltroAprovacao): Promise<ApiResponse<PaginatedResponse<ItemAprovacao>>> {
    const params = new URLSearchParams()
    
    // Converter filtros para query parameters
    Object.entries(filtros).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          value.forEach(v => params.append(key, String(v)))
        } else {
          params.append(key, String(value))
        }
      }
    })

    return this.request<PaginatedResponse<ItemAprovacao>>(`/approval/queue?${params.toString()}`)
  }

  // Detalhes de uma aprovação específica
  async getApprovalDetails(id: string): Promise<ApiResponse<ItemAprovacao>> {
    return this.request<ItemAprovacao>(`/approval/${id}`)
  }

  // Timeline de aprovação
  async getApprovalTimeline(
    id: string, 
    options: { view_mode?: string; time_range?: string } = {}
  ): Promise<ApiResponse<TimelineAprovacao>> {
    const params = new URLSearchParams()
    
    if (options.view_mode) params.append('view_mode', options.view_mode)
    if (options.time_range) params.append('time_range', options.time_range)

    return this.request<TimelineAprovacao>(`/approval/${id}/timeline?${params.toString()}`)
  }

  // Estatísticas do workflow
  async getWorkflowStats(id: string): Promise<ApiResponse<any>> {
    return this.request<any>(`/approval/${id}/workflow-stats`)
  }

  // Executar ação de aprovação
  async executeApprovalAction(data: {
    id: string
    acao: AcaoAprovacao
    comentario: string
    delegado_para?: string
    prazo_resposta?: string
    notificar_solicitante?: boolean
  }): Promise<ApiResponse<{ success: boolean; message: string; next_step?: any }>> {
    return this.request<{ success: boolean; message: string; next_step?: any }>(
      `/approval/${data.id}/action`,
      {
        method: 'POST',
        body: JSON.stringify({
          acao: data.acao,
          comentario: data.comentario,
          delegado_para: data.delegado_para,
          prazo_resposta: data.prazo_resposta,
          notificar_solicitante: data.notificar_solicitante ?? true
        })
      }
    )
  }

  // Ação em lote
  async executeBulkAction(data: OperacaoLoteAprovacao): Promise<ApiResponse<{
    total_processadas: number
    sucesso: number
    erro: number
    detalhes: Array<{ id: string; status: 'success' | 'error'; message?: string }>
  }>> {
    return this.request<{
      total_processadas: number
      sucesso: number
      erro: number
      detalhes: Array<{ id: string; status: 'success' | 'error'; message?: string }>
    }>('/approval/bulk-action', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // Delegar aprovação
  async delegateApproval(data: {
    id: string
    delegado_para: string
    comentario?: string
    prazo?: string
  }): Promise<ApiResponse<{ success: boolean; message: string }>> {
    return this.request<{ success: boolean; message: string }>(
      `/approval/${data.id}/delegate`,
      {
        method: 'POST',
        body: JSON.stringify(data)
      }
    )
  }

  // Reenviar notificação
  async resendNotification(id: string): Promise<ApiResponse<{ success: boolean }>> {
    return this.request<{ success: boolean }>(`/approval/${id}/resend-notification`, {
      method: 'POST'
    })
  }

  // Pular etapa (se permitido)
  async skipStep(data: {
    id: string
    etapa_id: string
    motivo: string
  }): Promise<ApiResponse<{ success: boolean; message: string }>> {
    return this.request<{ success: boolean; message: string }>(
      `/approval/${data.id}/skip-step`,
      {
        method: 'POST',
        body: JSON.stringify({
          etapa_id: data.etapa_id,
          motivo: data.motivo
        })
      }
    )
  }

  // Obter aprovadores disponíveis
  async getAvailableApprovers(data: {
    solicitacao_id?: string
    centro_custo?: string
    valor?: number
  } = {}): Promise<ApiResponse<Array<{ id: string; nome: string; cargo: string; disponivel: boolean }>>> {
    const params = new URLSearchParams()
    
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, String(value))
      }
    })

    return this.request<Array<{ id: string; nome: string; cargo: string; disponivel: boolean }>>(
      `/approval/available-approvers?${params.toString()}`
    )
  }

  // Exportar dados da fila
  async exportQueueData(
    filtros: Partial<FiltroAprovacao>, 
    formato: 'xlsx' | 'csv' | 'pdf' = 'xlsx'
  ): Promise<ApiResponse<{ download_url: string; expires_at: string }>> {
    const params = new URLSearchParams()
    params.append('formato', formato)
    
    Object.entries(filtros).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          value.forEach(v => params.append(key, String(v)))
        } else {
          params.append(key, String(value))
        }
      }
    })

    return this.request<{ download_url: string; expires_at: string }>(
      `/approval/export?${params.toString()}`,
      { method: 'POST' }
    )
  }

  // Obter configurações de workflow
  async getWorkflowConfig(tipo_solicitacao?: string): Promise<ApiResponse<{
    etapas: Array<{
      numero: number
      nome: string
      obrigatoria: boolean
      pode_pular: boolean
      aprovadores_requeridos: number
      criterios: any[]
    }>
    regras_auto_aprovacao: any[]
    limites_valor: Record<string, number>
  }>> {
    const params = tipo_solicitacao ? `?tipo=${tipo_solicitacao}` : ''
    return this.request<any>(`/approval/workflow-config${params}`)
  }

  // Configurar webhook para notificações
  async setupWebhook(data: {
    evento: string
    url: string
    ativo: boolean
    headers?: Record<string, string>
  }): Promise<ApiResponse<{ webhook_id: string }>> {
    return this.request<{ webhook_id: string }>('/approval/webhook', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // Obter histórico de ações
  async getActionHistory(
    id: string, 
    options: { limit?: number; offset?: number } = {}
  ): Promise<ApiResponse<PaginatedResponse<{
    id: string
    acao: string
    usuario_nome: string
    data_acao: string
    comentario?: string
    dados_adicionais?: any
  }>>> {
    const params = new URLSearchParams()
    if (options.limit) params.append('limit', String(options.limit))
    if (options.offset) params.append('offset', String(options.offset))

    return this.request<PaginatedResponse<any>>(`/approval/${id}/history?${params.toString()}`)
  }

  // Configurar lembrete automático
  async setupReminder(data: {
    solicitacao_id: string
    dias_antes_vencimento: number
    tipo_lembrete: 'email' | 'push' | 'both'
    mensagem_personalizada?: string
  }): Promise<ApiResponse<{ reminder_id: string }>> {
    return this.request<{ reminder_id: string }>('/approval/reminder', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // Obter métricas de performance
  async getPerformanceMetrics(data: {
    periodo_inicio: string
    periodo_fim: string
    aprovador_id?: string
    centro_custo?: string
  }): Promise<ApiResponse<{
    tempo_medio_aprovacao: number
    taxa_aprovacao: number
    volume_processado: number
    eficiencia_por_aprovador: Array<{
      aprovador_id: string
      aprovador_nome: string
      tempo_medio: number
      total_processadas: number
      taxa_aprovacao: number
    }>
    tendencia_mensal: Array<{
      mes: string
      volume: number
      tempo_medio: number
      taxa_aprovacao: number
    }>
  }>> {
    return this.request<any>('/approval/performance-metrics', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  }

  // Upload de anexo para aprovação
  async uploadAttachment(
    solicitacaoId: string, 
    file: File,
    tipo: 'comprovante' | 'cotacao' | 'especificacao' | 'outros' = 'outros'
  ): Promise<ApiResponse<{ attachment_id: string; url: string }>> {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('tipo', tipo)

    return this.request<{ attachment_id: string; url: string }>(
      `/approval/${solicitacaoId}/attachment`,
      {
        method: 'POST',
        headers: {
          // Remover Content-Type para permitir multipart/form-data
          ...(this.token && { Authorization: `Bearer ${this.token}` }),
        },
        body: formData
      }
    )
  }

  // Baixar anexo
  async downloadAttachment(attachmentId: string): Promise<{ success: boolean; blob?: Blob; filename?: string; error?: string }> {
    try {
      const response = await fetch(`${this.baseURL}/approval/attachment/${attachmentId}/download`, {
        headers: {
          ...(this.token && { Authorization: `Bearer ${this.token}` }),
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const blob = await response.blob()
      const filename = response.headers.get('Content-Disposition')
        ?.split('filename=')[1]
        ?.replace(/"/g, '') || 'download'

      return {
        success: true,
        blob,
        filename
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao baixar anexo'
      }
    }
  }

  // Atualizar token de autenticação
  setAuthToken(token: string) {
    this.token = token
    localStorage.setItem('auth_token', token)
  }

  // Remover token de autenticação
  clearAuthToken() {
    this.token = null
    localStorage.removeItem('auth_token')
  }
}

// Instância singleton
export const approvalAPI = new ApprovalAPI()
export default approvalAPI