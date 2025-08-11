#!/usr/bin/env tsx

/**
 * SEED REALISTA - Sistema de Suprimentos
 * 
 * Gerador de dados realistas com distribuição temporal inteligente
 * para demonstrações, testes e desenvolvimento.
 */

import { PrismaClient } from '../src/lib/database/generated';
import { Role, StatusSolicitacao } from '../src/lib/database/generated';
import bcrypt from 'bcryptjs';

interface SeedConfig {
  usuarios: {
    admin: number;
    comprador: number;
    aprovador: number;
    solicitante: number;
  };
  centrosCusto: number;
  fornecedores: number;
  solicitacoes: {
    porStatus: Record<string, number>;
    distribucaoMeses: number;
  };
  anexos: {
    porSolicitacao: number;
  };
  performance: {
    batchSize: number;
    parallel: boolean;
  };
}

class RealisticDataSeeder {
  private prisma: PrismaClient;
  private config: SeedConfig;
  private startTime: Date;

  constructor(config: SeedConfig) {
    this.prisma = new PrismaClient();
    this.config = config;
    this.startTime = new Date();
  }

  /**
   * Executar seeding completo
   */
  async seed() {
    console.log('🌱 Iniciando seeding de dados realistas...');
    console.log(`📊 Configuração: ${JSON.stringify(this.config, null, 2)}`);
    
    try {
      // 1. Limpar dados existentes
      await this.clearExistingData();
      
      // 2. Criar centros de custo
      const centrosCusto = await this.createCentrosCusto();
      console.log(`✅ ${centrosCusto.length} centros de custo criados`);
      
      // 3. Criar usuários distribuídos por role
      const usuarios = await this.createUsuarios(centrosCusto);
      console.log(`✅ ${usuarios.length} usuários criados`);
      
      // 4. Criar fornecedores
      const fornecedores = await this.createFornecedores();
      console.log(`✅ ${fornecedores.length} fornecedores criados`);
      
      // 5. Criar solicitações com distribuição temporal
      const solicitacoes = await this.createSolicitacoesTemporais(usuarios, centrosCusto);
      console.log(`✅ ${solicitacoes.length} solicitações criadas`);
      
      // 6. Criar aprovações e fluxo de workflow
      await this.createAprovacoes(solicitacoes, usuarios);
      console.log(`✅ Aprovações e workflows criados`);
      
      // 7. Criar cotações e fornecedores
      await this.createCotacoes(solicitacoes, fornecedores);
      console.log(`✅ Cotações criadas`);
      
      // 8. Criar pedidos de compra
      await this.createPedidosCompra(solicitacoes, fornecedores, usuarios);
      console.log(`✅ Pedidos de compra criados`);
      
      // 9. Criar anexos simulados
      await this.createAnexos(solicitacoes);
      console.log(`✅ Anexos simulados criados`);
      
      // 10. Gerar estatísticas finais
      const stats = await this.generateStats();
      
      console.log('\n🎉 Seeding concluído com sucesso!');
      console.log('📈 Estatísticas finais:');
      console.log(JSON.stringify(stats, null, 2));
      
      const duration = Date.now() - this.startTime.getTime();
      console.log(`⏱️ Tempo total: ${(duration / 1000).toFixed(2)}s`);
      
    } catch (error) {
      console.error('❌ Erro durante o seeding:', error);
      throw error;
    } finally {
      await this.prisma.$disconnect();
    }
  }

  /**
   * Limpar dados existentes
   */
  private async clearExistingData() {
    console.log('🧹 Limpando dados existentes...');
    
    const tables = [
      'anexos_solicitacao',
      'auth_logs', 
      'arquivos',
      'pedidos_compra',
      'cotacoes',
      'aprovacoes',
      'itens_solicitacao',
      'solicitacoes',
      'fornecedores',
      'usuarios',
      'centros_custo'
    ];
    
    // Desabilitar foreign key checks
    await this.prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 0`;
    
    for (const table of tables) {
      await this.prisma.$executeRawUnsafe(`DELETE FROM ${table}`);
    }
    
    // Reabilitar foreign key checks
    await this.prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 1`;
    
    console.log('✅ Dados limpos');
  }

