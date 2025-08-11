/**
 * Serviço MySQL para gerenciamento completo de solicitações de compra
 * Substitui queries Supabase por Prisma com fluxo completo de 17 etapas
 */

import { PrismaClient } from '@/lib/database/generated'
import { DataTypeConverter } from '@/lib/database/data-type-converter'
import type {
  Solicitacao,
  ItemSolicitacao,
  SolicitacaoResumo,
  FormularioSolicitacao,
  StatusSolicitacao,
  PrioridadeSolicitacao,
  SolicitacaoDetalhes,
  FiltrosSolicitacao,
  EstatisticasSolicitacao,
  HistoricoSolicitacao,
  SolicitacaoWithItems,
  FluxoEtapas,
  NotificacaoSolicitacao
} from '@/shared/types'
import { ApiResponse, PaginatedResponse } from '@/shared/types'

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

/**
 * Enum dos 17 Status obrigatórios do sistema
 */
export enum StatusEnum {
  FILA_SOLICITACAO = 'fila_solicitacao',
  VALIDACAO = 'validacao', 
  COTACAO = 'cotacao',
  COTACAO_GANHADORA = 'cotacao_ganhadora',
  HOMOLOGACAO_TECNICA = 'homologacao_tecnica',
  HOMOLOGACAO_REPROVADA = 'homologacao_reprovada',
  APROVACAO_SOLICITANTE = 'aprovacao_solicitante',
  APROVACAO_DIRETORIA = 'aprovacao_diretoria',
  PEDIDO_APROVADO = 'pedido_aprovado',
  PEDIDO_REPROVADO = 'pedido_reprovado',
  SEGUNDA_APROVACAO = 'segunda_aprovacao',
  CONTRATO_OC = 'contrato_oc',
  PAGAMENTO = 'pagamento',
  RECEBIMENTO = 'recebimento',
  CONCLUIDO = 'concluido',
  ARQUIVADO_CONCLUIDO = 'arquivado_concluido',
  ARQUIVADO_REPROVADO = 'arquivado_reprovado'
}

export class MySQLSolicitationService {
  
