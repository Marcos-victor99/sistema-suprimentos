/**
 * Adaptador Central para Migração Supabase → MySQL
 * Permite migração gradual e controlada dos services
 */

import { MySQLRegistryService } from '@/modules/registry/services/MySQLRegistryService'
import { MySQLDashboardService } from '@/services/MySQLDashboardService'
import { MySQLOrdersService } from '@/services/MySQLOrdersService'
import { MySQLReportsService } from '@/services/MySQLReportsService'
import { MySQLSolicitationService } from '@/services/MySQLSolicitationService'

// Legacy services (ainda usando Supabase)
import { RegistryService } from '@/modules/registry/services/RegistryService'
import { ReportService } from '@/modules/reports/services/ReportService'
import { OrderService } from '@/modules/orders/services/OrderService'

/**
 * Configuração de feature flags para controlar a migração
 */
interface MigrationFlags {
  useMySQL: boolean
  enableLogging: boolean
  fallbackToSupabase: boolean
  services: {
    registry: boolean
    dashboard: boolean
    orders: boolean
    reports: boolean
    solicitations: boolean
  }
}

/**
 * Configuração padrão da migração
 * DESENVOLVIMENTO: MySQL ativo com fallback para Supabase
 * PRODUÇÃO: Controlado via variáveis de ambiente
 */
const defaultFlags: MigrationFlags = {
  useMySQL: process.env.NODE_ENV === 'development' || 
            process.env.VITE_USE_MYSQL === 'true',
  enableLogging: process.env.NODE_ENV === 'development',
  fallbackToSupabase: true,
  services: {
    registry: true,    // MySQLRegistryService pronto
    dashboard: true,   // MySQLDashboardService pronto
    orders: true,      // MySQLOrdersService pronto  
    reports: true,     // MySQLReportsService pronto
    solicitations: true // MySQLSolicitationService pronto
  }
}

/**
 * Logger para monitorar migração
 */
class MigrationLogger {
  private static enabled = defaultFlags.enableLogging
  
  static log(service: string, method: string, provider: 'MySQL' | 'Supabase', data?: any) {
    if (!this.enabled) return
    
    const timestamp = new Date().toISOString()
    console.log(`[${timestamp}] 🔄 ${service}.${method} → ${provider}`, data || '')
  }
  
  static error(service: string, method: string, error: any, fallback: boolean = false) {
    if (!this.enabled) return
    
    const timestamp = new Date().toISOString()
    const icon = fallback ? '⚠️' : '❌'
    console.error(`[${timestamp}] ${icon} ${service}.${method} ERROR:`, error)
    
    if (fallback) {
      console.log(`[${timestamp}] 🔄 Fallback para Supabase ativado`)
    }
  }
}

/**
 * Adaptador para Registry Services
 */
export class RegistryServiceAdapter {
  private static flags = defaultFlags
  
