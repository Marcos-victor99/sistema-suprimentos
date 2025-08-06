/**
 * BuyerContext - Contexto para Dashboard de Compradores
 * Gerencia estado para compradores autenticados
 */

import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react'
import { useAuth } from '@/lib/auth'

// Interfaces
export interface SolicitationDashboard {
  id: string
  protocolo: string
  titulo: string
  descricao: string
  categoria: string
  prioridade: 'baixa' | 'media' | 'alta' | 'urgente'
  valor_estimado?: number
  status: 'fila_solicitacao' | 'validacao' | 'cotacao' | 'cotacao_ganhadora' | 'homologacao_tecnica' | 
          'aprovacao_solicitante' | 'aprovacao_diretoria' | 'pedido_aprovado' | 'pedido_reprovado' | 
          'concluido' | 'arquivado_concluido'
  
  // Dados do solicitante
  solicitante_nome: string
  solicitante_email: string
  solicitante_departamento: string
  
  // Controle temporal
  created_at: Date
  updated_at: Date
  prazo_resposta?: Date
  
  // Atribuições
  comprador_responsavel?: string
  aprovador_atual?: string
  
  // Métricas
  tempo_processamento?: number // em horas
  interacoes_count: number
  anexos_count: number
}

export interface BuyerKPIs {
  solicitacoes_pendentes: number
  solicitacoes_processadas_mes: number
  tempo_medio_processamento: number // horas
  aprovacao_rate: number // %
  valor_total_processado: number
  solicitacoes_urgentes: number
  meta_mensal: number
  performance_score: number // 0-100
}

export interface BuyerFilters {
  status?: string[]
  prioridade?: string[]
  categoria?: string[]
  departamento?: string[]
  periodo_inicio?: Date
  periodo_fim?: Date
  comprador?: string
  busca_texto?: string
}

export interface BuyerContextValue {
  // Estado
  solicitacoes: SolicitationDashboard[]
  kpis: BuyerKPIs | null
  filters: BuyerFilters
  selectedSolicitation: SolicitationDashboard | null
  isLoading: boolean
  
  // Ações de solicitação
  loadSolicitacoes: (filters?: BuyerFilters) => Promise<void>
  selectSolicitation: (id: string) => void
  updateSolicitationStatus: (id: string, status: SolicitationDashboard['status'], observacoes?: string) => Promise<boolean>
  assignSolicitation: (id: string, compradorId: string) => Promise<boolean>
  bulkUpdateStatus: (ids: string[], status: SolicitationDashboard['status']) => Promise<number>
  
  // Filtros
  updateFilters: (newFilters: Partial<BuyerFilters>) => void
  clearFilters: () => void
  getFilteredSolicitacoes: () => SolicitationDashboard[]
  
  // KPIs
  loadKPIs: (periodo?: { inicio: Date; fim: Date }) => Promise<void>
  refreshKPIs: () => void
  
  // Exportação
  exportSolicitacoes: (format: 'excel' | 'pdf', filters?: BuyerFilters) => Promise<void>
  
  // Ações em lote
  getSelectedIds: () => string[]
  selectAll: () => void
  deselectAll: () => void
  toggleSelection: (id: string) => void
  
  // Notificações
  markNotificationAsRead: (notificationId: string) => void
  getUnreadNotifications: () => number
  
  // Configurações
  updateDashboardSettings: (settings: Partial<BuyerDashboardSettings>) => void
  getDashboardSettings: () => BuyerDashboardSettings
}

export interface BuyerDashboardSettings {
  auto_refresh: boolean
  refresh_interval: number // minutos
  items_per_page: number
  default_view: 'list' | 'kanban' | 'calendar'
  show_kpis: boolean
  email_notifications: boolean
  sound_notifications: boolean
}

// Context
const BuyerContext = createContext<BuyerContextValue | null>(null)

// Provider Props
interface BuyerContextProviderProps {
  children: ReactNode
}