  /**
   * Buscar solicitações com filtros e paginação
   */
  static async getSolicitations(
    params: {
      filtros?: FiltrosSolicitacao
      paginacao?: { pagina: number; itens_por_pagina: number }
      ordenacao?: { campo: string; direcao: 'asc' | 'desc' }
      usuario_id?: string
    }
  ): Promise<ApiResponse<PaginatedResponse<SolicitacaoResumo>>> {
    try {
      const prisma = getPrismaClient()
      
      // Construir filtros WHERE
      const where: any = {}
      
      if (params.filtros) {
        const { filtros } = params
        
        // Filtro por status
        if (filtros.status && filtros.status.length > 0) {
          where.status = { in: filtros.status }
        }
        
        // Filtro por prioridade
        if (filtros.prioridade && filtros.prioridade.length > 0) {
          where.prioridade = { in: filtros.prioridade }
        }
        
        // Filtro por centro de custo
        if (filtros.centro_custo_ids && filtros.centro_custo_ids.length > 0) {
          where.centro_custo_id = { in: filtros.centro_custo_ids }
        }
        
        // Filtro por fornecedor
        if (filtros.fornecedor_ids && filtros.fornecedor_ids.length > 0) {
          where.fornecedor_id = { in: filtros.fornecedor_ids }
        }
        
        // Filtro por valor
        if (filtros.valor_minimo || filtros.valor_maximo) {
          where.valor_estimado = {}
          if (filtros.valor_minimo) where.valor_estimado.gte = filtros.valor_minimo
          if (filtros.valor_maximo) where.valor_estimado.lte = filtros.valor_maximo
        }
        
        // Filtro por datas
        if (filtros.data_inicio && filtros.data_fim) {
          where.created_at = {
            gte: DataTypeConverter.convertTimestamp(filtros.data_inicio),
            lte: DataTypeConverter.convertTimestamp(filtros.data_fim)
          }
        }
        
        // Busca por palavras-chave
        if (filtros.palavras_chave) {
          where.OR = [
            { titulo: { contains: filtros.palavras_chave } },
            { descricao: { contains: filtros.palavras_chave } },
            { numero_solicitacao: { contains: filtros.palavras_chave } }
          ]
        }
      }
      
      // Filtrar por usuário se especificado
      if (params.usuario_id) {
        where.solicitante_id = params.usuario_id
      }
      
      // Paginação
      const page = params.paginacao?.pagina || 1
      const perPage = params.paginacao?.itens_por_pagina || 20
      const skip = (page - 1) * perPage
      
      // Ordenação
      const orderBy: any = {}
      if (params.ordenacao) {
        orderBy[params.ordenacao.campo] = params.ordenacao.direcao
      } else {
        orderBy.created_at = 'desc'
      }
      
      // Executar queries em paralelo
      const [data, count] = await Promise.all([
        prisma.solicitacao.findMany({
          where,
          include: {
            solicitante: { select: { nome_completo: true } },
            centro_custo: { select: { nome: true } },
            aprovador: { select: { nome_completo: true } },
            fornecedor: { select: { razao_social: true } },
            _count: { select: { itens_solicitacao: true } }
          },
          orderBy,
          skip,
          take: perPage
        }),
        prisma.solicitacao.count({ where })
      ])
      
      // Mapear para formato esperado
      const solicitacoes: SolicitacaoResumo[] = data.map(sol => ({
        id: sol.id,
        numero_solicitacao: sol.numero_solicitacao,
        titulo: sol.titulo,
        status: sol.status as StatusSolicitacao,
        prioridade: sol.prioridade as PrioridadeSolicitacao,
        valor_estimado: sol.valor_estimado.toNumber(),
        valor_aprovado: sol.valor_aprovado?.toNumber(),
        data_criacao: sol.created_at.toISOString(),
        data_necessidade: sol.data_necessidade?.toISOString(),
        data_atualizacao: sol.updated_at.toISOString(),
        solicitante_nome: sol.solicitante.nome_completo,
        centro_custo_nome: sol.centro_custo.nome,
        aprovador_nome: sol.aprovador?.nome_completo,
        fornecedor_nome: sol.fornecedor?.razao_social,
        total_itens: sol._count.itens_solicitacao,
        dias_em_aberto: Math.floor(
          (Date.now() - sol.created_at.getTime()) / (1000 * 60 * 60 * 24)
        ),
        possui_anexos: false, // TODO: Implementar verificação de anexos
        pode_editar: this.canEdit(sol.status, sol.solicitante_id),
        pode_cancelar: this.canCancel(sol.status),
        progresso_status: this.calculateProgress(sol.status)
      }))
      
      return {
        data: {
          data: solicitacoes,
          count,
          page,
          per_page: perPage,
          total_pages: Math.ceil(count / perPage)
        },
        success: true
      }
    } catch (error) {
      console.error('Erro ao buscar solicitações:', error)
      return {
        data: {
          data: [],
          count: 0,
          page: 1,
          per_page: 20,
          total_pages: 0
        },
        success: false,
        error: 'Erro ao carregar solicitações'
      }
    }
  }
  