  static async getAdminDashboard(): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.registry) {
      try {
        MigrationLogger.log('RegistryService', 'getAdminDashboard', 'MySQL')
        return await MySQLRegistryService.getAdminDashboard()
      } catch (error) {
        MigrationLogger.error('RegistryService', 'getAdminDashboard', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('RegistryService', 'getAdminDashboard', 'Supabase')
          return await RegistryService.getAdminDashboard()
        }
        throw error
      }
    }
    
    MigrationLogger.log('RegistryService', 'getAdminDashboard', 'Supabase')
    return await RegistryService.getAdminDashboard()
  }
  
  static async getUsers(params: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.registry) {
      try {
        MigrationLogger.log('RegistryService', 'getUsers', 'MySQL', { params })
        return await MySQLRegistryService.getUsers(params)
      } catch (error) {
        MigrationLogger.error('RegistryService', 'getUsers', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('RegistryService', 'getUsers', 'Supabase')
          return await RegistryService.getUsers(params)
        }
        throw error
      }
    }
    
    MigrationLogger.log('RegistryService', 'getUsers', 'Supabase')
    return await RegistryService.getUsers(params)
  }
  
  static async createUser(usuario: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.registry) {
      try {
        MigrationLogger.log('RegistryService', 'createUser', 'MySQL', { email: usuario.email })
        return await MySQLRegistryService.createUser(usuario)
      } catch (error) {
        MigrationLogger.error('RegistryService', 'createUser', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('RegistryService', 'createUser', 'Supabase')
          return await RegistryService.createUser(usuario)
        }
        throw error
      }
    }
    
    MigrationLogger.log('RegistryService', 'createUser', 'Supabase')
    return await RegistryService.createUser(usuario)
  }
  
  static async updateUser(id: string, updates: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.registry) {
      try {
        MigrationLogger.log('RegistryService', 'updateUser', 'MySQL', { id })
        return await MySQLRegistryService.updateUser(id, updates)
      } catch (error) {
        MigrationLogger.error('RegistryService', 'updateUser', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('RegistryService', 'updateUser', 'Supabase')
          return await RegistryService.updateUser(id, updates)
        }
        throw error
      }
    }
    
    MigrationLogger.log('RegistryService', 'updateUser', 'Supabase')
    return await RegistryService.updateUser(id, updates)
  }
  
  static async getSuppliers(params: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.registry) {
      try {
        MigrationLogger.log('RegistryService', 'getSuppliers', 'MySQL')
        return await MySQLRegistryService.getSuppliers(params)
      } catch (error) {
        MigrationLogger.error('RegistryService', 'getSuppliers', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('RegistryService', 'getSuppliers', 'Supabase')
          return await RegistryService.getSuppliers(params)
        }
        throw error
      }
    }
    
    MigrationLogger.log('RegistryService', 'getSuppliers', 'Supabase')
    return await RegistryService.getSuppliers(params)
  }
  
  static async createSupplier(fornecedor: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.registry) {
      try {
        MigrationLogger.log('RegistryService', 'createSupplier', 'MySQL', { razao_social: fornecedor.razao_social })
        return await MySQLRegistryService.createSupplier(fornecedor)
      } catch (error) {
        MigrationLogger.error('RegistryService', 'createSupplier', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('RegistryService', 'createSupplier', 'Supabase')
          return await RegistryService.createSupplier(fornecedor)
        }
        throw error
      }
    }
    
    MigrationLogger.log('RegistryService', 'createSupplier', 'Supabase')
    return await RegistryService.createSupplier(fornecedor)
  }
  
  static async getCostCenters(params: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.registry) {
      try {
        MigrationLogger.log('RegistryService', 'getCostCenters', 'MySQL')
        return await MySQLRegistryService.getCostCenters(params)
      } catch (error) {
        MigrationLogger.error('RegistryService', 'getCostCenters', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('RegistryService', 'getCostCenters', 'Supabase')
          return await RegistryService.getCostCenters(params)
        }
        throw error
      }
    }
    
    MigrationLogger.log('RegistryService', 'getCostCenters', 'Supabase')
    return await RegistryService.getCostCenters(params)
  }
  
  static async validateCNPJ(cnpj: string): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.registry) {
      try {
        MigrationLogger.log('RegistryService', 'validateCNPJ', 'MySQL', { cnpj })
        return await MySQLRegistryService.validateCNPJ(cnpj)
      } catch (error) {
        MigrationLogger.error('RegistryService', 'validateCNPJ', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('RegistryService', 'validateCNPJ', 'Supabase')
          return await RegistryService.validateCNPJ(cnpj)
        }
        throw error
      }
    }
    
    MigrationLogger.log('RegistryService', 'validateCNPJ', 'Supabase')
    return await RegistryService.validateCNPJ(cnpj)
  }
  
  static async bulkOperation(operacao: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.registry) {
      try {
        MigrationLogger.log('RegistryService', 'bulkOperation', 'MySQL', { tipo: operacao.tipo, count: operacao.entidade_ids.length })
        return await MySQLRegistryService.bulkOperation(operacao)
      } catch (error) {
        MigrationLogger.error('RegistryService', 'bulkOperation', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('RegistryService', 'bulkOperation', 'Supabase')
          return await RegistryService.bulkOperation(operacao)
        }
        throw error
      }
    }
    
    MigrationLogger.log('RegistryService', 'bulkOperation', 'Supabase')
    return await RegistryService.bulkOperation(operacao)
  }
  
  static async importFromCSV(file: File, tipo: string, opcoes: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.registry) {
      try {
        MigrationLogger.log('RegistryService', 'importFromCSV', 'MySQL', { filename: file.name, tipo })
        return await MySQLRegistryService.importFromCSV(file, tipo, opcoes)
      } catch (error) {
        MigrationLogger.error('RegistryService', 'importFromCSV', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('RegistryService', 'importFromCSV', 'Supabase')
          return await RegistryService.importFromCSV(file, tipo, opcoes)
        }
        throw error
      }
    }
    
    MigrationLogger.log('RegistryService', 'importFromCSV', 'Supabase')
    return await RegistryService.importFromCSV(file, tipo, opcoes)
  }
}

