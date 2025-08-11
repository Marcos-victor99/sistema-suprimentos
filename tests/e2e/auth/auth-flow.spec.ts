import { test, expect } from '@playwright/test';
import { DatabaseHelper } from '../../utils/DatabaseHelper';

test.describe('Fluxo de Autenticação E2E', () => {
  let dbHelper: DatabaseHelper;

  test.beforeAll(async () => {
    dbHelper = new DatabaseHelper();
    await dbHelper.connect();
    await dbHelper.setupTestScenario('basic');
  });

  test.afterAll(async () => {
    await dbHelper.cleanup();
    await dbHelper.disconnect();
  });

  test.describe('Login com Diferentes Roles', () => {
    const testUsers = [
      { role: 'admin', email: 'admin@test.com', redirectPath: '/compradores/dashboard' },
      { role: 'comprador', email: 'comprador@test.com', redirectPath: '/compradores/dashboard' },
      { role: 'aprovador', email: 'aprovador@test.com', redirectPath: '/aprovacoes' },
      { role: 'solicitante', email: 'solicitante@test.com', redirectPath: '/minhas-solicitacoes' }
    ];

    for (const { role, email, redirectPath } of testUsers) {
      test(`deve fazer login como ${role} e redirecionar corretamente`, async ({ page }) => {
        // Ir para página de login
        await page.goto('/login/comprador');
        
        // Preencher credenciais
        await page.fill('[data-testid="email-input"]', email);
        await page.fill('[data-testid="password-input"]', 'Test@123');
        
        // Submeter login
        await page.click('[data-testid="login-button"]');
        
        // Verificar redirecionamento baseado na role
        await expect(page).toHaveURL(new RegExp(redirectPath.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')));
        
        // Verificar elementos específicos da role
        await expect(page.locator('[data-testid="user-menu"]')).toBeVisible();
        
        // Verificar nome do usuário no menu
        const userMenu = page.locator('[data-testid="user-menu"]');
        await expect(userMenu).toContainText(role, { ignoreCase: true });
        
        // Verificar se elementos específicos da role estão visíveis
        if (role === 'admin' || role === 'comprador') {
          await expect(page.locator('[data-testid="sidebar-navigation"]')).toBeVisible();
          await expect(page.locator('[data-testid="orders-menu"]')).toBeVisible();
        }
        
        if (role === 'admin') {
          await expect(page.locator('[data-testid="admin-menu"]')).toBeVisible();
        } else {
          await expect(page.locator('[data-testid="admin-menu"]')).not.toBeVisible();
        }
      });
    }
  });

  test.describe('Validações de Login', () => {
    test('deve mostrar erro para credenciais inválidas', async ({ page }) => {
      await page.goto('/login/comprador');
      
      // Credenciais incorretas
      await page.fill('[data-testid="email-input"]', 'inexistente@test.com');
      await page.fill('[data-testid="password-input"]', 'SenhaErrada@123');
      
      await page.click('[data-testid="login-button"]');
      
      // Verificar mensagem de erro
      await expect(page.locator('[data-testid="error-message"]')).toBeVisible();
      await expect(page.locator('[data-testid="error-message"]'))
        .toContainText(/usuário não encontrado|credenciais inválidas/i);
    });

    test('deve validar campos obrigatórios', async ({ page }) => {
      await page.goto('/login/comprador');
      
      // Tentar submeter sem preencher
      await page.click('[data-testid="login-button"]');
      
      // Verificar validação HTML5 ou mensagens customizadas
      const emailInput = page.locator('[data-testid="email-input"]');
      const isInvalid = await emailInput.evaluate(el => !el.checkValidity());
      expect(isInvalid).toBe(true);
    });

    test('deve mostrar/ocultar senha', async ({ page }) => {
      await page.goto('/login/comprador');
      
      const passwordInput = page.locator('[data-testid="password-input"]');
      const toggleButton = page.locator('[data-testid="password-toggle"]');
      
      // Inicialmente tipo password
      await expect(passwordInput).toHaveAttribute('type', 'password');
      
      // Clicar para mostrar
      await toggleButton.click();
      await expect(passwordInput).toHaveAttribute('type', 'text');
      
      // Clicar para ocultar novamente
      await toggleButton.click();
      await expect(passwordInput).toHaveAttribute('type', 'password');
    });

    test('deve bloquear após múltiplas tentativas falharam', async ({ page }) => {
      await page.goto('/login/comprador');
      
      const email = 'comprador@test.com';
      const wrongPassword = 'SenhaErrada@123';
      
      // Fazer 5 tentativas com senha errada
      for (let i = 0; i < 5; i++) {
        await page.fill('[data-testid="email-input"]', email);
        await page.fill('[data-testid="password-input"]', wrongPassword);
        await page.click('[data-testid="login-button"]');
        
        // Aguardar resposta
        await page.waitForTimeout(1000);
      }
      
      // 6ª tentativa deve mostrar bloqueio
      await page.fill('[data-testid="email-input"]', email);
      await page.fill('[data-testid="password-input"]', wrongPassword);
      await page.click('[data-testid="login-button"]');
      
      await expect(page.locator('[data-testid="error-message"]'))
        .toContainText(/muitas tentativas|bloqueado/i);
    });
  });

  test.describe('Fluxo de Logout', () => {
    test('deve fazer logout e redirecionar para login', async ({ page }) => {
      // Login primeiro
      await page.goto('/login/comprador');
      await page.fill('[data-testid="email-input"]', 'comprador@test.com');
      await page.fill('[data-testid="password-input"]', 'Test@123');
      await page.click('[data-testid="login-button"]');
      
      // Verificar que logou
      await expect(page).toHaveURL(/\/compradores\/dashboard/);
      
      // Fazer logout
      await page.click('[data-testid="user-menu"]');
      await page.click('[data-testid="logout-button"]');
      
      // Verificar redirecionamento
      await expect(page).toHaveURL(/\/login/);
      
      // Verificar que não consegue acessar área protegida
      await page.goto('/compradores/dashboard');
      await expect(page).toHaveURL(/\/login/);
    });

    test('deve limpar dados de sessão no logout', async ({ page }) => {
      // Login
      await page.goto('/login/comprador');
      await page.fill('[data-testid="email-input"]', 'comprador@test.com');
      await page.fill('[data-testid="password-input"]', 'Test@123');
      await page.click('[data-testid="login-button"]');
      
      // Verificar localStorage tem dados
      const tokenBefore = await page.evaluate(() => localStorage.getItem('token'));
      expect(tokenBefore).toBeTruthy();
      
      // Logout
      await page.click('[data-testid="user-menu"]');
      await page.click('[data-testid="logout-button"]');
      
      // Verificar localStorage foi limpo
      const tokenAfter = await page.evaluate(() => localStorage.getItem('token'));
      expect(tokenAfter).toBeFalsy();
    });
  });

  test.describe('Proteção de Rotas', () => {
    test('deve redirecionar usuário não autenticado', async ({ page }) => {
      // Tentar acessar área protegida sem login
      await page.goto('/compradores/dashboard');
      
      // Deve redirecionar para login
      await expect(page).toHaveURL(/\/login/);
    });

    test('deve manter redirecionamento após login', async ({ page }) => {
      // Tentar acessar URL específica
      await page.goto('/compradores/solicitacoes');
      
      // Redirecionado para login
      await expect(page).toHaveURL(/\/login/);
      
      // Fazer login
      await page.fill('[data-testid="email-input"]', 'comprador@test.com');
      await page.fill('[data-testid="password-input"]', 'Test@123');
      await page.click('[data-testid="login-button"]');
      
      // Deve redirecionar para URL original
      await expect(page).toHaveURL(/\/compradores\/solicitacoes/);
    });

    test('deve bloquear acesso a áreas não autorizadas por role', async ({ page }) => {
      // Login como solicitante
      await page.goto('/login/comprador');
      await page.fill('[data-testid="email-input"]', 'solicitante@test.com');
      await page.fill('[data-testid="password-input"]', 'Test@123');
      await page.click('[data-testid="login-button"]');
      
      // Tentar acessar área de admin
      await page.goto('/admin/usuarios');
      
      // Deve mostrar acesso negado ou redirecionar
      const currentUrl = page.url();
      expect(currentUrl).not.toContain('/admin/usuarios');
    });
  });

  test.describe('Renovação Automática de Token', () => {
    test('deve renovar token automaticamente quando próximo da expiração', async ({ page }) => {
      // Login
      await page.goto('/login/comprador');
      await page.fill('[data-testid="email-input"]', 'comprador@test.com');
      await page.fill('[data-testid="password-input"]', 'Test@123');
      await page.click('[data-testid="login-button"]');
      
      // Obter token inicial
      const initialToken = await page.evaluate(() => localStorage.getItem('token'));
      expect(initialToken).toBeTruthy();
      
      // Simular token próximo da expiração (mockear se necessário)
      await page.evaluate(() => {
        // Mock de token com expiração próxima
        const nearExpiredToken = 'mock.token.near.expiration';
        localStorage.setItem('token', nearExpiredToken);
      });
      
      // Fazer requisição que deve trigger renovação
      await page.reload();
      
      // Aguardar renovação automática
      await page.waitForTimeout(2000);
      
      // Verificar se token foi renovado
      const renewedToken = await page.evaluate(() => localStorage.getItem('token'));
      expect(renewedToken).toBeTruthy();
      expect(renewedToken).not.toBe('mock.token.near.expiration');
    });
  });

  test.describe('Acessibilidade e UX', () => {
    test('deve ter navegação por teclado funcional', async ({ page }) => {
      await page.goto('/login/comprador');
      
      // Navegar por Tab
      await page.press('body', 'Tab');
      await expect(page.locator('[data-testid="email-input"]')).toBeFocused();
      
      await page.press('[data-testid="email-input"]', 'Tab');
      await expect(page.locator('[data-testid="password-input"]')).toBeFocused();
      
      await page.press('[data-testid="password-input"]', 'Tab');
      await expect(page.locator('[data-testid="login-button"]')).toBeFocused();
      
      // Enter deve submeter
      await page.fill('[data-testid="email-input"]', 'comprador@test.com');
      await page.fill('[data-testid="password-input"]', 'Test@123');
      await page.press('[data-testid="login-button"]', 'Enter');
      
      await expect(page).toHaveURL(/\/compradores\/dashboard/);
    });

    test('deve ter indicadores de carregamento', async ({ page }) => {
      await page.goto('/login/comprador');
      
      await page.fill('[data-testid="email-input"]', 'comprador@test.com');
      await page.fill('[data-testid="password-input"]', 'Test@123');
      
      // Interceptar request para simular demora
      await page.route('**/api/auth/login', async route => {
        await new Promise(resolve => setTimeout(resolve, 2000));
        await route.continue();
      });
      
      await page.click('[data-testid="login-button"]');
      
      // Verificar loading state
      await expect(page.locator('[data-testid="loading-spinner"]')).toBeVisible();
      await expect(page.locator('[data-testid="login-button"]')).toBeDisabled();
    });

    test('deve ser responsivo em diferentes tamanhos de tela', async ({ page, browserName }) => {
      // Testar em mobile
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/login/comprador');
      
      // Verificar layout mobile
      await expect(page.locator('[data-testid="login-form"]')).toBeVisible();
      
      // Testar em tablet
      await page.setViewportSize({ width: 768, height: 1024 });
      await expect(page.locator('[data-testid="login-form"]')).toBeVisible();
      
      // Testar em desktop
      await page.setViewportSize({ width: 1920, height: 1080 });
      await expect(page.locator('[data-testid="login-form"]')).toBeVisible();
    });
  });
});