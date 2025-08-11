import { describe, beforeAll, afterAll, beforeEach, it, expect, jest } from '@jest/globals';
import { DatabaseHelper } from '../../utils/DatabaseHelper';
import { UserFactory } from '../../factories/UserFactory';
import { SolicitationFactory } from '../../factories/SolicitationFactory';
import { PrismaClient } from '../../../src/lib/database/generated';
import { StatusSolicitacao } from '../../../src/lib/database/generated';

describe('Testes CRUD Solicitações - Sistema de Suprimentos', () => {
  let dbHelper: DatabaseHelper;
  let prisma: PrismaClient;
  let testUsers: any;

  beforeAll(async () => {
    dbHelper = new DatabaseHelper();
    prisma = dbHelper.prisma;
    
    await dbHelper.connect();
    await dbHelper.setupTestScenario('basic');
    
    // Criar usuários de teste para cada role
    testUsers = {
      admin: await UserFactory.create({ papel: 'admin', email: 'admin.crud@test.com' }),
      comprador: await UserFactory.create({ papel: 'comprador', email: 'comprador.crud@test.com' }),
      aprovador: await UserFactory.create({ papel: 'aprovador', email: 'aprovador.crud@test.com' }),
      solicitante: await UserFactory.create({ papel: 'solicitante', email: 'solicitante.crud@test.com' })
    };
  });

  afterAll(async () => {
    await dbHelper.cleanup();
    await dbHelper.disconnect();
  });

  beforeEach(async () => {
    // Limpar apenas dados de solicitação entre testes
    await prisma.anexoSolicitacao.deleteMany();
    await prisma.itemSolicitacao.deleteMany();
    await prisma.pedidoCompra.deleteMany();
    await prisma.cotacao.deleteMany(); 
    await prisma.aprovacao.deleteMany();
    await prisma.solicitacao.deleteMany();
  });

  describe('CREATE - Criar Solicitações', () => {
    it('deve criar solicitação com dados básicos', async () => {
      const solicitacaoData = {
        titulo: 'Solicitação de Teste CRUD',
        descricao: 'Descrição detalhada para teste CRUD',
        valor_estimado: 5000.00,
        prioridade: 'media' as const,
        justificativa: 'Necessário para testes de integração',
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id,
        data_necessidade: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 dias
      };

      const solicitacao = await prisma.solicitacao.create({
        data: solicitacaoData
      });

      expect(solicitacao).toBeDefined();
      expect(solicitacao.titulo).toBe(solicitacaoData.titulo);
      expect(solicitacao.status).toBe('fila_solicitacao'); // Status inicial
      expect(solicitacao.solicitante_id).toBe(testUsers.solicitante.id);
      expect(solicitacao.data_criacao).toBeDefined();
    });

    it('deve criar solicitação com itens associados', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id
      });

      // Criar itens da solicitação
      const item1 = await prisma.itemSolicitacao.create({
        data: {
          solicitacao_id: solicitacao.id,
          descricao_item: 'Notebook Dell',
          quantidade: 2,
          unidade_medida: 'UN',
          valor_unitario: 2500.00,
          especificacoes: 'Notebook Dell i7, 16GB RAM, 512GB SSD'
        }
      });

      const item2 = await prisma.itemSolicitacao.create({
        data: {
          solicitacao_id: solicitacao.id,
          descricao_item: 'Mouse Wireless',
          quantidade: 2,
          unidade_medida: 'UN',
          valor_unitario: 75.00,
          especificacoes: 'Mouse wireless ergonômico'
        }
      });

      // Verificar criação
      const solicitacaoComItens = await prisma.solicitacao.findUnique({
        where: { id: solicitacao.id },
        include: { 
          itens: true,
          solicitante: true 
        }
      });

      expect(solicitacaoComItens?.itens).toHaveLength(2);
      expect(solicitacaoComItens?.itens[0].descricao_item).toBe('Notebook Dell');
      expect(solicitacaoComItens?.itens[1].descricao_item).toBe('Mouse Wireless');
    });

    it('deve falhar ao criar solicitação sem campos obrigatórios', async () => {
      const solicitacaoIncompleta = {
        descricao: 'Descrição sem título',
        solicitante_id: testUsers.solicitante.id
      };

      await expect(
        prisma.solicitacao.create({ data: solicitacaoIncompleta as any })
      ).rejects.toThrow();
    });

    it('deve definir prioridades válidas', async () => {
      const prioridades = ['baixa', 'media', 'alta', 'urgente'] as const;
      
      for (const prioridade of prioridades) {
        const solicitacao = await SolicitationFactory.create({
          solicitante_id: testUsers.solicitante.id,
          centro_custo_id: testUsers.solicitante.centro_custo_id,
          prioridade
        });

        expect(solicitacao.prioridade).toBe(prioridade);
      }
    });
  });

  describe('READ - Consultar Solicitações', () => {
    let solicitacoesTeste: any[];

    beforeEach(async () => {
      // Criar solicitações com diferentes status para testes
      solicitacoesTeste = [];
      
      const statusTeste = ['fila_solicitacao', 'validacao', 'cotacao', 'pedido_aprovado', 'concluido'];
      
      for (const status of statusTeste) {
        const solicitacao = await SolicitationFactory.create({
          solicitante_id: testUsers.solicitante.id,
          centro_custo_id: testUsers.solicitante.centro_custo_id,
          status: status as StatusSolicitacao
        });
        solicitacoesTeste.push(solicitacao);
      }
    });

    it('deve buscar solicitação por ID', async () => {
      const solicitacao = solicitacoesTeste[0];
      
      const encontrada = await prisma.solicitacao.findUnique({
        where: { id: solicitacao.id },
        include: {
          solicitante: true,
          centro_custo: true,
          itens: true
        }
      });

      expect(encontrada).toBeDefined();
      expect(encontrada?.id).toBe(solicitacao.id);
      expect(encontrada?.solicitante.email).toBe(testUsers.solicitante.email);
    });

    it('deve listar solicitações com filtro por status', async () => {
      const solicitacoesValidacao = await prisma.solicitacao.findMany({
        where: { status: 'validacao' },
        include: { solicitante: true }
      });

      expect(solicitacoesValidacao).toHaveLength(1);
      expect(solicitacoesValidacao[0].status).toBe('validacao');
    });

    it('deve filtrar solicitações por solicitante', async () => {
      const minhasSolicitacoes = await prisma.solicitacao.findMany({
        where: { solicitante_id: testUsers.solicitante.id },
        orderBy: { data_criacao: 'desc' }
      });

      expect(minhasSolicitacoes).toHaveLength(solicitacoesTeste.length);
      
      minhasSolicitacoes.forEach(solicitacao => {
        expect(solicitacao.solicitante_id).toBe(testUsers.solicitante.id);
      });
    });

    it('deve filtrar por faixa de valores', async () => {
      const solicitacoesCaras = await prisma.solicitacao.findMany({
        where: {
          valor_estimado: {
            gte: 10000
          }
        }
      });

      solicitacoesCaras.forEach(solicitacao => {
        expect(Number(solicitacao.valor_estimado)).toBeGreaterThanOrEqual(10000);
      });
    });

    it('deve ordenar por data de criação', async () => {
      const solicitacoesOrdenadas = await prisma.solicitacao.findMany({
        orderBy: { data_criacao: 'desc' },
        take: 3
      });

      expect(solicitacoesOrdenadas).toHaveLength(3);
      
      // Verificar ordem decrescente
      for (let i = 0; i < solicitacoesOrdenadas.length - 1; i++) {
        expect(solicitacoesOrdenadas[i].data_criacao.getTime())
          .toBeGreaterThanOrEqual(solicitacoesOrdenadas[i + 1].data_criacao.getTime());
      }
    });

    it('deve implementar paginação', async () => {
      const pageSize = 2;
      
      // Primeira página
      const primeirasPagina = await prisma.solicitacao.findMany({
        take: pageSize,
        skip: 0,
        orderBy: { data_criacao: 'desc' }
      });

      // Segunda página  
      const segundaPagina = await prisma.solicitacao.findMany({
        take: pageSize,
        skip: pageSize,
        orderBy: { data_criacao: 'desc' }
      });

      expect(primeirasPagina).toHaveLength(pageSize);
      expect(segundaPagina).toHaveLength(Math.min(pageSize, solicitacoesTeste.length - pageSize));
      
      // IDs devem ser diferentes
      const idsPrimeira = primeirasPagina.map(s => s.id);
      const idsSegunda = segundaPagina.map(s => s.id);
      
      expect(idsPrimeira.some(id => idsSegunda.includes(id))).toBe(false);
    });
  });

  describe('UPDATE - Atualizar Solicitações', () => {
    it('deve atualizar campos editáveis de solicitação pendente', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id,
        status: 'fila_solicitacao'
      });

      const novoTitulo = 'Título Atualizado Via Teste';
      const novaDescricao = 'Descrição atualizada com mais detalhes';
      const novoValor = 7500.00;

      const solicitacaoAtualizada = await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: {
          titulo: novoTitulo,
          descricao: novaDescricao,
          valor_estimado: novoValor,
          prioridade: 'alta',
          data_atualizacao: new Date()
        }
      });

      expect(solicitacaoAtualizada.titulo).toBe(novoTitulo);
      expect(solicitacaoAtualizada.descricao).toBe(novaDescricao);
      expect(Number(solicitacaoAtualizada.valor_estimado)).toBe(novoValor);
      expect(solicitacaoAtualizada.prioridade).toBe('alta');
      expect(solicitacaoAtualizada.data_atualizacao).toBeDefined();
    });

    it('deve atualizar status da solicitação seguindo workflow', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id,
        status: 'fila_solicitacao'
      });

      // Workflow: fila_solicitacao -> validacao
      const solicitacaoValidacao = await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { 
          status: 'validacao',
          data_atualizacao: new Date()
        }
      });

      expect(solicitacaoValidacao.status).toBe('validacao');

      // validacao -> cotacao
      const solicitacaoCotacao = await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { 
          status: 'cotacao',
          data_atualizacao: new Date()
        }
      });

      expect(solicitacaoCotacao.status).toBe('cotacao');
    });

    it('deve atualizar itens de solicitação', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id
      });

      // Criar item inicial
      const item = await prisma.itemSolicitacao.create({
        data: {
          solicitacao_id: solicitacao.id,
          descricao_item: 'Item Original',
          quantidade: 1,
          unidade_medida: 'UN',
          valor_unitario: 100.00
        }
      });

      // Atualizar item
      const itemAtualizado = await prisma.itemSolicitacao.update({
        where: { id: item.id },
        data: {
          descricao_item: 'Item Atualizado',
          quantidade: 3,
          valor_unitario: 150.00
        }
      });

      expect(itemAtualizado.descricao_item).toBe('Item Atualizado');
      expect(itemAtualizado.quantidade).toBe(3);
      expect(Number(itemAtualizado.valor_unitario)).toBe(150.00);
    });

    it('deve adicionar observações durante atualizações', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id,
        status: 'cotacao'
      });

      const observacoes = 'Cotação aprovada pela diretoria. Proceder com pedido.';

      const solicitacaoComObservacoes = await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: {
          observacoes,
          status: 'pedido_aprovado',
          data_atualizacao: new Date()
        }
      });

      expect(solicitacaoComObservacoes.observacoes).toBe(observacoes);
      expect(solicitacaoComObservacoes.status).toBe('pedido_aprovado');
    });

    it('deve manter log de atualizações via data_atualizacao', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id
      });

      const dataOriginal = solicitacao.data_atualizacao;

      // Aguardar 1ms para garantir diferença de timestamp
      await new Promise(resolve => setTimeout(resolve, 1));

      const solicitacaoAtualizada = await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: {
          titulo: 'Título com log de atualização',
          data_atualizacao: new Date()
        }
      });

      expect(solicitacaoAtualizada.data_atualizacao.getTime())
        .toBeGreaterThan(dataOriginal.getTime());
    });
  });

  describe('DELETE - Excluir Solicitações', () => {
    it('deve excluir solicitação em status fila_solicitacao', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id,
        status: 'fila_solicitacao'
      });

      // Excluir solicitação
      await prisma.solicitacao.delete({
        where: { id: solicitacao.id }
      });

      // Verificar exclusão
      const solicitacaoExcluida = await prisma.solicitacao.findUnique({
        where: { id: solicitacao.id }
      });

      expect(solicitacaoExcluida).toBeNull();
    });

    it('deve excluir itens em cascata ao excluir solicitação', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id
      });

      // Criar itens
      await prisma.itemSolicitacao.createMany({
        data: [
          {
            solicitacao_id: solicitacao.id,
            descricao_item: 'Item 1',
            quantidade: 1,
            unidade_medida: 'UN',
            valor_unitario: 100
          },
          {
            solicitacao_id: solicitacao.id,
            descricao_item: 'Item 2',
            quantidade: 2,
            unidade_medida: 'UN',
            valor_unitario: 200
          }
        ]
      });

      // Verificar criação dos itens
      const itensAntes = await prisma.itemSolicitacao.findMany({
        where: { solicitacao_id: solicitacao.id }
      });
      expect(itensAntes).toHaveLength(2);

      // Excluir solicitação (deve excluir itens em cascata)
      await prisma.solicitacao.delete({
        where: { id: solicitacao.id }
      });

      // Verificar exclusão dos itens
      const itensDepois = await prisma.itemSolicitacao.findMany({
        where: { solicitacao_id: solicitacao.id }
      });
      expect(itensDepois).toHaveLength(0);
    });

    it('deve implementar soft delete para solicitações avançadas', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id,
        status: 'pedido_aprovado'
      });

      // Para solicitações avançadas, usar arquivamento em vez de exclusão
      const solicitacaoArquivada = await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: {
          status: 'arquivado_reprovado',
          observacoes: 'Solicitação arquivada por cancelamento',
          data_atualizacao: new Date()
        }
      });

      expect(solicitacaoArquivada.status).toBe('arquivado_reprovado');
      expect(solicitacaoArquivada.observacoes).toContain('arquivada');
    });

    it('deve falhar ao excluir solicitação com dependências', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id,
        status: 'cotacao'
      });

      // Criar aprovação vinculada
      await prisma.aprovacao.create({
        data: {
          solicitacao_id: solicitacao.id,
          aprovador_id: testUsers.aprovador.id,
          status: 'aprovado',
          comentarios: 'Aprovação de teste',
          data_aprovacao: new Date()
        }
      });

      // Tentar excluir deve falhar por restrição de integridade
      await expect(
        prisma.solicitacao.delete({ where: { id: solicitacao.id } })
      ).rejects.toThrow();
    });
  });

  describe('WORKFLOW - Transições de Status', () => {
    const todosStatus: StatusSolicitacao[] = [
      'fila_solicitacao',
      'validacao', 
      'cotacao',
      'cotacao_ganhadora',
      'homologacao_tecnica',
      'homologacao_reprovada',
      'aprovacao_solicitante',
      'aprovacao_diretoria',
      'pedido_aprovado',
      'pedido_reprovado',
      'segunda_aprovacao',
      'contrato_oc',
      'pagamento',
      'recebimento',
      'concluido',
      'arquivado_concluido',
      'arquivado_reprovado'
    ];

    it('deve criar solicitações em todos os 17 status possíveis', async () => {
      const solicitacoes = [];

      for (const status of todosStatus) {
        const solicitacao = await SolicitationFactory.create({
          solicitante_id: testUsers.solicitante.id,
          centro_custo_id: testUsers.solicitante.centro_custo_id,
          status
        });

        solicitacoes.push(solicitacao);
        expect(solicitacao.status).toBe(status);
      }

      expect(solicitacoes).toHaveLength(17);
    });

    it('deve contar solicitações por status', async () => {
      // Criar 2 solicitações para cada status
      for (const status of todosStatus.slice(0, 5)) { // Apenas 5 para performance
        await Promise.all([
          SolicitationFactory.create({
            solicitante_id: testUsers.solicitante.id,
            centro_custo_id: testUsers.solicitante.centro_custo_id,
            status
          }),
          SolicitationFactory.create({
            solicitante_id: testUsers.solicitante.id,
            centro_custo_id: testUsers.solicitante.centro_custo_id,
            status
          })
        ]);
      }

      // Contar por status
      const contagemPorStatus = await prisma.solicitacao.groupBy({
        by: ['status'],
        _count: { status: true },
        orderBy: { status: 'asc' }
      });

      expect(contagemPorStatus).toHaveLength(5);
      contagemPorStatus.forEach(item => {
        expect(item._count.status).toBe(2);
      });
    });

    it('deve simular fluxo completo de aprovação', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id,
        status: 'fila_solicitacao',
        valor_estimado: 15000
      });

      // 1. Validação
      await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { status: 'validacao' }
      });

      // 2. Cotação
      await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { status: 'cotacao' }
      });

      // 3. Cotação Ganhadora
      await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { status: 'cotacao_ganhadora' }
      });

      // 4. Aprovação da Diretoria
      await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { status: 'aprovacao_diretoria' }
      });

      // 5. Pedido Aprovado
      await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { status: 'pedido_aprovado' }
      });

      // 6. Contrato/OC
      await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { status: 'contrato_oc' }
      });

      // 7. Pagamento
      await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { status: 'pagamento' }
      });

      // 8. Recebimento
      await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { status: 'recebimento' }
      });

      // 9. Concluído
      const solicitacaoFinal = await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { 
          status: 'concluido',
          data_atualizacao: new Date()
        }
      });

      expect(solicitacaoFinal.status).toBe('concluido');
    });

    it('deve rastrear tempo médio por status', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id,
        status: 'fila_solicitacao'
      });

      const timestampInicial = Date.now();

      // Simular transições com delay
      await new Promise(resolve => setTimeout(resolve, 10));
      await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { status: 'validacao', data_atualizacao: new Date() }
      });

      await new Promise(resolve => setTimeout(resolve, 10));
      await prisma.solicitacao.update({
        where: { id: solicitacao.id },
        data: { status: 'cotacao', data_atualizacao: new Date() }
      });

      const solicitacaoFinal = await prisma.solicitacao.findUnique({
        where: { id: solicitacao.id }
      });

      const tempoTotal = solicitacaoFinal!.data_atualizacao.getTime() - timestampInicial;
      expect(tempoTotal).toBeGreaterThan(15); // Pelo menos 15ms de diferença
    });
  });

  describe('RELACIONAMENTOS - Dados Associados', () => {
    it('deve incluir todos os relacionamentos da solicitação', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id,
        status: 'pedido_aprovado'
      });

      // Criar relacionamentos
      await prisma.itemSolicitacao.create({
        data: {
          solicitacao_id: solicitacao.id,
          descricao_item: 'Item de teste',
          quantidade: 1,
          unidade_medida: 'UN',
          valor_unitario: 1000
        }
      });

      await prisma.aprovacao.create({
        data: {
          solicitacao_id: solicitacao.id,
          aprovador_id: testUsers.aprovador.id,
          status: 'aprovado',
          comentarios: 'Aprovado para teste'
        }
      });

      // Buscar com todos os relacionamentos
      const solicitacaoCompleta = await prisma.solicitacao.findUnique({
        where: { id: solicitacao.id },
        include: {
          solicitante: true,
          centro_custo: true,
          itens: true,
          aprovacoes: {
            include: { aprovador: true }
          },
          cotacoes: {
            include: { fornecedor: true }
          },
          pedidos_compra: true,
          anexos: true
        }
      });

      expect(solicitacaoCompleta).toBeDefined();
      expect(solicitacaoCompleta?.solicitante.email).toBe(testUsers.solicitante.email);
      expect(solicitacaoCompleta?.centro_custo).toBeDefined();
      expect(solicitacaoCompleta?.itens).toHaveLength(1);
      expect(solicitacaoCompleta?.aprovacoes).toHaveLength(1);
      expect(solicitacaoCompleta?.aprovacoes[0].aprovador.email).toBe(testUsers.aprovador.email);
    });

    it('deve calcular valor total dos itens', async () => {
      const solicitacao = await SolicitationFactory.create({
        solicitante_id: testUsers.solicitante.id,
        centro_custo_id: testUsers.solicitante.centro_custo_id
      });

      // Criar itens com valores conhecidos
      await prisma.itemSolicitacao.createMany({
        data: [
          {
            solicitacao_id: solicitacao.id,
            descricao_item: 'Item 1',
            quantidade: 2,
            unidade_medida: 'UN',
            valor_unitario: 500 // 2 * 500 = 1000
          },
          {
            solicitacao_id: solicitacao.id,
            descricao_item: 'Item 2',
            quantidade: 3,
            unidade_medida: 'UN',
            valor_unitario: 300 // 3 * 300 = 900
          }
        ]
      });

      // Buscar itens e calcular total
      const itens = await prisma.itemSolicitacao.findMany({
        where: { solicitacao_id: solicitacao.id }
      });

      const valorTotal = itens.reduce((total, item) => {
        return total + (Number(item.valor_unitario) * item.quantidade);
      }, 0);

      expect(valorTotal).toBe(1900); // 1000 + 900
    });
  });
});