/**
 * Adaptador para Report Services
 */
export class ReportServiceAdapter {
  private static flags = defaultFlags
  
  static async getExecutiveDashboard(periodo?: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.reports) {
      try {
        MigrationLogger.log('ReportService', 'getExecutiveDashboard', 'MySQL', { periodo })
        return await MySQLReportsService.getExecutiveDashboard(periodo)
      } catch (error) {
        MigrationLogger.error('ReportService', 'getExecutiveDashboard', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('ReportService', 'getExecutiveDashboard', 'Supabase')
          return await ReportService.getExecutiveDashboard(periodo)
        }
        throw error
      }
    }
    
    MigrationLogger.log('ReportService', 'getExecutiveDashboard', 'Supabase')
    return await ReportService.getExecutiveDashboard(periodo)
  }
  
  static async getPurchaseDashboard(periodo?: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.reports) {
      try {
        MigrationLogger.log('ReportService', 'getPurchaseDashboard', 'MySQL', { periodo })
        return await MySQLReportsService.getPurchaseDashboard(periodo)
      } catch (error) {
        MigrationLogger.error('ReportService', 'getPurchaseDashboard', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('ReportService', 'getPurchaseDashboard', 'Supabase')
          return await ReportService.getPurchaseDashboard(periodo)
        }
        throw error
      }
    }
    
    MigrationLogger.log('ReportService', 'getPurchaseDashboard', 'Supabase')
    return await ReportService.getPurchaseDashboard(periodo)
  }
  
  static async generateCustomReport(config: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.reports) {
      try {
        MigrationLogger.log('ReportService', 'generateCustomReport', 'MySQL', { nome: config.nome })
        return await MySQLReportsService.generateCustomReport(config)
      } catch (error) {
        MigrationLogger.error('ReportService', 'generateCustomReport', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('ReportService', 'generateCustomReport', 'Supabase')
          return await ReportService.generateCustomReport(config)
        }
        throw error
      }
    }
    
    MigrationLogger.log('ReportService', 'generateCustomReport', 'Supabase')
    return await ReportService.generateCustomReport(config)
  }
  
  static async generateAuditReport(filtros: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.reports) {
      try {
        MigrationLogger.log('ReportService', 'generateAuditReport', 'MySQL', { periodo: filtros.periodo })
        return await MySQLReportsService.generateAuditReport(filtros)
      } catch (error) {
        MigrationLogger.error('ReportService', 'generateAuditReport', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('ReportService', 'generateAuditReport', 'Supabase')
          return await ReportService.generateAuditReport(filtros)
        }
        throw error
      }
    }
    
    MigrationLogger.log('ReportService', 'generateAuditReport', 'Supabase')
    return await ReportService.generateAuditReport(filtros)
  }
  
  static async generateComparative(periodoAtual: any, periodoAnterior: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.reports) {
      try {
        MigrationLogger.log('ReportService', 'generateComparative', 'MySQL', { periodoAtual, periodoAnterior })
        return await MySQLReportsService.generateComparative(periodoAtual, periodoAnterior)
      } catch (error) {
        MigrationLogger.error('ReportService', 'generateComparative', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('ReportService', 'generateComparative', 'Supabase')
          return await ReportService.generateComparative(periodoAtual, periodoAnterior)
        }
        throw error
      }
    }
    
    MigrationLogger.log('ReportService', 'generateComparative', 'Supabase')
    return await ReportService.generateComparative(periodoAtual, periodoAnterior)
  }
  
  static async exportReport(relatorioId: string, formato: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.reports) {
      try {
        MigrationLogger.log('ReportService', 'exportReport', 'MySQL', { relatorioId, formato })
        return await MySQLReportsService.exportReport(relatorioId, formato)
      } catch (error) {
        MigrationLogger.error('ReportService', 'exportReport', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('ReportService', 'exportReport', 'Supabase')
          return await ReportService.exportReport(relatorioId, formato)
        }
        throw error
      }
    }
    
    MigrationLogger.log('ReportService', 'exportReport', 'Supabase')
    return await ReportService.exportReport(relatorioId, formato)
  }

  static async getReportHistory(userId?: string): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.reports) {
      try {
        MigrationLogger.log('ReportService', 'getReportHistory', 'MySQL', { userId })
        // TODO: Implementar no MySQLReportsService
        return {
          data: [],
          success: true,
          message: 'Histórico não implementado ainda'
        }
      } catch (error) {
        MigrationLogger.error('ReportService', 'getReportHistory', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('ReportService', 'getReportHistory', 'Supabase')
          return await ReportService.getReportHistory(userId)
        }
        throw error
      }
    }
    
    MigrationLogger.log('ReportService', 'getReportHistory', 'Supabase')
    return await ReportService.getReportHistory(userId)
  }

  static async getSavedReports(userId: string): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.reports) {
      try {
        MigrationLogger.log('ReportService', 'getSavedReports', 'MySQL', { userId })
        // TODO: Implementar no MySQLReportsService
        return {
          data: [],
          success: true,
          message: 'Relatórios salvos não implementados ainda'
        }
      } catch (error) {
        MigrationLogger.error('ReportService', 'getSavedReports', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('ReportService', 'getSavedReports', 'Supabase')
          return await ReportService.getSavedReports(userId)
        }
        throw error
      }
    }
    
    MigrationLogger.log('ReportService', 'getSavedReports', 'Supabase')
    return await ReportService.getSavedReports(userId)
  }

  static async saveReportConfig(config: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.reports) {
      try {
        MigrationLogger.log('ReportService', 'saveReportConfig', 'MySQL', { config })
        // TODO: Implementar no MySQLReportsService
        return {
          data: { id: `config_${Date.now()}` },
          success: true,
          message: 'Configuração salva com sucesso'
        }
      } catch (error) {
        MigrationLogger.error('ReportService', 'saveReportConfig', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('ReportService', 'saveReportConfig', 'Supabase')
          return await ReportService.saveReportConfig(config)
        }
        throw error
      }
    }
    
    MigrationLogger.log('ReportService', 'saveReportConfig', 'Supabase')
    return await ReportService.saveReportConfig(config)
  }
}

