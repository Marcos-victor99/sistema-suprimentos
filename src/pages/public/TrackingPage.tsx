/**
 * Página de Tracking Público
 * Permite rastrear solicitações usando apenas token, sem autenticação
 */

import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { usePublicContext } from '@/domains/public-portal/contexts/PublicContext'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'
import { 
  StepIndicator, 
  LoadingState, 
  ValidationFeedback, 
  FeatureCard 
} from '@/components/public/ConversionOptimizedComponents'

// Tipos
interface TrackingInfo {
  token: string
  titulo: string
  status: string
  dataEnvio: Date
  dataAtualizacao: Date
  solicitante: {
    nome: string
    departamento: string
  }
  etapas: Array<{
    id: number
    nome: string
    descricao: string
    dataInicio?: Date
    dataConclusao?: Date
    status: 'pendente' | 'em_andamento' | 'concluida' | 'rejeitada'
  }>
  observacoes?: string[]
  proximosPassos?: string
}

// Status Steps Configuration
const STATUS_STEPS = [
  {
    id: 1,
    title: "Enviada",
    icon: "📋",
    completed: false,
    active: false
  },
  {
    id: 2, 
    title: "Em Análise",
    icon: "🔍",
    completed: false,
    active: false
  },
  {
    id: 3,
    title: "Cotação",
    icon: "💰",
    completed: false,
    active: false
  },
  {
    id: 4,
    title: "Aprovada",
    icon: "✅",
    completed: false,
    active: false
  },
  {
    id: 5,
    title: "Processada",
    icon: "🚀",
    completed: false,
    active: false
  }
]