  /**
   * Buscar detalhes completos de uma solicitação
   */
  static async getSolicitationDetails(id: string): Promise<ApiResponse<SolicitacaoDetalhes>> {
    try {
      const prisma = getPrismaClient()
      
      const data = await prisma.solicitacao.findUnique({
        where: { id },
        include: {
          solicitante: {
            select: {
              nome_completo: true,
              email: true,
              telefone: true,
              departamento: true
            }
          },
          centro_custo: {
            select: {
              nome: true,
              codigo: true,
              orcamento_mensal: true
            }
          },
          aprovador: {
            select: {
              nome_completo: true,
              email: true
            }
          },
          fornecedor: {
            select: {
              razao_social: true,
              email: true,
              telefone: true
            }
          },
          itens_solicitacao: {
            include: {
              produto_servico: {
                select: {
                  nome: true,
                  categoria: true,
                  unidade_medida: true
                }
              }
            },
            orderBy: { created_at: 'asc' }
          }
        }
      })
      
      if (!data) {
        return {
          data: {} as SolicitacaoDetalhes,
          success: false,
          error: 'Solicitação não encontrada'
        }
      }
      
      // Buscar histórico de status
      const historico = await this.getStatusHistory(id)
      
      const solicitacao: SolicitacaoDetalhes = {
        id: data.id,
        numero_solicitacao: data.numero_solicitacao,
        titulo: data.titulo,
        descricao: data.descricao,
        status: data.status as StatusSolicitacao,
        prioridade: data.prioridade as PrioridadeSolicitacao,
        valor_estimado: data.valor_estimado.toNumber(),
        valor_aprovado: data.valor_aprovado?.toNumber(),
        data_criacao: data.created_at.toISOString(),
        data_necessidade: data.data_necessidade?.toISOString(),
        data_atualizacao: data.updated_at.toISOString(),
        justificativa: data.justificativa,
        observacoes: data.observacoes,
        
        // Dados relacionados
        solicitante: {
          id: data.solicitante_id,
          nome: data.solicitante.nome_completo,
          email: data.solicitante.email,
          telefone: data.solicitante.telefone,
          departamento: data.solicitante.departamento
        },
        centro_custo: {
          id: data.centro_custo_id,
          nome: data.centro_custo.nome,
          codigo: data.centro_custo.codigo,
          orcamento_mensal: data.centro_custo.orcamento_mensal.toNumber()
        },
        aprovador: data.aprovador ? {
          id: data.aprovador_id!,
          nome: data.aprovador.nome_completo,
          email: data.aprovador.email
        } : null,
        fornecedor: data.fornecedor ? {
          id: data.fornecedor_id!,
          nome: data.fornecedor.razao_social,
          email: data.fornecedor.email,
          telefone: data.fornecedor.telefone
        } : null,
        
        // Itens
        itens: data.itens_solicitacao.map(item => ({
          id: item.id,
          produto_servico_id: item.produto_servico_id,
          produto_nome: item.produto_servico?.nome || item.descricao_item,
          categoria: item.produto_servico?.categoria,
          descricao: item.descricao_item,
          especificacoes: DataTypeConverter.convertJSONB(item.especificacoes),
          quantidade: item.quantidade,
          unidade_medida: item.produto_servico?.unidade_medida || item.unidade_medida,
          valor_unitario_estimado: item.valor_unitario_estimado.toNumber(),
          valor_total_estimado: item.valor_total_estimado.toNumber(),
          valor_unitario_aprovado: item.valor_unitario_aprovado?.toNumber(),
          valor_total_aprovado: item.valor_total_aprovado?.toNumber(),
          observacoes: item.observacoes,
          data_necessidade: item.data_necessidade?.toISOString()
        })),
        
        // Histórico e fluxo
        historico_status: historico.data || [],
        fluxo_etapas: this.generateFlowSteps(data.status),
        
        // Metadados
        total_itens: data.itens_solicitacao.length,
        dias_em_aberto: Math.floor(
          (Date.now() - data.created_at.getTime()) / (1000 * 60 * 60 * 24)
        ),
        possui_anexos: false, // TODO: Implementar verificação
        pode_editar: this.canEdit(data.status, data.solicitante_id),
        pode_cancelar: this.canCancel(data.status),
        progresso_status: this.calculateProgress(data.status),
        proxima_etapa: this.getNextStep(data.status),
        etapas_pendentes: this.getPendingSteps(data.status)
      }
      
      return {
        data: solicitacao,
        success: true
      }
    } catch (error) {
      console.error('Erro ao buscar detalhes da solicitação:', error)
      return {
        data: {} as SolicitacaoDetalhes,
        success: false,
        error: 'Erro ao carregar detalhes da solicitação'
      }
    }
  }
  
