/**
 * Types para módulo de Cadastro de Produtos
 * Sistema de Suprimentos/Compras
 */

export interface Product {
  id: string
  sku: string
  nome: string
  descricao: string
  categoria: ProductCategory
  subcategoria?: string
  unidadeMedida: UnidadeMedida
  precoReferencia?: number
  precoMinimo?: number
  precoMaximo?: number
  fornecedores: ProductSupplier[]
  status: ProductStatus
  especificacoes?: ProductSpecification[]
  imagemUrl?: string
  codigoBarras?: string
  peso?: number
  dimensoes?: ProductDimensions
  estoque?: ProductStock
  observacoes?: string
  criadoPor: string
  criadoEm: Date
  atualizadoPor?: string
  atualizadoEm?: Date
}

export interface ProductCategory {
  id: string
  nome: string
  codigo: string
  descricao?: string
  pai?: string // ID da categoria pai para hierarquia
}

export interface ProductSupplier {
  fornecedorId: string
  fornecedorNome: string
  preco: number
  prazoEntrega: number // em dias
  quantidadeMinima?: number
  ativo: boolean
  ultimaAtualizacao: Date
}

export interface ProductSpecification {
  nome: string
  valor: string
  unidade?: string
  obrigatorio: boolean
}

export interface ProductDimensions {
  comprimento?: number
  largura?: number
  altura?: number
  unidade: 'mm' | 'cm' | 'm'
}

export interface ProductStock {
  quantidade: number
  quantidadeMinima?: number
  quantidadeMaxima?: number
  localizacao?: string
  ultimaMovimentacao?: Date
}

export enum ProductStatus {
  ATIVO = 'ativo',
  INATIVO = 'inativo',
  DESCONTINUADO = 'descontinuado',
  EM_ANALISE = 'em_analise'
}

export enum UnidadeMedida {
  UNIDADE = 'un',
  QUILOGRAMA = 'kg',
  GRAMA = 'g',
  LITRO = 'l',
  METRO = 'm',
  METRO_QUADRADO = 'm²',
  METRO_CUBICO = 'm³',
  CAIXA = 'cx',
  PACOTE = 'pct',
  CONJUNTO = 'cj',
  DUZIA = 'dz',
  CENTENA = 'ct',
  MILHEIRO = 'mi'
}

// DTOs para API
export interface CreateProductRequest {
  sku: string
  nome: string
  descricao: string
  categoriaId: string
  subcategoria?: string
  unidadeMedida: UnidadeMedida
  precoReferencia?: number
  especificacoes?: ProductSpecification[]
  imagemUrl?: string
  codigoBarras?: string
  peso?: number
  dimensoes?: ProductDimensions
  observacoes?: string
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {
  status?: ProductStatus
}

export interface ProductSearchFilters {
  nome?: string
  sku?: string
  categoria?: string
  status?: ProductStatus
  fornecedor?: string
  precoMin?: number
  precoMax?: number
}

export interface ProductListResponse {
  data: Product[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Form validation schemas
export interface ProductFormData extends CreateProductRequest {
  id?: string
  fornecedores?: ProductSupplier[]
}

export interface ProductImportRow {
  sku: string
  nome: string
  descricao: string
  categoria: string
  unidadeMedida: string
  precoReferencia?: string
  observacoes?: string
  errors?: string[]
}

export interface ProductImportResult {
  totalRows: number
  successfulRows: number
  failedRows: number
  errors: {
    row: number
    errors: string[]
  }[]
  importedProducts: Product[]
}

// Hooks types
export interface UseProductsOptions {
  filters?: ProductSearchFilters
  page?: number
  limit?: number
  enabled?: boolean
}

export interface UseProductsReturn {
  products: Product[]
  total: number
  isLoading: boolean
  error: Error | null
  refetch: () => void
  hasNextPage: boolean
  fetchNextPage: () => void
}