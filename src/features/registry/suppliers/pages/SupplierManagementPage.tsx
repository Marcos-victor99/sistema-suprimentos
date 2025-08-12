/**
 * SupplierManagementPage - Página de gestão de fornecedores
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
  Building2,
  Edit3,
  Trash2,
  Eye,
  Star,
  MapPin,
  Phone,
  Mail,
  MoreVertical,
  Shield,
  AlertCircle
} from 'lucide-react'

// Types
import { Supplier, SupplierSearchFilters, SupplierStatus } from '@/types/registry'

// Components base
import { Button } from '@/shared/components/atoms/Button'
import { Loading } from '@/shared/components/atoms/Loading'

// Hook simulado (será implementado posteriormente)
const useSuppliers = () => ({
  suppliers: [] as Supplier[],
  total: 0,
  isLoading: false,
  error: null,
  refetch: () => {}
})

interface SupplierManagementPageProps {}

export const SupplierManagementPage: React.FC<SupplierManagementPageProps> = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id?: string }>()
  
  // Estados locais
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<SupplierSearchFilters>({})
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([])
  
  // Hook de dados
  const { suppliers, total, isLoading, error, refetch } = useSuppliers()
  
  // Handlers
  const handleCreateSupplier = useCallback(() => {
    navigate('/compradores/cadastros/fornecedores/novo')
  }, [navigate])
  
  const handleEditSupplier = useCallback((supplierId: string) => {
    navigate(`/compradores/cadastros/fornecedores/${supplierId}`)
  }, [navigate])
  
  const handleDeleteSupplier = useCallback((supplierId: string) => {
    if (confirm('Tem certeza que deseja excluir este fornecedor?')) {
      console.log('Delete supplier:', supplierId)
    }
  }, [])
  
  const handleBulkAction = useCallback((action: string) => {
    console.log('Bulk action:', action, selectedSuppliers)
  }, [selectedSuppliers])
  
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query)
    setFilters({ ...filters, razaoSocial: query })
  }, [filters])
  
  const handleFilterChange = useCallback((newFilters: Partial<SupplierSearchFilters>) => {
    setFilters({ ...filters, ...newFilters })
  }, [filters])

  const handleValidateCNPJ = useCallback((cnpj: string) => {
    console.log('Validate CNPJ:', cnpj)
    // Implementar validação via API da Receita Federal
  }, [])

  // Se está carregando dados iniciais
  if (isLoading && suppliers.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Loading size="lg" />
          <p className="mt-4 text-gray-600">Carregando fornecedores...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="supplier-management-page space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
            <Building2 className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Gestão de Fornecedores</h1>
            <p className="text-gray-500">Cadastre e gerencie fornecedores da empresa</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => console.log('Import suppliers')}
            className="flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Importar</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => console.log('Export suppliers')}
            className="flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Exportar</span>
          </Button>
          <Button
            size="sm"
            onClick={handleCreateSupplier}
            className="flex items-center space-x-2 bg-green-600 hover:bg-green-700"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Fornecedor</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Fornecedores</p>
              <p className="text-2xl font-bold text-gray-900">247</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Fornecedores Ativos</p>
              <p className="text-2xl font-bold text-green-600">231</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Avaliação Média</p>
              <p className="text-2xl font-bold text-yellow-600">4.2</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Pendentes Análise</p>
              <p className="text-2xl font-bold text-orange-600">16</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-orange-600" />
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
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
          
          {/* Filtros */}
          <div className="flex items-center space-x-3">
            <select
              value={filters.status || ''}
              onChange={(e) => handleFilterChange({ status: e.target.value as SupplierStatus || undefined })}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Todos os status</option>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
              <option value="bloqueado">Bloqueado</option>
              <option value="em_analise">Em Análise</option>
            </select>
            
            <select
              value={filters.cidade || ''}
              onChange={(e) => handleFilterChange({ cidade: e.target.value || undefined })}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Todas as cidades</option>
              <option value="sao-paulo">São Paulo</option>
              <option value="rio-de-janeiro">Rio de Janeiro</option>
              <option value="belo-horizonte">Belo Horizonte</option>
            </select>
            
            <select
              value={filters.avaliacaoMin?.toString() || ''}
              onChange={(e) => handleFilterChange({ avaliacaoMin: e.target.value ? Number(e.target.value) : undefined })}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Todas as avaliações</option>
              <option value="4">4+ estrelas</option>
              <option value="3">3+ estrelas</option>
              <option value="2">2+ estrelas</option>
            </select>
          </div>
        </div>
      </div>

      {/* Ações em lote */}
      {selectedSuppliers.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-green-800">
              {selectedSuppliers.length} fornecedor(es) selecionado(s)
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
                onClick={() => handleBulkAction('block')}
              >
                Bloquear
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleBulkAction('export')}
              >
                Exportar
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Lista de Fornecedores */}
      <div className="bg-white rounded-lg border border-gray-200">
        {suppliers.length === 0 && !isLoading ? (
          <div className="text-center py-12">
            <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum fornecedor encontrado</h3>
            <p className="text-gray-500 mb-6">
              {searchQuery || Object.keys(filters).length > 0 
                ? 'Tente ajustar os filtros de busca'
                : 'Comece cadastrando seu primeiro fornecedor'
              }
            </p>
            <Button onClick={handleCreateSupplier}>
              Cadastrar primeiro fornecedor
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
                          setSelectedSuppliers(['1', '2', '3']) // Mock IDs
                        } else {
                          setSelectedSuppliers([])
                        }
                      }}
                    />
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Fornecedor</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">CNPJ</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Localização</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Avaliação</th>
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
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Fornecedor Exemplo Ltda</p>
                        <p className="text-sm text-gray-500">Nome Fantasia Exemplo</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">12.345.678/0001-90</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-1 text-sm text-gray-900">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>São Paulo, SP</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                      <span className="text-sm text-gray-500 ml-2">(23)</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Ativo
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => console.log('View supplier')}
                        className="text-gray-400 hover:text-green-600"
                        title="Visualizar"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => console.log('Edit supplier')}
                        className="text-gray-400 hover:text-green-600"
                        title="Editar"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => console.log('Contact supplier')}
                        className="text-gray-400 hover:text-blue-600"
                        title="Contato"
                      >
                        <Phone className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => console.log('Email supplier')}
                        className="text-gray-400 hover:text-blue-600"
                        title="Email"
                      >
                        <Mail className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => console.log('Delete supplier')}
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
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Paginação */}
      {total > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Mostrando 1 de 1 fornecedores
            </div>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline" disabled>
                Anterior
              </Button>
              <span className="px-3 py-1 text-sm bg-green-100 text-green-600 rounded-md">1</span>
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

export default SupplierManagementPage