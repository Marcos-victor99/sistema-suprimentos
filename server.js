/**
 * Servidor principal da aplicação Sistema de Suprimentos
 * Integra servidor de arquivos e API endpoints
 */

import { AppServer } from './src/lib/server/app-server.ts'

// Configurar e iniciar servidor
async function startServer() {
  try {
    console.log('🚀 Iniciando Sistema de Suprimentos...')
    
    const server = new AppServer()
    await server.start()
    
    console.log('✅ Sistema iniciado com sucesso!')
    
    // Graceful shutdown
    process.on('SIGINT', () => {
      console.log('\n🛑 Encerrando servidor...')
      process.exit(0)
    })
    
    process.on('SIGTERM', () => {
      console.log('\n🛑 Encerrando servidor...')
      process.exit(0)
    })
    
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error)
    process.exit(1)
  }
}

// Iniciar servidor
startServer()