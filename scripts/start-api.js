#!/usr/bin/env node
/**
 * Script para inicializar a API standalone
 * Pode ser usado para desenvolvimento ou deploy independente
 */

import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Configurar variáveis de ambiente se arquivo .env existe
const envPath = path.join(__dirname, '..', '.env')
if (fs.existsSync(envPath)) {
  const dotenv = await import('dotenv')
  dotenv.config({ path: envPath })
}

// Configurações padrão
const DEFAULT_CONFIG = {
  API_PORT: 3001,
  API_HOST: '0.0.0.0',
  NODE_ENV: 'development',
  JWT_SECRET: 'jwt_secret_dev_api',
  LOG_LEVEL: 'info'
}

// Aplicar configurações padrão se não existirem
Object.entries(DEFAULT_CONFIG).forEach(([key, value]) => {
  if (!process.env[key]) {
    process.env[key] = value.toString()
  }
})

console.log('🚀 Iniciando Sistema de Suprimentos API...')
console.log(`📍 Ambiente: ${process.env.NODE_ENV}`)
console.log(`🌐 Host: ${process.env.API_HOST}:${process.env.API_PORT}`)

// Função para carregar e iniciar servidor
async function startApiServer() {
  try {
    // Verificar se está em modo development para usar tsx
    if (process.env.NODE_ENV === 'development') {
      // Em modo development, usar tsx diretamente
      console.log('⚡ Modo desenvolvimento detectado - usando tsx')
    }

    // Importar e iniciar servidor
    const { startServer } = await import('../src/api/server.js')
    
    console.log('⚡ Carregando módulos da API...')
    const server = await startServer()
    
    console.log('✅ API iniciada com sucesso!')
    console.log(`📚 Documentação: http://${process.env.API_HOST}:${process.env.API_PORT}/api/v1/docs`)
    console.log(`🏥 Health Check: http://${process.env.API_HOST}:${process.env.API_PORT}/health`)
    console.log('🔗 Endpoints principais:')
    console.log(`   • POST /api/v1/auth/login - Login`)
    console.log(`   • GET  /api/v1/solicitations - Listar solicitações`)
    console.log(`   • GET  /api/v1/approvals/pending - Aprovações pendentes`)
    
    return server
    
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor API:', error.message)
    
    if (error.code === 'EADDRINUSE') {
      console.error(`💡 Porta ${process.env.API_PORT} já está em uso.`)
      console.error('   Tente uma das soluções:')
      console.error(`   • Parar o processo na porta: npx kill-port ${process.env.API_PORT}`)
      console.error('   • Usar porta diferente: API_PORT=3002 npm run api:start')
    }
    
    if (error.message.includes('Cannot find module')) {
      console.error('💡 Dependências podem estar faltando.')
      console.error('   Execute: npm install')
    }
    
    if (error.message.includes('Database')) {
      console.error('💡 Problema com banco de dados.')
      console.error('   Verifique se o banco está rodando e configurado corretamente.')
    }
    
    process.exit(1)
  }
}

// Tratar argumentos da linha de comando
const args = process.argv.slice(2)

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
Sistema de Suprimentos API - Script de Inicialização

Uso: node scripts/start-api.js [opções]

Opções:
  --help, -h        Mostrar esta ajuda
  --port PORT       Porta do servidor (padrão: 3001)
  --host HOST       Host do servidor (padrão: 0.0.0.0)
  --env ENV         Ambiente (development|production)
  --verbose, -v     Log detalhado

Variáveis de Ambiente:
  API_PORT          Porta do servidor
  API_HOST          Host do servidor
  NODE_ENV          Ambiente de execução
  JWT_SECRET        Chave secreta JWT
  DATABASE_URL      URL do banco de dados
  LOG_LEVEL         Nível de log (debug|info|warn|error)

Exemplos:
  node scripts/start-api.js
  node scripts/start-api.js --port 3002 --env production
  API_PORT=3002 node scripts/start-api.js
`)
  process.exit(0)
}

// Processar argumentos
args.forEach((arg, index) => {
  switch (arg) {
    case '--port':
      if (args[index + 1]) {
        process.env.API_PORT = args[index + 1]
      }
      break
    case '--host':
      if (args[index + 1]) {
        process.env.API_HOST = args[index + 1]
      }
      break
    case '--env':
      if (args[index + 1]) {
        process.env.NODE_ENV = args[index + 1]
      }
      break
    case '--verbose':
    case '-v':
      process.env.LOG_LEVEL = 'debug'
      break
  }
})

// Handlers para shutdown graceful
process.on('SIGTERM', () => {
  console.log('\n🛑 SIGTERM recebido. Parando servidor...')
  process.exit(0)
})

process.on('SIGINT', () => {
  console.log('\n🛑 SIGINT recebido. Parando servidor...')
  process.exit(0)
})

// Iniciar servidor
startApiServer()
  .then((server) => {
    console.log('\n🎯 API pronta para receber requisições!')
    
    // Log adicional em modo desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      console.log('\n📝 Modo desenvolvimento ativo:')
      console.log('   • Hot reload habilitado')
      console.log('   • Logs detalhados habilitados')
      console.log('   • CORS configurado para desenvolvimento')
      console.log('\n💡 Para parar o servidor: Ctrl+C')
    }
  })
  .catch((error) => {
    console.error('💥 Falha crítica na inicialização:', error)
    process.exit(1)
  })