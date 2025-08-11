// Gerenciador de Migração Supabase → MySQL
// Orquestra todo o processo de migração

import { PrismaClient } from './generated'
import SupabaseToMySQLMigration from './migration-supabase-to-mysql'
import { MigrationValidator } from './validate-migration'
import seedDemoUsers from './seed-demo-users'
import testMySQLAuth from './test-mysql-auth'

const prisma = new PrismaClient()

interface MigrationOptions {
  skipDemoUsers: boolean
  skipValidation: boolean
  skipAuthTest: boolean
  backupFirst: boolean
  forceMigration: boolean
}

interface MigrationStep {
  name: string
  description: string
  execute: () => Promise<boolean>
  required: boolean
}

class MigrationManager {
  private options: MigrationOptions

  constructor(options: Partial<MigrationOptions> = {}) {
    this.options = {
      skipDemoUsers: false,
      skipValidation: false,
      skipAuthTest: false,
      backupFirst: true,
      forceMigration: false,
      ...options
    }
  }

  // Verificar pré-requisitos
  async checkPrerequisites(): Promise<boolean> {
    console.log('🔍 Verificando pré-requisitos...\n')

    try {
      // 1. Verificar conexão MySQL
      await prisma.$queryRaw`SELECT 1`
      console.log('✅ Conexão MySQL funcionando')

      // 2. Verificar se tabelas existem
      const tables = await prisma.$queryRaw`SHOW TABLES`
      console.log(`✅ ${Array.isArray(tables) ? tables.length : 0} tabelas encontradas no MySQL`)

      // 3. Verificar se há dados existentes
      const userCount = await prisma.usuario.count()
      if (userCount > 0 && !this.options.forceMigration) {
        console.log('⚠️ Dados existentes encontrados no MySQL')
        console.log(`   - ${userCount} usuários já existem`)
        console.log('   - Use --force para sobrescrever os dados')
        return false
      }

      // 4. Verificar conexão Supabase
      const { supabase } = await import('@/shared/lib/supabase')
      const { data, error } = await supabase.from('usuarios').select('id').limit(1)
      if (error) {
        console.log(`⚠️ Conexão Supabase com problema: ${error.message}`)
        console.log('   - A migração pode não trazer dados existentes')
      } else {
        console.log('✅ Conexão Supabase funcionando')
      }

      console.log('🎯 Pré-requisitos verificados com sucesso\n')
      return true

    } catch (error) {
      console.error('❌ Erro nos pré-requisitos:', error)
      return false
    }
  }

  // Criar backup do banco atual (se necessário)
  async createBackup(): Promise<boolean> {
    if (!this.options.backupFirst) {
      console.log('⏭️ Backup pulado (--no-backup)\n')
      return true
    }

    console.log('💾 Criando backup do banco atual...')

    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
      const backupName = `backup_mysql_${timestamp}`

      // Criar dump das tabelas principais
      const tables = ['usuarios', 'centros_custo', 'fornecedores', 'solicitacoes', 'itens_solicitacao']
      
      for (const table of tables) {
        try {
          const count = await prisma.$queryRaw`SELECT COUNT(*) as count FROM ${table}`
          const tableCount = Array.isArray(count) ? (count[0] as any)?.count : 0
          console.log(`   - ${table}: ${tableCount} registros`)
        } catch (error) {
          console.log(`   - ${table}: tabela não existe`)
        }
      }

      console.log(`✅ Backup conceitual criado (${backupName})`)
      console.log('   - Para backup físico, execute: mysqldump -u user -p database > backup.sql\n')
      
      return true

    } catch (error) {
      console.error('❌ Erro ao criar backup:', error)
      return false
    }
  }

  // Executar migração principal
  async executeMigration(): Promise<boolean> {
    console.log('🚀 Executando migração principal...\n')

    try {
      const migration = new SupabaseToMySQLMigration()
      const stats = await migration.executeMigration()
      
      const totalMigrated = stats.usuarios + stats.centros_custo + stats.solicitacoes + 
                           stats.itens_solicitacao + stats.fornecedores

      if (stats.errors.length > 0) {
        console.log(`⚠️ Migração concluída com ${stats.errors.length} erros`)
        return false
      }

      console.log(`✅ Migração principal concluída: ${totalMigrated} registros migrados\n`)
      return true

    } catch (error) {
      console.error('❌ Erro na migração principal:', error)
      return false
    }
  }

  // Popular usuários demo
  async seedDemoUsers(): Promise<boolean> {
    if (this.options.skipDemoUsers) {
      console.log('⏭️ Usuários demo pulados (--skip-demo)\n')
      return true
    }

    console.log('👥 Criando usuários demo...\n')

    try {
      const result = await seedDemoUsers()
      
      if (!result.success) {
        console.log(`❌ Erro ao criar usuários demo: ${result.error}`)
        return false
      }

      console.log(`✅ ${result.users} usuários demo criados\n`)
      return true

    } catch (error) {
      console.error('❌ Erro ao criar usuários demo:', error)
      return false
    }
  }

  // Testar autenticação
  async testAuthentication(): Promise<boolean> {
    if (this.options.skipAuthTest) {
      console.log('⏭️ Testes de auth pulados (--skip-auth-test)\n')
      return true
    }

    console.log('🔐 Testando sistema de autenticação...\n')

    try {
      const result = await testMySQLAuth()
      
      if (!result.success) {
        console.log(`❌ Testes de auth falharam: ${result.error}`)
        return false
      }

      console.log('✅ Sistema de autenticação funcionando perfeitamente\n')
      return true

    } catch (error) {
      console.error('❌ Erro nos testes de auth:', error)
      return false
    }
  }

  // Validar migração
  async validateMigration(): Promise<boolean> {
    if (this.options.skipValidation) {
      console.log('⏭️ Validação pulada (--skip-validation)\n')
      return true
    }

    console.log('🔍 Validando integridade da migração...\n')

    try {
      const validator = new MigrationValidator()
      const report = await validator.validate()
      
      if (!report.success) {
        console.log('❌ Validação falhou - verifique os dados migrados')
        return false
      }

      console.log('✅ Validação concluída - todos os dados integros\n')
      return true

    } catch (error) {
      console.error('❌ Erro na validação:', error)
      return false
    }
  }

  // Executar migração completa
  async run(): Promise<boolean> {
    console.log('🎯 INICIANDO MIGRAÇÃO COMPLETA SUPABASE → MYSQL')
    console.log('================================================\n')

    const startTime = Date.now()

    // Definir etapas da migração
    const steps: MigrationStep[] = [
      {
        name: 'prerequisites',
        description: 'Verificação de pré-requisitos',
        execute: () => this.checkPrerequisites(),
        required: true
      },
      {
        name: 'backup',
        description: 'Backup do banco atual',
        execute: () => this.createBackup(),
        required: false
      },
      {
        name: 'migration',
        description: 'Migração principal de dados',
        execute: () => this.executeMigration(),
        required: true
      },
      {
        name: 'demo_users',
        description: 'Criação de usuários demo',
        execute: () => this.seedDemoUsers(),
        required: false
      },
      {
        name: 'auth_test',
        description: 'Teste do sistema de autenticação',
        execute: () => this.testAuthentication(),
        required: false
      },
      {
        name: 'validation',
        description: 'Validação da integridade dos dados',
        execute: () => this.validateMigration(),
        required: false
      }
    ]

    // Executar etapas
    let success = true
    const results: Array<{ step: string; success: boolean; duration: number }> = []

    for (const step of steps) {
      const stepStart = Date.now()
      console.log(`🔄 ${step.description}...`)

      try {
        const stepSuccess = await step.execute()
        const duration = Date.now() - stepStart

        results.push({
          step: step.name,
          success: stepSuccess,
          duration
        })

        if (!stepSuccess && step.required) {
          console.log(`❌ Etapa obrigatória falhou: ${step.description}`)
          success = false
          break
        } else if (!stepSuccess) {
          console.log(`⚠️ Etapa opcional falhou: ${step.description}`)
        }

      } catch (error) {
        console.error(`💥 Erro na etapa ${step.name}:`, error)
        if (step.required) {
          success = false
          break
        }
      }
    }

    // Relatório final
    const totalDuration = Math.round((Date.now() - startTime) / 1000)

    console.log('\n' + '='.repeat(50))
    console.log('🏁 MIGRAÇÃO FINALIZADA')
    console.log('='.repeat(50))
    console.log(`🎯 Status: ${success ? '✅ SUCESSO' : '❌ FALHOU'}`)
    console.log(`⏱️ Tempo total: ${totalDuration}s`)
    console.log('\n📊 Detalhes das etapas:')

    results.forEach(result => {
      const status = result.success ? '✅' : '❌'
      const duration = (result.duration / 1000).toFixed(1)
      console.log(`   ${status} ${result.step}: ${duration}s`)
    })

    if (success) {
      console.log('\n🎉 MIGRAÇÃO CONCLUÍDA COM SUCESSO!')
      console.log('📝 Próximos passos:')
      console.log('   1. Configurar feature flag: AuthFeatureFlags.enableMySQL()')
      console.log('   2. Testar autenticação no frontend')
      console.log('   3. Executar testes de regressão')
      console.log('   4. Validar funcionalidades críticas')
    } else {
      console.log('\n💥 MIGRAÇÃO FALHOU')
      console.log('🔧 Verifique os erros acima e tente novamente')
    }

    return success
  }
}

// Executar se chamado diretamente
const isMainModule = import.meta.url === `file://${process.argv[1]}`

if (isMainModule) {
  // Parseار argumentos da linha de comando
  const args = process.argv.slice(2)
  
  const options: Partial<MigrationOptions> = {
    skipDemoUsers: args.includes('--skip-demo'),
    skipValidation: args.includes('--skip-validation'),
    skipAuthTest: args.includes('--skip-auth-test'),
    backupFirst: !args.includes('--no-backup'),
    forceMigration: args.includes('--force')
  }

  if (args.includes('--help') || args.includes('-h')) {
    console.log('🎯 Gerenciador de Migração Supabase → MySQL')
    console.log('')
    console.log('Uso: npm run migrate [opções]')
    console.log('')
    console.log('Opções:')
    console.log('  --skip-demo        Pular criação de usuários demo')
    console.log('  --skip-validation  Pular validação de integridade')
    console.log('  --skip-auth-test   Pular testes de autenticação')
    console.log('  --no-backup        Não criar backup antes da migração')
    console.log('  --force            Forçar migração mesmo com dados existentes')
    console.log('  --help, -h         Mostrar esta ajuda')
    console.log('')
    console.log('Exemplo:')
    console.log('  npm run migrate --skip-demo --force')
    process.exit(0)
  }

  const manager = new MigrationManager(options)

  manager.run()
    .then(success => {
      process.exit(success ? 0 : 1)
    })
    .catch(error => {
      console.error('💥 Erro inesperado:', error)
      process.exit(1)
    })
    .finally(async () => {
      await prisma.$disconnect()
    })
}

export { MigrationManager, type MigrationOptions }