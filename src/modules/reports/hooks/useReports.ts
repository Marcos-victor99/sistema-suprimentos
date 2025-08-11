/**
 * Hook para gerenciamento de relatórios e dashboards
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ReportServiceAdapter } from '@/lib/database/ServiceAdapter'
import type { 
  UseReportsParams,
  UseDashboardParams,
  ConfiguracaoRelatorio,
  FiltrosRelatorio,
  FormatoExportacao
} from '../types'
import { toast } from 'sonner'

export function useExecutiveDashboard(periodo?: { inicio: string; fim: string }) {
  return useQuery({
    queryKey: ['executive-dashboard', periodo],
    queryFn: () => ReportServiceAdapter.getExecutiveDashboard(periodo),
    select: (data) => data.data,
    refetchInterval: 300000, // Refetch every 5 minutes
    staleTime: 120000, // Consider stale after 2 minutes
  })
}

export function usePurchaseDashboard(periodo?: { inicio: string; fim: string }) {
  return useQuery({
    queryKey: ['purchase-dashboard', periodo],
    queryFn: () => ReportServiceAdapter.getPurchaseDashboard(periodo),
    select: (data) => data.data,
    refetchInterval: 300000,
    staleTime: 120000,
  })
}

export function useGenerateReport() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (config: ConfiguracaoRelatorio) => ReportServiceAdapter.generateCustomReport(config),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Relatório gerado com sucesso')
        // Invalidate report history to show new report
        queryClient.invalidateQueries({ queryKey: ['report-history'] })
      } else {
        toast.error(data.error || 'Erro ao gerar relatório')
      }
    },
    onError: (error) => {
      console.error('Erro ao gerar relatório:', error)
      toast.error('Erro inesperado ao gerar relatório')
    }
  })
}

export function useExportReport() {
  return useMutation({
    mutationFn: ({ relatorioId, formato }: { 
      relatorioId: string; 
      formato: FormatoExportacao 
    }) => ReportServiceAdapter.exportReport(relatorioId, formato),
    onSuccess: (data) => {
      if (data.success) {
        // Trigger download
        const link = document.createElement('a')
        link.href = data.data.url
        link.download = data.data.filename
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        
        toast.success(data.message || 'Relatório exportado com sucesso')
      } else {
        toast.error(data.error || 'Erro ao exportar relatório')
      }
    },
    onError: (error) => {
      console.error('Erro ao exportar relatório:', error)
      toast.error('Erro inesperado ao exportar relatório')
    }
  })
}

export function useReportHistory(userId?: string) {
  return useQuery({
    queryKey: ['report-history', userId],
    queryFn: () => ReportServiceAdapter.getReportHistory(userId),
    select: (data) => data.data,
    staleTime: 300000, // 5 minutes
  })
}

export function useSavedReports(userId: string) {
  return useQuery({
    queryKey: ['saved-reports', userId],
    queryFn: () => ReportServiceAdapter.getSavedReports(userId),
    select: (data) => data.data,
    enabled: !!userId,
    staleTime: 600000, // 10 minutes - saved reports don't change often
  })
}

export function useSaveReportConfig() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (config: ConfiguracaoRelatorio) => ReportServiceAdapter.saveReportConfig(config),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Configuração salva com sucesso')
        queryClient.invalidateQueries({ queryKey: ['saved-reports'] })
      } else {
        toast.error(data.error || 'Erro ao salvar configuração')
      }
    },
    onError: (error) => {
      console.error('Erro ao salvar configuração:', error)
      toast.error('Erro inesperado ao salvar configuração')
    }
  })
}

export function useAuditReport() {
  return useMutation({
    mutationFn: (filtros: FiltrosRelatorio) => ReportServiceAdapter.generateAuditReport(filtros),
    onSuccess: (data) => {
      if (!data.success) {
        toast.error(data.error || 'Erro ao gerar relatório de auditoria')
      }
    },
    onError: (error) => {
      console.error('Erro no relatório de auditoria:', error)
      toast.error('Erro inesperado ao gerar relatório de auditoria')
    }
  })
}

export function useComparativeReport() {
  return useMutation({
    mutationFn: ({ 
      periodoAtual, 
      periodoAnterior 
    }: {
      periodoAtual: { inicio: string; fim: string }
      periodoAnterior: { inicio: string; fim: string }
    }) => ReportServiceAdapter.generateComparative(periodoAtual, periodoAnterior),
    onSuccess: (data) => {
      if (!data.success) {
        toast.error(data.error || 'Erro ao gerar comparativo')
      }
    },
    onError: (error) => {
      console.error('Erro no comparativo:', error)
      toast.error('Erro inesperado ao gerar comparativo')
    }
  })
}

// Hook customizado para dashboards dinâmicos
export function useDynamicDashboard(params: UseDashboardParams) {
  const { tipo, periodo, refresh_interval } = params

  return useQuery({
    queryKey: [`${tipo}-dashboard`, periodo],
    queryFn: () => {
      switch (tipo) {
        case 'executivo':
          return ReportServiceAdapter.getExecutiveDashboard(periodo)
        case 'compras':
          return ReportServiceAdapter.getPurchaseDashboard(periodo)
        default:
          return ReportServiceAdapter.getExecutiveDashboard(periodo)
      }
    },
    select: (data) => data.data,
    refetchInterval: refresh_interval || 300000,
    staleTime: 120000,
  })
}

// Hook para construtor de relatórios
export function useReportBuilder() {
  const generateReport = useGenerateReport()
  const saveConfig = useSaveReportConfig()
  const exportReport = useExportReport()

  const buildAndExport = async (
    config: ConfiguracaoRelatorio, 
    shouldSave: boolean = false
  ) => {
    try {
      // Generate report
      const reportResult = await generateReport.mutateAsync(config)
      
      if (!reportResult.success) {
        throw new Error(reportResult.error)
      }

      // Save configuration if requested
      if (shouldSave) {
        await saveConfig.mutateAsync(config)
      }

      // Export in default format
      if (reportResult.data.metadados.formato_exportacao) {
        await exportReport.mutateAsync({
          relatorioId: reportResult.data.id,
          formato: reportResult.data.metadados.formato_exportacao
        })
      }

      return reportResult.data
    } catch (error) {
      console.error('Erro no build and export:', error)
      throw error
    }
  }

  return {
    buildAndExport,
    generateReport: generateReport.mutate,
    saveConfig: saveConfig.mutate,
    exportReport: exportReport.mutate,
    isBuilding: generateReport.isPending,
    isSaving: saveConfig.isPending,
    isExporting: exportReport.isPending,
    error: generateReport.error || saveConfig.error || exportReport.error
  }
}

// Hook para filtros de relatórios com persistência
export function useReportFilters() {
  const queryClient = useQueryClient()

  // Carregar filtros salvos do localStorage
  const getSavedFilters = (): FiltrosRelatorio | null => {
    try {
      const saved = localStorage.getItem('report-filters')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  }

  // Salvar filtros no localStorage
  const saveFilters = (filtros: FiltrosRelatorio) => {
    try {
      localStorage.setItem('report-filters', JSON.stringify(filtros))
    } catch (error) {
      console.error('Erro ao salvar filtros:', error)
    }
  }

  // Limpar filtros salvos
  const clearSavedFilters = () => {
    try {
      localStorage.removeItem('report-filters')
    } catch (error) {
      console.error('Erro ao limpar filtros:', error)
    }
  }

  return {
    getSavedFilters,
    saveFilters,
    clearSavedFilters
  }
}

// Hook para métricas em tempo real
export function useRealTimeMetrics(params: UseDashboardParams) {
  return useQuery({
    queryKey: [`real-time-metrics-${params.tipo}`, params.periodo],
    queryFn: () => {
      switch (params.tipo) {
        case 'executivo':
          return ReportServiceAdapter.getExecutiveDashboard(params.periodo)
        case 'compras':
          return ReportServiceAdapter.getPurchaseDashboard(params.periodo)
        default:
          return ReportServiceAdapter.getExecutiveDashboard(params.periodo)
      }
    },
    select: (data) => data.data,
    refetchInterval: params.refresh_interval || 30000, // Default 30 seconds for real-time
    refetchIntervalInBackground: true,
    staleTime: 0, // Always consider stale for real-time updates
  })
}