/**
 * Serviço para gerenciamento de cadastros administrativos
 * Migrado para MySQL - usa MySQLRegistryService
 */

import { MySQLRegistryService } from './MySQLRegistryService'
import type {
  UsuarioAdmin,
  FornecedorAdmin,
  CentroCustoAdmin,
  CategoriaItem,
  ProdutoServico,
  DashboardAdmin,
  FiltrosAdmin,
  UseRegistryParams,
  OperacaoLote,
  ResultadoOperacaoLote,
  ProcessoImportacao
} from '../types'
import { ApiResponse, PaginatedResponse } from '@/shared/types'

export class RegistryService {
  
  /**
   * Buscar dados do dashboard administrativo
   */
  static async getAdminDashboard(): Promise<ApiResponse<DashboardAdmin>> {
    console.log('[RegistryService] Delegando para MySQLRegistryService.getAdminDashboard')
    return MySQLRegistryService.getAdminDashboard()
  }

  /**
   * Buscar usuários
   */
  static async getUsers(params: UseRegistryParams<UsuarioAdmin>): Promise<ApiResponse<PaginatedResponse<UsuarioAdmin>>> {
    console.log('[RegistryService] Delegando para MySQLRegistryService.getUsers')
    return MySQLRegistryService.getUsers(params)
  }

  /**
   * Criar usuário
   */
  static async createUser(usuario: Partial<UsuarioAdmin>): Promise<ApiResponse<UsuarioAdmin>> {
    console.log('[RegistryService] Delegando para MySQLRegistryService.createUser')
    return MySQLRegistryService.createUser(usuario)
  }

  /**
   * Atualizar usuário
   */
  static async updateUser(id: string, updates: Partial<UsuarioAdmin>): Promise<ApiResponse<UsuarioAdmin>> {
    console.log('[RegistryService] Delegando para MySQLRegistryService.updateUser')
    return MySQLRegistryService.updateUser(id, updates)
  }

  /**
   * Buscar fornecedores
   */
  static async getSuppliers(params: UseRegistryParams<FornecedorAdmin>): Promise<ApiResponse<PaginatedResponse<FornecedorAdmin>>> {
    console.log('[RegistryService] Delegando para MySQLRegistryService.getSuppliers')
    return MySQLRegistryService.getSuppliers(params)
  }

  /**
   * Criar fornecedor
   */
  static async createSupplier(fornecedor: Partial<FornecedorAdmin>): Promise<ApiResponse<FornecedorAdmin>> {
    console.log('[RegistryService] Delegando para MySQLRegistryService.createSupplier')
    return MySQLRegistryService.createSupplier(fornecedor)
  }

  /**
   * Buscar centros de custo
   */
  static async getCostCenters(params: UseRegistryParams<CentroCustoAdmin>): Promise<ApiResponse<PaginatedResponse<CentroCustoAdmin>>> {
    console.log('[RegistryService] Delegando para MySQLRegistryService.getCostCenters')
    return MySQLRegistryService.getCostCenters(params)
  }

  /**
   * Validar CNPJ via API externa
   */
  static async validateCNPJ(cnpj: string): Promise<ApiResponse<any>> {
    console.log('[RegistryService] Delegando para MySQLRegistryService.validateCNPJ')
    return MySQLRegistryService.validateCNPJ(cnpj)
  }

  /**
   * Operação em lote
   */
  static async bulkOperation(operacao: OperacaoLote): Promise<ApiResponse<ResultadoOperacaoLote>> {
    console.log('[RegistryService] Delegando para MySQLRegistryService.bulkOperation')
    return MySQLRegistryService.bulkOperation(operacao)
  }

  /**
   * Importar dados via CSV
   */
  static async importFromCSV(file: File, tipo: string, opcoes: any): Promise<ApiResponse<ProcessoImportacao>> {
    console.log('[RegistryService] Delegando para MySQLRegistryService.importFromCSV')
    return MySQLRegistryService.importFromCSV(file, tipo, opcoes)
  }

  // Métodos auxiliares - removidos, agora delegados para MySQLRegistryService
}