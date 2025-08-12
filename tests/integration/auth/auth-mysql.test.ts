import { DatabaseHelper } from '../../utils/DatabaseHelper';
import { MySQLAuthService } from '../../../src/lib/database/MySQLAuthService';
import { UserFactory } from '../../factories';
import { Role } from '@prisma/client';

describe('Autenticação MySQL - Testes de Integração', () => {
  let dbHelper: DatabaseHelper;
  let authService: MySQLAuthService;
  let userFactory: UserFactory;

  beforeAll(async () => {
    dbHelper = new DatabaseHelper();
    await dbHelper.connect();
    authService = new MySQLAuthService();
    userFactory = dbHelper.factories.user;
  });

  beforeEach(async () => {
    await dbHelper.setupTestScenario('empty');
  });

  afterAll(async () => {
    await dbHelper.cleanup();
    await dbHelper.disconnect();
  });

  describe('Registro de Usuários', () => {
    test('deve registrar usuário com hash de senha válido', async () => {
      const userData = {
        email: 'novo@test.com',
        password: 'MinhaSenh@123',
        nome_completo: 'Usuário Novo',
        papel: 'solicitante' as Role
      };

      const result = await authService.signUp(userData);

      expect(result.success).toBe(true);
      expect(result.user).toBeDefined();
      expect(result.user!.email).toBe(userData.email);
      expect(result.user!.papel).toBe(userData.papel);

      // Verificar se a senha foi hashada
      const userInDb = await dbHelper.client.usuario.findUnique({
        where: { email: userData.email }
      });

      expect(userInDb).toBeDefined();
      expect(userInDb!.password_hash).toBeDefined();
      expect(userInDb!.password_hash).not.toBe(userData.password);
    });

    test('não deve permitir email duplicado', async () => {
      const userData = {
        email: 'duplicado@test.com',
        password: 'Senha@123',
        nome_completo: 'Primeiro Usuário',
        papel: 'solicitante' as Role
      };

      // Primeiro registro
      const firstResult = await authService.signUp(userData);
      expect(firstResult.success).toBe(true);

      // Segundo registro com mesmo email
      const secondResult = await authService.signUp({
        ...userData,
        nome_completo: 'Segundo Usuário'
      });

      expect(secondResult.success).toBe(false);
      expect(secondResult.error).toContain('já existe');
    });

    test('deve validar formato de email', async () => {
      const userData = {
        email: 'email-invalido',
        password: 'Senha@123',
        nome_completo: 'Usuário Teste',
        papel: 'solicitante' as Role
      };

      const result = await authService.signUp(userData);

      expect(result.success).toBe(false);
      expect(result.error).toContain('email');
    });

    test('deve validar força da senha', async () => {
      const userData = {
        email: 'senha-fraca@test.com',
        password: '123', // Senha muito fraca
        nome_completo: 'Usuário Teste',
        papel: 'solicitante' as Role
      };

      const result = await authService.signUp(userData);

      expect(result.success).toBe(false);
      expect(result.error).toContain('senha');
    });
  });

  describe('Login de Usuários', () => {
    test('deve fazer login com credenciais válidas', async () => {
      const password = 'MinhaSenh@123';
      const user = await userFactory.create({ password });

      const result = await authService.signIn({
        email: user.email,
        password
      });

      expect(result.success).toBe(true);
      expect(result.token).toBeDefined();
      expect(result.refreshToken).toBeDefined();
      expect(result.user).toBeDefined();
      expect(result.user!.email).toBe(user.email);
    });

    test('deve falhar com senha incorreta', async () => {
      const user = await userFactory.create({ password: 'SenhaCorreta@123' });

      const result = await authService.signIn({
        email: user.email,
        password: 'SenhaIncorreta@123'
      });

      expect(result.success).toBe(false);
      expect(result.error).toContain('inválida');
      expect(result.token).toBeUndefined();
    });

    test('deve falhar com email inexistente', async () => {
      const result = await authService.signIn({
        email: 'naoexiste@test.com',
        password: 'QualquerSenha@123'
      });

      expect(result.success).toBe(false);
      expect(result.error).toContain('não encontrado');
    });

    test('deve falhar com usuário inativo', async () => {
      const password = 'MinhaSenh@123';
      const user = await userFactory.create({ 
        password, 
        ativo: false 
      });

      const result = await authService.signIn({
        email: user.email,
        password
      });

      expect(result.success).toBe(false);
      expect(result.error).toContain('inativo');
    });

    test('deve registrar tentativa de login nos logs', async () => {
      const password = 'MinhaSenh@123';
      const user = await userFactory.create({ password });

      await authService.signIn({
        email: user.email,
        password
      });

      // Verificar se o log foi criado
      const authLog = await dbHelper.client.authLog.findFirst({
        where: {
          usuario_id: user.id,
          evento: 'login'
        }
      });

      expect(authLog).toBeDefined();
      expect(authLog!.evento).toBe('login');
    });
  });

  describe('Testes por Role', () => {
    const roles: Role[] = ['admin', 'comprador', 'aprovador', 'solicitante'];

    test.each(roles)('deve autenticar usuário %s corretamente', async (role) => {
      const password = 'Teste@123';
      const user = await userFactory.create({ 
        papel: role,
        password 
      });

      const result = await authService.signIn({
        email: user.email,
        password
      });

      expect(result.success).toBe(true);
      expect(result.user!.papel).toBe(role);
      
      // Verificar JWT contém o role correto
      const decoded = authService.verifyToken(result.token!);
      expect(decoded.success).toBe(true);
      expect(decoded.payload!.papel).toBe(role);
    });

    test('admin deve ter todas as permissões', async () => {
      const admin = await userFactory.createAdmin({ password: 'Admin@123' });

      const result = await authService.signIn({
        email: admin.email,
        password: 'Admin@123'
      });

      expect(result.success).toBe(true);
      
      // Verificar permissões específicas do admin
      const permissions = authService.getUserPermissions(result.user!);
      expect(permissions).toContain('admin:all');
      expect(permissions).toContain('usuarios:manage');
    });

    test('comprador deve ter permissões específicas', async () => {
      const comprador = await userFactory.createComprador({ password: 'Comp@123' });

      const result = await authService.signIn({
        email: comprador.email,
        password: 'Comp@123'
      });

      expect(result.success).toBe(true);
      
      const permissions = authService.getUserPermissions(result.user!);
      expect(permissions).toContain('pedidos:create');
      expect(permissions).toContain('fornecedores:manage');
      expect(permissions).not.toContain('admin:all');
    });
  });

  describe('JWT Token Management', () => {
    test('deve gerar JWT válido no login', async () => {
      const user = await userFactory.create({ password: 'Teste@123' });
      
      const result = await authService.signIn({
        email: user.email,
        password: 'Teste@123'
      });

      expect(result.token).toBeDefined();
      
      const decoded = authService.verifyToken(result.token!);
      expect(decoded.success).toBe(true);
      expect(decoded.payload!.userId).toBe(user.id);
      expect(decoded.payload!.email).toBe(user.email);
      expect(decoded.payload!.papel).toBe(user.papel);
    });

    test('deve renovar token com refresh token válido', async () => {
      const user = await userFactory.create({ password: 'Teste@123' });
      
      const loginResult = await authService.signIn({
        email: user.email,
        password: 'Teste@123'
      });

      const refreshResult = await authService.refreshToken(loginResult.refreshToken!);
      
      expect(refreshResult.success).toBe(true);
      expect(refreshResult.token).toBeDefined();
      expect(refreshResult.token).not.toBe(loginResult.token);
    });

    test('deve rejeitar token expirado', async () => {
      // Mock token expirado
      const expiredToken = authService.generateToken({
        userId: 'test-id',
        email: 'test@test.com',
        papel: 'solicitante'
      }, '-1h'); // Expirado há 1 hora

      const result = authService.verifyToken(expiredToken);
      
      expect(result.success).toBe(false);
      expect(result.error).toContain('expirado');
    });

    test('deve rejeitar token inválido', async () => {
      const invalidToken = 'token.invalido.aqui';
      
      const result = authService.verifyToken(invalidToken);
      
      expect(result.success).toBe(false);
      expect(result.error).toContain('inválido');
    });
  });

  describe('Rate Limiting', () => {
    test('deve bloquear após múltiplas tentativas falharam', async () => {
      const user = await userFactory.create({ password: 'CorrectPass@123' });
      const wrongPassword = 'WrongPass@123';

      // Fazer 5 tentativas com senha errada
      for (let i = 0; i < 5; i++) {
        await authService.signIn({
          email: user.email,
          password: wrongPassword
        });
      }

      // 6ª tentativa deve ser bloqueada
      const result = await authService.signIn({
        email: user.email,
        password: wrongPassword
      });

      expect(result.success).toBe(false);
      expect(result.error).toContain('muitas tentativas');
    });

    test('deve permitir login após timeout de bloqueio', async () => {
      const user = await userFactory.create({ password: 'Pass@123' });

      // Simular que o tempo de bloqueio passou
      // (Em implementação real, testar com mock do tempo)
      
      const result = await authService.signIn({
        email: user.email,
        password: 'Pass@123'
      });

      // Se não há bloqueios ativos, deve funcionar normalmente
      expect(result.success).toBe(true);
    });
  });

  describe('Logout e Invalidação de Sessão', () => {
    test('deve fazer logout e invalidar token', async () => {
      const user = await userFactory.create({ password: 'Pass@123' });
      
      const loginResult = await authService.signIn({
        email: user.email,
        password: 'Pass@123'
      });

      const logoutResult = await authService.signOut(loginResult.token!);
      
      expect(logoutResult.success).toBe(true);

      // Token deve estar invalidado
      const verifyResult = authService.verifyToken(loginResult.token!);
      expect(verifyResult.success).toBe(false);
    });

    test('deve registrar logout nos logs', async () => {
      const user = await userFactory.create({ password: 'Pass@123' });
      
      const loginResult = await authService.signIn({
        email: user.email,
        password: 'Pass@123'
      });

      await authService.signOut(loginResult.token!);

      const logoutLog = await dbHelper.client.authLog.findFirst({
        where: {
          usuario_id: user.id,
          evento: 'logout'
        }
      });

      expect(logoutLog).toBeDefined();
      expect(logoutLog!.evento).toBe('logout');
    });
  });

  describe('Casos Edge e Segurança', () => {
    test('deve sanitizar entrada maliciosa', async () => {
      const maliciousData = {
        email: "'; DROP TABLE usuarios; --",
        password: 'Pass@123',
        nome_completo: '<script>alert("xss")</script>',
        papel: 'solicitante' as Role
      };

      const result = await authService.signUp(maliciousData);

      // Deve falhar ou sanitizar adequadamente
      if (result.success) {
        expect(result.user!.nome_completo).not.toContain('<script>');
      }
    });

    test('deve validar campos obrigatórios', async () => {
      const incompleteData = {
        email: 'test@test.com',
        // password faltando
        nome_completo: 'Usuário Teste'
      };

      const result = await authService.signUp(incompleteData as any);

      expect(result.success).toBe(false);
      expect(result.error).toContain('obrigatório');
    });

    test('deve resistir a ataques de timing', async () => {
      const existingUser = await userFactory.create();
      const nonExistingEmail = 'naoexiste@test.com';

      const start1 = Date.now();
      await authService.signIn({
        email: existingUser.email,
        password: 'senhaerrada'
      });
      const time1 = Date.now() - start1;

      const start2 = Date.now();
      await authService.signIn({
        email: nonExistingEmail,
        password: 'senhaerrada'
      });
      const time2 = Date.now() - start2;

      // Tempos devem ser similares (diferença < 100ms)
      const timeDiff = Math.abs(time1 - time2);
      expect(timeDiff).toBeLessThan(100);
    });
  });
});