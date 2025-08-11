import { PrismaClient, StatusSolicitacao, Prisma } from '../../src/lib/database/generated';

export interface CreateSolicitationData {
  titulo?: string;
  descricao?: string;
  valor_estimado?: number;
  prioridade?: string;
  status?: StatusSolicitacao;
  justificativa?: string;
  observacoes?: string;
  data_necessidade?: Date;
  solicitante_id?: string;
  centro_custo_id?: string;
  itens?: CreateItemSolicitacaoData[];
}

export interface CreateItemSolicitacaoData {
  descricao_item: string;
  quantidade: number;
  unidade_medida: string;
  valor_unitario?: number;
  especificacoes?: string;
  marca_preferencial?: string;
}

export class SolicitationFactory {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  /**
   * Gerar dados padrão de solicitação
   */
  static generateSolicitationData(overrides: Partial<CreateSolicitationData> = {}): CreateSolicitationData {
    const produtos = [
      'Notebook Dell Inspiron',
      'Monitor Samsung 24"',
      'Cadeira Ergonômica',
      'Mesa de Escritório',
      'Impressora HP Laserjet',
      'Smartphone Samsung',
      'Tablet iPad',
      'Projetor Epson',
      'Webcam Logitech',
      'Teclado Mecânico'
    ];

    const descricoes = [
      'Necessário para melhorar a produtividade da equipe',
      'Equipamento essencial para o desenvolvimento do projeto',
      'Substituição de equipamento com defeito',
      'Expansão da capacidade operacional',
      'Atualização tecnológica necessária'
    ];

    const produtoEscolhido = produtos[Math.floor(Math.random() * produtos.length)];
    
    return {
      titulo: `Solicitação de ${produtoEscolhido}`,
      descricao: descricoes[Math.floor(Math.random() * descricoes.length)],
      valor_estimado: parseFloat((Math.random() * 10000 + 500).toFixed(2)),
      prioridade: ['baixa', 'media', 'alta', 'urgente'][Math.floor(Math.random() * 4)],
      status: 'fila_solicitacao',
      justificativa: `Justificativa para aquisição de ${produtoEscolhido.toLowerCase()} conforme necessidade departamental.`,
      data_necessidade: new Date(Date.now() + Math.random() * 90 * 24 * 60 * 60 * 1000), // Próximos 90 dias
      ...overrides
    };
  }

  /**
   * Gerar dados de item de solicitação
   */
  static generateItemData(overrides: Partial<CreateItemSolicitacaoData> = {}): CreateItemSolicitacaoData {
    const itens = [
      { nome: 'Notebook Dell Inspiron 15', unidade: 'UN', valor: 2500.00 },
      { nome: 'Monitor Samsung 24" Full HD', unidade: 'UN', valor: 650.00 },
      { nome: 'Cadeira Ergonômica Presidente', unidade: 'UN', valor: 890.00 },
      { nome: 'Mesa de Escritório 120x60cm', unidade: 'UN', valor: 450.00 },
      { nome: 'Impressora HP LaserJet Pro', unidade: 'UN', valor: 1200.00 }
    ];

    const item = itens[Math.floor(Math.random() * itens.length)];

    return {
      descricao_item: item.nome,
      quantidade: Math.floor(Math.random() * 5) + 1,
      unidade_medida: item.unidade,
      valor_unitario: item.valor,
      especificacoes: `Especificações técnicas para ${item.nome.toLowerCase()}`,
      marca_preferencial: ['Dell', 'HP', 'Samsung', 'Logitech', 'Microsoft'][Math.floor(Math.random() * 5)],
      ...overrides
    };
  }

  /**
   * Criar solicitação completa no banco
   */
  async create(data: Partial<CreateSolicitationData> = {}) {
    const solicitacaoData = SolicitationFactory.generateSolicitationData(data);

    // Se não tem IDs necessários, buscar ou criar
    if (!solicitacaoData.solicitante_id || !solicitacaoData.centro_custo_id) {
      // Buscar ou criar usuário solicitante
      let solicitante = await this.prisma.usuario.findFirst({
        where: { papel: 'solicitante' },
        include: { centro_custo: true }
      });

      if (!solicitante) {
        const { UserFactory } = await import('./UserFactory');
        const userFactory = new UserFactory(this.prisma);
        solicitante = await userFactory.createSolicitante();
      }

      solicitacaoData.solicitante_id = solicitante.id;
      solicitacaoData.centro_custo_id = solicitante.centro_custo_id;
    }

    // Criar solicitação
    const solicitacao = await this.prisma.solicitacao.create({
      data: {
        titulo: solicitacaoData.titulo!,
        descricao: solicitacaoData.descricao!,
        valor_estimado: new Prisma.Decimal(solicitacaoData.valor_estimado!),
        prioridade: solicitacaoData.prioridade!,
        status: solicitacaoData.status!,
        justificativa: solicitacaoData.justificativa,
        observacoes: solicitacaoData.observacoes,
        data_necessidade: solicitacaoData.data_necessidade,
        solicitante_id: solicitacaoData.solicitante_id!,
        centro_custo_id: solicitacaoData.centro_custo_id!
      },
      include: {
        solicitante: true,
        centro_custo: true
      }
    });

    // Adicionar itens
    const itensCount = Math.floor(Math.random() * 3) + 1; // 1-3 itens
    const itens = [];
    
    for (let i = 0; i < itensCount; i++) {
      const itemData = SolicitationFactory.generateItemData();
      const item = await this.prisma.itemSolicitacao.create({
        data: {
          solicitacao_id: solicitacao.id,
          ...itemData,
          valor_unitario: itemData.valor_unitario ? new Prisma.Decimal(itemData.valor_unitario) : null
        }
      });
      itens.push(item);
    }

    return { ...solicitacao, itens };
  }

