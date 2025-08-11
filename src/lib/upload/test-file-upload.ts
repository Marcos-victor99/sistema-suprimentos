/**
 * Teste do sistema de upload de arquivos
 * Valida LocalFileStorage e integração com Prisma
 */

import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { LocalFileStorage } from './LocalFileStorage'
import { getPrismaClient } from '../database/prisma-client'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function createTestFile(): Promise<Express.Multer.File> {
  const testContent = 'Conteúdo de teste para validar sistema de upload'
  const testFilePath = path.join(__dirname, 'test-file.txt')
  
  await fs.writeFile(testFilePath, testContent)
  
  const stats = await fs.stat(testFilePath)
  
  // Simular objeto Multer.File
  return {
    fieldname: 'file',
    originalname: 'documento-teste.txt',
    encoding: '7bit',
    mimetype: 'text/plain',
    destination: path.dirname(testFilePath),
    filename: 'test-file.txt',
    path: testFilePath,
    size: stats.size,
    buffer: Buffer.from(testContent),
    stream: null as any
  }
}

async function testFileUpload() {
  console.log('🧪 [Test] Iniciando testes do sistema de upload...')
  
  try {
    // 1. Testar conexão com banco
    console.log('📊 [Test] Testando conexão com banco de dados...')
    const prisma = getPrismaClient()
    await prisma.$queryRaw`SELECT 1 as test`
    console.log('✅ [Test] Conexão com banco OK')

    // 2. Criar instância do LocalFileStorage
    console.log('📁 [Test] Criando instância do LocalFileStorage...')
    const fileStorage = LocalFileStorage.getInstance()
    console.log('✅ [Test] LocalFileStorage criado')

    // 3. Criar arquivo de teste
    console.log('📝 [Test] Criando arquivo de teste...')
    const testFile = await createTestFile()
    console.log('✅ [Test] Arquivo de teste criado:', testFile.originalname)

    // 4. Testar processamento de upload
    console.log('⬆️  [Test] Processando upload do arquivo...')
    const uploadResult = await fileStorage.processFileUpload(testFile, {
      category: 'test',
      description: 'Arquivo de teste do sistema',
      uploadedBy: 'test-user'
    })

    if (uploadResult.success) {
      console.log('✅ [Test] Upload processado com sucesso')
      console.log('📋 [Test] Detalhes do arquivo:')
      console.log(`   ID: ${uploadResult.file.id}`)
      console.log(`   Nome original: ${uploadResult.file.originalName}`)
      console.log(`   Tamanho: ${uploadResult.file.size} bytes`)
      console.log(`   URL: ${uploadResult.file.url}`)
    } else {
      throw new Error(`Falha no upload: ${uploadResult.error}`)
    }

    // 5. Testar busca de informações do arquivo
    console.log('🔍 [Test] Testando busca de informações do arquivo...')
    const fileInfo = await fileStorage.getFileInfo(uploadResult.file.id)
    
    if (fileInfo.success && fileInfo.data) {
      console.log('✅ [Test] Informações do arquivo recuperadas com sucesso')
      console.log(`   Nome: ${fileInfo.data.originalName}`)
      console.log(`   MIME Type: ${fileInfo.data.mimeType}`)
    } else {
      throw new Error(`Falha ao buscar informações: ${fileInfo.error}`)
    }

    // 6. Testar listagem de arquivos
    console.log('📋 [Test] Testando listagem de arquivos...')
    const filesList = await fileStorage.listFiles({
      mimeType: 'text/plain',
      limit: 5
    })

    if (filesList.success && filesList.data) {
      console.log(`✅ [Test] Listagem retornou ${filesList.data.length} arquivo(s)`)
    } else {
      throw new Error(`Falha na listagem: ${filesList.error}`)
    }

    // 7. Testar geração de URL de download
    console.log('🔗 [Test] Testando geração de URL de download...')
    const downloadUrl = await fileStorage.generateDownloadUrl(uploadResult.file.id, 3600)
    
    if (downloadUrl.success && downloadUrl.data) {
      console.log('✅ [Test] URL de download gerada com sucesso')
      console.log(`   URL: ${downloadUrl.data.url}`)
      console.log(`   Expira em: ${downloadUrl.data.expiresAt}`)
    } else {
      throw new Error(`Falha ao gerar URL: ${downloadUrl.error}`)
    }

    // 8. Validar registro no banco de dados
    console.log('💾 [Test] Validando registro no banco de dados...')
    const dbRecord = await prisma.arquivo.findUnique({
      where: { id: uploadResult.file.id }
    })

    if (dbRecord) {
      console.log('✅ [Test] Registro encontrado no banco de dados')
      console.log(`   ID: ${dbRecord.id}`)
      console.log(`   Nome original: ${dbRecord.nome_original}`)
      console.log(`   Tamanho: ${dbRecord.tamanho} bytes`)
    } else {
      throw new Error('Registro não encontrado no banco de dados')
    }

    // 9. Testar exclusão do arquivo
    console.log('🗑️  [Test] Testando exclusão do arquivo...')
    const deleteResult = await fileStorage.deleteFile(uploadResult.file.id)
    
    if (deleteResult.success) {
      console.log('✅ [Test] Arquivo deletado com sucesso')
    } else {
      throw new Error(`Falha na exclusão: ${deleteResult.error}`)
    }

    // 10. Confirmar exclusão no banco
    console.log('🔍 [Test] Confirmando exclusão no banco de dados...')
    const deletedRecord = await prisma.arquivo.findUnique({
      where: { id: uploadResult.file.id }
    })

    if (!deletedRecord) {
      console.log('✅ [Test] Confirmado: registro removido do banco de dados')
    } else {
      throw new Error('Registro ainda existe no banco após exclusão')
    }

    // 11. Limpeza: remover arquivo de teste
    console.log('🧹 [Test] Removendo arquivos temporários...')
    try {
      await fs.unlink(testFile.path)
      console.log('✅ [Test] Arquivo de teste removido')
    } catch (error) {
      console.warn('⚠️  [Test] Arquivo de teste já foi removido')
    }

    console.log('\n🎉 [Test] Todos os testes do sistema de upload APROVADOS! ✅')
    
    return {
      success: true,
      message: 'Todos os testes passaram com sucesso',
      testsExecuted: 10,
      details: {
        databaseConnection: true,
        fileUpload: true,
        fileRetrieval: true,
        fileListing: true,
        downloadUrl: true,
        databaseValidation: true,
        fileDeletion: true,
        cleanup: true
      }
    }

  } catch (error) {
    console.error('\n❌ [Test] ERRO nos testes de upload:', error.message)
    console.error('Stack trace:', error.stack)
    
    return {
      success: false,
      error: error.message,
      testsExecuted: 'interrupted'
    }
  }
}

// Função para testar o servidor de arquivos (simulado)
async function testFileServer() {
  console.log('\n🖥️  [Test] Testando componentes do servidor de arquivos...')
  
  try {
    // Teste de importação dos componentes do servidor
    const { StaticFileServer } = await import('../server/static-file-server')
    const { AppServer } = await import('../server/app-server')
    
    console.log('✅ [Test] StaticFileServer importado com sucesso')
    console.log('✅ [Test] AppServer importado com sucesso')
    
    // Teste de criação de instância (sem inicializar)
    const staticServer = new StaticFileServer({ 
      enableSecurity: false, 
      enableRateLimit: false 
    })
    console.log('✅ [Test] StaticFileServer instanciado com sucesso')
    
    const appServer = new AppServer()
    console.log('✅ [Test] AppServer instanciado com sucesso')
    
    console.log('✅ [Test] Componentes do servidor validados com sucesso')
    
    return { success: true }
    
  } catch (error) {
    console.error('❌ [Test] Erro nos componentes do servidor:', error.message)
    return { success: false, error: error.message }
  }
}

// Executar testes se o arquivo for chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  async function runTests() {
    console.log('🚀 [Test] Sistema de Upload - Bateria de Testes Completa')
    console.log('=' .repeat(60))
    
    const startTime = Date.now()
    
    // Executar testes de upload
    const uploadResult = await testFileUpload()
    
    // Executar testes de servidor
    const serverResult = await testFileServer()
    
    const endTime = Date.now()
    const duration = (endTime - startTime) / 1000
    
    console.log('\n' + '=' .repeat(60))
    console.log('📊 [Test] RESUMO DOS TESTES')
    console.log('=' .repeat(60))
    console.log(`⏱️  Duração total: ${duration.toFixed(2)}s`)
    console.log(`📁 Upload System: ${uploadResult.success ? '✅ PASSOU' : '❌ FALHOU'}`)
    console.log(`🖥️  Server Components: ${serverResult.success ? '✅ PASSOU' : '❌ FALHOU'}`)
    
    if (uploadResult.success && serverResult.success) {
      console.log('\n🎉 TODOS OS TESTES APROVADOS! Sistema pronto para produção.')
      process.exit(0)
    } else {
      console.log('\n❌ ALGUNS TESTES FALHARAM. Verificar logs acima.')
      process.exit(1)
    }
  }
  
  runTests().catch(error => {
    console.error('❌ [Test] Erro fatal nos testes:', error)
    process.exit(1)
  })
}

export { testFileUpload, testFileServer }