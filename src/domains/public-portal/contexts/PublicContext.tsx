/**
 * PublicContext - Contexto para Portal Público
 * Gerencia estado para usuários anônimos que criam solicitações
 */

import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react'
import { v4 as uuidv4 } from 'uuid'

// Interfaces
export interface PublicSolicitation {
  id: string
  titulo: string
  descricao: string
  categoria: string
  prioridade: 'baixa' | 'media' | 'alta' | 'urgente'
  valor_estimado?: number
  centro_custo?: string
  justificativa: string
  
  // Dados do solicitante
  solicitante_nome: string
  solicitante_email: string
  solicitante_telefone?: string
  solicitante_departamento: string
  
  // Controle
  status: 'draft' | 'enviado' | 'em_analise' | 'aprovado' | 'rejeitado'
  token_tracking: string
  created_at: Date
  submitted_at?: Date
  
  // Anexos
  anexos: PublicAttachment[]
}

export interface PublicAttachment {
  id: string
  name: string
  type: string
  size: number
  url?: string
  file?: File
}

export interface PublicContextValue {
  // Estado
  currentSolicitation: PublicSolicitation | null
  isSubmitting: boolean
  isLoading: boolean
  error: string | null
  trackingHistory: PublicSolicitation[]
  
  // Ações de solicitação
  createDraft: () => PublicSolicitation
  updateSolicitation: (updates: Partial<PublicSolicitation>) => void
  submitSolicitation: (solicitation: PublicSolicitation) => Promise<{ success: boolean; token?: string; error?: string }>
  clearDraft: () => void
  
  // Anexos
  addAttachment: (file: File) => void
  removeAttachment: (attachmentId: string) => void
  
  // Tracking
  trackSolicitation: (token: string) => Promise<PublicSolicitation | null>
  getTrackingHistory: () => PublicSolicitation[]
  
  // Persistência local
  saveDraftLocally: () => void
  loadDraftFromLocal: () => void
  
  // Utilidades
  generateTrackingToken: () => string
  validateSolicitation: (solicitation: PublicSolicitation) => { isValid: boolean; errors: string[] }
}

// Context
const PublicContext = createContext<PublicContextValue | null>(null)

// Provider Props
interface PublicContextProviderProps {
  children: ReactNode
}

// Chaves do localStorage
const DRAFT_KEY = 'suprimentos_public_draft'
const TRACKING_HISTORY_KEY = 'suprimentos_tracking_history'