  /**
   * Criar solicitação com status específico
   */
  async createWithStatus(status: StatusSolicitacao, data: Partial<CreateSolicitationData> = {}) {
    return this.create({ ...data, status });
  }

  /**
   * Criar solicitação com fluxo completo (aprovação, cotação, etc.)
   */
  async createWithFullFlow(solicitanteId?: string) {
    const solicitacao = await this.create({
      solicitante_id: solicitanteId,
      status: 'aprovacao_diretoria'
    });

    // Criar aprovação
    let aprovador = await this.prisma.usuario.findFirst({
      where: { papel: 'aprovador' }
    });

    if (!aprovador) {
      const { UserFactory } = await import('./UserFactory');
      const userFactory = new UserFactory(this.prisma);
      aprovador = await userFactory.createAprovador();
    }

    const aprovacao = await this.prisma.aprovacao.create({
      data: {
        solicitacao_id: solicitacao.id,
        aprovador_id: aprovador.id,
        status: 'aprovado',
        comentarios: 'Aprovado conforme análise técnica e financeira',
        data_aprovacao: new Date()
      }
    });

    // Criar fornecedores e cotações
    const fornecedores = await this.createFornecedores(3);
    const cotacoes = [];

    for (const fornecedor of fornecedores) {
      const cotacao = await this.prisma.cotacao.create({
        data: {
          solicitacao_id: solicitacao.id,
          fornecedor_id: fornecedor.id,
          valor_total: new Prisma.Decimal(
            parseFloat((solicitacao.valor_estimado.toNumber() * (0.8 + Math.random() * 0.4)).toFixed(2))
          ),
          prazo_entrega: Math.floor(Math.random() * 30) + 5, // 5-35 dias
          condicoes_pagamento: ['30 dias', '45 dias', '60 dias', 'À vista'][Math.floor(Math.random() * 4)],
          validade_proposta: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 dias
          observacoes: `Proposta comercial para ${solicitacao.titulo}`,
          is_vencedora: false
        }
      });
      cotacoes.push(cotacao);
    }

    // Marcar uma cotação como vencedora
    if (cotacoes.length > 0) {
      await this.prisma.cotacao.update({
        where: { id: cotacoes[0].id },
        data: { is_vencedora: true }
      });
    }

    return {
      solicitacao,
      aprovacao,
      fornecedores,
      cotacoes
    };
  }

  /**
   * Criar múltiplas solicitações
   */
  async createMany(count: number, baseData: Partial<CreateSolicitationData> = {}) {
    const solicitacoes = [];
    
    for (let i = 0; i < count; i++) {
      const solicitacao = await this.create({
        ...baseData,
        titulo: `${baseData.titulo || 'Solicitação'} ${i + 1}`
      });
      solicitacoes.push(solicitacao);
    }
    
    return solicitacoes;
  }

  /**
   * Criar solicitações distribuídas por status
   */
  async createWithDistributedStatus(counts: Record<string, number>) {
    const solicitacoes = [];
    
    for (const [status, count] of Object.entries(counts)) {
      const statusSolicitacoes = await this.createMany(count, {
        status: status as StatusSolicitacao
      });
      solicitacoes.push(...statusSolicitacoes);
    }
    
    return solicitacoes;
  }

  /**
   * Criar fornecedores para testes
   */
  private async createFornecedores(count: number) {
    const nomes = [
      'Fornecedora Alpha Ltda',
      'Beta Suprimentos S.A.',
      'Gamma Tech Solutions',
      'Delta Office Supply',
      'Epsilon Technologies'
    ];

    const fornecedores = [];
    
    for (let i = 0; i < count && i < nomes.length; i++) {
      const fornecedor = await this.prisma.fornecedor.create({
        data: {
          nome_empresa: nomes[i],
          cnpj: this.generateCNPJ(),
          email: `contato@${nomes[i].toLowerCase().replace(/\s+/g, '')}.com`,
          telefone: `(11) 3${Math.floor(Math.random() * 999)}-${Math.floor(Math.random() * 9999)}`,
          endereco: `Rua ${['das Flores', 'dos Empresários', 'da Indústria', 'do Comércio'][i % 4]}, ${Math.floor(Math.random() * 9999) + 1}`,
          cidade: 'São Paulo',
          estado: 'SP',
          cep: `${Math.floor(Math.random() * 99999).toString().padStart(5, '0')}-${Math.floor(Math.random() * 999).toString().padStart(3, '0')}`,
          contato_nome: `Responsável ${i + 1}`,
          contato_cargo: 'Vendedor',
          ativo: true
        }
      });
      
      fornecedores.push(fornecedor);
    }
    
    return fornecedores;
  }

  /**
   * Gerar CNPJ válido para testes
   */
  private generateCNPJ(): string {
    const base = Array.from({ length: 12 }, () => Math.floor(Math.random() * 10));
    return `${base.slice(0, 2).join('')}.${base.slice(2, 5).join('')}.${base.slice(5, 8).join('')}/0001-${base.slice(8).join('')}`;
  }
}