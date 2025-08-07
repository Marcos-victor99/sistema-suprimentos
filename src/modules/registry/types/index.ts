/**
 * Tipos específicos do Módulo de Cadastros Administrativos
 */

import { BaseEntity, Role, Permission } from '@/shared/types'

// Status de cadastros
export type StatusCadastro = 'ativo' | 'inativo' | 'suspenso' | 'bloqueado'

// Tipos de pessoa
export type TipoPessoa = 'fisica' | 'juridica'

// Status de homologação
export type StatusHomologacao = 'pendente' | 'em_analise' | 'aprovado' | 'rejeitado' | 'suspenso'

// Usuário expandido para administração
export interface UsuarioAdmin extends BaseEntity {
  email: string
  nome_completo: string
  cpf?: string
  telefone?: string
  celular?: string
  data_nascimento?: string
  
  // Dados organizacionais
  departamento?: string
  cargo?: string
  centro_custo_id?: string
  gestor_id?: string
  
  // Acesso e segurança
  papel: Role
  permissoes_customizadas: Permission[]
  status: StatusCadastro
  ultimo_login?: string
  tentativas_login_falhadas: number
  conta_bloqueada: boolean
  senha_deve_ser_alterada: boolean
  data_expiracao_senha?: string
  
  // Configurações
  configuracoes_notificacao: {
    email_novas_solicitacoes: boolean
    email_aprovacoes: boolean
    email_pedidos: boolean
    email_relatorios: boolean
    push_notifications: boolean
  }
  
  // Limites e aprovações
  limite_aprovacao_valor?: number
  pode_aprovar_proprio_departamento: boolean
  pode_delegar_aprovacao: boolean
  substitutos_aprovacao: string[]
  
  // Metadados
  criado_por: string
  data_ultimo_acesso?: string
  ip_ultimo_acesso?: string
  foto_perfil_url?: string
}

// Fornecedor expandido
export interface FornecedorAdmin extends BaseEntity {
  // Dados básicos
  razao_social: string
  nome_fantasia?: string
  cnpj_cpf: string
  inscricao_estadual?: string
  inscricao_municipal?: string
  tipo_pessoa: TipoPessoa
  
  // Status e homologação
  status: StatusCadastro
  homologacao: {
    status: StatusHomologacao
    data_homologacao?: string
    homologado_por?: string
    valida_ate?: string
    observacoes?: string
    documentos_pendentes: string[]
  }
  
  // Contatos
  contatos: {
    principal: {
      nome: string
      cargo?: string
      email: string
      telefone: string
      celular?: string
      whatsapp?: string
    }
    comercial?: {
      nome: string
      email: string
      telefone: string
    }
    financeiro?: {
      nome: string
      email: string
      telefone: string
    }
    tecnico?: {
      nome: string
      email: string
      telefone: string
    }
  }
  
  // Endereços
  endereco_principal: EnderecoCompleto
  endereco_cobranca?: EnderecoCompleto
  endereco_entrega?: EnderecoCompleto[]
  
  // Dados bancários
  dados_bancarios: {
    banco: string
    agencia: string
    conta: string
    tipo_conta: 'corrente' | 'poupanca'
    pix?: string
    titular: string
    cpf_cnpj_titular: string
  }[]
  
  // Classificações
  categorias: string[]
  produtos_servicos: string[]
  segmento_mercado?: string
  porte_empresa: 'microempresa' | 'pequena' | 'media' | 'grande'
  
  // Avaliações
  avaliacao: {
    nota_geral: number
    nota_qualidade: number
    nota_prazo: number
    nota_preco: number
    nota_atendimento: number
    total_avaliacoes: number
    comentarios?: string
  }
  
  // Configurações comerciais
  prazo_pagamento_padrao: number
  desconto_antecipacao?: number
  valor_minimo_pedido?: number
  taxa_entrega?: number
  observacoes_comerciais?: string
  
  // Documentação
  documentos: {
    tipo: 'contrato_social' | 'certidao_negativa' | 'alvara' | 'outros'
    nome: string
    arquivo_path: string
    data_upload: string
    valido_ate?: string
    validado: boolean
  }[]
  
