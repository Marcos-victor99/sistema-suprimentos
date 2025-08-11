/**
 * Hook para gerenciamento de cadastros administrativos
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { RegistryServiceAdapter } from '@/lib/database/ServiceAdapter'
import type { 
  UsuarioAdmin,
  FornecedorAdmin,
  CentroCustoAdmin,
  UseRegistryParams,
  UseAdminDashboardParams,
  OperacaoLote
} from '../types'
import { toast } from 'sonner'

// Hook geral para dashboard administrativo
export function useAdminDashboard(params: UseAdminDashboardParams = {}) {
  return useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: () => RegistryServiceAdapter.getAdminDashboard(),
    select: (data) => data.data,
    refetchInterval: params.refresh_interval || 300000, // 5 minutes default
    staleTime: 120000, // 2 minutes
  })
}

// Hooks para gerenciamento de usuários
export function useUsers(params: UseRegistryParams<UsuarioAdmin> = { tipo: 'usuarios' }) {
  return useQuery({
    queryKey: ['users', params],
    queryFn: () => RegistryServiceAdapter.getUsers(params),
    select: (data) => data.data,
    staleTime: 300000, // 5 minutes
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (usuario: Partial<UsuarioAdmin>) => RegistryServiceAdapter.createUser(usuario),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Usuário criado com sucesso')
        queryClient.invalidateQueries({ queryKey: ['users'] })
        queryClient.invalidateQueries({ queryKey: ['admin-dashboard'] })
      } else {
        toast.error(data.error || 'Erro ao criar usuário')
      }
    },
    onError: (error) => {
      console.error('Erro ao criar usuário:', error)
      toast.error('Erro inesperado ao criar usuário')
    }
  })
}

export function useUpdateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<UsuarioAdmin> }) =>
      RegistryServiceAdapter.updateUser(id, updates),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Usuário atualizado com sucesso')
        queryClient.invalidateQueries({ queryKey: ['users'] })
      } else {
        toast.error(data.error || 'Erro ao atualizar usuário')
      }
    },
    onError: (error) => {
      console.error('Erro ao atualizar usuário:', error)
      toast.error('Erro inesperado ao atualizar usuário')
    }
  })
}

// Hooks para gerenciamento de fornecedores
export function useSuppliers(params: UseRegistryParams<FornecedorAdmin> = { tipo: 'fornecedores' }) {
  return useQuery({
    queryKey: ['suppliers', params],
    queryFn: () => RegistryServiceAdapter.getSuppliers(params),
    select: (data) => data.data,
    staleTime: 300000,
  })
}

export function useCreateSupplier() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (fornecedor: Partial<FornecedorAdmin>) => RegistryServiceAdapter.createSupplier(fornecedor),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Fornecedor criado com sucesso')
        queryClient.invalidateQueries({ queryKey: ['suppliers'] })
        queryClient.invalidateQueries({ queryKey: ['admin-dashboard'] })
      } else {
        toast.error(data.error || 'Erro ao criar fornecedor')
      }
    },
    onError: (error) => {
      console.error('Erro ao criar fornecedor:', error)
      toast.error('Erro inesperado ao criar fornecedor')
    }
  })
}

export function useValidateCNPJ() {
  return useMutation({
    mutationFn: (cnpj: string) => RegistryServiceAdapter.validateCNPJ(cnpj),
    onSuccess: (data) => {
      if (!data.success) {
        toast.error(data.error || 'CNPJ inválido')
      }
    },
    onError: (error) => {
      console.error('Erro na validação de CNPJ:', error)
      toast.error('Erro inesperado na validação de CNPJ')
    }
  })
}

// Hooks para gerenciamento de centros de custo
export function useCostCenters(params: UseRegistryParams<CentroCustoAdmin> = { tipo: 'centros_custo' }) {
  return useQuery({
    queryKey: ['cost-centers', params],
    queryFn: () => RegistryServiceAdapter.getCostCenters(params),
    select: (data) => data.data,
    staleTime: 600000, // 10 minutes - cost centers change less frequently
  })
}

// Hook para operações em lote
export function useBulkOperation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (operacao: OperacaoLote) => RegistryServiceAdapter.bulkOperation(operacao),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Operação em lote concluída')
        // Invalidate relevant queries based on entity type
        switch (data.data?.total_processadas) {
          case 'usuarios':
            queryClient.invalidateQueries({ queryKey: ['users'] })
            break
          case 'fornecedores':
            queryClient.invalidateQueries({ queryKey: ['suppliers'] })
            break
          case 'centros_custo':
            queryClient.invalidateQueries({ queryKey: ['cost-centers'] })
            break
        }
        queryClient.invalidateQueries({ queryKey: ['admin-dashboard'] })
      } else {
        toast.error(data.error || 'Erro na operação em lote')
      }
    },
    onError: (error) => {
      console.error('Erro na operação em lote:', error)
      toast.error('Erro inesperado na operação em lote')
    }
  })
}

// Hook para importação CSV
export function useImportCSV() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ file, tipo, opcoes }: { 
      file: File; 
      tipo: string; 
      opcoes: any 
    }) => RegistryServiceAdapter.importFromCSV(file, tipo, opcoes),
    onSuccess: (data) => {
      if (data.success) {
        toast.success(data.message || 'Importação iniciada com sucesso')
        // Invalidate all registry queries since import affects multiple entities
        queryClient.invalidateQueries({ queryKey: ['users'] })
        queryClient.invalidateQueries({ queryKey: ['suppliers'] })
        queryClient.invalidateQueries({ queryKey: ['cost-centers'] })
        queryClient.invalidateQueries({ queryKey: ['admin-dashboard'] })
      } else {
        toast.error(data.error || 'Erro ao iniciar importação')
      }
    },
    onError: (error) => {
      console.error('Erro na importação:', error)
      toast.error('Erro inesperado na importação')
    }
  })
}

// Hook customizado para CRUD genérico
export function useRegistryEntity<T>(entityType: 'usuarios' | 'fornecedores' | 'centros_custo') {
  const queryClient = useQueryClient()

  const list = useQuery({
    queryKey: [entityType],
    queryFn: () => {
      switch (entityType) {
        case 'usuarios':
          return RegistryServiceAdapter.getUsers({ tipo: 'usuarios' })
        case 'fornecedores':
          return RegistryServiceAdapter.getSuppliers({ tipo: 'fornecedores' })
        case 'centros_custo':
          return RegistryServiceAdapter.getCostCenters({ tipo: 'centros_custo' })
        default:
          throw new Error(`Tipo de entidade não suportado: ${entityType}`)
      }
    },
    select: (data) => data.data,
  })

  const create = useMutation({
    mutationFn: (entity: Partial<T>) => {
      switch (entityType) {
        case 'usuarios':
          return RegistryServiceAdapter.createUser(entity as Partial<UsuarioAdmin>)
        case 'fornecedores':
          return RegistryServiceAdapter.createSupplier(entity as Partial<FornecedorAdmin>)
        default:
          throw new Error(`Criação não implementada para: ${entityType}`)
      }
    },
    onSuccess: (data) => {
      if (data.success) {
        toast.success(`${entityType} criado com sucesso`)
        queryClient.invalidateQueries({ queryKey: [entityType] })
      } else {
        toast.error(`Erro ao criar ${entityType}`)
      }
    }
  })

  const update = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<T> }) => {
      switch (entityType) {
        case 'usuarios':
          return RegistryServiceAdapter.updateUser(id, updates as Partial<UsuarioAdmin>)
        default:
          throw new Error(`Atualização não implementada para: ${entityType}`)
      }
    },
    onSuccess: (data) => {
      if (data.success) {
        toast.success(`${entityType} atualizado com sucesso`)
        queryClient.invalidateQueries({ queryKey: [entityType] })
      } else {
        toast.error(`Erro ao atualizar ${entityType}`)
      }
    }
  })

  return {
    list,
    create: create.mutate,
    update: update.mutate,
    isCreating: create.isPending,
    isUpdating: update.isPending,
    createError: create.error,
    updateError: update.error,
  }
}

// Hook para gerenciamento de permissões de usuário
export function useUserPermissions() {
  const updateUser = useUpdateUser()

  const updatePermissions = async (
    userId: string, 
    newPermissions: string[], 
    newRole?: string
  ) => {
    const updates: Partial<UsuarioAdmin> = {
      permissoes_customizadas: newPermissions as any[]
    }

    if (newRole) {
      updates.papel = newRole as any
    }

    return updateUser.mutateAsync({ id: userId, updates })
  }

  return {
    updatePermissions,
    isUpdating: updateUser.isPending,
    error: updateUser.error
  }
}

// Hook para monitoramento de atividades administrativas
export function useAdminActivityMonitor() {
  return useQuery({
    queryKey: ['admin-activity'],
    queryFn: () => RegistryServiceAdapter.getAdminDashboard(),
    select: (data) => data.data?.atividades_recentes || [],
    refetchInterval: 60000, // Refetch every minute for activity monitoring
    staleTime: 30000,
  })
}

// Hook para estatísticas do sistema
export function useSystemStats() {
  return useQuery({
    queryKey: ['system-stats'],
    queryFn: () => RegistryServiceAdapter.getAdminDashboard(),
    select: (data) => data.data?.sistema,
    refetchInterval: 120000, // Refetch every 2 minutes
    staleTime: 60000,
  })
}