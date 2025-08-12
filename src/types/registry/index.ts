/**
 * Exportações centrais dos tipos do módulo Registry
 * Sistema de Suprimentos/Compras
 */

// Product types
export * from './product.types'

// Supplier types  
export * from './supplier.types'

// Carrier types
export * from './carrier.types'

// Tracking types
export * from './tracking.types'

// Common registry types
export interface RegistryModule {
  id: string
  name: string
  path: string
  icon: string
  description: string
  permissions: string[]
  active: boolean
}

export interface RegistryStats {
  products: {
    total: number
    active: number
    categories: number
  }
  suppliers: {
    total: number
    active: number
    averageRating: number
  }
  carriers: {
    total: number
    active: number
    coverageStates: number
  }
  deliveries: {
    inTransit: number
    delivered: number
    problems: number
  }
}

export interface RegistrySearchResult {
  type: 'product' | 'supplier' | 'carrier' | 'delivery'
  id: string
  title: string
  subtitle: string
  description?: string
  url: string
  relevance: number
}

export interface RegistryImportResult {
  module: string
  totalRows: number
  successfulRows: number
  failedRows: number
  errors: {
    row: number
    field: string
    message: string
  }[]
  warnings: {
    row: number
    field: string
    message: string
  }[]
}

// Common form validation schemas
export interface BaseRegistryEntity {
  id?: string
  criadoPor?: string
  criadoEm?: Date
  atualizadoPor?: string
  atualizadoEm?: Date
}

export interface RegistryFormState {
  loading: boolean
  saving: boolean
  errors: Record<string, string>
  touched: Record<string, boolean>
  isDirty: boolean
  isValid: boolean
}

// Common API response patterns
export interface RegistryApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  errors?: Record<string, string[]>
  metadata?: {
    timestamp: Date
    version: string
    requestId: string
  }
}

export interface RegistryListApiResponse<T> extends RegistryApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
}

// Common hooks return types
export interface RegistryMutationResult<T> {
  mutate: (data: T) => Promise<void>
  isLoading: boolean
  error: Error | null
  reset: () => void
}

export interface RegistryQueryResult<T> {
  data: T | undefined
  isLoading: boolean
  error: Error | null
  refetch: () => void
  isFetching: boolean
}

// Utility types for registry operations
export type RegistryModuleName = 'products' | 'suppliers' | 'carriers' | 'tracking'

export type RegistryAction = 
  | 'create'
  | 'read'
  | 'update'
  | 'delete'
  | 'import'
  | 'export'
  | 'approve'
  | 'activate'
  | 'deactivate'

export interface RegistryPermission {
  module: RegistryModuleName
  action: RegistryAction
  granted: boolean
}

export interface RegistryUserCapabilities {
  canManageProducts: boolean
  canManageSuppliers: boolean
  canManageCarriers: boolean
  canViewTracking: boolean
  canImportData: boolean
  canExportData: boolean
  canApproveRegistrations: boolean
}