  // Histórico
  primeiro_pedido?: string
  ultimo_pedido?: string
  total_pedidos: number
  valor_total_comprado: number
  media_prazo_entrega: number
  taxa_problemas: number
}

// Centro de custo expandido
export interface CentroCustoAdmin extends BaseEntity {
  codigo: string
  nome: string
  descricao?: string
  tipo: 'departamento' | 'projeto' | 'produto' | 'centro_lucro'
  
  // Hierarquia
  centro_pai_id?: string
  nivel_hierarquia: number
  caminho_completo: string
  
  // Responsabilidade
  responsavel_id: string
  responsavel_substituto_id?: string
  aprovadores: {
    usuario_id: string
    limite_valor?: number
    ordem_aprovacao?: number
  }[]
  
  // Orçamento
  orcamento_anual: number
  orcamento_mensal: number[]  // 12 meses
  percentual_reserva: number
  permite_estouro: boolean
  
  // Status e controle
  status: StatusCadastro
  requer_aprovacao_gerente: boolean
  requer_aprovacao_diretoria_valor?: number
  
  // Métricas
  saldo_atual: number
  utilizado_ano: number
  utilizado_mes_atual: number
  percentual_utilizado: number
  projecao_fim_ano: number
  
  // Configurações
  permite_transferencia_saldo: boolean
  notificar_quando_percentual: number[]
  dias_bloqueio_fim_mes?: number
  
  // Classificação contábil
  conta_contabil?: string
  classificacao_dre?: string
  centro_resultado?: string
}

// Categoria de produtos/serviços
export interface CategoriaItem extends BaseEntity {
  nome: string
  descricao?: string
  codigo?: string
  categoria_pai_id?: string
  nivel: number
  tipo: 'produto' | 'servico' | 'ambos'
  
  // Configurações de aprovação
  requer_aprovacao_tecnica: boolean
  requer_cotacao_obrigatoria: boolean
  quantidade_minima_cotacoes?: number
  
  // Classificação fiscal
  ncm?: string
  cfop_padrao?: string
  aliquota_imposto?: number
  
  // Fornecedores habilitados
  fornecedores_preferenciais: string[]
  fornecedores_bloqueados: string[]
  
  status: StatusCadastro
  ordem_exibicao: number
}

// Produto/serviço catalogado
export interface ProdutoServico extends BaseEntity {
  nome: string
  descricao?: string
  especificacao_tecnica?: string
  codigo_interno?: string
  codigo_fabricante?: string
  marca?: string
  modelo?: string
  
  categoria_id: string
  tipo: 'produto' | 'servico'
  
  // Dados técnicos
  unidade_medida: string
  peso?: number
  dimensoes?: {
    comprimento?: number
    largura?: number
    altura?: number
  }
  
  // Dados comerciais
  preco_referencia?: number
  fornecedor_referencia_id?: string
  prazo_entrega_referencia?: number
  estoque_minimo?: number
  estoque_maximo?: number
  
  // Classificação
  criticidade: 'baixa' | 'media' | 'alta' | 'critica'
  renovavel: boolean
  substitutos: string[]  // IDs de produtos substitutos
  
  // Aprovações
  requer_aprovacao_tecnica: boolean
  aprovador_tecnico_id?: string
  requer_laudo_tecnico: boolean
  
  status: StatusCadastro
  disponivel_catalogo: boolean
  
  // Histórico de compras
  ultimo_preco_pago?: number
  ultimo_fornecedor_id?: string
  data_ultima_compra?: string
  quantidade_total_comprada: number
  valor_total_comprado: number
}

// Configuração de sistema
export interface ConfiguracaoSistema {
  modulo: string
  chave: string
  valor: any
  tipo: 'string' | 'number' | 'boolean' | 'json' | 'array'
  descricao: string
  grupo?: string
  ordem_exibicao?: number
  editavel: boolean
  requer_reinicializacao: boolean
  valores_possiveis?: string[]
  valor_padrao?: any
  atualizado_por: string
  atualizado_em: string
}

// Perfil de acesso (template de permissões)
export interface PerfilAcesso extends BaseEntity {
  nome: string
  descricao?: string
  permissoes: Permission[]
  baseado_em_role: Role
  customizado: boolean
  
