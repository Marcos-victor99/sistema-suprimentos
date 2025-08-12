/**
 * CarrierManagementPage - Página de gestão de transportadoras
 * Sistema de Suprimentos/Compras
 */

import React, { useState, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload,
  Truck,
  Edit3,
  Trash2,
  Eye,
  MapPin,
  Clock,
  DollarSign,
  Shield,
  Zap,
  MoreVertical,
  Plane,
  Ship
} from 'lucide-react'

// Types
import { Carrier, CarrierSearchFilters, CarrierStatus, TransportMode } from '@/types/registry'

// Components base
import { Button } from '@/shared/components/atoms/Button'
import { Loading } from '@/shared/components/atoms/Loading'

// Hook simulado (será implementado posteriormente)
const useCarriers = () => ({
  carriers: [] as Carrier[],
  total: 0,
  isLoading: false,
  error: null,
  refetch: () => {}
})

interface CarrierManagementPageProps {}

const TRANSPORT_MODE_ICONS = {
  [TransportMode.RODOVIARIO]: Truck,
  [TransportMode.AEREO]: Plane,
  [TransportMode.MARITIMO]: Ship,
  [TransportMode.FERROVIARIO]: Truck,
  [TransportMode.MOTOBOY]: Truck,
  [TransportMode.DRONE]: Plane
}

const TRANSPORT_MODE_COLORS = {
  [TransportMode.RODOVIARIO]: 'text-blue-600 bg-blue-100',
  [TransportMode.AEREO]: 'text-sky-600 bg-sky-100',
  [TransportMode.MARITIMO]: 'text-cyan-600 bg-cyan-100',
  [TransportMode.FERROVIARIO]: 'text-green-600 bg-green-100',
  [TransportMode.MOTOBOY]: 'text-yellow-600 bg-yellow-100',
  [TransportMode.DRONE]: 'text-purple-600 bg-purple-100'
}

