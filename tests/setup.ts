// Setup global para testes
import '@testing-library/jest-dom';

// Mock do localStorage para testes de browser
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

// Mock do fetch global
global.fetch = jest.fn();

// Mock de variáveis de ambiente para testes
process.env = {
  ...process.env,
  NODE_ENV: 'test',
  DATABASE_URL: 'mysql://test:test@localhost:3306/test_db',
  JWT_SECRET: 'test_jwt_secret',
  VITE_DEMO_MODE: 'true',
  VITE_TEST_MODE: 'true'
};

// Setup de timeout global
jest.setTimeout(30000);

// Hook para limpar mocks após cada teste
afterEach(() => {
  jest.clearAllMocks();
  localStorageMock.clear();
});

// Hook para setup antes de todos os testes
beforeAll(() => {
  // Configurações globais aqui
});

// Hook para teardown após todos os testes
afterAll(() => {
  // Limpeza global aqui
});