// Provider
export function PublicContextProvider({ children }: PublicContextProviderProps) {
  const [currentSolicitation, setCurrentSolicitation] = useState<PublicSolicitation | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [trackingHistory, setTrackingHistory] = useState<PublicSolicitation[]>([])
  
  // Carregar dados do localStorage ao iniciar
  useEffect(() => {
    loadDraftFromLocal()
    loadTrackingHistory()
  }, [])
  
  // Criar nova solicitação draft
  const createDraft = useCallback((): PublicSolicitation => {
    const newSolicitation: PublicSolicitation = {
      id: uuidv4(),
      titulo: '',
      descricao: '',
      categoria: '',
      prioridade: 'media',
      justificativa: '',
      solicitante_nome: '',
      solicitante_email: '',
      solicitante_departamento: '',
      status: 'draft',
      token_tracking: generateTrackingToken(),
      created_at: new Date(),
      anexos: []
    }
    
    setCurrentSolicitation(newSolicitation)
    return newSolicitation
  }, [])
  
  // Atualizar solicitação
  const updateSolicitation = useCallback((updates: Partial<PublicSolicitation>) => {
    setCurrentSolicitation(prev => {
      if (!prev) return null
      const updated = { ...prev, ...updates }
      // Auto-save no localStorage
      localStorage.setItem(DRAFT_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])
  
  // Submeter solicitação
  const submitSolicitation = useCallback(async (solicitation: PublicSolicitation): Promise<{ success: boolean; token?: string; error?: string }> => {
    setIsSubmitting(true)
    
    try {
      // Validar antes de enviar
      const validation = validateSolicitation(solicitation)
      if (!validation.isValid) {
        return { success: false, error: validation.errors.join(', ') }
      }
      
      // Simular envio para API (implementar posteriormente)
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Marcar como enviado
      const submittedSolicitation = {
        ...solicitation,
        status: 'enviado' as const,
        submitted_at: new Date()
      }
      
      // Adicionar ao histórico
      const newHistory = [...trackingHistory, submittedSolicitation]
      setTrackingHistory(newHistory)
      localStorage.setItem(TRACKING_HISTORY_KEY, JSON.stringify(newHistory))
      
      // Limpar draft atual
      clearDraft()
      
      return { success: true, token: solicitation.token_tracking }
      
    } catch (error) {
      console.error('Erro ao enviar solicitação:', error)
      return { success: false, error: 'Erro inesperado ao enviar solicitação' }
    } finally {
      setIsSubmitting(false)
    }
  }, [trackingHistory])
  
  // Limpar draft
  const clearDraft = useCallback(() => {
    setCurrentSolicitation(null)
    localStorage.removeItem(DRAFT_KEY)
  }, [])
  
  // Adicionar anexo
  const addAttachment = useCallback((file: File) => {
    if (!currentSolicitation) return
    
    const attachment: PublicAttachment = {
      id: uuidv4(),
      name: file.name,
      type: file.type,
      size: file.size,
      file
    }
    
    updateSolicitation({
      anexos: [...currentSolicitation.anexos, attachment]
    })
  }, [currentSolicitation, updateSolicitation])
  
  // Remover anexo
  const removeAttachment = useCallback((attachmentId: string) => {
    if (!currentSolicitation) return
    
    updateSolicitation({
      anexos: currentSolicitation.anexos.filter(a => a.id !== attachmentId)
    })
  }, [currentSolicitation, updateSolicitation])
  
  // Rastrear solicitação
  const trackSolicitation = useCallback(async (token: string): Promise<PublicSolicitation | null> => {
    setIsLoading(true)
    setError(null)
    
    try {
      // Primeiro verificar no histórico local
      const localSolicitation = trackingHistory.find(s => s.token_tracking === token)
      if (localSolicitation) {
        setIsLoading(false)
        return localSolicitation
      }
      
      // Simular consulta na API (implementar posteriormente)
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Simular dados de exemplo se o token tem formato válido
      if (token && (token.includes('SUP-') || token.length >= 5)) {
        const mockData: PublicSolicitation = {
          id: uuidv4(),
          titulo: 'Equipamentos de informática',
          descricao: 'Solicitação de computadores para desenvolvimento',
          categoria: 'equipamentos',
          prioridade: 'media',
          justificativa: 'Necessário para expansão da equipe de desenvolvimento',
          solicitante_nome: 'João Silva',
          solicitante_email: 'joao.silva@empresa.com',
          solicitante_departamento: 'TI',
          status: 'em_analise',
          token_tracking: token,
          created_at: new Date(Date.now() - 86400000), // 1 dia atrás
          submitted_at: new Date(Date.now() - 86400000 + 3600000), // 1 dia atrás + 1h
          anexos: []
        }
        
        setIsLoading(false)
        return mockData
      }
      
      // Token não encontrado
      setIsLoading(false)
      return null
      
    } catch (err) {
      console.error('Erro ao rastrear solicitação:', err)
      setError('Erro ao consultar solicitação. Tente novamente.')
      setIsLoading(false)
      return null
    }
  }, [trackingHistory])
  
  // Obter histórico de tracking
  const getTrackingHistory = useCallback(() => {
    return trackingHistory.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
  }, [trackingHistory])
  
  // Salvar draft localmente
  const saveDraftLocally = useCallback(() => {
    if (currentSolicitation) {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(currentSolicitation))
    }
  }, [currentSolicitation])
  
  // Carregar draft do localStorage
  const loadDraftFromLocal = useCallback(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as PublicSolicitation
        // Converter datas de volta para Date objects
        parsed.created_at = new Date(parsed.created_at)
        if (parsed.submitted_at) {
          parsed.submitted_at = new Date(parsed.submitted_at)
        }
        setCurrentSolicitation(parsed)
      }
    } catch (error) {
      console.error('Erro ao carregar draft:', error)
      localStorage.removeItem(DRAFT_KEY)
    }
  }, [])
  
  // Carregar histórico do localStorage
  const loadTrackingHistory = useCallback(() => {
    try {
      const saved = localStorage.getItem(TRACKING_HISTORY_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as PublicSolicitation[]
        // Converter datas
        const converted = parsed.map(s => ({
          ...s,
          created_at: new Date(s.created_at),
          submitted_at: s.submitted_at ? new Date(s.submitted_at) : undefined
        }))
        setTrackingHistory(converted)
      }
    } catch (error) {
      console.error('Erro ao carregar histórico:', error)
      localStorage.removeItem(TRACKING_HISTORY_KEY)
    }
  }, [])
  
  // Gerar token de tracking
  const generateTrackingToken = useCallback((): string => {
    const timestamp = Date.now().toString(36)
    const random = Math.random().toString(36).substr(2, 5)
    return `SUP-${timestamp}-${random}`.toUpperCase()
  }, [])
  
  // Validar solicitação
  const validateSolicitation = useCallback((solicitation: PublicSolicitation): { isValid: boolean; errors: string[] } => {
    const errors: string[] = []
    
    // Campos obrigatórios
    if (!solicitation.titulo.trim()) errors.push('Título é obrigatório')
    if (!solicitation.descricao.trim()) errors.push('Descrição é obrigatória')
    if (!solicitation.categoria.trim()) errors.push('Categoria é obrigatória')
    if (!solicitation.justificativa.trim()) errors.push('Justificativa é obrigatória')
    if (!solicitation.solicitante_nome.trim()) errors.push('Nome do solicitante é obrigatório')
    if (!solicitation.solicitante_email.trim()) errors.push('E-mail do solicitante é obrigatório')
    if (!solicitation.solicitante_departamento.trim()) errors.push('Departamento é obrigatório')
    
    // Validação de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (solicitation.solicitante_email && !emailRegex.test(solicitation.solicitante_email)) {
      errors.push('E-mail inválido')
    }
    
    // Validação de valor (se informado)
    if (solicitation.valor_estimado !== undefined && solicitation.valor_estimado <= 0) {
      errors.push('Valor estimado deve ser positivo')
    }
    
    return {
      isValid: errors.length === 0,
      errors
    }
  }, [])
  
  // Context value
  const value: PublicContextValue = {
    // Estado
    currentSolicitation,
    isSubmitting,
    isLoading,
    error,
    trackingHistory,
    
    // Ações
    createDraft,
    updateSolicitation,
    submitSolicitation,
    clearDraft,
    
    // Anexos
    addAttachment,
    removeAttachment,
    
    // Tracking
    trackSolicitation,
    getTrackingHistory,
    
    // Persistência
    saveDraftLocally,
    loadDraftFromLocal,
    
    // Utilidades
    generateTrackingToken,
    validateSolicitation
  }
  
  return (
    <PublicContext.Provider value={value}>
      {children}
    </PublicContext.Provider>
  )
}

// Hook para usar o contexto
export function usePublicContext(): PublicContextValue {
  const context = useContext(PublicContext)
  
  if (!context) {
    throw new Error('usePublicContext deve ser usado dentro de um PublicContextProvider')
  }
  
  return context
}

export default PublicContext