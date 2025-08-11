/**
 * Serviço MySQL para gerenciamento de cadastros administrativos
 * Substitui RegistryService (Supabase) por MySQLRegistryService (Prisma)
 */

import { PrismaClient } from '@/lib/database/generated'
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
import { DataTypeConverter } from '@/lib/database/data-type-converter'

// Singleton Prisma instance
let prisma: PrismaClient | null = null

function getPrismaClient(): PrismaClient {
  if (!prisma) {
    prisma = new PrismaClient({
      log: ['error', 'warn'],
      errorFormat: 'pretty'
    })
  }
  return prisma
}

export class MySQLRegistryService {
  
  /**
   * Buscar dados do dashboard administrativo
   */
  static async getAdminDashboard(): Promise<ApiResponse<DashboardAdmin>> {
    try {
      const prisma = getPrismaClient()

      // Executar queries em paralelo para performance
      const [
        totalUsuarios,
        usuariosAtivos,
        usuariosBloqueados,
        totalFornecedores,
        fornecedoresHomologados,
        fornecedoresPendentes,
        totalCentrosCusto,
        centrosComOrcamento,
        centrosAcimaOrcamento,
        atividadesRecentes
      ] = await Promise.all([
        // Estatísticas de usuários
        prisma.usuario.count(),
        prisma.usuario.count({ where: { ativo: true } }),
        prisma.usuario.count({ where: { ativo: false } }),
        
        // Estatísticas de fornecedores
        prisma.fornecedor.count(),
        prisma.fornecedor.count({ where: { status: 'ativo' } }),
        prisma.fornecedor.count({ where: { status: 'inativo' } }),
        
        // Estatísticas de centros de custo
        prisma.centrosCusto.count(),
        prisma.centrosCusto.count({ where: { orcamento_mensal: { gt: 0 } } }),
        prisma.centrosCusto.count({ where: { orcamento_mensal: { gt: 100000 } } }),
        
        // Atividades recentes (últimos logs de auditoria)
        prisma.logAuditoria.findMany({
          take: 5,
          orderBy: { created_at: 'desc' },
          include: {
            usuario: {
              select: { nome_completo: true }
            }
          }
        })
      ])

      // Calcular usuários novos do mês
      const inicioMes = new Date()
      inicioMes.setDate(1)
      inicioMes.setHours(0, 0, 0, 0)

      const usuariosNovosMes = await prisma.usuario.count({
        where: {
          created_at: { gte: inicioMes }
        }
      })

      // Calcular fornecedores novos do mês
      const fornecedoresNovosMes = await prisma.fornecedor.count({
        where: {
          created_at: { gte: inicioMes }
        }
      })

      // Montar dashboard
      const dashboard: DashboardAdmin = {
        usuarios: {
          total: totalUsuarios,
          ativos: usuariosAtivos,
          bloqueados: usuariosBloqueados,
          novos_mes: usuariosNovosMes,
          ultimo_login_media_dias: 3.5 // TODO: Calcular baseado em logs reais
        },
        fornecedores: {
          total: totalFornecedores,
          homologados: fornecedoresHomologados,
          pendente_homologacao: fornecedoresPendentes,
          novos_mes: fornecedoresNovosMes,
          avaliacao_media: 4.2 // TODO: Calcular baseado em avaliações reais
        },
        centros_custo: {
          total: totalCentrosCusto,
          com_orcamento_definido: centrosComOrcamento,
          acima_orcamento: centrosAcimaOrcamento,
          utilizacao_media: 78.5 // TODO: Calcular utilização real do orçamento
        },
        sistema: {
          usuarios_online: usuariosAtivos, // Aproximação
          transacoes_hoje: atividadesRecentes.length * 30, // Aproximação
          erros_ultimas_24h: 2, // TODO: Contar erros reais
          uptime_percentual: 99.8
        },
        atividades_recentes: atividadesRecentes.map(log => ({
          timestamp: log.created_at.toISOString(),
          usuario: log.usuario?.nome_completo || 'Sistema',
          acao: log.acao,
          modulo: log.tabela_afetada || 'Sistema',
          detalhes: log.descricao || 'Ação realizada'
        }))
      }

      return {
        data: dashboard,
        success: true,
        message: 'Dashboard administrativo carregado com sucesso'
      }
    } catch (error) {
      console.error('Erro ao carregar dashboard administrativo:', error)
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
      const prisma = getPrismaClient()
      
      // Construir filtros WHERE
      const where: any = {}
      
      if (params.filtros) {
        const { filtros } = params

        // Filtrar por status/papel
        if (filtros.status && filtros.status.length > 0) {
          where.papel = { in: filtros.status }
        }

        // Busca por palavras-chave
        if (filtros.palavras_chave) {
          where.OR = [
            { nome_completo: { contains: filtros.palavras_chave } },
            { email: { contains: filtros.palavras_chave } },
            { departamento: { contains: filtros.palavras_chave } }
          ]
        }

        // Filtro por datas
        if (filtros.data_inicio && filtros.data_fim) {
          where.created_at = {
            gte: DataTypeConverter.convertTimestamp(filtros.data_inicio),
            lte: DataTypeConverter.convertTimestamp(filtros.data_fim)
          }
        }
      }

      // Incluir/excluir inativos
      if (!params.incluir_inativos) {
        where.ativo = true
      }

      // Paginação
      const page = params.paginacao?.pagina || 1
      const perPage = params.paginacao?.itens_por_pagina || 20
      const skip = (page - 1) * perPage

      // Executar queries
      const [data, count] = await Promise.all([
        prisma.usuario.findMany({
          where,
          include: {
            centro_custo: {
              select: { nome: true }
            }
          },
          orderBy: { nome_completo: 'asc' },
          skip,
          take: perPage
        }),
        prisma.usuario.count({ where })
      ])

      // Mapear para formato esperado
      const usuarios: UsuarioAdmin[] = data.map(usuario => ({
        id: usuario.id,
        email: usuario.email,
        nome_completo: usuario.nome_completo,
        telefone: usuario.telefone,
        departamento: usuario.departamento,
        papel: usuario.papel as any,
        centro_custo_id: usuario.centro_custo_id,
        centro_custo: usuario.centro_custo?.nome,
        ativo: usuario.ativo,
        created_at: usuario.created_at.toISOString(),
        updated_at: usuario.updated_at.toISOString(),
        
        // Campos específicos do UsuarioAdmin (mock por enquanto)
        gestor_id: null,
        gestor: null,
        perfis_acesso: [usuario.papel],
        configuracoes: {},
        ultimo_login: null,
        tentativas_login_falhadas: 0,
        conta_bloqueada: !usuario.ativo,
        senha_deve_ser_alterada: false,
        notificacoes_ativas: true,
        timezone: 'America/Sao_Paulo',
        idioma: 'pt-BR',
        criado_por: 'system',
        atualizado_por: 'system',
        data_criacao: usuario.created_at.toISOString(),
        data_atualizacao: usuario.updated_at.toISOString()
      }))

      return {
        data: {
          data: usuarios,
          count,
          page,
          per_page: perPage,
          total_pages: Math.ceil(count / perPage)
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
      const prisma = getPrismaClient()

      // Gerar hash de senha padrão
      const bcrypt = await import('bcryptjs')
      const defaultPassword = usuario.email?.split('@')[0] + '123' || 'temp123'
      const password_hash = await bcrypt.hash(defaultPassword, 12)

      const data = await prisma.usuario.create({
        data: {
          email: usuario.email!,
          nome_completo: usuario.nome_completo!,
          telefone: usuario.telefone,
          departamento: usuario.departamento,
          papel: usuario.papel as any || 'solicitante',
          centro_custo_id: usuario.centro_custo_id!,
          password_hash,
          ativo: true
        },
        include: {
          centro_custo: {
            select: { nome: true }
          }
        }
      })

      // Criar log de auditoria
      await prisma.logAuditoria.create({
        data: {
          usuario_id: data.id,
          acao: 'CREATE',
          tabela_afetada: 'usuarios',
          descricao: `Usuário ${data.nome_completo} criado`,
          dados_anteriores: null,
          dados_novos: { email: data.email, papel: data.papel }
        }
      })

      const usuarioAdmin: UsuarioAdmin = {
        id: data.id,
        email: data.email,
        nome_completo: data.nome_completo,
        telefone: data.telefone,
        departamento: data.departamento,
        papel: data.papel as any,
        centro_custo_id: data.centro_custo_id,
        centro_custo: data.centro_custo?.nome,
        ativo: data.ativo,
        created_at: data.created_at.toISOString(),
        updated_at: data.updated_at.toISOString(),
        
        // Campos padrão
        gestor_id: null,
        gestor: null,
        perfis_acesso: [data.papel],
        configuracoes: {},
        ultimo_login: null,
        tentativas_login_falhadas: 0,
        conta_bloqueada: false,
        senha_deve_ser_alterada: true,
        notificacoes_ativas: true,
        timezone: 'America/Sao_Paulo',
        idioma: 'pt-BR',
        criado_por: 'admin',
        atualizado_por: 'admin',
        data_criacao: data.created_at.toISOString(),
        data_atualizacao: data.updated_at.toISOString()
      }

      return {
        data: usuarioAdmin,
        success: true,
        message: `Usuário criado com sucesso. Senha temporária: ${defaultPassword}`
      }
    } catch (error) {
      console.error('Erro ao criar usuário:', error)
      
      // Tratar erros específicos
      if (error instanceof Error) {
        if (error.message.includes('Unique constraint')) {
          return {
            data: {} as UsuarioAdmin,
            success: false,
            error: 'Email já está em uso'
          }
        }
      }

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
      const prisma = getPrismaClient()

      // Buscar dados anteriores para auditoria
      const dadosAnteriores = await prisma.usuario.findUnique({
        where: { id },
        select: {
          nome_completo: true,
          email: true,
          papel: true,
          ativo: true,
          departamento: true
        }
      })

      const data = await prisma.usuario.update({
        where: { id },
        data: {
          nome_completo: updates.nome_completo,
          telefone: updates.telefone,
          departamento: updates.departamento,
          papel: updates.papel as any,
          centro_custo_id: updates.centro_custo_id,
          ativo: updates.ativo
        },
        include: {
          centro_custo: {
            select: { nome: true }
          }
        }
      })

      // Criar log de auditoria
      await prisma.logAuditoria.create({
        data: {
          usuario_id: id,
          acao: 'UPDATE',
          tabela_afetada: 'usuarios',
          descricao: `Usuário ${data.nome_completo} atualizado`,
          dados_anteriores: dadosAnteriores,
          dados_novos: {
            nome_completo: data.nome_completo,
            papel: data.papel,
            ativo: data.ativo
          }
        }
      })

      const usuarioAdmin: UsuarioAdmin = {
        id: data.id,
        email: data.email,
        nome_completo: data.nome_completo,
        telefone: data.telefone,
        departamento: data.departamento,
        papel: data.papel as any,
        centro_custo_id: data.centro_custo_id,
        centro_custo: data.centro_custo?.nome,
        ativo: data.ativo,
        created_at: data.created_at.toISOString(),
        updated_at: data.updated_at.toISOString(),
        
        // Campos padrão (mantidos do update)
        gestor_id: updates.gestor_id || null,
        gestor: updates.gestor || null,
        perfis_acesso: [data.papel],
        configuracoes: updates.configuracoes || {},
        ultimo_login: updates.ultimo_login || null,
        tentativas_login_falhadas: updates.tentativas_login_falhadas || 0,
        conta_bloqueada: !data.ativo,
        senha_deve_ser_alterada: updates.senha_deve_ser_alterada || false,
        notificacoes_ativas: updates.notificacoes_ativas || true,
        timezone: updates.timezone || 'America/Sao_Paulo',
        idioma: updates.idioma || 'pt-BR',
        criado_por: updates.criado_por || 'admin',
        atualizado_por: 'admin',
        data_criacao: data.created_at.toISOString(),
        data_atualizacao: data.updated_at.toISOString()
      }

      return {
        data: usuarioAdmin,
        success: true,
        message: 'Usuário atualizado com sucesso'
      }
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error)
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
      const prisma = getPrismaClient()
      
      // Construir filtros WHERE
      const where: any = {}
      
      if (params.filtros) {
        const { filtros } = params

        // Filtrar por status
        if (filtros.status && filtros.status.length > 0) {
          where.status = { in: filtros.status }
        }

        // Busca por palavras-chave
        if (filtros.palavras_chave) {
          where.OR = [
            { razao_social: { contains: filtros.palavras_chave } },
            { nome_fantasia: { contains: filtros.palavras_chave } },
            { cnpj: { contains: filtros.palavras_chave } },
            { cpf: { contains: filtros.palavras_chave } }
          ]
        }
      }

      // Paginação
      const page = params.paginacao?.pagina || 1
      const perPage = params.paginacao?.itens_por_pagina || 20
      const skip = (page - 1) * perPage

      // Executar queries
      const [data, count] = await Promise.all([
        prisma.fornecedor.findMany({
          where,
          orderBy: { razao_social: 'asc' },
          skip,
          take: perPage
        }),
        prisma.fornecedor.count({ where })
      ])

      // Mapear para formato esperado
      const fornecedores: FornecedorAdmin[] = data.map(fornecedor => ({
        id: fornecedor.id,
        razao_social: fornecedor.razao_social,
        nome_fantasia: fornecedor.nome_fantasia,
        cnpj_cpf: fornecedor.cnpj || fornecedor.cpf || '',
        cnpj: fornecedor.cnpj,
        cpf: fornecedor.cpf,
        email: fornecedor.email,
        telefone: fornecedor.telefone,
        endereco: DataTypeConverter.convertJSONB(fornecedor.endereco),
        categoria: fornecedor.categoria,
        status: fornecedor.status as any,
        dados_bancarios: DataTypeConverter.convertJSONB(fornecedor.dados_bancarios),
        documentos: DataTypeConverter.convertJSONB(fornecedor.documentos),
        observacoes: fornecedor.observacoes,
        ativo: fornecedor.ativo,
        created_at: fornecedor.created_at.toISOString(),
        updated_at: fornecedor.updated_at.toISOString(),
        
        // Campos específicos (mock)
        homologacao: {
          status: fornecedor.status === 'ativo' ? 'homologado' : 'pendente',
          documentos_pendentes: []
        },
        avaliacao: {
          nota_geral: 4.2,
          nota_qualidade: 4.0,
          nota_prazo: 4.5,
          nota_preco: 4.0,
          nota_atendimento: 4.3,
          total_avaliacoes: 15
        },
        total_pedidos: 25,
        valor_total_comprado: 125000.50,
        media_prazo_entrega: 7.5,
        taxa_problemas: 0.02,
        data_criacao: fornecedor.created_at.toISOString(),
        data_atualizacao: fornecedor.updated_at.toISOString(),
        criado_por: 'admin',
        atualizado_por: 'admin'
      }))

      return {
        data: {
          data: fornecedores,
          count,
          page,
          per_page: perPage,
          total_pages: Math.ceil(count / perPage)
        },
        success: true
      }
    } catch (error) {
      console.error('Erro ao buscar fornecedores:', error)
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
      const prisma = getPrismaClient()

      const data = await prisma.fornecedor.create({
        data: {
          razao_social: fornecedor.razao_social!,
          nome_fantasia: fornecedor.nome_fantasia,
          cnpj: fornecedor.cnpj,
          cpf: fornecedor.cpf,
          email: fornecedor.email!,
          telefone: fornecedor.telefone,
          endereco: DataTypeConverter.convertJSONB(fornecedor.endereco),
          categoria: fornecedor.categoria,
          status: 'ativo',
          dados_bancarios: DataTypeConverter.convertJSONB(fornecedor.dados_bancarios),
          documentos: DataTypeConverter.convertJSONB(fornecedor.documentos),
          observacoes: fornecedor.observacoes,
          ativo: true
        }
      })

      // Criar log de auditoria
      await prisma.logAuditoria.create({
        data: {
          usuario_id: data.id,
          acao: 'CREATE',
          tabela_afetada: 'fornecedores',
          descricao: `Fornecedor ${data.razao_social} criado`,
          dados_anteriores: null,
          dados_novos: { razao_social: data.razao_social, status: data.status }
        }
      })

      const fornecedorAdmin: FornecedorAdmin = {
        id: data.id,
        razao_social: data.razao_social,
        nome_fantasia: data.nome_fantasia,
        cnpj_cpf: data.cnpj || data.cpf || '',
        cnpj: data.cnpj,
        cpf: data.cpf,
        email: data.email,
        telefone: data.telefone,
        endereco: DataTypeConverter.convertJSONB(data.endereco),
        categoria: data.categoria,
        status: data.status as any,
        dados_bancarios: DataTypeConverter.convertJSONB(data.dados_bancarios),
        documentos: DataTypeConverter.convertJSONB(data.documentos),
        observacoes: data.observacoes,
        ativo: data.ativo,
        created_at: data.created_at.toISOString(),
        updated_at: data.updated_at.toISOString(),
        
        // Campos padrão para novo fornecedor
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
        taxa_problemas: 0,
        data_criacao: data.created_at.toISOString(),
        data_atualizacao: data.updated_at.toISOString(),
        criado_por: 'admin',
        atualizado_por: 'admin'
      }

      return {
        data: fornecedorAdmin,
        success: true,
        message: 'Fornecedor criado com sucesso'
      }
    } catch (error) {
      console.error('Erro ao criar fornecedor:', error)
      
      if (error instanceof Error) {
        if (error.message.includes('Unique constraint')) {
          return {
            data: {} as FornecedorAdmin,
            success: false,
            error: 'CNPJ/CPF ou email já está em uso'
          }
        }
      }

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
      const prisma = getPrismaClient()
      
      // Construir filtros WHERE
      const where: any = {}
      
      if (params.filtros?.palavras_chave) {
        where.OR = [
          { nome: { contains: params.filtros.palavras_chave } },
          { codigo: { contains: params.filtros.palavras_chave } },
          { descricao: { contains: params.filtros.palavras_chave } }
        ]
      }

      // Paginação
      const page = params.paginacao?.pagina || 1
      const perPage = params.paginacao?.itens_por_pagina || 20
      const skip = (page - 1) * perPage

      // Executar queries
      const [data, count] = await Promise.all([
        prisma.centrosCusto.findMany({
          where,
          orderBy: { nome: 'asc' },
          skip,
          take: perPage
        }),
        prisma.centrosCusto.count({ where })
      ])

      // Mapear para formato esperado
      const centrosCusto: CentroCustoAdmin[] = data.map(centro => ({
        id: centro.id,
        codigo: centro.codigo,
        nome: centro.nome,
        descricao: centro.descricao,
        orcamento_mensal: centro.orcamento_mensal.toNumber(),
        ativo: centro.ativo,
        created_at: centro.created_at.toISOString(),
        updated_at: centro.updated_at.toISOString(),
        
        // Campos específicos (mock por enquanto)
        responsavel_id: null,
        responsavel: null,
        centro_pai_id: null,
        centro_pai: null,
        orcamento_anual: centro.orcamento_mensal.toNumber() * 12,
        gasto_atual_mes: centro.orcamento_mensal.toNumber() * 0.65,
        gasto_atual_ano: centro.orcamento_mensal.toNumber() * 7.8,
        percentual_utilizado_mes: 65,
        percentual_utilizado_ano: 65,
        total_usuarios: 0, // TODO: Calcular usuários por centro
        total_solicitacoes_mes: 0,
        valor_medio_solicitacao: 0,
        aprovacao_automatica_limite: 5000,
        requer_aprovacao_especial: false,
        observacoes: null,
        configuracoes: {},
        data_criacao: centro.created_at.toISOString(),
        data_atualizacao: centro.updated_at.toISOString(),
        criado_por: 'admin',
        atualizado_por: 'admin'
      }))

      return {
        data: {
          data: centrosCusto,
          count,
          page,
          per_page: perPage,
          total_pages: Math.ceil(count / perPage)
        },
        success: true
      }
    } catch (error) {
      console.error('Erro ao buscar centros de custo:', error)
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
      // TODO: Integrar com API externa de validação de CNPJ
      // Por enquanto, validação básica
      
      const cnpjLimpo = cnpj.replace(/\D/g, '')
      const isValid = cnpjLimpo.length === 14 && !isNaN(Number(cnpjLimpo))
      
      if (!isValid) {
        return {
          data: null,
          success: false,
          error: 'CNPJ inválido'
        }
      }

      // Verificar se CNPJ já existe no banco
      const prisma = getPrismaClient()
      const existingSupplier = await prisma.fornecedor.findFirst({
        where: { cnpj: cnpjLimpo }
      })

      if (existingSupplier) {
        return {
          data: null,
          success: false,
          error: 'CNPJ já cadastrado no sistema'
        }
      }

      // Mock de dados da empresa
      const companyData = {
        cnpj: cnpjLimpo,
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
      console.error('Erro ao validar CNPJ:', error)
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
      const prisma = getPrismaClient()
      const startTime = Date.now()
      let sucessos = 0
      const erros: { entidade_id: string; motivo: string }[] = []

      for (const entityId of operacao.entidade_ids) {
        try {
          const tableName = this.getTableName(operacao.entidade_tipo)
          
          switch (operacao.tipo) {
            case 'ativar':
              if (tableName === 'usuarios') {
                await prisma.usuario.update({
                  where: { id: entityId },
                  data: { ativo: true }
                })
              } else if (tableName === 'fornecedores') {
                await prisma.fornecedor.update({
                  where: { id: entityId },
                  data: { status: 'ativo' }
                })
              }
              break

            case 'desativar':
              if (tableName === 'usuarios') {
                await prisma.usuario.update({
                  where: { id: entityId },
                  data: { ativo: false }
                })
              } else if (tableName === 'fornecedores') {
                await prisma.fornecedor.update({
                  where: { id: entityId },
                  data: { status: 'inativo' }
                })
              }
              break

            // Adicionar mais operações conforme necessário
          }

          // Log de auditoria
          await prisma.logAuditoria.create({
            data: {
              acao: operacao.tipo.toUpperCase(),
              tabela_afetada: tableName,
              descricao: `Operação em lote: ${operacao.tipo} aplicada`,
              dados_anteriores: null,
              dados_novos: { operacao_lote: true, tipo: operacao.tipo }
            }
          })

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
      console.error('Erro na operação em lote:', error)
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
      // TODO: Implementar lógica de importação CSV
      // Isso normalmente envolveria:
      // 1. Parse do arquivo CSV
      // 2. Validação dos dados
      // 3. Processamento dos registros
      // 4. Retorno dos resultados da importação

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

  /**
   * Limpar recursos (disconnect Prisma)
   */
  static async disconnect(): Promise<void> {
    if (prisma) {
      await prisma.$disconnect()
      prisma = null
    }
  }
}