  /**
   * Criar nova solicitação
   */
  static async createSolicitation(
    form: FormularioSolicitacao,
    solicitante_id: string
  ): Promise<ApiResponse<Solicitacao>> {
    try {
      const prisma = getPrismaClient()
      
      // Gerar número da solicitação
      const numeroSolicitacao = await this.generateSolicitationNumber()
      
      // Calcular valor total
      const valorTotal = form.itens.reduce(
        (sum, item) => sum + (item.quantidade * item.valor_unitario_estimado), 
        0
      )
      
      // Usar transação para garantir consistência
      const result = await prisma.$transaction(async (tx) => {
        // Criar solicitação
        const solicitacao = await tx.solicitacao.create({
          data: {
            numero_solicitacao: numeroSolicitacao,
            titulo: form.titulo,
            descricao: form.descricao,
            status: StatusEnum.FILA_SOLICITACAO,
            prioridade: form.prioridade as any,
            valor_estimado: valorTotal,
            data_necessidade: form.data_necessidade ? 
              DataTypeConverter.convertTimestamp(form.data_necessidade) : null,
            justificativa: form.justificativa,
            observacoes: form.observacoes,
            solicitante_id,
            centro_custo_id: form.centro_custo_id,
            fornecedor_id: form.fornecedor_id || null
          },
          include: {
            solicitante: { select: { nome_completo: true } },
            centro_custo: { select: { nome: true } }
          }
        })
        
        // Criar itens da solicitação
        const itensCriados = await Promise.all(
          form.itens.map(item => 
            tx.itensSolicitacao.create({
              data: {
                solicitacao_id: solicitacao.id,
                produto_servico_id: item.produto_servico_id,
                descricao_item: item.descricao,
                especificacoes: DataTypeConverter.convertJSONB(item.especificacoes),
                quantidade: item.quantidade,
                unidade_medida: item.unidade_medida,
                valor_unitario_estimado: item.valor_unitario_estimado,
                valor_total_estimado: item.quantidade * item.valor_unitario_estimado,
                data_necessidade: item.data_necessidade ? 
                  DataTypeConverter.convertTimestamp(item.data_necessidade) : null,
                observacoes: item.observacoes
              }
            })
          )
        )
        
        // Criar log de auditoria
        await tx.logAuditoria.create({
          data: {
            usuario_id: solicitante_id,
            acao: 'CREATE',
            tabela_afetada: 'solicitacoes',
            descricao: `Solicitação ${numeroSolicitacao} criada`,
            dados_anteriores: null,
            dados_novos: {
              titulo: form.titulo,
              valor_estimado: valorTotal,
              total_itens: form.itens.length
            }
          }
        })
        
        // TODO: Enviar notificação para aprovadores
        
        return { solicitacao, itens: itensCriados }
      })
      
      const solicitacaoCompleta: Solicitacao = {
        id: result.solicitacao.id,
        numero_solicitacao: result.solicitacao.numero_solicitacao,
        titulo: result.solicitacao.titulo,
        descricao: result.solicitacao.descricao,
        status: result.solicitacao.status as StatusSolicitacao,
        prioridade: result.solicitacao.prioridade as PrioridadeSolicitacao,
        valor_estimado: result.solicitacao.valor_estimado.toNumber(),
        valor_aprovado: result.solicitacao.valor_aprovado?.toNumber(),
        data_criacao: result.solicitacao.created_at.toISOString(),
        data_necessidade: result.solicitacao.data_necessidade?.toISOString(),
        data_atualizacao: result.solicitacao.updated_at.toISOString(),
        justificativa: result.solicitacao.justificativa,
        observacoes: result.solicitacao.observacoes,
        solicitante_id: result.solicitacao.solicitante_id,
        centro_custo_id: result.solicitacao.centro_custo_id,
        aprovador_id: result.solicitacao.aprovador_id,
        fornecedor_id: result.solicitacao.fornecedor_id
      }
      
      return {
        data: solicitacaoCompleta,
        success: true,
        message: `Solicitação ${numeroSolicitacao} criada com sucesso`
      }
    } catch (error) {
      console.error('Erro ao criar solicitação:', error)
      return {
        data: {} as Solicitacao,
        success: false,
        error: 'Erro ao criar solicitação'
      }
    }
  }
  