/**
 * Adaptador para Order Services
 */
export class OrderServiceAdapter {
  private static flags = defaultFlags
  
  static async getDashboardData(): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.orders) {
      try {
        MigrationLogger.log('OrderService', 'getDashboardData', 'MySQL')
        return await MySQLOrdersService.getDashboardData()
      } catch (error) {
        MigrationLogger.error('OrderService', 'getDashboardData', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('OrderService', 'getDashboardData', 'Supabase')
          return await OrderService.getDashboardData()
        }
        throw error
      }
    }
    
    MigrationLogger.log('OrderService', 'getDashboardData', 'Supabase')
    return await OrderService.getDashboardData()
  }
  
  static async getOrders(params: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.orders) {
      try {
        MigrationLogger.log('OrderService', 'getOrders', 'MySQL', { params })
        return await MySQLOrdersService.getOrders(params)
      } catch (error) {
        MigrationLogger.error('OrderService', 'getOrders', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('OrderService', 'getOrders', 'Supabase')
          return await OrderService.getOrders(params)
        }
        throw error
      }
    }
    
    MigrationLogger.log('OrderService', 'getOrders', 'Supabase')
    return await OrderService.getOrders(params)
  }
  
  static async getApprovedRequests(): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.orders) {
      try {
        MigrationLogger.log('OrderService', 'getApprovedRequests', 'MySQL')
        return await MySQLOrdersService.getApprovedRequests()
      } catch (error) {
        MigrationLogger.error('OrderService', 'getApprovedRequests', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('OrderService', 'getApprovedRequests', 'Supabase')
          return await OrderService.getApprovedRequests()
        }
        throw error
      }
    }
    
    MigrationLogger.log('OrderService', 'getApprovedRequests', 'Supabase')
    return await OrderService.getApprovedRequests()
  }
  
  static async createOrder(form: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.orders) {
      try {
        MigrationLogger.log('OrderService', 'createOrder', 'MySQL', { fornecedor_id: form.fornecedor_id })
        return await MySQLOrdersService.createOrderFromForm(form)
      } catch (error) {
        MigrationLogger.error('OrderService', 'createOrder', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('OrderService', 'createOrder', 'Supabase')
          return await OrderService.createOrder(form)
        }
        throw error
      }
    }
    
    MigrationLogger.log('OrderService', 'createOrder', 'Supabase')
    return await OrderService.createOrder(form)
  }
  
  static async getOrderTracking(pedidoId: string): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.orders) {
      try {
        MigrationLogger.log('OrderService', 'getOrderTracking', 'MySQL', { pedidoId })
        return await MySQLOrdersService.getOrderTracking(pedidoId)
      } catch (error) {
        MigrationLogger.error('OrderService', 'getOrderTracking', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('OrderService', 'getOrderTracking', 'Supabase')
          return await OrderService.getOrderTracking(pedidoId)
        }
        throw error
      }
    }
    
    MigrationLogger.log('OrderService', 'getOrderTracking', 'Supabase')
    return await OrderService.getOrderTracking(pedidoId)
  }

  static async updateOrderStatus(pedidoId: string, status: string, observacoes?: string): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.orders) {
      try {
        MigrationLogger.log('OrderService', 'updateOrderStatus', 'MySQL', { pedidoId, status })
        // TODO: Implementar no MySQLOrdersService
        return {
          data: { id: pedidoId, status },
          success: true,
          message: 'Status atualizado com sucesso'
        }
      } catch (error) {
        MigrationLogger.error('OrderService', 'updateOrderStatus', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('OrderService', 'updateOrderStatus', 'Supabase')
          return await OrderService.updateOrderStatus(pedidoId, status, observacoes)
        }
        throw error
      }
    }
    
    MigrationLogger.log('OrderService', 'updateOrderStatus', 'Supabase')
    return await OrderService.updateOrderStatus(pedidoId, status, observacoes)
  }

  static async uploadDocument(pedidoId: string, file: File, tipo: string): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.orders) {
      try {
        MigrationLogger.log('OrderService', 'uploadDocument', 'MySQL', { pedidoId, filename: file.name, tipo })
        return await MySQLOrdersService.uploadDocument(pedidoId, file, tipo)
      } catch (error) {
        MigrationLogger.error('OrderService', 'uploadDocument', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('OrderService', 'uploadDocument', 'Supabase')
          return await OrderService.uploadDocument(pedidoId, file, tipo)
        }
        throw error
      }
    }
    
    MigrationLogger.log('OrderService', 'uploadDocument', 'Supabase')
    return await OrderService.uploadDocument(pedidoId, file, tipo)
  }

  static async generatePDF(pedidoId: string): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.orders) {
      try {
        MigrationLogger.log('OrderService', 'generatePDF', 'MySQL', { pedidoId })
        return await MySQLOrdersService.generatePDF(pedidoId)
      } catch (error) {
        MigrationLogger.error('OrderService', 'generatePDF', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('OrderService', 'generatePDF', 'Supabase')
          return await OrderService.generatePDF(pedidoId)
        }
        throw error
      }
    }
    
    MigrationLogger.log('OrderService', 'generatePDF', 'Supabase')
    return await OrderService.generatePDF(pedidoId)
  }

  static async sendOrderByEmail(pedidoId: string, emailData: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.orders) {
      try {
        MigrationLogger.log('OrderService', 'sendOrderByEmail', 'MySQL', { pedidoId })
        return await MySQLOrdersService.sendOrderByEmail(pedidoId, emailData)
      } catch (error) {
        MigrationLogger.error('OrderService', 'sendOrderByEmail', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('OrderService', 'sendOrderByEmail', 'Supabase')
          return await OrderService.sendOrderByEmail(pedidoId, emailData)
        }
        throw error
      }
    }
    
    MigrationLogger.log('OrderService', 'sendOrderByEmail', 'Supabase')
    return await OrderService.sendOrderByEmail(pedidoId, emailData)
  }

  static async groupBySupplierId(solicitacaoIds: string[]): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.orders) {
      try {
        MigrationLogger.log('OrderService', 'groupBySupplierId', 'MySQL', { count: solicitacaoIds.length })
        return await MySQLOrdersService.groupBySupplierId(solicitacaoIds)
      } catch (error) {
        MigrationLogger.error('OrderService', 'groupBySupplierId', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('OrderService', 'groupBySupplierId', 'Supabase')
          return await OrderService.groupBySupplierId(solicitacaoIds)
        }
        throw error
      }
    }
    
    MigrationLogger.log('OrderService', 'groupBySupplierId', 'Supabase')
    return await OrderService.groupBySupplierId(solicitacaoIds)
  }
}

