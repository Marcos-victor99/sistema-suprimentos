/**
 * Serviço para gerenciamento de cadastros administrativos
 */

import { supabase } from '@/shared/lib/supabase'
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
    try {
      // Simulated data - replace with real Supabase queries
      const dashboard: DashboardAdmin = {
        usuarios: {
          total: 150,
          ativos: 142,
          bloqueados: 3,
          novos_mes: 12,
          ultimo_login_media_dias: 3.5
        },
        fornecedores: {
          total: 85,
          homologados: 78,
          pendente_homologacao: 5,
          novos_mes: 6,
          avaliacao_media: 4.2
        },
        centros_custo: {
          total: 45,
          com_orcamento_definido: 42,
          acima_orcamento: 3,
          utilizacao_media: 78.5
        },
        sistema: {
          usuarios_online: 28,
          transacoes_hoje: 156,
          erros_ultimas_24h: 2,
          uptime_percentual: 99.8
        },
        atividades_recentes: [
          {
            timestamp: new Date().toISOString(),
            usuario: 'Admin Sistema',
            acao: 'Usuário criado',
            modulo: 'Usuários',
            detalhes: 'João Silva adicionado como Aprovador'
          }
        ]
      }

      return {
        data: dashboard,
        success: true,
        message: 'Dashboard administrativo carregado com sucesso'
      }
    } catch (error) {
      return {
        data: {} as DashboardAdmin,
        success: false,
        error: 'Erro ao carregar dashboard administrativo'
      }
    }
  }

  /**
   * Buscar usuários
   */
  static async getUsers(params: UseRegistryParams<UsuarioAdmin>): Promise<ApiResponse<PaginatedResponse<UsuarioAdmin>>> {
    try {
      let query = supabase
        .from('usuarios')
        .select(`
          *,
          centro_custo:centros_custo(nome),
          gestor:usuarios!gestor_id(nome_completo)
        `)

      // Aplicar filtros
      if (params.filtros) {
        const { filtros } = params

        if (filtros.status && filtros.status.length > 0) {
          query = query.in('status', filtros.status)
        }

        if (filtros.palavras_chave) {
          query = query.or(`nome_completo.ilike.%${filtros.palavras_chave}%,email.ilike.%${filtros.palavras_chave}%`)
        }

        if (filtros.data_inicio && filtros.data_fim) {
          query = query.gte('data_criacao', filtros.data_inicio)
          query = query.lte('data_criacao', filtros.data_fim)
        }
      }

      if (!params.incluir_inativos) {
        query = query.eq('ativo', true)
      }

      // Paginação
      const page = params.paginacao?.pagina || 1
      const perPage = params.paginacao?.itens_por_pagina || 20
      const from = (page - 1) * perPage
      const to = from + perPage - 1

      query = query.range(from, to)
      query = query.order('nome_completo')

      const { data, error, count } = await query

      if (error) throw error

      return {
        data: {
          data: data || [],
          count: count || 0,
          page,
          per_page: perPage,
          total_pages: Math.ceil((count || 0) / perPage)
        },
        success: true
      }
    } catch (error) {
      console.error('Erro ao buscar usuários:', error)
      return {
        data: {
          data: [],
          count: 0,
          page: 1,
          per_page: 20,
          total_pages: 0
        },
        success: false,
        error: 'Erro ao carregar usuários'
      }
    }
  }

  /**
   * Criar usuário
   */
  static async createUser(usuario: Partial<UsuarioAdmin>): Promise<ApiResponse<UsuarioAdmin>> {
    try {
      const { data: currentUser } = await supabase.auth.getUser()
      if (!currentUser.user) throw new Error('Usuário não autenticado')

      const { data, error } = await supabase
        .from('usuarios')
        .insert([{
          ...usuario,
          criado_por: currentUser.user.id,
          status: 'ativo',
          tentativas_login_falhadas: 0,
          conta_bloqueada: false,
          senha_deve_ser_alterada: true
        }])
        .select()
        .single()

      if (error) throw error

      // TODO: Enviar email de boas-vindas
      // TODO: Criar entrada no log de auditoria

      return {
        data: data,
        success: true,
        message: 'Usuário criado com sucesso'
      }
    } catch (error) {
      console.error('Erro ao criar usuário:', error)
      return {
        data: {} as UsuarioAdmin,
        success: false,
        error: 'Erro ao criar usuário'
      }
    }
  }

  /**
   * Atualizar usuário
   */
  static async updateUser(id: string, updates: Partial<UsuarioAdmin>): Promise<ApiResponse<UsuarioAdmin>> {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      // TODO: Criar entrada no log de auditoria

      return {
        data: data,
        success: true,
        message: 'Usuário atualizado com sucesso'
      }
    } catch (error) {
      return {
        data: {} as UsuarioAdmin,
        success: false,
        error: 'Erro ao atualizar usuário'
      }
    }
  }

  /**
   * Buscar fornecedores
   */
  static async getSuppliers(params: UseRegistryParams<FornecedorAdmin>): Promise<ApiResponse<PaginatedResponse<FornecedorAdmin>>> {
    try {
      let query = supabase
        .from('fornecedores')
        .select('*')

      // Aplicar filtros
      if (params.filtros) {
        const { filtros } = params

        if (filtros.status && filtros.status.length > 0) {
          query = query.in('status', filtros.status)
        }

        if (filtros.palavras_chave) {
          query = query.or(`razao_social.ilike.%${filtros.palavras_chave}%,nome_fantasia.ilike.%${filtros.palavras_chave}%,cnpj_cpf.ilike.%${filtros.palavras_chave}%`)
        }
      }

      // Paginação
      const page = params.paginacao?.pagina || 1
      const perPage = params.paginacao?.itens_por_pagina || 20
      const from = (page - 1) * perPage
      const to = from + perPage - 1

      query = query.range(from, to)
      query = query.order('razao_social')

      const { data, error, count } = await query

      if (error) throw error

      return {
        data: {
          data: data || [],
          count: count || 0,
          page,
          per_page: perPage,
          total_pages: Math.ceil((count || 0) / perPage)
        },
        success: true
      }
    } catch (error) {
      return {
        data: {
          data: [],
          count: 0,
          page: 1,
          per_page: 20,
          total_pages: 0
        },
        success: false,
        error: 'Erro ao carregar fornecedores'
      }
    }
  }

  /**
   * Criar fornecedor
   */
  static async createSupplier(fornecedor: Partial<FornecedorAdmin>): Promise<ApiResponse<FornecedorAdmin>> {
    try {
      const { data, error } = await supabase
        .from('fornecedores')
        .insert([{
          ...fornecedor,
          status: 'ativo',
          homologacao: {
            status: 'pendente',
            documentos_pendentes: []
          },
          avaliacao: {
            nota_geral: 0,
            nota_qualidade: 0,
            nota_prazo: 0,
            nota_preco: 0,
            nota_atendimento: 0,
            total_avaliacoes: 0
          },
          total_pedidos: 0,
          valor_total_comprado: 0,
          media_prazo_entrega: 0,
          taxa_problemas: 0
        }])
        .select()
        .single()

      if (error) throw error

      return {
        data: data,
        success: true,
        message: 'Fornecedor criado com sucesso'
      }
    } catch (error) {
      return {
        data: {} as FornecedorAdmin,
        success: false,
        error: 'Erro ao criar fornecedor'
      }
    }
  }

  /**
   * Buscar centros de custo
   */
  static async getCostCenters(params: UseRegistryParams<CentroCustoAdmin>): Promise<ApiResponse<PaginatedResponse<CentroCustoAdmin>>> {
    try {
      let query = supabase
        .from('centros_custo')
        .select(`
          *,
          responsavel:usuarios!responsavel_id(nome_completo),
          centro_pai:centros_custo!centro_pai_id(nome)
        `)

      // Aplicar filtros se necessário
      if (params.filtros?.palavras_chave) {
        query = query.or(`nome.ilike.%${params.filtros.palavras_chave}%,codigo.ilike.%${params.filtros.palavras_chave}%`)
      }

      // Paginação
      const page = params.paginacao?.pagina || 1
      const perPage = params.paginacao?.itens_por_pagina || 20
      const from = (page - 1) * perPage
      const to = from + perPage - 1

      query = query.range(from, to)
      query = query.order('nome')

      const { data, error, count } = await query

      if (error) throw error

      return {
        data: {
          data: data || [],
          count: count || 0,
          page,
          per_page: perPage,
          total_pages: Math.ceil((count || 0) / perPage)
        },
        success: true
      }
    } catch (error) {
      return {
        data: {
          data: [],
          count: 0,
          page: 1,
          per_page: 20,
          total_pages: 0
        },
        success: false,
        error: 'Erro ao carregar centros de custo'
      }
    }
  }

  /**
   * Validar CNPJ via API externa
   */
  static async validateCNPJ(cnpj: string): Promise<ApiResponse<any>> {
    try {
      // TODO: Integrate with external CNPJ validation API
      // For now, return mock validation
      
      const isValid = cnpj.length === 14 && !isNaN(Number(cnpj))
      
      if (!isValid) {
        return {
          data: null,
          success: false,
          error: 'CNPJ inválido'
        }
      }

      // Mock company data
      const companyData = {
        cnpj: cnpj,
        razao_social: 'Empresa Exemplo Ltda',
        nome_fantasia: 'Empresa Exemplo',
        situacao: 'ATIVA',
        endereco: {
          logradouro: 'Rua Exemplo, 123',
          bairro: 'Centro',
          cidade: 'São Paulo',
          uf: 'SP',
          cep: '01234-567'
        }
      }

      return {
        data: companyData,
        success: true,
        message: 'CNPJ validado com sucesso'
      }
    } catch (error) {
      return {
        data: null,
        success: false,
        error: 'Erro ao validar CNPJ'
      }
    }
  }

  /**
   * Operação em lote
   */
  static async bulkOperation(operacao: OperacaoLote): Promise<ApiResponse<ResultadoOperacaoLote>> {
    try {
      const startTime = Date.now()
      let sucessos = 0
      const erros: { entidade_id: string; motivo: string }[] = []

      for (const entityId of operacao.entidade_ids) {
        try {
          switch (operacao.tipo) {
            case 'ativar':
              await supabase
                .from(this.getTableName(operacao.entidade_tipo))
                .update({ status: 'ativo' })
                .eq('id', entityId)
              break
            case 'desativar':
              await supabase
                .from(this.getTableName(operacao.entidade_tipo))
                .update({ status: 'inativo' })
                .eq('id', entityId)
              break
            // Add more operations as needed
          }
          sucessos++
        } catch (error) {
          erros.push({
            entidade_id: entityId,
            motivo: error instanceof Error ? error.message : 'Erro desconhecido'
          })
        }
      }

      const resultado: ResultadoOperacaoLote = {
        total_solicitadas: operacao.entidade_ids.length,
        total_processadas: operacao.entidade_ids.length,
        sucessos,
        erros,
        tempo_execucao_ms: Date.now() - startTime
      }

      return {
        data: resultado,
        success: true,
        message: `Operação concluída: ${sucessos} sucessos, ${erros.length} erros`
      }
    } catch (error) {
      return {
        data: {
          total_solicitadas: 0,
          total_processadas: 0,
          sucessos: 0,
          erros: [],
          tempo_execucao_ms: 0
        },
        success: false,
        error: 'Erro ao executar operação em lote'
      }
    }
  }

  /**
   * Importar dados via CSV
   */
  static async importFromCSV(file: File, tipo: string, opcoes: any): Promise<ApiResponse<ProcessoImportacao>> {
    try {
      // TODO: Implement CSV import logic
      // This would typically involve:
      // 1. Parse CSV file
      // 2. Validate data
      // 3. Process records
      // 4. Return import results

      const processo: ProcessoImportacao = {
        id: `import_${Date.now()}`,
        tipo: tipo as any,
        arquivo_original: file.name,
        usuario_responsavel: 'current_user',
        status: 'preparando',
        estatisticas: {
          total_linhas: 0,
          linhas_processadas: 0,
          sucessos: 0,
          erros: 0,
          avisos: 0
        },
        erros_detalhados: [],
        opcoes_importacao: opcoes,
        data_inicio: new Date().toISOString(),
        data_criacao: new Date().toISOString(),
        data_atualizacao: new Date().toISOString(),
        criado_por: 'current_user',
        atualizado_por: 'current_user',
        ativo: true
      }

      return {
        data: processo,
        success: true,
        message: 'Importação iniciada com sucesso'
      }
    } catch (error) {
      return {
        data: {} as ProcessoImportacao,
        success: false,
        error: 'Erro ao iniciar importação'
      }
    }
  }

  // Métodos auxiliares
  private static getTableName(entityType: string): string {
    const tableMap: Record<string, string> = {
      'usuarios': 'usuarios',
      'fornecedores': 'fornecedores',
      'centros_custo': 'centros_custo',
      'produtos': 'produtos_servicos',
      'categorias': 'categorias_item'
    }
    return tableMap[entityType] || entityType
  }
}