// Chaves do localStorage
const BUYER_FILTERS_KEY = 'suprimentos_buyer_filters'
const BUYER_SETTINGS_KEY = 'suprimentos_buyer_settings'
const BUYER_SELECTIONS_KEY = 'suprimentos_buyer_selections'

// Settings padrão
const DEFAULT_SETTINGS: BuyerDashboardSettings = {
  auto_refresh: true,
  refresh_interval: 5,
  items_per_page: 20,
  default_view: 'list',
  show_kpis: true,
  email_notifications: true,
  sound_notifications: false
}

// Provider
export function BuyerContextProvider({ children }: BuyerContextProviderProps) {
  const { user, isAuthenticated } = useAuth()
  
  const [solicitacoes, setSolicitacoes] = useState<SolicitationDashboard[]>([])
  const [kpis, setKpis] = useState<BuyerKPIs | null>(null)
  const [filters, setFilters] = useState<BuyerFilters>({})
  const [selectedSolicitation, setSelectedSolicitation] = useState<SolicitationDashboard | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [dashboardSettings, setDashboardSettings] = useState<BuyerDashboardSettings>(DEFAULT_SETTINGS)
  
  // Carregar configurações ao inicializar
  useEffect(() => {
    if (isAuthenticated && user) {
      loadDashboardSettings()
      loadFilters()
      loadKPIs()
      loadSolicitacoes()
    }
  }, [isAuthenticated, user])
  
  // Carregar solicitações
  const loadSolicitacoes = useCallback(async (customFilters?: BuyerFilters) => {
    if (!isAuthenticated || !user) return
    
    setIsLoading(true)
    
    try {
      const filtersToUse = customFilters || filters
      
      // Simular call da API (implementar posteriormente)
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Dados mock para demonstração
      const mockSolicitacoes: SolicitationDashboard[] = [
        {
          id: '1',
          protocolo: 'SUP-2024-001',
          titulo: 'Equipamentos de Informática',
          descricao: 'Solicitação de notebooks e monitores para equipe de TI',
          categoria: 'Equipamentos',
          prioridade: 'alta',
          valor_estimado: 15000,
          status: 'fila_solicitacao',
          solicitante_nome: 'João Silva',
          solicitante_email: 'joao.silva@empresa.com',
          solicitante_departamento: 'TI',
          created_at: new Date('2024-01-15'),
          updated_at: new Date('2024-01-15'),
          prazo_resposta: new Date('2024-01-22'),
          interacoes_count: 2,
          anexos_count: 3
        },
        {
          id: '2',
          protocolo: 'SUP-2024-002',
          titulo: 'Material de Escritório',
          descricao: 'Resma de papel, canetas e materiais diversos',
          categoria: 'Material de Consumo',
          prioridade: 'media',
          valor_estimado: 500,
          status: 'validacao',
          solicitante_nome: 'Maria Santos',
          solicitante_email: 'maria.santos@empresa.com',
          solicitante_departamento: 'Administrativo',
          created_at: new Date('2024-01-10'),
          updated_at: new Date('2024-01-16'),
          comprador_responsavel: user.nome_completo,
          interacoes_count: 1,
          anexos_count: 0
        }
      ]
      
      setSolicitacoes(mockSolicitacoes)
      
    } catch (error) {
      console.error('Erro ao carregar solicitações:', error)
      setSolicitacoes([])
    } finally {
      setIsLoading(false)
    }
  }, [isAuthenticated, user, filters])
  
  // Selecionar solicitação
  const selectSolicitation = useCallback((id: string) => {
    const solicitation = solicitacoes.find(s => s.id === id)
    setSelectedSolicitation(solicitation || null)
  }, [solicitacoes])
  
  // Atualizar status de solicitação
  const updateSolicitationStatus = useCallback(async (
    id: string, 
    status: SolicitationDashboard['status'], 
    observacoes?: string
  ): Promise<boolean> => {
    try {
      setIsLoading(true)
      
      // Simular API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Atualizar local
      setSolicitacoes(prev => 
        prev.map(s => 
          s.id === id 
            ? { ...s, status, updated_at: new Date() }
            : s
        )
      )
      
      return true
      
    } catch (error) {
      console.error('Erro ao atualizar status:', error)
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])
  
  // Atribuir solicitação
  const assignSolicitation = useCallback(async (id: string, compradorId: string): Promise<boolean> => {
    try {
      setIsLoading(true)
      
      await new Promise(resolve => setTimeout(resolve, 800))
      
      setSolicitacoes(prev => 
        prev.map(s => 
          s.id === id 
            ? { ...s, comprador_responsavel: compradorId, updated_at: new Date() }
            : s
        )
      )
      
      return true
      
    } catch (error) {
      console.error('Erro ao atribuir solicitação:', error)
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])
  
  // Atualização em lote
  const bulkUpdateStatus = useCallback(async (
    ids: string[], 
    status: SolicitationDashboard['status']
  ): Promise<number> => {
    try {
      setIsLoading(true)
      
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      let updated = 0
      setSolicitacoes(prev => 
        prev.map(s => {
          if (ids.includes(s.id)) {
            updated++
            return { ...s, status, updated_at: new Date() }
          }
          return s
        })
      )
      
      // Limpar seleções
      setSelectedIds([])
      
      return updated
      
    } catch (error) {
      console.error('Erro na atualização em lote:', error)
      return 0
    } finally {
      setIsLoading(false)
    }
  }, [])
  
  // Atualizar filtros
  const updateFilters = useCallback((newFilters: Partial<BuyerFilters>) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    localStorage.setItem(BUYER_FILTERS_KEY, JSON.stringify(updatedFilters))
  }, [filters])
  
  // Limpar filtros
  const clearFilters = useCallback(() => {
    setFilters({})
    localStorage.removeItem(BUYER_FILTERS_KEY)
  }, [])
  
  // Obter solicitações filtradas
  const getFilteredSolicitacoes = useCallback((): SolicitationDashboard[] => {
    let filtered = [...solicitacoes]
    
    // Aplicar filtros
    if (filters.status && filters.status.length > 0) {
      filtered = filtered.filter(s => filters.status!.includes(s.status))
    }
    
    if (filters.prioridade && filters.prioridade.length > 0) {
      filtered = filtered.filter(s => filters.prioridade!.includes(s.prioridade))
    }
    
    if (filters.categoria && filters.categoria.length > 0) {
      filtered = filtered.filter(s => filters.categoria!.includes(s.categoria))
    }
    
    if (filters.busca_texto) {
      const searchTerm = filters.busca_texto.toLowerCase()
      filtered = filtered.filter(s => 
        s.titulo.toLowerCase().includes(searchTerm) ||
        s.descricao.toLowerCase().includes(searchTerm) ||
        s.protocolo.toLowerCase().includes(searchTerm) ||
        s.solicitante_nome.toLowerCase().includes(searchTerm)
      )
    }
    
    return filtered
  }, [solicitacoes, filters])
  
  // Carregar KPIs
  const loadKPIs = useCallback(async (periodo?: { inicio: Date; fim: Date }) => {
    if (!isAuthenticated) return
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock KPIs
      const mockKPIs: BuyerKPIs = {
        solicitacoes_pendentes: 12,
        solicitacoes_processadas_mes: 48,
        tempo_medio_processamento: 36, // horas
        aprovacao_rate: 85, // %
        valor_total_processado: 125000,
        solicitacoes_urgentes: 3,
        meta_mensal: 60,
        performance_score: 88
      }
      
      setKpis(mockKPIs)
      
    } catch (error) {
      console.error('Erro ao carregar KPIs:', error)
    }
  }, [isAuthenticated])
  
  // Refresh KPIs
  const refreshKPIs = useCallback(() => {
    loadKPIs()
  }, [loadKPIs])
  
  // Exportar solicitações
  const exportSolicitacoes = useCallback(async (format: 'excel' | 'pdf', filters?: BuyerFilters) => {
    try {
      setIsLoading(true)
      
      // Simular export
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      console.log(`Exportando ${solicitacoes.length} solicitações em formato ${format}`)
      
      // Aqui implementaria o download real
      
    } catch (error) {
      console.error('Erro ao exportar:', error)
    } finally {
      setIsLoading(false)
    }
  }, [solicitacoes])
  
  // Gerenciar seleções
  const getSelectedIds = useCallback(() => selectedIds, [selectedIds])
  
  const selectAll = useCallback(() => {
    const allIds = getFilteredSolicitacoes().map(s => s.id)
    setSelectedIds(allIds)
  }, [getFilteredSolicitacoes])
  
  const deselectAll = useCallback(() => {
    setSelectedIds([])
  }, [])
  
  const toggleSelection = useCallback((id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) 
        ? prev.filter(x => x !== id)
        : [...prev, id]
    )
  }, [])
  
  // Notificações (mock)
  const markNotificationAsRead = useCallback((notificationId: string) => {
    console.log('Marking notification as read:', notificationId)
  }, [])
  
  const getUnreadNotifications = useCallback(() => {
    return 3 // Mock
  }, [])
  
  // Configurações do dashboard
  const updateDashboardSettings = useCallback((settings: Partial<BuyerDashboardSettings>) => {
    const newSettings = { ...dashboardSettings, ...settings }
    setDashboardSettings(newSettings)
    localStorage.setItem(BUYER_SETTINGS_KEY, JSON.stringify(newSettings))
  }, [dashboardSettings])
  
  const getDashboardSettings = useCallback(() => dashboardSettings, [dashboardSettings])
  
  // Carregar configurações salvas
  const loadDashboardSettings = useCallback(() => {
    try {
      const saved = localStorage.getItem(BUYER_SETTINGS_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as BuyerDashboardSettings
        setDashboardSettings({ ...DEFAULT_SETTINGS, ...parsed })
      }
    } catch (error) {
      console.error('Erro ao carregar configurações:', error)
    }
  }, [])
  
  // Carregar filtros salvos
  const loadFilters = useCallback(() => {
    try {
      const saved = localStorage.getItem(BUYER_FILTERS_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as BuyerFilters
        setFilters(parsed)
      }
    } catch (error) {
      console.error('Erro ao carregar filtros:', error)
    }
  }, [])
  
  // Context value
  const value: BuyerContextValue = {
    // Estado
    solicitacoes,
    kpis,
    filters,
    selectedSolicitation,
    isLoading,
    
    // Ações
    loadSolicitacoes,
    selectSolicitation,
    updateSolicitationStatus,
    assignSolicitation,
    bulkUpdateStatus,
    
    // Filtros
    updateFilters,
    clearFilters,
    getFilteredSolicitacoes,
    
    // KPIs
    loadKPIs,
    refreshKPIs,
    
    // Exportação
    exportSolicitacoes,
    
    // Seleções
    getSelectedIds,
    selectAll,
    deselectAll,
    toggleSelection,
    
    // Notificações
    markNotificationAsRead,
    getUnreadNotifications,
    
    // Configurações
    updateDashboardSettings,
    getDashboardSettings
  }
  
  return (
    <BuyerContext.Provider value={value}>
      {children}
    </BuyerContext.Provider>
  )
}

// Hook para usar o contexto
export function useBuyerContext(): BuyerContextValue {
  const context = useContext(BuyerContext)
  
  if (!context) {
    throw new Error('useBuyerContext deve ser usado dentro de um BuyerContextProvider')
  }
  
  return context
}

export default BuyerContext