  /**
   * Atualizar status da solicitação
   */
  static async updateStatus(
    id: string,
    novoStatus: StatusSolicitacao,
    dados: {
      comentario?: string
      aprovador_id?: string
      valor_aprovado?: number
      motivo_reprovacao?: string
      usuario_acao_id: string
    }
  ): Promise<ApiResponse<Solicitacao>> {
    try {
      const prisma = getPrismaClient()
      
      // Validar transição de status
      const statusAtual = await prisma.solicitacao.findUnique({
        where: { id },
        select: { status: true }
      })
      
      if (!statusAtual) {
        return {
          data: {} as Solicitacao,
          success: false,
          error: 'Solicitação não encontrada'
        }
      }
      
      if (!this.isValidStatusTransition(statusAtual.status, novoStatus)) {
        return {
          data: {} as Solicitacao,
          success: false,
          error: 'Transição de status inválida'
        }
      }
      
      // Usar transação para atualização
      const result = await prisma.$transaction(async (tx) => {
        // Atualizar solicitação
        const updateData: any = {
          status: novoStatus,
          updated_at: new Date()
        }
        
        if (dados.aprovador_id) updateData.aprovador_id = dados.aprovador_id
        if (dados.valor_aprovado) updateData.valor_aprovado = dados.valor_aprovado
        
        const solicitacaoAtualizada = await tx.solicitacao.update({
          where: { id },
          data: updateData,
          include: {
            solicitante: { select: { nome_completo: true } },
            centro_custo: { select: { nome: true } }
          }
        })
        
        // Criar histórico de status
        await tx.historicoStatus.create({
          data: {
            solicitacao_id: id,
            status_anterior: statusAtual.status,
            status_novo: novoStatus,
            comentario: dados.comentario,
            motivo_reprovacao: dados.motivo_reprovacao,
            usuario_id: dados.usuario_acao_id,
            data_mudanca: new Date()
          }
        })
        
        // Log de auditoria
        await tx.logAuditoria.create({
          data: {
            usuario_id: dados.usuario_acao_id,
            acao: 'UPDATE',
            tabela_afetada: 'solicitacoes',
            descricao: `Status alterado de ${statusAtual.status} para ${novoStatus}`,
            dados_anteriores: { status: statusAtual.status },
            dados_novos: { 
              status: novoStatus,
              comentario: dados.comentario,
              aprovador_id: dados.aprovador_id
            }
          }
        })
        
        return solicitacaoAtualizada
      })
      
      // TODO: Enviar notificações baseadas no novo status
      
      const solicitacao: Solicitacao = {
        id: result.id,
        numero_solicitacao: result.numero_solicitacao,
        titulo: result.titulo,
        descricao: result.descricao,
        status: result.status as StatusSolicitacao,
        prioridade: result.prioridade as PrioridadeSolicitacao,
        valor_estimado: result.valor_estimado.toNumber(),
        valor_aprovado: result.valor_aprovado?.toNumber(),
        data_criacao: result.created_at.toISOString(),
        data_necessidade: result.data_necessidade?.toISOString(),
        data_atualizacao: result.updated_at.toISOString(),
        justificativa: result.justificativa,
        observacoes: result.observacoes,
        solicitante_id: result.solicitante_id,
        centro_custo_id: result.centro_custo_id,
        aprovador_id: result.aprovador_id,
        fornecedor_id: result.fornecedor_id
      }
      
      return {
        data: solicitacao,
        success: true,
        message: `Status atualizado para ${novoStatus}`
      }
    } catch (error) {
      console.error('Erro ao atualizar status:', error)
      return {
        data: {} as Solicitacao,
        success: false,
        error: 'Erro ao atualizar status da solicitação'
      }
    }
  }
  