  /**
   * Criar centros de custo realistas
   */
  private async createCentrosCusto() {
    const centrosCusto = [
      { codigo: 'TI001', nome: 'Tecnologia da Informação', descricao: 'Infraestrutura e desenvolvimento de sistemas' },
      { codigo: 'FIN001', nome: 'Financeiro', descricao: 'Controladoria e análises financeiras' },
      { codigo: 'RH001', nome: 'Recursos Humanos', descricao: 'Gestão de pessoas e benefícios' },
      { codigo: 'OPE001', nome: 'Operações', descricao: 'Operações e logística' },
      { codigo: 'COM001', nome: 'Comercial', descricao: 'Vendas e relacionamento com clientes' },
      { codigo: 'MKT001', nome: 'Marketing', descricao: 'Marketing e comunicação' },
      { codigo: 'ADM001', nome: 'Administrativo', descricao: 'Serviços administrativos gerais' },
      { codigo: 'JUR001', nome: 'Jurídico', descricao: 'Assessoria jurídica e compliance' },
      { codigo: 'QUA001', nome: 'Qualidade', descricao: 'Controle de qualidade e certificações' },
      { codigo: 'SEG001', nome: 'Segurança', descricao: 'Segurança patrimonial e do trabalho' }
    ];

    const created = [];
    for (const cc of centrosCusto.slice(0, this.config.centrosCusto)) {
      const centroCusto = await this.prisma.centrosCusto.create({
        data: {
          codigo: cc.codigo,
          nome: cc.nome,
          descricao: cc.descricao,
          ativo: true
        }
      });
      created.push(centroCusto);
    }
    
    return created;
  }

  /**
   * Criar usuários realistas
   */
  private async createUsuarios(centrosCusto: any[]) {
    const usuarios = [];
    const roles: Role[] = ['admin', 'comprador', 'aprovador', 'solicitante'];
    
    for (const role of roles) {
      const count = this.config.usuarios[role];
      
      for (let i = 1; i <= count; i++) {
        const centroCusto = centrosCusto[i % centrosCusto.length];
        const nomeCompleto = this.generateNome(role, i);
        
        const usuario = await this.prisma.usuario.create({
          data: {
            email: `${role}${i > 1 ? i : ''}@empresa.com`,
            nome_completo: nomeCompleto,
            password_hash: await bcrypt.hash('Test@123', 4),
            papel: role,
            telefone: this.generateTelefone(),
            departamento: this.getDepartamentoByRole(role),
            centro_custo_id: centroCusto.id,
            ativo: true
          }
        });
        
        usuarios.push(usuario);
      }
    }
    
    return usuarios;
  }

  /**
   * Criar fornecedores realistas
   */
  private async createFornecedores() {
    const nomesFornecedores = [
      'Tech Solutions Ltda',
      'Office Supply Co.',
      'Móveis Corporativos S.A.',
      'Eletrônicos Premium',
      'Suprimentos Express',
      'Global Technology',
      'Business Equipment',
      'Corporate Services',
      'Industrial Supply',
      'Equipment Solutions',
      'Office Pro',
      'Tech Store',
      'Supply Chain Co.',
      'Corporate Tech',
      'Business Solutions',
      'Office Dynamics',
      'Tech Innovations',
      'Supply Masters',
      'Corporate Supplies',
      'Office Excellence'
    ];

    const fornecedores = [];
    
    for (let i = 0; i < this.config.fornecedores; i++) {
      const nome = nomesFornecedores[i % nomesFornecedores.length];
      
      const fornecedor = await this.prisma.fornecedor.create({
        data: {
          nome_empresa: nome,
          cnpj: this.generateCNPJ(),
          email: `contato@${nome.toLowerCase().replace(/\s+/g, '').replace(/[^a-z]/g, '')}.com`,
          telefone: this.generateTelefone(),
          endereco: this.generateEndereco(),
          cidade: this.generateCidade(),
          estado: 'SP',
          cep: this.generateCEP(),
          contato_nome: this.generateNome('contato', i),
          contato_cargo: 'Gerente de Vendas',
          ativo: true
        }
      });
      
      fornecedores.push(fornecedor);
    }
    
    return fornecedores;
  }

  /**
   * Criar solicitações com distribuição temporal realista
   */
  private async createSolicitacoesTemporais(usuarios: any[], centrosCusto: any[]) {
    const solicitacoes = [];
    const solicitantes = usuarios.filter(u => ['solicitante', 'comprador', 'admin'].includes(u.papel));
    const mesesDistribuicao = this.config.solicitacoes.distribucaoMeses;
    
    for (const [status, quantidade] of Object.entries(this.config.solicitacoes.porStatus)) {
      for (let i = 0; i < quantidade; i++) {
        const solicitante = solicitantes[Math.floor(Math.random() * solicitantes.length)];
        const centroCusto = centrosCusto[Math.floor(Math.random() * centrosCusto.length)];
        
        // Distribuição temporal: mais recente = mais frequente
        const diasAtras = this.generateTemporalDistribution(mesesDistribuicao * 30);
        const dataCriacao = new Date(Date.now() - diasAtras * 24 * 60 * 60 * 1000);
        
        const dadosSolicitacao = this.generateSolicitacaoData(status as StatusSolicitacao);
        
        const solicitacao = await this.prisma.solicitacao.create({
          data: {
            titulo: dadosSolicitacao.titulo,
            descricao: dadosSolicitacao.descricao,
            valor_estimado: dadosSolicitacao.valor_estimado,
            prioridade: dadosSolicitacao.prioridade,
            status: status as StatusSolicitacao,
            justificativa: dadosSolicitacao.justificativa,
            observacoes: dadosSolicitacao.observacoes,
            data_necessidade: new Date(dataCriacao.getTime() + Math.random() * 60 * 24 * 60 * 60 * 1000),
            solicitante_id: solicitante.id,
            centro_custo_id: centroCusto.id,
            data_criacao: dataCriacao,
            data_atualizacao: dataCriacao
          }
        });
        
        // Adicionar itens à solicitação
        await this.createItensSolicitacao(solicitacao.id, dadosSolicitacao.valor_estimado);
        
        solicitacoes.push(solicitacao);
      }
    }
    
    return solicitacoes;
  }

  /**
   * Criar itens de solicitação
   */
  private async createItensSolicitacao(solicitacaoId: string, valorTotal: number) {
    const itensPossiveis = [
      { nome: 'Notebook Dell Inspiron', unidade: 'UN', faixaValor: [2000, 4000] },
      { nome: 'Monitor Samsung 24"', unidade: 'UN', faixaValor: [500, 800] },
      { nome: 'Teclado Mecânico', unidade: 'UN', faixaValor: [200, 400] },
      { nome: 'Mouse Wireless', unidade: 'UN', faixaValor: [50, 150] },
      { nome: 'Cadeira Ergonômica', unidade: 'UN', faixaValor: [800, 1500] },
      { nome: 'Mesa de Escritório', unidade: 'UN', faixaValor: [600, 1200] },
      { nome: 'Impressora Laser', unidade: 'UN', faixaValor: [1000, 2000] },
      { nome: 'Projetor', unidade: 'UN', faixaValor: [1500, 3000] },
      { nome: 'HD Externo 1TB', unidade: 'UN', faixaValor: [300, 500] },
      { nome: 'Licença Office 365', unidade: 'UN', faixaValor: [200, 300] }
    ];
    
    const numItens = Math.floor(Math.random() * 3) + 1; // 1-3 itens
    let valorRestante = Number(valorTotal);
    
    for (let i = 0; i < numItens; i++) {
      const item = itensPossiveis[Math.floor(Math.random() * itensPossiveis.length)];
      const quantidade = Math.floor(Math.random() * 3) + 1;
      
      let valorUnitario;
      if (i === numItens - 1) {
        // Último item: usar valor restante
        valorUnitario = valorRestante / quantidade;
      } else {
        // Valores intermediários
        const [min, max] = item.faixaValor;
        valorUnitario = Math.random() * (max - min) + min;
        valorRestante -= valorUnitario * quantidade;
      }
      
      await this.prisma.itemSolicitacao.create({
        data: {
          solicitacao_id: solicitacaoId,
          descricao_item: item.nome,
          quantidade,
          unidade_medida: item.unidade,
          valor_unitario: Math.max(valorUnitario, 1),
          especificacoes: `Especificações técnicas para ${item.nome.toLowerCase()}`,
          marca_preferencial: this.getMarcaPreferencial(item.nome)
        }
      });
    }
  }

  /**
   * Criar aprovações baseadas no status das solicitações
   */
  private async createAprovacoes(solicitacoes: any[], usuarios: any[]) {
    const aprovadores = usuarios.filter(u => ['aprovador', 'admin'].includes(u.papel));
    
    for (const solicitacao of solicitacoes) {
      // Apenas criar aprovações para solicitações que passaram da fila
      if (['fila_solicitacao', 'validacao'].includes(solicitacao.status)) {
        continue;
      }
      
      const aprovador = aprovadores[Math.floor(Math.random() * aprovadores.length)];
      const statusAprovacao = this.getApprovalStatusFromSolicitacao(solicitacao.status);
      
      await this.prisma.aprovacao.create({
        data: {
          solicitacao_id: solicitacao.id,
          aprovador_id: aprovador.id,
          status: statusAprovacao,
          comentarios: this.generateComentarioAprovacao(statusAprovacao),
          data_aprovacao: statusAprovacao === 'pendente' ? null : this.generateDataAprovacao(solicitacao.data_criacao),
          data_criacao: solicitacao.data_criacao
        }
      });
    }
  }

  /**
   * Criar cotações para solicitações elegíveis
   */
  private async createCotacoes(solicitacoes: any[], fornecedores: any[]) {
    const solicitacoesElegiveis = solicitacoes.filter(s => 
      ['cotacao', 'cotacao_ganhadora', 'pedido_aprovado', 'concluido'].includes(s.status)
    );
    
    for (const solicitacao of solicitacoesElegiveis) {
      const numCotacoes = Math.floor(Math.random() * 3) + 2; // 2-4 cotações
      const fornecedoresEscolhidos = this.shuffleArray(fornecedores).slice(0, numCotacoes);
      
      let cotacaoVencedora = null;
      
      for (let i = 0; i < fornecedoresEscolhidos.length; i++) {
        const fornecedor = fornecedoresEscolhidos[i];
        const variacao = 0.8 + Math.random() * 0.4; // 80%-120% do valor estimado
        const valorTotal = Number(solicitacao.valor_estimado) * variacao;
        
        const cotacao = await this.prisma.cotacao.create({
          data: {
            solicitacao_id: solicitacao.id,
            fornecedor_id: fornecedor.id,
            valor_total: valorTotal,
            prazo_entrega: Math.floor(Math.random() * 30) + 5, // 5-35 dias
            condicoes_pagamento: this.getCondicoesPagamento(),
            validade_proposta: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            observacoes: `Proposta comercial para ${solicitacao.titulo}`,
            is_vencedora: false,
            data_criacao: this.generateDataCotacao(solicitacao.data_criacao)
          }
        });
        
        if (i === 0) cotacaoVencedora = cotacao; // Primeira cotação é vencedora
      }
      
      // Marcar cotação vencedora
      if (cotacaoVencedora && ['cotacao_ganhadora', 'pedido_aprovado', 'concluido'].includes(solicitacao.status)) {
        await this.prisma.cotacao.update({
          where: { id: cotacaoVencedora.id },
          data: { is_vencedora: true }
        });
      }
    }
  }

  /**
   * Criar pedidos de compra
   */
  private async createPedidosCompra(solicitacoes: any[], fornecedores: any[], usuarios: any[]) {
    const compradores = usuarios.filter(u => ['comprador', 'admin'].includes(u.papel));
    const solicitacoesComPedido = solicitacoes.filter(s => 
      ['pedido_aprovado', 'contrato_oc', 'pagamento', 'recebimento', 'concluido'].includes(s.status)
    );
    
    for (const solicitacao of solicitacoesComPedido) {
      const comprador = compradores[Math.floor(Math.random() * compradores.length)];
      
      // Buscar cotação vencedora
      const cotacaoVencedora = await this.prisma.cotacao.findFirst({
        where: { 
          solicitacao_id: solicitacao.id,
          is_vencedora: true
        },
        include: { fornecedor: true }
      });
      
      if (!cotacaoVencedora) continue;
      
      await this.prisma.pedidoCompra.create({
        data: {
          numero_pedido: this.generateNumeroPedido(),
          solicitacao_id: solicitacao.id,
          fornecedor_id: cotacaoVencedora.fornecedor_id,
          comprador_id: comprador.id,
          valor_total: cotacaoVencedora.valor_total,
          status: this.getPedidoStatus(solicitacao.status),
          data_emissao: this.generateDataPedido(solicitacao.data_criacao),
          data_entrega_prevista: new Date(Date.now() + cotacaoVencedora.prazo_entrega * 24 * 60 * 60 * 1000),
          observacoes: `Pedido referente à solicitação: ${solicitacao.titulo}`,
          data_criacao: this.generateDataPedido(solicitacao.data_criacao)
        }
      });
    }
  }

  /**
   * Criar anexos simulados
   */
  private async createAnexos(solicitacoes: any[]) {
    const tiposAnexo = [
      { nome: 'Cotação', extensao: 'pdf', tamanho: [100000, 500000] },
      { nome: 'Especificação Técnica', extensao: 'pdf', tamanho: [200000, 800000] },
      { nome: 'Autorização', extensao: 'pdf', tamanho: [50000, 200000] },
      { nome: 'Planilha de Custos', extensao: 'xlsx', tamanho: [20000, 100000] },
      { nome: 'Imagem do Produto', extensao: 'jpg', tamanho: [500000, 2000000] }
    ];
    
    for (const solicitacao of solicitacoes) {
      const numAnexos = Math.floor(Math.random() * this.config.anexos.porSolicitacao) + 1;
      
      for (let i = 0; i < numAnexos; i++) {
        const tipoAnexo = tiposAnexo[Math.floor(Math.random() * tiposAnexo.length)];
        const [minSize, maxSize] = tipoAnexo.tamanho;
        const tamanho = Math.floor(Math.random() * (maxSize - minSize)) + minSize;
        
        const nomeArquivo = `${tipoAnexo.nome.replace(/\s+/g, '_').toLowerCase()}_${Date.now()}_${i}.${tipoAnexo.extensao}`;
        
        await this.prisma.anexoSolicitacao.create({
          data: {
            solicitacao_id: solicitacao.id,
            nome_arquivo: nomeArquivo,
            nome_original: `${tipoAnexo.nome} ${i + 1}.${tipoAnexo.extensao}`,
            tipo_arquivo: this.getMimeType(tipoAnexo.extensao),
            tamanho_arquivo: tamanho,
            caminho_arquivo: `/uploads/solicitacoes/${solicitacao.id}/${nomeArquivo}`,
            data_upload: this.generateDataAnexo(solicitacao.data_criacao)
          }
        });
      }
    }
  }

  /**
   * Gerar estatísticas finais
   */
  private async generateStats() {
    const [
      totalUsuarios,
      totalSolicitacoes,
      totalFornecedores,
      totalCotacoes,
      totalPedidos,
      totalAnexos
    ] = await Promise.all([
      this.prisma.usuario.count(),
      this.prisma.solicitacao.count(),
      this.prisma.fornecedor.count(),
      this.prisma.cotacao.count(),
      this.prisma.pedidoCompra.count(),
      this.prisma.anexoSolicitacao.count()
    ]);
    
    const solicitacoesPorStatus = await this.prisma.solicitacao.groupBy({
      by: ['status'],
      _count: { status: true }
    });
    
    const usuariosPorRole = await this.prisma.usuario.groupBy({
      by: ['papel'],
      _count: { papel: true }
    });
    
    return {
      totals: {
        usuarios: totalUsuarios,
        solicitacoes: totalSolicitacoes,
        fornecedores: totalFornecedores,
        cotacoes: totalCotacoes,
        pedidos: totalPedidos,
        anexos: totalAnexos
      },
      distribution: {
        solicitacoesPorStatus,
        usuariosPorRole
      },
      temporal: {
        distribucaoMeses: this.config.solicitacoes.distribucaoMeses,
        dataInicio: new Date(Date.now() - this.config.solicitacoes.distribucaoMeses * 30 * 24 * 60 * 60 * 1000),
        dataFim: new Date()
      }
    };
  }

  // =====================================
  // MÉTODOS AUXILIARES DE GERAÇÃO
  // =====================================

  private generateTemporalDistribution(maxDays: number): number {
    // Distribuição exponencial: mais dados recentes
    const lambda = 0.1;
    const random = Math.random();
    return Math.floor(-Math.log(1 - random) / lambda) % maxDays;
  }

  private generateSolicitacaoData(status: StatusSolicitacao) {
    const produtos = [
      'Notebook Dell Inspiron 15',
      'Monitor Samsung 27"',
      'Cadeira Ergonômica Presidente',
      'Mesa de Escritório L',
      'Impressora Multifuncional HP',
      'Smartphone iPhone 14',
      'Tablet iPad Air',
      'Projetor Epson 3500 Lumens',
      'Webcam Logitech 4K',
      'Headset Wireless',
      'Servidor Dell PowerEdge',
      'Switch de Rede 24 Portas',
      'Licenças Adobe Creative',
      'Sistema de Videoconferência',
      'Equipamentos de Segurança'
    ];
    
    const justificativas = [
      'Necessário para expansão da equipe de desenvolvimento',
      'Substituição de equipamento com defeito',
      'Atualização tecnológica para melhorar produtividade',
      'Expansão da infraestrutura de TI',
      'Melhoria das condições de trabalho ergonômico',
      'Implementação de novo projeto estratégico',
      'Conformidade com normas de segurança',
      'Otimização de processos operacionais'
    ];
    
    const produto = produtos[Math.floor(Math.random() * produtos.length)];
    const valor = Math.random() * 15000 + 1000; // R$ 1.000 - R$ 16.000
    
    return {
      titulo: `Solicitação de ${produto}`,
      descricao: `Solicitação para aquisição de ${produto.toLowerCase()} conforme especificações técnicas em anexo.`,
      valor_estimado: Math.round(valor * 100) / 100,
      prioridade: ['baixa', 'media', 'alta', 'urgente'][Math.floor(Math.random() * 4)],
      justificativa: justificativas[Math.floor(Math.random() * justificativas.length)],
      observacoes: status === 'fila_solicitacao' ? null : 'Observações adicionais durante o processo'
    };
  }

  private generateNome(tipo: string, index: number): string {
    const nomes = [
      'Ana Silva', 'João Santos', 'Maria Oliveira', 'Pedro Costa',
      'Carla Ferreira', 'Bruno Lima', 'Juliana Alves', 'Ricardo Pereira',
      'Fernanda Rodrigues', 'Gustavo Martins', 'Patrícia Sousa', 'Lucas Barbosa',
      'Amanda Cardoso', 'Thiago Ribeiro', 'Camila Nascimento', 'Rafael Araújo'
    ];
    
    const baseNome = nomes[(index - 1) % nomes.length];
    return `${baseNome} (${tipo.charAt(0).toUpperCase() + tipo.slice(1)})`;
  }

  private generateTelefone(): string {
    return `(11) 9${Math.floor(Math.random() * 9000 + 1000)}-${Math.floor(Math.random() * 9000 + 1000)}`;
  }

  private generateCNPJ(): string {
    const base = Array.from({length: 8}, () => Math.floor(Math.random() * 10));
    return `${base.slice(0,2).join('')}.${base.slice(2,5).join('')}.${base.slice(5,8).join('')}/0001-${Math.floor(Math.random() * 90 + 10)}`;
  }

  private generateEndereco(): string {
    const ruas = ['Rua das Flores', 'Av. Paulista', 'Rua Augusta', 'Av. Brigadeiro Faria Lima'];
    return `${ruas[Math.floor(Math.random() * ruas.length)]}, ${Math.floor(Math.random() * 9999 + 1)}`;
  }

  private generateCidade(): string {
    const cidades = ['São Paulo', 'Santos', 'Campinas', 'São Bernardo do Campo'];
    return cidades[Math.floor(Math.random() * cidades.length)];
  }

  private generateCEP(): string {
    return `${Math.floor(Math.random() * 99999).toString().padStart(5, '0')}-${Math.floor(Math.random() * 999).toString().padStart(3, '0')}`;
  }

  private getDepartamentoByRole(role: Role): string {
    const departamentos = {
      admin: 'TI',
      comprador: 'Compras',
      aprovador: 'Gerência',
      solicitante: 'Operações'
    };
    return departamentos[role];
  }

  private getApprovalStatusFromSolicitacao(status: string): string {
    if (['pedido_reprovado', 'arquivado_reprovado'].includes(status)) {
      return 'rejeitado';
    } else if (['fila_solicitacao', 'validacao', 'cotacao'].includes(status)) {
      return 'pendente';
    } else {
      return 'aprovado';
    }
  }

  private generateComentarioAprovacao(status: string): string {
    const comentarios = {
      aprovado: [
        'Aprovado conforme análise técnica e orçamentária',
        'Solicitação aprovada. Proceder com a cotação.',
        'Aprovado com ressalvas. Verificar especificações técnicas.'
      ],
      rejeitado: [
        'Rejeitado. Orçamento insuficiente no período.',
        'Solicitação não atende aos critérios técnicos.',
        'Rejeitado. Aguardar próximo ciclo orçamentário.'
      ],
      pendente: [
        'Aguardando análise da diretoria.',
        'Solicitação em análise técnica.',
        'Pendente de documentação adicional.'
      ]
    };
    
    const opcoes = comentarios[status as keyof typeof comentarios] || ['Em análise'];
    return opcoes[Math.floor(Math.random() * opcoes.length)];
  }

  private getCondicoesPagamento(): string {
    return ['30 dias', '45 dias', '60 dias', 'À vista', '15 dias'][Math.floor(Math.random() * 5)];
  }

  private getMarcaPreferencial(item: string): string {
    if (item.includes('Dell')) return 'Dell';
    if (item.includes('Samsung')) return 'Samsung';
    if (item.includes('HP')) return 'HP';
    if (item.includes('Logitech')) return 'Logitech';
    
    const marcas = ['Dell', 'HP', 'Samsung', 'Logitech', 'Microsoft', 'Apple', 'Lenovo'];
    return marcas[Math.floor(Math.random() * marcas.length)];
  }

  private generateNumeroPedido(): string {
    const ano = new Date().getFullYear();
    const timestamp = Date.now();
    const numero = (timestamp % 100000).toString().padStart(5, '0');
    return `OC${ano}${numero}`;
  }

  private getPedidoStatus(solicitacaoStatus: string): string {
    const statusMap = {
      'pedido_aprovado': 'emitido',
      'contrato_oc': 'enviado',
      'pagamento': 'confirmado',
      'recebimento': 'entregue',
      'concluido': 'concluido'
    };
    return statusMap[solicitacaoStatus as keyof typeof statusMap] || 'emitido';
  }

  private getMimeType(extensao: string): string {
    const mimeTypes = {
      pdf: 'application/pdf',
      xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      jpg: 'image/jpeg',
      png: 'image/png',
      doc: 'application/msword'
    };
    return mimeTypes[extensao as keyof typeof mimeTypes] || 'application/octet-stream';
  }

  private generateDataAprovacao(dataCriacao: Date): Date {
    const diasApos = Math.floor(Math.random() * 5) + 1; // 1-5 dias após criação
    return new Date(dataCriacao.getTime() + diasApos * 24 * 60 * 60 * 1000);
  }

  private generateDataCotacao(dataCriacao: Date): Date {
    const diasApos = Math.floor(Math.random() * 7) + 2; // 2-8 dias após criação
    return new Date(dataCriacao.getTime() + diasApos * 24 * 60 * 60 * 1000);
  }

  private generateDataPedido(dataCriacao: Date): Date {
    const diasApos = Math.floor(Math.random() * 10) + 5; // 5-14 dias após criação
    return new Date(dataCriacao.getTime() + diasApos * 24 * 60 * 60 * 1000);
  }

  private generateDataAnexo(dataCriacao: Date): Date {
    const horasApos = Math.floor(Math.random() * 48); // Até 2 dias após criação
    return new Date(dataCriacao.getTime() + horasApos * 60 * 60 * 1000);
  }

  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
}

// =====================================
// CONFIGURAÇÃO E EXECUÇÃO
// =====================================

const defaultConfig: SeedConfig = {
  usuarios: {
    admin: 2,
    comprador: 5,
    aprovador: 8,
    solicitante: 35
  },
  centrosCusto: 10,
  fornecedores: 25,
  solicitacoes: {
    porStatus: {
      'fila_solicitacao': 15,
      'validacao': 8,
      'cotacao': 12,
      'cotacao_ganhadora': 6,
      'aprovacao_diretoria': 10,
      'pedido_aprovado': 20,
      'contrato_oc': 8,
      'pagamento': 12,
      'recebimento': 15,
      'concluido': 35,
      'pedido_reprovado': 4,
      'arquivado_reprovado': 3
    },
    distribucaoMeses: 6
  },
  anexos: {
    porSolicitacao: 3
  },
  performance: {
    batchSize: 10,
    parallel: true
  }
};

// Executar seeding se for chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  const seeder = new RealisticDataSeeder(defaultConfig);
  
  seeder.seed()
    .then(() => {
      console.log('🎉 Seeding concluído com sucesso!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Erro durante o seeding:', error);
      process.exit(1);
    });
}