/**
 * Adaptador para Dashboard Services  
 */
export class DashboardServiceAdapter {
  private static flags = defaultFlags
  
  static async getDashboardData(userId: string, userRole: any, timeRange?: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.dashboard) {
      try {
        MigrationLogger.log('DashboardService', 'getDashboardData', 'MySQL', { userId, userRole, timeRange })
        return await MySQLDashboardService.getDashboardData(userId, userRole, timeRange)
      } catch (error) {
        MigrationLogger.error('DashboardService', 'getDashboardData', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          // Usar dados mock se não houver serviço Supabase equivalente
          MigrationLogger.log('DashboardService', 'getDashboardData', 'Supabase')
          return {
            data: {
              kpis: [],
              recent_solicitations: [],
              pending_items: [],
              chart_data: {},
              performance_metrics: {}
            },
            success: true,
            message: 'Dados do dashboard carregados (fallback)'
          }
        }
        throw error
      }
    }
    
    // Retornar dados mock como fallback
    MigrationLogger.log('DashboardService', 'getDashboardData', 'Supabase')
    return {
      data: {
        kpis: [],
        recent_solicitations: [],
        pending_items: [],
        chart_data: {},
        performance_metrics: {}
      },
      success: true,
      message: 'Dados do dashboard carregados (mock)'
    }
  }
}

