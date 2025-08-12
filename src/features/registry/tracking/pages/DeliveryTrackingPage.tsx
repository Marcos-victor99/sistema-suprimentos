/**
 * DeliveryTrackingPage - Página de rastreamento de entregas
 * Sistema de Suprimentos/Compras
 */

import React, { useState, useCallback, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { 
  Search, 
  Filter, 
  Download, 
  Refresh,
  MapPin,
  Clock,
  Package,
  Truck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Bell,
  Map,
  List,
  BarChart3,
  Phone,
  MessageSquare
} from 'lucide-react'

// Types
import { Delivery, DeliverySearchFilters, DeliveryStatus } from '@/types/registry'

// Components base
import { Button } from '@/shared/components/atoms/Button'
import { Loading } from '@/shared/components/atoms/Loading'

// Hook simulado (será implementado posteriormente)
const useDeliveries = () => ({
  deliveries: [] as Delivery[],
  total: 0,
  isLoading: false,
  error: null,
  refetch: () => {}
})

// Mock dashboard stats
const useDashboardStats = () => ({
  stats: {
    hoje: {
      entregas: 45,
      coletasAgendadas: 12,
      entregasRealizadas: 38,
      problemas: 3
    },
    semana: {
      entregas: 287,
      pontualidade: 94.2,
      custoMedio: 12.50,
      satisfacao: 4.3
    },
    alertas: {
      atrasadas: 8,
      semPrevisao: 2,
      comProblema: 5,
      vencendoSLA: 4
    }
  },
  isLoading: false
})

interface DeliveryTrackingPageProps {}

const STATUS_COLORS = {
  [DeliveryStatus.AGUARDANDO_COLETA]: 'bg-yellow-100 text-yellow-800',
  [DeliveryStatus.COLETADO]: 'bg-blue-100 text-blue-800',
  [DeliveryStatus.EM_TRANSITO]: 'bg-indigo-100 text-indigo-800',
  [DeliveryStatus.SAIU_PARA_ENTREGA]: 'bg-purple-100 text-purple-800',
  [DeliveryStatus.ENTREGUE]: 'bg-green-100 text-green-800',
  [DeliveryStatus.TENTATIVA_ENTREGA]: 'bg-orange-100 text-orange-800',
  [DeliveryStatus.REAGENDADO]: 'bg-gray-100 text-gray-800',
  [DeliveryStatus.DEVOLVIDO]: 'bg-red-100 text-red-800',
  [DeliveryStatus.EXTRAVIADO]: 'bg-red-200 text-red-900',
  [DeliveryStatus.AVARIADO]: 'bg-red-200 text-red-900',
  [DeliveryStatus.CANCELADO]: 'bg-gray-200 text-gray-900'
}

const STATUS_ICONS = {
  [DeliveryStatus.AGUARDANDO_COLETA]: Clock,
  [DeliveryStatus.COLETADO]: Package,
  [DeliveryStatus.EM_TRANSITO]: Truck,
  [DeliveryStatus.SAIU_PARA_ENTREGA]: MapPin,
  [DeliveryStatus.ENTREGUE]: CheckCircle,
  [DeliveryStatus.TENTATIVA_ENTREGA]: AlertTriangle,
  [DeliveryStatus.REAGENDADO]: Clock,
  [DeliveryStatus.DEVOLVIDO]: XCircle,
  [DeliveryStatus.EXTRAVIADO]: AlertTriangle,
  [DeliveryStatus.AVARIADO]: AlertTriangle,
  [DeliveryStatus.CANCELADO]: XCircle
}

export const DeliveryTrackingPage: React.FC<DeliveryTrackingPageProps> = () => {
  const navigate = useNavigate()
  const { trackingId } = useParams<{ trackingId?: string }>()
  
  // Estados locais
  const [viewMode, setViewMode] = useState<'list' | 'map' | 'dashboard'>('dashboard')
  const [searchQuery, setSearchQuery] = useState(trackingId || '')
  const [filters, setFilters] = useState<DeliverySearchFilters>({})
  const [selectedDeliveries, setSelectedDeliveries] = useState<string[]>([])
  const [autoRefresh, setAutoRefresh] = useState(true)
  
  // Hooks de dados
  const { deliveries, total, isLoading, error, refetch } = useDeliveries()
  const { stats } = useDashboardStats()
  
  // Auto refresh a cada 30 segundos se ativo
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(refetch, 30000)
      return () => clearInterval(interval)
    }
  }, [autoRefresh, refetch])
  
  // Handlers
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query)
    setFilters({ ...filters, codigoRastreamento: query })
  }, [filters])
  
  const handleFilterChange = useCallback((newFilters: Partial<DeliverySearchFilters>) => {
    setFilters({ ...filters, ...newFilters })
  }, [filters])

  const handleTrackDelivery = useCallback((trackingCode: string) => {
    navigate(`/compradores/rastreamento/${trackingCode}`)
  }, [navigate])

  const handleSendNotification = useCallback((deliveryId: string, type: 'sms' | 'whatsapp' | 'email') => {
    console.log('Send notification:', deliveryId, type)
  }, [])

  const handleReportProblem = useCallback((deliveryId: string) => {
    console.log('Report problem:', deliveryId)
  }, [])

  // Se está carregando dados iniciais
  if (isLoading && deliveries.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Loading size="lg" />
          <p className="mt-4 text-gray-600">Carregando entregas...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="delivery-tracking-page space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
            <MapPin className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Rastreamento de Entregas</h1>
            <p className="text-gray-500">Monitore entregas em tempo real</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Atualização automática</span>
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                autoRefresh ? 'bg-purple-600' : 'bg-gray-200'
              }`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                autoRefresh ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            className="flex items-center space-x-2"
          >
            <Refresh className="w-4 h-4" />
            <span>Atualizar</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => console.log('Export data')}
            className="flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Exportar</span>
          </Button>
        </div>
      </div>

      {/* Modo de Visualização */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center border border-gray-300 rounded-lg">
          <button
            onClick={() => setViewMode('dashboard')}
            className={`px-4 py-2 text-sm flex items-center space-x-2 ${
              viewMode === 'dashboard' ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Dashboard</span>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 text-sm flex items-center space-x-2 ${
              viewMode === 'list' ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <List className="w-4 h-4" />
            <span>Lista</span>
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`px-4 py-2 text-sm flex items-center space-x-2 ${
              viewMode === 'map' ? 'bg-purple-100 text-purple-600' : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <Map className="w-4 h-4" />
            <span>Mapa</span>
          </button>
        </div>
      </div>

      {/* Busca Rápida */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Digite o código de rastreamento..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && searchQuery) {
                    handleTrackDelivery(searchQuery)
                  }
                }}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            {searchQuery && (
              <Button 
                className="mt-2 bg-purple-600 hover:bg-purple-700"
                onClick={() => handleTrackDelivery(searchQuery)}
              >
                Rastrear Entrega
              </Button>
            )}
          </div>
          
          {/* Filtros */}
          <div className="flex items-center space-x-3">
            <select
              value={filters.status || ''}
              onChange={(e) => handleFilterChange({ status: e.target.value as DeliveryStatus || undefined })}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Todos os status</option>
              <option value="em_transito">Em trânsito</option>
              <option value="saiu_para_entrega">Saiu para entrega</option>
              <option value="entregue">Entregue</option>
              <option value="atrasado">Atrasado</option>
            </select>
            
            <select
              value={filters.transportadora || ''}
              onChange={(e) => handleFilterChange({ transportadora: e.target.value || undefined })}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Todas transportadoras</option>
              <option value="translog">TransLog</option>
              <option value="aeroexpress">AeroExpress</option>
              <option value="correios">Correios</option>
            </select>
          </div>
        </div>
      </div>

      {/* Dashboard View */}
      {viewMode === 'dashboard' && (
        <div className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Entregas Hoje</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.hoje.entregas}</p>
                  <p className="text-xs text-green-600 mt-1">+12% vs ontem</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Pontualidade</p>
                  <p className="text-2xl font-bold text-green-600">{stats.semana.pontualidade}%</p>
                  <p className="text-xs text-green-600 mt-1">+2.1% esta semana</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Custo Médio</p>
                  <p className="text-2xl font-bold text-gray-900">R$ {stats.semana.custoMedio.toFixed(2)}</p>
                  <p className="text-xs text-red-600 mt-1">+R$ 1.20 vs semana passada</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Truck className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Problemas Ativos</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.alertas.comProblema}</p>
                  <p className="text-xs text-orange-600 mt-1">{stats.alertas.atrasadas} atrasadas</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Alertas */}
          {stats.alertas.comProblema > 0 && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <div>
                    <h3 className="font-medium text-orange-800">Atenção necessária</h3>
                    <p className="text-sm text-orange-700">
                      {stats.alertas.atrasadas} entregas atrasadas, {stats.alertas.comProblema} com problemas
                    </p>
                  </div>
                </div>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setFilters({ problema: true })}
                >
                  Ver problemas
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-lg border border-gray-200">
          {deliveries.length === 0 && !isLoading ? (
            <div className="text-center py-12">
              <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma entrega encontrada</h3>
              <p className="text-gray-500">
                {searchQuery || Object.keys(filters).length > 0 
                  ? 'Tente ajustar os filtros de busca'
                  : 'Nenhuma entrega em andamento no momento'
                }
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-gray-900">Código</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-900">Pedido</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-900">Transportadora</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-900">Destino</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-900">Status</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-900">Previsão</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-900">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {/* Exemplos mockados */}
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 py-4">
                      <div className="font-mono text-sm text-gray-900">BR123456789</div>
                    </td>
                    <td className="px-4 py-4">
                      <div>
                        <p className="font-medium text-gray-900">#PED-2024-001</p>
                        <p className="text-sm text-gray-500">João Silva</p>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">TransLog</td>
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900">São Paulo, SP</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                          <Truck className="w-3 h-3 text-indigo-600" />
                        </div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                          Em trânsito
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900">Hoje, 16:30</div>
                      <div className="text-xs text-green-600">No prazo</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleTrackDelivery('BR123456789')}
                          className="text-gray-400 hover:text-purple-600"
                          title="Rastrear"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleSendNotification('1', 'whatsapp')}
                          className="text-gray-400 hover:text-green-600"
                          title="WhatsApp"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleSendNotification('1', 'sms')}
                          className="text-gray-400 hover:text-blue-600"
                          title="SMS"
                        >
                          <Phone className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleReportProblem('1')}
                          className="text-gray-400 hover:text-orange-600"
                          title="Reportar problema"
                        >
                          <AlertTriangle className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  
                  <tr className="hover:bg-gray-50">
                    <td className="px-4 py-4">
                      <div className="font-mono text-sm text-gray-900">AE987654321</div>
                    </td>
                    <td className="px-4 py-4">
                      <div>
                        <p className="font-medium text-gray-900">#PED-2024-002</p>
                        <p className="text-sm text-gray-500">Maria Santos</p>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">AeroExpress</td>
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900">Rio de Janeiro, RJ</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                          <AlertTriangle className="w-3 h-3 text-orange-600" />
                        </div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                          Atrasado
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm text-gray-900">Ontem, 14:00</div>
                      <div className="text-xs text-red-600">2h de atraso</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <button className="text-gray-400 hover:text-purple-600">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-gray-400 hover:text-green-600">
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <button className="text-gray-400 hover:text-blue-600">
                          <Phone className="w-4 h-4" />
                        </button>
                        <button className="text-gray-400 hover:text-orange-600">
                          <AlertTriangle className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Map View */}
      {viewMode === 'map' && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Map className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Mapa Interativo</h3>
              <p className="text-gray-500 mb-4">
                Visualize entregas em tempo real no mapa
              </p>
              <p className="text-sm text-gray-400">
                Em desenvolvimento - Integração com Google Maps/OpenStreetMap
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Paginação (apenas para list view) */}
      {viewMode === 'list' && total > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Mostrando 2 de 2 entregas
            </div>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline" disabled>
                Anterior
              </Button>
              <span className="px-3 py-1 text-sm bg-purple-100 text-purple-600 rounded-md">1</span>
              <Button size="sm" variant="outline" disabled>
                Próximo
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DeliveryTrackingPage