  /**
   * Buscar estatísticas gerais de solicitações
   */
  static async getStatistics(
    filtros?: {
      data_inicio?: string
      data_fim?: string
      centro_custo_ids?: string[]
      usuario_id?: string
    }
  ): Promise<ApiResponse<EstatisticasSolicitacao>> {
    try {
      const prisma = getPrismaClient()
      
      // Construir filtros de data
      const where: any = {}
      if (filtros?.data_inicio && filtros?.data_fim) {
        where.created_at = {
          gte: DataTypeConverter.convertTimestamp(filtros.data_inicio),
          lte: DataTypeConverter.convertTimestamp(filtros.data_fim)
        }
      }
      
      if (filtros?.centro_custo_ids?.length) {
        where.centro_custo_id = { in: filtros.centro_custo_ids }
      }
      
      if (filtros?.usuario_id) {
        where.solicitante_id = filtros.usuario_id
      }
      
      // Executar queries em paralelo
      const [
        totalSolicitacoes,
        totalValor,
        statusDistribution,
        prioridadeDistribution,
        tempoMedioAprovacao
      ] = await Promise.all([
        // Total de solicitações
        prisma.solicitacao.count({ where }),
        
        // Valor total
        prisma.solicitacao.aggregate({
          where,
          _sum: { valor_estimado: true }
        }),
        
        // Distribuição por status
        prisma.solicitacao.groupBy({
          by: ['status'],
          where,
          _count: { id: true }
        }),
        
        // Distribuição por prioridade
        prisma.solicitacao.groupBy({
          by: ['prioridade'],
          where,
          _count: { id: true }
        }),
        
        // Tempo médio (mock por enquanto - implementar cálculo real)
        42
      ])
      
      const stats: EstatisticasSolicitacao = {
        total_solicitacoes: totalSolicitacoes,
        valor_total_solicitado: totalValor._sum.valor_estimado?.toNumber() || 0,
        tempo_medio_aprovacao_horas: tempoMedioAprovacao,
        
        por_status: statusDistribution.map(item => ({
          status: item.status as StatusSolicitacao,
          quantidade: item._count.id,
          percentual: totalSolicitacoes > 0 ? (item._count.id / totalSolicitacoes) * 100 : 0
        })),
        
        por_prioridade: prioridadeDistribution.map(item => ({
          prioridade: item.prioridade as PrioridadeSolicitacao,
          quantidade: item._count.id,
          percentual: totalSolicitacoes > 0 ? (item._count.id / totalSolicitacoes) * 100 : 0
        })),
        
        taxa_aprovacao: this.calculateApprovalRate(statusDistribution),
        valor_medio_solicitacao: totalSolicitacoes > 0 ? 
          (totalValor._sum.valor_estimado?.toNumber() || 0) / totalSolicitacoes : 0
      }
      
      return {
        data: stats,
        success: true
      }
    } catch (error) {
      console.error('Erro ao buscar estatísticas:', error)
      return {
        data: {} as EstatisticasSolicitacao,
        success: false,
        error: 'Erro ao carregar estatísticas'
      }
    }
  }
  
  /**
   * Buscar histórico de status de uma solicitação
   */
  private static async getStatusHistory(solicitacaoId: string): Promise<ApiResponse<HistoricoSolicitacao[]>> {
    try {
      const prisma = getPrismaClient()
      
      const historico = await prisma.historicoStatus.findMany({
        where: { solicitacao_id: solicitacaoId },
        include: {
          usuario: { select: { nome_completo: true } }
        },
        orderBy: { data_mudanca: 'desc' }
      })
      
      const dados: HistoricoSolicitacao[] = historico.map(item => ({
        id: item.id,
        status_anterior: item.status_anterior as StatusSolicitacao,
        status_novo: item.status_novo as StatusSolicitacao,
        data_mudanca: item.data_mudanca.toISOString(),
        usuario_nome: item.usuario?.nome_completo || 'Sistema',
        comentario: item.comentario,
        motivo_reprovacao: item.motivo_reprovacao
      }))
      
      return {
        data: dados,
        success: true
      }
    } catch (error) {
      return {
        data: [],
        success: false,
        error: 'Erro ao buscar histórico'
      }
    }
  }
  