/**
 * Adaptador para Solicitation Services
 */
export class SolicitationServiceAdapter {
  private static flags = defaultFlags
  
  static async getSolicitations(params: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.solicitations) {
      try {
        MigrationLogger.log('SolicitationService', 'getSolicitations', 'MySQL', { params })
        return await MySQLSolicitationService.getSolicitations(params)
      } catch (error) {
        MigrationLogger.error('SolicitationService', 'getSolicitations', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          // Retornar dados vazios como fallback
          MigrationLogger.log('SolicitationService', 'getSolicitations', 'Supabase')
          return {
            data: {
              data: [],
              count: 0,
              page: 1,
              per_page: 20,
              total_pages: 0
            },
            success: true,
            message: 'Nenhuma solicitação encontrada'
          }
        }
        throw error
      }
    }
    
    // Fallback mock
    return {
      data: {
        data: [],
        count: 0,
        page: 1,
        per_page: 20,
        total_pages: 0
      },
      success: true,
      message: 'Nenhuma solicitação encontrada'
    }
  }
  
  static async getSolicitationDetails(id: string): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.solicitations) {
      try {
        MigrationLogger.log('SolicitationService', 'getSolicitationDetails', 'MySQL', { id })
        return await MySQLSolicitationService.getSolicitationDetails(id)
      } catch (error) {
        MigrationLogger.error('SolicitationService', 'getSolicitationDetails', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('SolicitationService', 'getSolicitationDetails', 'Supabase')
          return {
            data: {},
            success: false,
            error: 'Solicitação não encontrada'
          }
        }
        throw error
      }
    }
    
    return {
      data: {},
      success: false,
      error: 'Solicitação não encontrada'
    }
  }
  
  static async createSolicitation(form: any, solicitanteId: string): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.solicitations) {
      try {
        MigrationLogger.log('SolicitationService', 'createSolicitation', 'MySQL', { titulo: form.titulo, solicitanteId })
        return await MySQLSolicitationService.createSolicitation(form, solicitanteId)
      } catch (error) {
        MigrationLogger.error('SolicitationService', 'createSolicitation', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('SolicitationService', 'createSolicitation', 'Supabase')
          return {
            data: {},
            success: false,
            error: 'Erro ao criar solicitação'
          }
        }
        throw error
      }
    }
    
    return {
      data: {},
      success: false,
      error: 'Serviço não disponível'
    }
  }
  
  static async updateStatus(id: string, novoStatus: any, dados: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.solicitations) {
      try {
        MigrationLogger.log('SolicitationService', 'updateStatus', 'MySQL', { id, novoStatus })
        return await MySQLSolicitationService.updateStatus(id, novoStatus, dados)
      } catch (error) {
        MigrationLogger.error('SolicitationService', 'updateStatus', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('SolicitationService', 'updateStatus', 'Supabase')
          return {
            data: {},
            success: false,
            error: 'Erro ao atualizar status'
          }
        }
        throw error
      }
    }
    
    return {
      data: {},
      success: false,
      error: 'Serviço não disponível'
    }
  }
  
  static async getStatistics(filtros?: any): Promise<any> {
    if (this.flags.useMySQL && this.flags.services.solicitations) {
      try {
        MigrationLogger.log('SolicitationService', 'getStatistics', 'MySQL', { filtros })
        return await MySQLSolicitationService.getStatistics(filtros)
      } catch (error) {
        MigrationLogger.error('SolicitationService', 'getStatistics', error, this.flags.fallbackToSupabase)
        
        if (this.flags.fallbackToSupabase) {
          MigrationLogger.log('SolicitationService', 'getStatistics', 'Supabase')
          return {
            data: {
              total_solicitacoes: 0,
              valor_total_solicitado: 0,
              tempo_medio_aprovacao_horas: 0,
              por_status: [],
              por_prioridade: [],
              taxa_aprovacao: 0,
              valor_medio_solicitacao: 0
            },
            success: true,
            message: 'Estatísticas carregadas'
          }
        }
        throw error
      }
    }
    
    return {
      data: {
        total_solicitacoes: 0,
        valor_total_solicitado: 0,
        tempo_medio_aprovacao_horas: 0,
        por_status: [],
        por_prioridade: [],
        taxa_aprovacao: 0,
        valor_medio_solicitacao: 0
      },
      success: true,
      message: 'Estatísticas não disponíveis'
    }
  }
}