export function TrackingPage() {
  const { token } = useParams<{ token: string }>()
  const classes = useThemeClasses()
  const { trackSolicitation, isLoading, error } = usePublicContext()

  // Estados
  const [searchToken, setSearchToken] = useState(token || '')
  const [trackingInfo, setTrackingInfo] = useState<TrackingInfo | null>(null)
  const [notFound, setNotFound] = useState(false)

  // Auto-search quando token vem da URL
  useEffect(() => {
    if (token) {
      handleTrack()
    }
  }, [token])

  // Função de busca
  const handleTrack = async () => {
    if (!searchToken.trim()) {
      return
    }

    setNotFound(false)
    setTrackingInfo(null)

    try {
      // Simular busca na API
      const result = await trackSolicitation(searchToken)
      
      if (result) {
        setTrackingInfo(result as TrackingInfo)
      } else {
        setNotFound(true)
      }
    } catch (error) {
      console.error('Erro ao buscar tracking:', error)
      setNotFound(true)
    }
  }

  // Processar steps baseado no status
  const processSteps = (info: TrackingInfo) => {
    const steps = [...STATUS_STEPS]
    
    // Simular lógica baseada no status
    const statusMap: Record<string, number> = {
      'enviada': 1,
      'analise': 2,
      'cotacao': 3,
      'aprovada': 4,
      'processada': 5,
      'concluida': 5
    }

    const currentStep = statusMap[info.status] || 1

    return steps.map(step => ({
      ...step,
      completed: step.id < currentStep,
      active: step.id === currentStep
    }))
  }

  // Obter cor baseada no status
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'enviada': 'blue',
      'analise': 'yellow',
      'cotacao': 'orange', 
      'aprovada': 'green',
      'processada': 'green',
      'rejeitada': 'red',
      'concluida': 'green'
    }
    return colors[status] || 'gray'
  }

  return (
    <div className={`${classes.background} min-h-screen py-12`}>
      <div className="container-public">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`${classes.text.heading} mb-4`}>
            Rastrear Solicitação
          </h1>
          <p className={`${classes.text.body} max-w-2xl mx-auto`}>
            Digite o número do protocolo que você recebeu por e-mail para acompanhar 
            o status da sua solicitação em tempo real.
          </p>
        </div>

        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className={`${classes.card} p-6`}>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label htmlFor="token" className="block text-sm font-medium text-gray-700 mb-2">
                  Número do Protocolo
                </label>
                <Input
                  id="token"
                  type="text"
                  value={searchToken}
                  onChange={(e) => setSearchToken(e.target.value)}
                  placeholder="Ex: #1634567890 ou SOL2024001"
                  className="text-center text-lg font-mono"
                />
                <p className="mt-2 text-xs text-gray-500">
                  Encontre este número no e-mail de confirmação da sua solicitação
                </p>
              </div>
              <div className="flex items-end">
                <Button
                  onClick={handleTrack}
                  disabled={!searchToken.trim() || isLoading}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {isLoading ? 'Buscando...' : '🔍 Rastrear'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <LoadingState 
            message="Consultando base de dados..."
            size="lg"
            className="my-12"
          />
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8">
            <ValidationFeedback
              type="error"
              message="Ocorreu um erro ao buscar a solicitação. Tente novamente."
            />
          </div>
        )}

        {/* Not Found State */}
        {notFound && (
          <div className="max-w-2xl mx-auto">
            <div className={`${classes.card} p-8 text-center`}>
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Solicitação não encontrada
              </h3>
              <p className="text-gray-600 mb-6">
                Não conseguimos encontrar uma solicitação com este protocolo. 
                Verifique se você digitou corretamente.
              </p>
              <div className="space-y-4">
                <p className="text-sm text-gray-500">
                  <strong>Dicas:</strong>
                </p>
                <ul className="text-sm text-gray-500 space-y-1">
                  <li>• Verifique o número no e-mail de confirmação</li>
                  <li>• Certifique-se de incluir o # se houver</li>
                  <li>• Aguarde alguns minutos se acabou de enviar</li>
                </ul>
                <div className="pt-4">
                  <Button variant="secondary" onClick={() => window.location.href = '/solicitar'}>
                    📝 Fazer Nova Solicitação
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tracking Results */}
        {trackingInfo && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Header Card */}
            <div className={`${classes.card} p-6`}>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {trackingInfo.titulo}
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <span>📋 Protocolo: <strong>{trackingInfo.token}</strong></span>
                    <span>👤 Solicitante: <strong>{trackingInfo.solicitante.nome}</strong></span>
                    <span>🏢 Depto: <strong>{trackingInfo.solicitante.departamento}</strong></span>
                  </div>
                </div>
                <div className="mt-4 md:mt-0">
                  <div className={`
                    inline-flex items-center px-4 py-2 rounded-full text-sm font-medium
                    ${getStatusColor(trackingInfo.status) === 'green' 
                      ? 'bg-green-100 text-green-800'
                      : getStatusColor(trackingInfo.status) === 'yellow'
                      ? 'bg-yellow-100 text-yellow-800'
                      : getStatusColor(trackingInfo.status) === 'blue'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                    }
                  `}>
                    Status: {trackingInfo.status.charAt(0).toUpperCase() + trackingInfo.status.slice(1)}
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Timeline */}
            <div className={`${classes.card} p-8`}>
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Progresso da Solicitação
              </h3>
              <StepIndicator steps={processSteps(trackingInfo)} />
            </div>

            {/* Detailed Timeline */}
            <div className={`${classes.card} p-6`}>
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Histórico Detalhado
              </h3>
              <div className="space-y-4">
                {trackingInfo.etapas.map((etapa, index) => (
                  <div key={etapa.id} className="flex items-start space-x-4 pb-4 border-b border-gray-100 last:border-0">
                    <div className={`
                      flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white
                      ${etapa.status === 'concluida' 
                        ? 'bg-green-500'
                        : etapa.status === 'em_andamento'
                        ? 'bg-blue-500'
                        : etapa.status === 'rejeitada'
                        ? 'bg-red-500'
                        : 'bg-gray-400'
                      }
                    `}>
                      {etapa.status === 'concluida' ? '✓' : etapa.id}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-gray-900">{etapa.nome}</h4>
                          <p className="text-gray-600 text-sm mt-1">{etapa.descricao}</p>
                        </div>
                        <div className="text-right text-sm text-gray-500">
                          {etapa.dataConclusao && (
                            <div>Concluída: {new Date(etapa.dataConclusao).toLocaleDateString()}</div>
                          )}
                          {etapa.dataInicio && !etapa.dataConclusao && (
                            <div>Iniciada: {new Date(etapa.dataInicio).toLocaleDateString()}</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Steps */}
            {trackingInfo.proximosPassos && (
              <div className={`${classes.card} p-6 bg-blue-50 border-l-4 border-blue-400`}>
                <h3 className="text-lg font-semibold text-blue-900 mb-3">
                  Próximos Passos
                </h3>
                <p className="text-blue-800">{trackingInfo.proximosPassos}</p>
              </div>
            )}

            {/* Observations */}
            {trackingInfo.observacoes && trackingInfo.observacoes.length > 0 && (
              <div className={`${classes.card} p-6`}>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Observações
                </h3>
                <ul className="space-y-2">
                  {trackingInfo.observacoes.map((obs, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span className="text-gray-700">{obs}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Help Section */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              icon={
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
              title="Não recebeu o e-mail?"
              description="Verifique sua caixa de spam ou solicite o reenvio do protocolo"
            />
            <FeatureCard
              icon={
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Precisa de Ajuda?"
              description="Nossa equipe está disponível para esclarecer suas dúvidas"
            />
            <FeatureCard
              icon={
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
              }
              title="Quer fazer alterações?"
              description="Entre em contato conosco para modificar ou cancelar sua solicitação"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrackingPage