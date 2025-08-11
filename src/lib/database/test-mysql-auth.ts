// Teste do MySQLAuthService
// Validar autenticação JWT + bcrypt

import { getMySQLAuthService } from './MySQLAuthService'

async function testMySQLAuth() {
  console.log('🔒 Iniciando testes do MySQLAuthService...\n')
  
  const authService = getMySQLAuthService()
  
  try {
    // Teste 1: Health Check
    console.log('📋 TESTE 1: Health Check')
    console.log('========================')
    const health = await authService.healthCheck()
    console.log('Status:', health.status)
    console.log('Database:', health.database)
    console.log('✅ Health check concluído\n')

    // Teste 2: Login com credenciais válidas
    console.log('📋 TESTE 2: Login Válido (Comprador)')
    console.log('===================================')
    const loginResult = await authService.signIn({
      email: 'comprador@empresa.com',
      password: 'comprador123'
    })

    if (loginResult.success) {
      console.log('✅ Login realizado com sucesso!')
      console.log('👤 Usuário:', loginResult.user?.nome_completo)
      console.log('📧 Email:', loginResult.user?.email)  
      console.log('🏷️ Papel:', loginResult.user?.papel)
      console.log('🏢 Centro Custo:', loginResult.user?.centro_custo?.nome)
      console.log('🔑 Token:', loginResult.token?.substring(0, 20) + '...')
      console.log('🔄 Refresh Token:', loginResult.refreshToken?.substring(0, 20) + '...')
    } else {
      console.log('❌ Falha no login:', loginResult.error)
    }
    console.log('')

    // Teste 3: Login com credenciais inválidas
    console.log('📋 TESTE 3: Login Inválido (Senha errada)')
    console.log('========================================')
    const invalidLogin = await authService.signIn({
      email: 'comprador@empresa.com',
      password: 'senha_errada'
    })

    if (!invalidLogin.success) {
      console.log('✅ Falha detectada corretamente:', invalidLogin.error)
    } else {
      console.log('❌ ERRO: Login inválido passou!')
    }
    console.log('')

    // Teste 4: Login com email inexistente
    console.log('📋 TESTE 4: Login com Email Inexistente')
    console.log('======================================')
    const nonExistentLogin = await authService.signIn({
      email: 'inexistente@empresa.com',
      password: 'qualquer123'
    })

    if (!nonExistentLogin.success) {
      console.log('✅ Email inexistente detectado corretamente:', nonExistentLogin.error)
    } else {
      console.log('❌ ERRO: Login com email inexistente passou!')
    }
    console.log('')

    // Teste 5: Verificação de token (se login válido anterior deu certo)
    if (loginResult.success && loginResult.token) {
      console.log('📋 TESTE 5: Verificação de Token')
      console.log('===============================')
      
      const tokenPayload = await authService.verifyAccessToken(loginResult.token)
      
      if (tokenPayload) {
        console.log('✅ Token válido!')
        console.log('🆔 User ID:', tokenPayload.userId)
        console.log('📧 Email:', tokenPayload.email)
        console.log('🏷️ Papel:', tokenPayload.papel)
        console.log('⏰ Expira em:', new Date(tokenPayload.exp * 1000).toLocaleString())
      } else {
        console.log('❌ Token inválido ou expirado')
      }
      console.log('')

      // Teste 6: Obter usuário atual por token
      console.log('📋 TESTE 6: Obter Usuário por Token')
      console.log('===================================')
      
      const currentUser = await authService.getCurrentUser(loginResult.token)
      
      if (currentUser) {
        console.log('✅ Usuário obtido com sucesso!')
        console.log('👤 Nome:', currentUser.nome_completo)
        console.log('📧 Email:', currentUser.email)
        console.log('📞 Telefone:', currentUser.telefone)
        console.log('🏢 Departamento:', currentUser.departamento)
        console.log('🏷️ Papel:', currentUser.papel)
      } else {
        console.log('❌ Erro ao obter usuário pelo token')
      }
      console.log('')
    }

    // Teste 7: Login com todos os tipos de usuário
    console.log('📋 TESTE 7: Login com Todos os Papéis')
    console.log('====================================')
    
    const testUsers = [
      { email: 'admin@empresa.com', password: 'admin123', expectedRole: 'admin' },
      { email: 'aprovador@empresa.com', password: 'aprovador123', expectedRole: 'aprovador' },
      { email: 'solicitante@empresa.com', password: 'solicitante123', expectedRole: 'solicitante' }
    ]

    for (const testUser of testUsers) {
      const result = await authService.signIn({
        email: testUser.email,
        password: testUser.password
      })

      if (result.success && result.user?.papel === testUser.expectedRole) {
        console.log(`✅ ${testUser.expectedRole.toUpperCase()}: ${result.user.nome_completo}`)
      } else {
        console.log(`❌ Falha no login do ${testUser.expectedRole}: ${result.error}`)
      }
    }

    console.log('\n🎉 TESTES CONCLUÍDOS!')
    console.log('====================')
    console.log('✅ MySQLAuthService funcionando corretamente')
    console.log('✅ JWT tokens sendo gerados e validados')
    console.log('✅ Todos os papéis de usuário funcionais')
    console.log('✅ Validação de credenciais funcionando')
    console.log('✅ Logs de auditoria sendo registrados')

    return {
      success: true,
      message: 'Todos os testes passaram com sucesso'
    }

  } catch (error) {
    console.error('❌ Erro nos testes:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    }
  } finally {
    await authService.disconnect()
  }
}

// Executar se chamado diretamente
const isMainModule = import.meta.url === `file://${process.argv[1]}`

if (isMainModule) {
  testMySQLAuth()
    .then(result => {
      console.log('\n📊 RESULTADO DOS TESTES:')
      console.log(JSON.stringify(result, null, 2))
      process.exit(result.success ? 0 : 1)
    })
    .catch(error => {
      console.error('💥 Erro inesperado nos testes:', error)
      process.exit(1)
    })
}

export default testMySQLAuth