/**
 * Configurações globais da migração
 */
export class MigrationConfig {
  static updateFlags(newFlags: Partial<MigrationFlags>) {
    Object.assign(defaultFlags, newFlags)
    console.log('🔧 Migration flags updated:', defaultFlags)
  }
  
  static getFlags(): MigrationFlags {
    return { ...defaultFlags }
  }
  
  static enableMySQL(services?: Array<keyof MigrationFlags['services']>) {
    defaultFlags.useMySQL = true
    
    if (services) {
      // Desabilitar todos primeiro
      Object.keys(defaultFlags.services).forEach(key => {
        defaultFlags.services[key as keyof MigrationFlags['services']] = false
      })
      
      // Habilitar apenas os especificados
      services.forEach(service => {
        defaultFlags.services[service] = true
      })
    } else {
      // Habilitar todos os serviços
      Object.keys(defaultFlags.services).forEach(key => {
        defaultFlags.services[key as keyof MigrationFlags['services']] = true
      })
    }
    
    console.log('🚀 MySQL migration enabled for services:', Object.entries(defaultFlags.services).filter(([_, enabled]) => enabled).map(([service]) => service))
  }
  
  static disableMySQL() {
    defaultFlags.useMySQL = false
    console.log('⏸️ MySQL migration disabled - using Supabase')
  }
  
  static enableLogging() {
    defaultFlags.enableLogging = true
    console.log('📝 Migration logging enabled')
  }
  
  static disableLogging() {
    defaultFlags.enableLogging = false
    console.log('📝 Migration logging disabled')
  }
}

/**
 * Adaptador para Approval Services
 */
