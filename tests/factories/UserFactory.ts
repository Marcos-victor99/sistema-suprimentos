import { PrismaClient, Role } from '../../src/lib/database/generated';
import bcrypt from 'bcryptjs';

export interface CreateUserData {
  email?: string;
  nome_completo?: string;
  password?: string;
  papel?: Role;
  centro_custo_id?: string;
  telefone?: string;
  departamento?: string;
  ativo?: boolean;
}

export class UserFactory {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  /**
   * Criar usuário com dados padrão
   */
  static generateUserData(overrides: Partial<CreateUserData> = {}): CreateUserData {
    const defaultData: CreateUserData = {
      email: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}@test.com`,
      nome_completo: `Usuário Teste ${Math.random().toString(36).substr(2, 6)}`,
      password: 'Test@123',
      papel: 'solicitante',
      telefone: `(11) 9${Math.floor(Math.random() * 9999)}-${Math.floor(Math.random() * 9999)}`,
      departamento: ['TI', 'Financeiro', 'RH', 'Operações', 'Comercial'][Math.floor(Math.random() * 5)],
      ativo: true
    };

    return { ...defaultData, ...overrides };
  }

  /**
   * Criar usuário no banco
   */
  async create(data: Partial<CreateUserData> = {}) {
    const userData = UserFactory.generateUserData(data);
    
    // Hash da senha
    const password_hash = userData.password 
      ? await bcrypt.hash(userData.password, parseInt(process.env.BCRYPT_ROUNDS || '4'))
      : null;

    // Se não forneceu centro_custo_id, criar um
    let centro_custo_id = userData.centro_custo_id;
    if (!centro_custo_id) {
      const centroCusto = await this.prisma.centrosCusto.create({
        data: {
          codigo: `CC_${Date.now()}`,
          nome: `Centro de Custo Teste ${Math.random().toString(36).substr(2, 6)}`,
          descricao: 'Centro de custo para testes',
          ativo: true
        }
      });
      centro_custo_id = centroCusto.id;
    }

    return this.prisma.usuario.create({
      data: {
        email: userData.email!,
        nome_completo: userData.nome_completo!,
        password_hash,
        papel: userData.papel!,
        telefone: userData.telefone,
        departamento: userData.departamento,
        centro_custo_id: centro_custo_id!,
        ativo: userData.ativo!
      },
      include: {
        centro_custo: true
      }
    });
  }

  /**
   * Criar múltiplos usuários
   */
  async createMany(count: number, baseData: Partial<CreateUserData> = {}) {
    const users = [];
    for (let i = 0; i < count; i++) {
      const user = await this.create({
        ...baseData,
        nome_completo: `${baseData.nome_completo || 'Usuário'} ${i + 1}`
      });
      users.push(user);
    }
    return users;
  }

  /**
   * Criar usuários de teste padrão (um para cada role)
   */
  async createDefaultTestUsers() {
    const roles: Role[] = ['admin', 'comprador', 'aprovador', 'solicitante'];
    const users = [];

    // Criar centro de custo padrão
    const centroCusto = await this.prisma.centrosCusto.create({
      data: {
        codigo: 'CC_TEST_001',
        nome: 'Centro de Custo Teste Principal',
        descricao: 'Centro de custo principal para testes',
        ativo: true
      }
    });

    for (const role of roles) {
      const user = await this.create({
        email: `${role}@test.com`,
        nome_completo: `${role.charAt(0).toUpperCase() + role.slice(1)} Teste`,
        password: 'Test@123',
        papel: role,
        centro_custo_id: centroCusto.id,
        departamento: role === 'admin' ? 'TI' : 'Operações'
      });
      users.push(user);
    }

    return users;
  }

  /**
   * Criar usuário comprador específico
   */
  async createComprador(data: Partial<CreateUserData> = {}) {
    return this.create({
      papel: 'comprador',
      departamento: 'Compras',
      ...data
    });
  }

  /**
   * Criar usuário aprovador específico
   */
  async createAprovador(data: Partial<CreateUserData> = {}) {
    return this.create({
      papel: 'aprovador',
      departamento: 'Gerência',
      ...data
    });
  }

  /**
   * Criar usuário solicitante específico
   */
  async createSolicitante(data: Partial<CreateUserData> = {}) {
    return this.create({
      papel: 'solicitante',
      ...data
    });
  }

  /**
   * Criar usuário admin específico
   */
  async createAdmin(data: Partial<CreateUserData> = {}) {
    return this.create({
      papel: 'admin',
      departamento: 'TI',
      ...data
    });
  }

  /**
   * Gerar credenciais válidas para testes de login
   */
  static generateLoginCredentials(role: Role = 'solicitante') {
    return {
      email: `${role}.test@empresa.com`,
      password: 'Test@123',
      nome_completo: `${role.charAt(0).toUpperCase() + role.slice(1)} Sistema`,
      papel: role
    };
  }
}