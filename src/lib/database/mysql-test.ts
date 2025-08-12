// Teste de conexão MySQL usando Prisma
// Arquivo temporário para validar conectividade com ERP_SPB

import { PrismaClient } from './generated'

const prisma = new PrismaClient()

async function testMySQLConnection() {
  console.log('🔄 Testando conexão MySQL...')
  
  try {
    // Testar conexão básica
    await prisma.$connect()
    console.log('✅ Conexão MySQL estabelecida com sucesso!')
    
    // Testar query básica
    const result = await prisma.$queryRaw`SELECT VERSION() as version`
    console.log('📊 Versão MySQL:', result)
    
    // Verificar se tabelas existem (opcional)
    const tables = await prisma.$queryRaw`SHOW TABLES`
    console.log('📋 Tabelas existentes:', tables)
    
    return {
      success: true,
      message: 'Conexão MySQL funcionando corretamente',
      details: { result, tables }
    }
    
  } catch (error) {
    console.error('❌ Erro na conexão MySQL:', error)
    
    if (error instanceof Error) {
      // Analisar tipo de erro
      if (error.message.includes('Access denied')) {
        console.error('🔐 Erro de credenciais - verificar usuário/senha')
      } else if (error.message.includes('connect ECONNREFUSED')) {
        console.error('🌐 Erro de conectividade - verificar host/porta')
      } else if (error.message.includes('Unknown database')) {
        console.error('🗃️ Database não encontrado - verificar nome do database')
      }
    }
    
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erro desconhecido',
      details: error
    }
    
  } finally {
    await prisma.$disconnect()
    console.log('🔌 Conexão MySQL encerrada')
  }
}

// Executar teste se chamado diretamente
const isMainModule = import.meta.url === `file://${process.argv[1]}`

if (isMainModule) {
  testMySQLConnection()
    .then(result => {
      console.log('\n📋 RESULTADO DO TESTE:')
      console.log(JSON.stringify(result, null, 2))
      process.exit(result.success ? 0 : 1)
    })
    .catch(error => {
      console.error('💥 Erro inesperado:', error)
      process.exit(1)
    })
}

export default testMySQLConnection