  // Métodos auxiliares privados
  
  private static async generateSolicitationNumber(): Promise<string> {
    const year = new Date().getFullYear()
    const month = String(new Date().getMonth() + 1).padStart(2, '0')
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
    return `SOL${year}${month}${random}`
  }
  
  private static canEdit(status: string, solicitanteId: string): boolean {
    const editableStatus = [StatusEnum.FILA_SOLICITACAO, StatusEnum.VALIDACAO]
    return editableStatus.includes(status as StatusEnum)
  }
  
  private static canCancel(status: string): boolean {
    const cancellableStatus = [
      StatusEnum.FILA_SOLICITACAO, 
      StatusEnum.VALIDACAO, 
      StatusEnum.COTACAO
    ]
    return cancellableStatus.includes(status as StatusEnum)
  }
  
  private static calculateProgress(status: string): number {
    const progressMap: Record<string, number> = {
      [StatusEnum.FILA_SOLICITACAO]: 5,
      [StatusEnum.VALIDACAO]: 10,
      [StatusEnum.COTACAO]: 20,
      [StatusEnum.COTACAO_GANHADORA]: 30,
      [StatusEnum.HOMOLOGACAO_TECNICA]: 40,
      [StatusEnum.HOMOLOGACAO_REPROVADA]: 25,
      [StatusEnum.APROVACAO_SOLICITANTE]: 50,
      [StatusEnum.APROVACAO_DIRETORIA]: 60,
      [StatusEnum.PEDIDO_APROVADO]: 70,
      [StatusEnum.PEDIDO_REPROVADO]: 0,
      [StatusEnum.SEGUNDA_APROVACAO]: 65,
      [StatusEnum.CONTRATO_OC]: 80,
      [StatusEnum.PAGAMENTO]: 90,
      [StatusEnum.RECEBIMENTO]: 95,
      [StatusEnum.CONCLUIDO]: 100,
      [StatusEnum.ARQUIVADO_CONCLUIDO]: 100,
      [StatusEnum.ARQUIVADO_REPROVADO]: 0
    }
    return progressMap[status] || 0
  }
  
  private static isValidStatusTransition(currentStatus: string, newStatus: string): boolean {
    // TODO: Implementar matriz de transições válidas entre os 17 status
    // Por enquanto, permitir todas as transições
    return true
  }
  
  private static generateFlowSteps(currentStatus: string): FluxoEtapas {
    // TODO: Implementar geração do fluxo completo das 17 etapas
    return {
      etapas: [],
      etapa_atual: currentStatus,
      porcentagem_conclusao: this.calculateProgress(currentStatus)
    }
  }
  
  private static getNextStep(currentStatus: string): string | null {
    // TODO: Implementar lógica de próximo passo baseado no status atual
    return null
  }
  
  private static getPendingSteps(currentStatus: string): string[] {
    // TODO: Implementar lista de etapas pendentes
    return []
  }
  
  private static calculateApprovalRate(statusDistribution: any[]): number {
    const approvedStatuses = [
      StatusEnum.PEDIDO_APROVADO,
      StatusEnum.CONTRATO_OC,
      StatusEnum.PAGAMENTO,
      StatusEnum.RECEBIMENTO,
      StatusEnum.CONCLUIDO,
      StatusEnum.ARQUIVADO_CONCLUIDO
    ]
    
    const totalApproved = statusDistribution
      .filter(item => approvedStatuses.includes(item.status))
      .reduce((sum, item) => sum + item._count.id, 0)
      
    const total = statusDistribution.reduce((sum, item) => sum + item._count.id, 0)
    
    return total > 0 ? (totalApproved / total) * 100 : 0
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