  // Limitações específicas
  limite_valor_aprovacao?: number
  centros_custo_permitidos?: string[]
  fornecedores_permitidos?: string[]
  horario_acesso?: {
    inicio: string
    fim: string
    dias_semana: number[]
  }
  
  // Usuários que utilizam este perfil
  usuarios_count: number
  ativo: boolean
  criado_por: string
}

// Log de auditoria administrativa
export interface AuditoriaAdmin extends BaseEntity {
  modulo: 'usuarios' | 'fornecedores' | 'centros_custo' | 'categorias' | 'produtos' | 'configuracoes'
  acao: 'criar' | 'editar' | 'excluir' | 'ativar' | 'desativar' | 'aprovar' | 'rejeitar'
  entidade_id: string
  entidade_tipo: string
  
  dados_anteriores?: any
  dados_novos?: any
  motivo?: string
  
  usuario_id: string
  usuario_nome: string
  ip_address: string
  user_agent?: string
  
  criticidade: 'baixa' | 'media' | 'alta'
  categoria_auditoria: 'seguranca' | 'dados' | 'configuracao' | 'aprovacao'
}

// Backup e importação
export interface ProcessoImportacao extends BaseEntity {
  tipo: 'usuarios' | 'fornecedores' | 'centros_custo' | 'produtos'
  arquivo_original: string
  arquivo_processado?: string
  usuario_responsavel: string
  
  status: 'preparando' | 'validando' | 'processando' | 'concluido' | 'erro' | 'cancelado'
  
  estatisticas: {
    total_linhas: number
    linhas_processadas: number
    sucessos: number
    erros: number
    avisos: number
  }
  
  erros_detalhados: {
    linha: number
    campo?: string
    erro: string
    tipo: 'validacao' | 'duplicata' | 'referencia' | 'formato'
  }[]
  
  opcoes_importacao: {
    atualizar_existentes: boolean
    pular_duplicatas: boolean
    criar_referencias_automaticamente: boolean
    validar_cnpj: boolean
    enviar_email_boas_vindas: boolean
  }
  
  data_inicio: string
  data_fim?: string
  tempo_processamento?: number
}

// Dashboard administrativo
export interface DashboardAdmin {
  usuarios: {
    total: number
    ativos: number
    bloqueados: number
    novos_mes: number
    ultimo_login_media_dias: number
  }
  fornecedores: {
    total: number
    homologados: number
    pendente_homologacao: number
    novos_mes: number
    avaliacao_media: number
  }
  centros_custo: {
    total: number
    com_orcamento_definido: number
    acima_orcamento: number
    utilizacao_media: number
  }
  sistema: {
    usuarios_online: number
    transacoes_hoje: number
    erros_ultimas_24h: number
    uptime_percentual: number
  }
  atividades_recentes: {
    timestamp: string
    usuario: string
    acao: string
    modulo: string
    detalhes: string
  }[]
}

// Filtros para listagens administrativas
export interface FiltrosAdmin {
  status?: StatusCadastro[]
  data_inicio?: string
  data_fim?: string
  criado_por?: string
  palavras_chave?: string
  campos_busca?: string[]
  ordenacao?: {
    campo: string
    direcao: 'asc' | 'desc'
  }
}

// Bulk operations
export interface OperacaoLote {
  tipo: 'ativar' | 'desativar' | 'excluir' | 'alterar_status' | 'atribuir_perfil' | 'exportar'
  entidade_tipo: 'usuarios' | 'fornecedores' | 'centros_custo' | 'produtos'
  entidade_ids: string[]
  parametros?: any
  justificativa?: string
  executado_por: string
}

export interface ResultadoOperacaoLote {
  total_solicitadas: number
  total_processadas: number
  sucessos: number
  erros: {
    entidade_id: string
    motivo: string
  }[]
  tempo_execucao_ms: number
}

// Tipos para hooks e componentes
export interface UseRegistryParams<T> {
  tipo: 'usuarios' | 'fornecedores' | 'centros_custo' | 'categorias' | 'produtos'
  filtros?: FiltrosAdmin
  paginacao?: {
    pagina: number
    itens_por_pagina: number
  }
  incluir_inativos?: boolean
}

export interface UseAdminDashboardParams {
  refresh_interval?: number
  incluir_metricas_detalhadas?: boolean
}