export const CarrierManagementPage: React.FC<CarrierManagementPageProps> = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id?: string }>()
  
  // Estados locais
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<CarrierSearchFilters>({})
  const [selectedCarriers, setSelectedCarriers] = useState<string[]>([])
  
  // Hook de dados
  const { carriers, total, isLoading, error, refetch } = useCarriers()
  
  // Handlers
  const handleCreateCarrier = useCallback(() => {
    navigate('/compradores/cadastros/transportadoras/novo')
  }, [navigate])
  
  const handleEditCarrier = useCallback((carrierId: string) => {
    navigate(`/compradores/cadastros/transportadoras/${carrierId}`)
  }, [navigate])
  
  const handleDeleteCarrier = useCallback((carrierId: string) => {
    if (confirm('Tem certeza que deseja excluir esta transportadora?')) {
      console.log('Delete carrier:', carrierId)
    }
  }, [])
  
  const handleBulkAction = useCallback((action: string) => {
    console.log('Bulk action:', action, selectedCarriers)
  }, [selectedCarriers])
  
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query)
    setFilters({ ...filters, razaoSocial: query })
  }, [filters])
  
  const handleFilterChange = useCallback((newFilters: Partial<CarrierSearchFilters>) => {
    setFilters({ ...filters, ...newFilters })
  }, [filters])

  // Se está carregando dados iniciais
  if (isLoading && carriers.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Loading size="lg" />
          <p className="mt-4 text-gray-600">Carregando transportadoras...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="carrier-management-page space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
            <Truck className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Gestão de Transportadoras</h1>
            <p className="text-gray-500">Gerencie transportadoras e configurações de frete</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => console.log('Import carriers')}
            className="flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Importar</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => console.log('Export carriers')}
            className="flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Exportar</span>
          </Button>
          <Button
            size="sm"
            onClick={handleCreateCarrier}
            className="flex items-center space-x-2 bg-orange-600 hover:bg-orange-700"
          >
            <Plus className="w-4 h-4" />
            <span>Nova Transportadora</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Transportadoras</p>
              <p className="text-2xl font-bold text-gray-900">42</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Truck className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Transportadoras Ativas</p>
              <p className="text-2xl font-bold text-green-600">38</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Tempo Médio Entrega</p>
              <p className="text-2xl font-bold text-blue-600">3.2h</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Custo Médio/Kg</p>
              <p className="text-2xl font-bold text-green-600">R$ 2,45</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filtros e Busca */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          {/* Busca */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Buscar por razão social ou CNPJ..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>
          
          {/* Filtros */}
          <div className="flex items-center space-x-3">
            <select
              value={filters.status || ''}
              onChange={(e) => handleFilterChange({ status: e.target.value as CarrierStatus || undefined })}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Todos os status</option>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
              <option value="bloqueado">Bloqueado</option>
              <option value="em_analise">Em Análise</option>
            </select>
            
            <select
              value={filters.modalidade || ''}
              onChange={(e) => handleFilterChange({ modalidade: e.target.value as TransportMode || undefined })}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Todas modalidades</option>
              <option value="rodoviario">Rodoviário</option>
              <option value="aereo">Aéreo</option>
              <option value="maritimo">Marítimo</option>
              <option value="motoboy">Motoboy</option>
            </select>
            
            <select
              value={filters.cobertura || ''}
              onChange={(e) => handleFilterChange({ cobertura: e.target.value || undefined })}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Todas regiões</option>
              <option value="nacional">Nacional</option>
              <option value="sudeste">Sudeste</option>
              <option value="sul">Sul</option>
              <option value="nordeste">Nordeste</option>
            </select>
          </div>
        </div>
      </div>

      {/* Ações em lote */}
      {selectedCarriers.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-orange-800">
              {selectedCarriers.length} transportadora(s) selecionada(s)
            </div>
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleBulkAction('activate')}
              >
                Ativar
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleBulkAction('suspend')}
              >
                Suspender
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleBulkAction('test-api')}
              >
                Testar API
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Lista de Transportadoras */}
      <div className="bg-white rounded-lg border border-gray-200">
        {carriers.length === 0 && !isLoading ? (
          <div className="text-center py-12">
            <Truck className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhuma transportadora encontrada</h3>
            <p className="text-gray-500 mb-6">
              {searchQuery || Object.keys(filters).length > 0 
                ? 'Tente ajustar os filtros de busca'
                : 'Comece cadastrando sua primeira transportadora'
              }
            </p>
            <Button onClick={handleCreateCarrier}>
              Cadastrar primeira transportadora
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="w-12 px-4 py-3">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedCarriers(['1', '2', '3']) // Mock IDs
                        } else {
                          setSelectedCarriers([])
                        }
                      }}
                    />
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Transportadora</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">CNPJ</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Modalidades</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Cobertura</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Performance</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Status</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {/* Exemplo de dados mockados */}
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Truck className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">TransLog Transportes</p>
                        <p className="text-sm text-gray-500">Nome fantasia exemplo</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">23.456.789/0001-12</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${TRANSPORT_MODE_COLORS[TransportMode.RODOVIARIO]}`}>
                        <Truck className="w-3 h-3" />
                      </div>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${TRANSPORT_MODE_COLORS[TransportMode.AEREO]}`}>
                        <Plane className="w-3 h-3" />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-1 text-sm text-gray-900">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>Nacional</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-600">98% pontual</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-600">R$ 2,10/kg</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Ativo
                      </span>
                      <div className="flex items-center">
                        <Zap className="w-3 h-3 text-green-500" title="API funcionando" />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => console.log('View carrier')}
                        className="text-gray-400 hover:text-orange-600"
                        title="Visualizar"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => console.log('Edit carrier')}
                        className="text-gray-400 hover:text-orange-600"
                        title="Editar"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => console.log('Test API')}
                        className="text-gray-400 hover:text-blue-600"
                        title="Testar API"
                      >
                        <Zap className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => console.log('Pricing table')}
                        className="text-gray-400 hover:text-green-600"
                        title="Tabela de preços"
                      >
                        <DollarSign className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => console.log('Delete carrier')}
                        className="text-gray-400 hover:text-red-600"
                        title="Excluir"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
                
                {/* Segundo exemplo */}
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Plane className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">AeroExpress Cargas</p>
                        <p className="text-sm text-gray-500">Transporte aéreo especializado</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">34.567.890/0001-23</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${TRANSPORT_MODE_COLORS[TransportMode.AEREO]}`}>
                        <Plane className="w-3 h-3" />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-1 text-sm text-gray-900">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>Internacional</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-600">95% pontual</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-600">R$ 8,50/kg</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Ativo
                      </span>
                      <div className="flex items-center">
                        <Zap className="w-3 h-3 text-red-500" title="API com problemas" />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <button className="text-gray-400 hover:text-orange-600">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-gray-400 hover:text-orange-600">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button className="text-gray-400 hover:text-blue-600">
                        <Zap className="w-4 h-4" />
                      </button>
                      <button className="text-gray-400 hover:text-green-600">
                        <DollarSign className="w-4 h-4" />
                      </button>
                      <button className="text-gray-400 hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Paginação */}
      <div className="bg-white border border-gray-200 rounded-lg px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Mostrando 2 de 2 transportadoras
          </div>
          <div className="flex items-center space-x-2">
            <Button size="sm" variant="outline" disabled>
              Anterior
            </Button>
            <span className="px-3 py-1 text-sm bg-orange-100 text-orange-600 rounded-md">1</span>
            <Button size="sm" variant="outline" disabled>
              Próximo
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarrierManagementPage