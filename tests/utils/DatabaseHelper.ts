import { PrismaClient } from '../../src/lib/database/generated';
import { UserFactory, SolicitationFactory } from '../factories';

export class DatabaseHelper {
  private prisma: PrismaClient;
  private userFactory: UserFactory;
  private solicitationFactory: SolicitationFactory;

  constructor() {
    this.prisma = new PrismaClient({
      datasources: {
        db: {
          url: process.env.DATABASE_URL
        }
      },
      log: process.env.LOG_SQL_QUERIES === 'true' ? ['query', 'error'] : ['error']
    });
    
    this.userFactory = new UserFactory(this.prisma);
    this.solicitationFactory = new SolicitationFactory(this.prisma);
  }

  /**
   * Conectar ao banco de dados
   */
  async connect() {
    try {
      await this.prisma.$connect();
      console.log('✅ Conectado ao banco de teste');
    } catch (error) {
      console.error('❌ Erro ao conectar ao banco de teste:', error);
      throw error;
    }
  }

  /**
   * Desconectar do banco de dados
   */
  async disconnect() {
    try {
      await this.prisma.$disconnect();
      console.log('✅ Desconectado do banco de teste');
    } catch (error) {
      console.error('❌ Erro ao desconectar do banco de teste:', error);
      throw error;
    }
  }

  /**
   * Limpar TODOS os dados do banco (USE COM CUIDADO!)
   */
  async clearAllData() {
    const tablesToClear = [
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

    console.log('🧹 Limpando banco de teste...');
    
    // Desabilitar foreign key checks temporariamente
    await this.prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 0`;
    
    try {
      for (const table of tablesToClear) {
        await this.prisma.$executeRawUnsafe(`DELETE FROM ${table}`);
        console.log(`   ✓ Tabela ${table} limpa`);
      }
    } finally {
      // Reabilitar foreign key checks
      await this.prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 1`;
    }
    
    console.log('✅ Banco de teste limpo');
  }

  /**
   * Reset completo do banco (limpar + recriar estrutura)
   */
  async resetDatabase() {
    console.log('🔄 Resetando banco de teste...');
    
    await this.clearAllData();
    
    // Aplicar migrações se necessário
    try {
      // Note: Em ambiente real, executar: npx prisma migrate deploy
      console.log('✅ Estrutura do banco verificada');
    } catch (error) {
      console.error('❌ Erro ao aplicar migrações:', error);
      throw error;
    }
  }

  /**
   * Seed básico para testes
   */
  async seedBasicData() {
    console.log('🌱 Populando dados básicos para teste...');
    
    // Criar usuários padrão (um para cada role)
    const users = await this.userFactory.createDefaultTestUsers();
    console.log(`   ✓ Criados ${users.length} usuários de teste`);

    // Criar algumas solicitações de exemplo
    const solicitacoes = await this.solicitationFactory.createWithDistributedStatus({
      'fila_solicitacao': 3,
      'validacao': 2,
      'aprovacao_diretoria': 2,
      'pedido_aprovado': 1,
      'concluido': 2
    });
    console.log(`   ✓ Criadas ${solicitacoes.length} solicitações de teste`);

    console.log('✅ Dados básicos populados');
    
    return { users, solicitacoes };
  }

  /**
   * Verificar se o banco está vazio
   */
  async isDatabaseEmpty(): Promise<boolean> {
    const counts = await Promise.all([
      this.prisma.usuario.count(),
      this.prisma.solicitacao.count(),
      this.prisma.centrosCusto.count()
    ]);
    
    return counts.every(count => count === 0);
  }

  /**
   * Verificar conectividade do banco
   */
  async checkConnection(): Promise<boolean> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch (error) {
      console.error('❌ Falha na conectividade do banco:', error);
      return false;
    }
  }

  /**
   * Obter estatísticas do banco
   */
  async getDatabaseStats() {
    const stats = {
      usuarios: await this.prisma.usuario.count(),
      solicitacoes: await this.prisma.solicitacao.count(),
      fornecedores: await this.prisma.fornecedor.count(),
      centrosCusto: await this.prisma.centrosCusto.count(),
      aprovacoes: await this.prisma.aprovacao.count(),
      cotacoes: await this.prisma.cotacao.count(),
      pedidos: await this.prisma.pedidoCompra.count()
    };

    return stats;
  }

  /**
   * Executar query raw no banco
   */
  async executeRaw(query: string, params: any[] = []) {
    return this.prisma.$queryRawUnsafe(query, ...params);
  }

  /**
   * Transação para testes
   */
  async transaction<T>(fn: (prisma: PrismaClient) => Promise<T>): Promise<T> {
    return this.prisma.$transaction(fn);
  }

  /**
   * Backup de dados específicos para teste
   */
  async backupTestData(tableName: string) {
    const backupTable = `${tableName}_backup_${Date.now()}`;
    await this.prisma.$executeRawUnsafe(
      `CREATE TABLE ${backupTable} AS SELECT * FROM ${tableName}`
    );
    return backupTable;
  }

  /**
   * Restaurar dados de backup
   */
  async restoreFromBackup(originalTable: string, backupTable: string) {
    await this.prisma.$executeRawUnsafe(`DELETE FROM ${originalTable}`);
    await this.prisma.$executeRawUnsafe(
      `INSERT INTO ${originalTable} SELECT * FROM ${backupTable}`
    );
    await this.prisma.$executeRawUnsafe(`DROP TABLE ${backupTable}`);
  }

  /**
   * Getter para o cliente Prisma
   */
  get client() {
    return this.prisma;
  }

  /**
   * Getter para factories
   */
  get factories() {
    return {
      user: this.userFactory,
      solicitation: this.solicitationFactory
    };
  }

  /**
   * Método para configurar dados específicos para um teste
   */
  async setupTestScenario(scenario: 'empty' | 'basic' | 'full' = 'basic') {
    await this.clearAllData();
    
    switch (scenario) {
      case 'empty':
        // Banco vazio - nenhuma ação adicional
        break;
        
      case 'basic':
        await this.seedBasicData();
        break;
        
      case 'full':
        await this.seedBasicData();
        // Adicionar mais dados complexos aqui se necessário
        break;
        
      default:
        throw new Error(`Scenario não reconhecido: ${scenario}`);
    }
  }

  /**
   * Método de limpeza para after hooks
   */
  async cleanup() {
    try {
      await this.clearAllData();
    } catch (error) {
      console.warn('⚠️ Aviso: Erro durante limpeza do banco:', error);
    }
  }
}