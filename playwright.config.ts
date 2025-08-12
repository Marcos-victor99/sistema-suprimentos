import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Carregar variáveis de ambiente de teste
dotenv.config({ path: path.resolve(__dirname, '.env.test') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests/e2e',
  
  /* Executar testes em paralelo em CI, sequencialmente em dev */
  fullyParallel: !process.env.CI,
  
  /* Falhar build se deixar test.only em CI */
  forbidOnly: !!process.env.CI,
  
  /* Retry em CI apenas */
  retries: process.env.CI ? 2 : 0,
  
  /* Workers baseado no ambiente */
  workers: process.env.CI ? 1 : undefined,
  
  /* Reporter */
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'playwright-report/results.json' }],
    process.env.CI ? ['github'] : ['list']
  ],
  
  /* Configurações globais */
  use: {
    /* URL base do app */
    baseURL: process.env.VITE_APP_URL || 'http://localhost:8081',
    
    /* Traces apenas em falha */
    trace: 'on-first-retry',
    
    /* Screenshots apenas em falha */
    screenshot: 'only-on-failure',
    
    /* Vídeo apenas em retry */
    video: 'retain-on-failure',
    
    /* Timeout de ações */
    actionTimeout: 10000,
    
    /* Timeout de navegação */
    navigationTimeout: 30000,
  },

  /* Configuração de projetos para diferentes browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      // Apenas executar Firefox em CI
      testIgnore: process.env.CI ? [] : ['**/*']
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      // Apenas executar Safari em CI
      testIgnore: process.env.CI ? [] : ['**/*']
    },

    /* Testes em mobile */
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
      testIgnore: ['**/*'], // Desabilitado por enquanto
    },

    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
      testIgnore: ['**/*'], // Desabilitado por enquanto
    },
  ],

  /* Servidor de desenvolvimento local */
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:8080',
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
    env: {
      NODE_ENV: 'test',
      VITE_DEMO_MODE: 'true',
      VITE_TEST_MODE: 'true'
    }
  },

  /* Timeout global para testes */
  timeout: 60000,

  /* Expect timeout */
  expect: {
    timeout: 10000
  },

  /* Configuração de output */
  outputDir: 'test-results/',
  
  /* Configurações específicas por ambiente */
  ...(process.env.NODE_ENV === 'test' && {
    globalSetup: './tests/e2e/global-setup.ts',
    globalTeardown: './tests/e2e/global-teardown.ts',
  })
});