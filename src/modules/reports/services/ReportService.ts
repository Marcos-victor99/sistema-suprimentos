/**
 * Serviço para geração de relatórios e dashboards
 * Migrado para MySQL - usa MySQLReportService
 */

import { MySQLReportService } from './MySQLReportService'
import type {
  DashboardExecutivo,
  DashboardCompras,
  RelatorioGerado,
  ConfiguracaoRelatorio,
  FiltrosRelatorio,
  HistoricoRelatorio,
  DadosGrafico,
  RelatorioAuditoria,
  RelatorioPerformance,
  TipoRelatorio,
  FormatoExportacao,
  ComparativoPeriodos
} from '../types'
import { ApiResponse } from '@/shared/types'

export class ReportService {
  
  /**
   * Buscar dados do dashboard executivo
   */
  static async getExecutiveDashboard(periodo?: { inicio: string; fim: string }): Promise<ApiResponse<DashboardExecutivo>> {
    console.log('[ReportService] Delegando para MySQLReportService.getExecutiveDashboard')
    return MySQLReportService.getExecutiveDashboard(periodo)
  }

  /**
   * Buscar dados do dashboard de compras
   */
  static async getPurchaseDashboard(periodo?: { inicio: string; fim: string }): Promise<ApiResponse<DashboardCompras>> {
    console.log('[ReportService] Delegando para MySQLReportService.getPurchaseDashboard')
    return MySQLReportService.getPurchaseDashboard(periodo)
  }

  /**
   * Gerar relatório customizado
   */
  static async generateCustomReport(config: ConfiguracaoRelatorio): Promise<ApiResponse<RelatorioGerado>> {
    console.log('[ReportService] Delegando para MySQLReportService.generateCustomReport')
    return MySQLReportService.generateCustomReport(config)
  }

  /**
   * Exportar relatório
   */
  static async exportReport(
    relatorioId: string, 
    formato: FormatoExportacao
  ): Promise<ApiResponse<{ url: string; filename: string }>> {
    console.log('[ReportService] Delegando para MySQLReportService.exportReport')
    return MySQLReportService.exportReport(relatorioId, formato)
  }

  /**
   * Buscar histórico de relatórios
   */
  static async getReportHistory(userId?: string): Promise<ApiResponse<HistoricoRelatorio[]>> {
    console.log('[ReportService] Delegando para MySQLReportService.getReportHistory')
    return MySQLReportService.getReportHistory(userId)
  }

  /**
   * Buscar relatórios salvos/favoritos
   */
  static async getSavedReports(userId: string): Promise<ApiResponse<ConfiguracaoRelatorio[]>> {
    console.log('[ReportService] Delegando para MySQLReportService.getSavedReports')
    return MySQLReportService.getSavedReports(userId)
  }

  /**
   * Salvar configuração de relatório
   */
  static async saveReportConfig(config: ConfiguracaoRelatorio): Promise<ApiResponse<ConfiguracaoRelatorio>> {
    console.log('[ReportService] Delegando para MySQLReportService.saveReportConfig')
    return MySQLReportService.saveReportConfig(config)
  }

  /**
   * Gerar relatório de auditoria
   */
  static async generateAuditReport(filtros: FiltrosRelatorio): Promise<ApiResponse<RelatorioAuditoria>> {
    console.log('[ReportService] Delegando para MySQLReportService.generateAuditReport')
    return MySQLReportService.generateAuditReport(filtros)
  }

  /**
   * Comparativo entre períodos
   */
  static async generateComparative(
    periodoAtual: { inicio: string; fim: string },
    periodoAnterior: { inicio: string; fim: string }
  ): Promise<ApiResponse<ComparativoPeriodos>> {
    console.log('[ReportService] Delegando para MySQLReportService.generateComparative')
    return MySQLReportService.generateComparative(periodoAtual, periodoAnterior)
  }

  // Métodos auxiliares removidos - delegados para MySQLReportService
}