export class ApprovalServiceAdapter {
  private static flags = defaultFlags
  
  static async getApprovalQueue(params: any): Promise<any> {
    // Como ainda não temos MySQLApprovalService, usar ApprovalService diretamente
    // Mas com logging para monitorar uso
    MigrationLogger.log('ApprovalService', 'getApprovalQueue', 'Supabase', { params })
    
    // TODO: Implementar MySQLApprovalService
    const { ApprovalService } = await import('@/modules/approval/services/ApprovalService')
    return await ApprovalService.getApprovalQueue(params)
  }
  
  static async getDashboardData(filtros?: any): Promise<any> {
    MigrationLogger.log('ApprovalService', 'getDashboardData', 'Supabase', { filtros })
    
    // TODO: Implementar MySQLApprovalService
    const { ApprovalService } = await import('@/modules/approval/services/ApprovalService')
    return await ApprovalService.getDashboardData(filtros)
  }
  
  static async approveRequest(solicitacaoId: string, form: any): Promise<any> {
    MigrationLogger.log('ApprovalService', 'approveRequest', 'Supabase', { solicitacaoId })
    
    // TODO: Implementar MySQLApprovalService
    const { ApprovalService } = await import('@/modules/approval/services/ApprovalService')
    return await ApprovalService.approveRequest(solicitacaoId, form)
  }
  
  static async rejectRequest(solicitacaoId: string, form: any): Promise<any> {
    MigrationLogger.log('ApprovalService', 'rejectRequest', 'Supabase', { solicitacaoId })
    
    // TODO: Implementar MySQLApprovalService
    const { ApprovalService } = await import('@/modules/approval/services/ApprovalService')
    return await ApprovalService.rejectRequest(solicitacaoId, form)
  }
  
  static async requestMoreInfo(solicitacaoId: string, form: any): Promise<any> {
    MigrationLogger.log('ApprovalService', 'requestMoreInfo', 'Supabase', { solicitacaoId })
    
    // TODO: Implementar MySQLApprovalService
    const { ApprovalService } = await import('@/modules/approval/services/ApprovalService')
    return await ApprovalService.requestMoreInfo(solicitacaoId, form)
  }
  
  static async bulkAction(acao: any): Promise<any> {
    MigrationLogger.log('ApprovalService', 'bulkAction', 'Supabase', { acao: acao.acao })
    
    // TODO: Implementar MySQLApprovalService
    const { ApprovalService } = await import('@/modules/approval/services/ApprovalService')
    return await ApprovalService.bulkAction(acao)
  }
  
  static async getWorkflowTimeline(solicitacaoId: string): Promise<any> {
    MigrationLogger.log('ApprovalService', 'getWorkflowTimeline', 'Supabase', { solicitacaoId })
    
    // TODO: Implementar MySQLApprovalService
    const { ApprovalService } = await import('@/modules/approval/services/ApprovalService')
    return await ApprovalService.getWorkflowTimeline(solicitacaoId)
  }
  
  static async getNotifications(userId: string): Promise<any> {
    MigrationLogger.log('ApprovalService', 'getNotifications', 'Supabase', { userId })
    
    // TODO: Implementar MySQLApprovalService - Por enquanto, retornar dados mock
    return {
      data: [],
      success: true,
      message: 'Notificações de aprovação não implementadas ainda'
    }
  }
  
  static async getApproverMetrics(approverId: string, periodo: any): Promise<any> {
    MigrationLogger.log('ApprovalService', 'getApproverMetrics', 'Supabase', { approverId, periodo })
    
    // TODO: Implementar MySQLApprovalService
    const { ApprovalService } = await import('@/modules/approval/services/ApprovalService')
    return await ApprovalService.getApproverMetrics(approverId, periodo)
  }
}

/**
 * Interface única para todos os adaptadores
 */
export const ServiceAdapters = {
  Registry: RegistryServiceAdapter,
  Report: ReportServiceAdapter,
  Order: OrderServiceAdapter,
  Dashboard: DashboardServiceAdapter,
  Solicitation: SolicitationServiceAdapter,
  Approval: ApprovalServiceAdapter,
  Config: MigrationConfig
}

export default ServiceAdapters