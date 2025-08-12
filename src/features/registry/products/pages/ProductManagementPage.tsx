/**
 * ProductManagementPage - Página de gestão de produtos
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
  Package,
  Edit3,
  Trash2,
  Eye,
  Grid3X3,
  List,
  MoreVertical
} from 'lucide-react'

// Types
import { Product, ProductSearchFilters, ProductStatus } from '@/types/registry'

// Components base
import { Button } from '@/shared/components/atoms/Button'
import { Loading } from '@/shared/components/atoms/Loading'

// Hook simulado (será implementado posteriormente)
const useProducts = () => ({
  products: [] as Product[],
  total: 0,
  isLoading: false,
  error: null,
  refetch: () => {}
})

interface ProductManagementPageProps {}

export const ProductManagementPage: React.FC<ProductManagementPageProps> = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id?: string }>()
  
  // Estados locais
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<ProductSearchFilters>({})
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])
  
  // Hook de dados
  const { products, total, isLoading, error, refetch } = useProducts()
  
  // Handlers
  const handleCreateProduct = useCallback(() => {
    navigate('/compradores/cadastros/produtos/novo')
  }, [navigate])
  
  const handleEditProduct = useCallback((productId: string) => {
    navigate(`/compradores/cadastros/produtos/${productId}`)
  }, [navigate])
  
  const handleDeleteProduct = useCallback((productId: string) => {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      // Implementar delete
      console.log('Delete product:', productId)
    }
  }, [])
  
  const handleBulkAction = useCallback((action: string) => {
    console.log('Bulk action:', action, selectedProducts)
  }, [selectedProducts])
  
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query)
    setFilters({ ...filters, nome: query })
  }, [filters])
  
  const handleFilterChange = useCallback((newFilters: Partial<ProductSearchFilters>) => {
    setFilters({ ...filters, ...newFilters })
  }, [filters])

  // Se está carregando dados iniciais
  if (isLoading && products.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <Loading size="lg" />
          <p className="mt-4 text-gray-600">Carregando produtos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="product-management-page space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <Package className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Gestão de Produtos</h1>
            <p className="text-gray-500">Gerencie o catálogo de produtos da empresa</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => console.log('Import products')}
            className="flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Importar</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => console.log('Export products')}
            className="flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Exportar</span>
          </Button>
          <Button
            size="sm"
            onClick={handleCreateProduct}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Produto</span>
          </Button>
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
                placeholder="Buscar produtos por nome ou SKU..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          {/* Filtros e Controles */}
          <div className="flex items-center space-x-3">
            {/* Filtros */}
            <div className="flex items-center space-x-2">
              <select
                value={filters.status || ''}
                onChange={(e) => handleFilterChange({ status: e.target.value as ProductStatus || undefined })}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="">Todos os status</option>
                <option value="ativo">Ativo</option>
                <option value="inativo">Inativo</option>
                <option value="descontinuado">Descontinuado</option>
              </select>
              
              <select
                value={filters.categoria || ''}
                onChange={(e) => handleFilterChange({ categoria: e.target.value || undefined })}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="">Todas as categorias</option>
                <option value="materiais">Materiais</option>
                <option value="equipamentos">Equipamentos</option>
                <option value="servicos">Serviços</option>
              </select>
            </div>
            
            {/* Modo de visualização */}
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Ações em lote */}
      {selectedProducts.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-blue-800">
              {selectedProducts.length} produto(s) selecionado(s)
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
                onClick={() => handleBulkAction('deactivate')}
              >
                Desativar
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleBulkAction('delete')}
                className="text-red-600 border-red-300 hover:bg-red-50"
              >
                Excluir
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Lista/Grid de Produtos */}
      <div className="bg-white rounded-lg border border-gray-200">
        {products.length === 0 && !isLoading ? (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum produto encontrado</h3>
            <p className="text-gray-500 mb-6">
              {searchQuery || Object.keys(filters).length > 0 
                ? 'Tente ajustar os filtros de busca'
                : 'Comece criando seu primeiro produto'
              }
            </p>
            <Button onClick={handleCreateProduct}>
              Criar primeiro produto
            </Button>
          </div>
        ) : viewMode === 'list' ? (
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
                          setSelectedProducts(products.map(p => p.id))
                        } else {
                          setSelectedProducts([])
                        }
                      }}
                    />
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Produto</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">SKU</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Categoria</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Preço</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Status</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-900">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {/* Exemplo de dados mockados até implementar a API */}
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                        <Package className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Exemplo de Produto</p>
                        <p className="text-sm text-gray-500">Descrição do produto exemplo</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">PRD-001</td>
                  <td className="px-4 py-4 text-sm text-gray-900">Materiais</td>
                  <td className="px-4 py-4 text-sm text-gray-900">R$ 199,90</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Ativo
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => console.log('View product')}
                        className="text-gray-400 hover:text-blue-600"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => console.log('Edit product')}
                        className="text-gray-400 hover:text-blue-600"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => console.log('Delete product')}
                        className="text-gray-400 hover:text-red-600"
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
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
            {/* Exemplo de card mode */}
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <Package className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">Exemplo de Produto</h3>
              <p className="text-sm text-gray-500 mb-2">SKU: PRD-001</p>
              <p className="text-sm text-gray-500 mb-3">Categoria: Materiais</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900">R$ 199,90</span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Ativo
                </span>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button className="text-gray-400 hover:text-blue-600">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="text-gray-400 hover:text-blue-600">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button className="text-gray-400 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Paginação */}
      {total > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Mostrando {products.length} de {total} produtos
            </div>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline" disabled>
                Anterior
              </Button>
              <span className="px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-md">1</span>
              <span className="px-3 py-1 text-sm text-gray-500">2</span>
              <span className="px-3 py-1 text-sm text-gray-500">3</span>
              <Button size="sm" variant="outline">
                Próximo
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductManagementPage