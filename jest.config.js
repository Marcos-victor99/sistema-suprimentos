/** @type {import('jest').Config} */
export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  
  // Configuração de módulos
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],

  // Configuração de arquivos de teste
  testMatch: [
    '<rootDir>/tests/**/*.test.{js,jsx,ts,tsx}',
    '<rootDir>/src/**/*.test.{js,jsx,ts,tsx}'
  ],
  
  // Ignorar node_modules exceto alguns específicos
  transformIgnorePatterns: [
    'node_modules/(?!(@testing-library|@jest))'
  ],

  // Cobertura de testes
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
    '!src/main.tsx',
    '!src/vite-env.d.ts'
  ],

  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  },

  // Configuração específica para diferentes tipos de teste
  projects: [
    {
      displayName: 'unit',
      testMatch: ['<rootDir>/src/**/*.test.{js,jsx,ts,tsx}'],
      testEnvironment: 'jsdom'
    },
    {
      displayName: 'integration',
      testMatch: ['<rootDir>/tests/integration/**/*.test.{js,jsx,ts,tsx}'],
      testEnvironment: 'node',
      // Executar testes de integração sequencialmente
      maxWorkers: 1
    }
  ],

  // Configuração de timeout
  testTimeout: 30000,

  // Configuração de ambiente
  setupFiles: ['<rootDir>/tests/env-setup.ts'],

  // Configuração do ts-jest
  extensionsToTreatAsEsm: ['.ts'],
  globals: {
    'ts-jest': {
      useESM: true
    }
  },
  
  // Transformação de arquivos
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },

  // Arquivos para ignorar
  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/dist/',
    '<rootDir>/build/'
  ],

  // Configuração de módulos CSS
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy'
  },

  // Extensões de arquivo suportadas
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],

  // Reporter personalizado
  reporters: ['default']
};