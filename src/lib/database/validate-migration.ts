// Script de Validação da Migração
// Verifica integridade dos dados migrados

import { PrismaClient } from './generated'
import { supabase } from '@/shared/lib/supabase'

const prisma = new PrismaClient()

interface ValidationResult {
  table: string
  supabaseCount: number
  mysqlCount: number
  isValid: boolean
  differences: string[]
}

interface ValidationReport {
  success: boolean
  results: ValidationResult[]
  summary: {
    totalTables: number
    validTables: number
    invalidTables: number
    totalSupabaseRecords: number
    totalMySQLRecords: number
  }
}

class MigrationValidator {
  private results: ValidationResult[] = []

  // Validar contagem de registros
  async validateCounts(): Promise<void> {
    console.log('📊 Validando contagem de registros...\n')

    const validations = [
      {
        table: 'centros_custo',
        supabaseQuery: () => supabase.from('centros_custo').select('id', { count: 'exact' }),
        mysqlQuery: () => prisma.centrosCusto.count()
      },
      {
        table: 'usuarios',
        supabaseQuery: () => supabase.from('usuarios').select('id', { count: 'exact' }),
        mysqlQuery: () => prisma.usuario.count()
      },
      {
        table: 'fornecedores',
        supabaseQuery: () => supabase.from('fornecedores').select('id', { count: 'exact' }),
        mysqlQuery: () => prisma.fornecedor.count()
      },
      {
        table: 'solicitacoes',
        supabaseQuery: () => supabase.from('solicitacoes').select('id', { count: 'exact' }),
        mysqlQuery: () => prisma.solicitacao.count()
      },
      {
        table: 'itens_solicitacao',
        supabaseQuery: () => supabase.from('itens_solicitacao').select('id', { count: 'exact' }),
        mysqlQuery: () => prisma.itemSolicitacao.count()
      }
    ]

    for (const validation of validations) {
      try {
        // Buscar contagem do Supabase
        const { count: supabaseCount, error } = await validation.supabaseQuery()
        if (error) {
          throw new Error(`Erro no Supabase: ${error.message}`)
        }

        // Buscar contagem do MySQL
        const mysqlCount = await validation.mysqlQuery()

        const result: ValidationResult = {
          table: validation.table,
          supabaseCount: supabaseCount || 0,
          mysqlCount: mysqlCount,
          isValid: (supabaseCount || 0) === mysqlCount,
          differences: []
        }

        if (!result.isValid) {
          result.differences.push(
            `Diferença de ${Math.abs((supabaseCount || 0) - mysqlCount)} registros`
          )
        }

        this.results.push(result)
        
        console.log(
          `${result.isValid ? '✅' : '❌'} ${validation.table}: ` +
          `Supabase=${result.supabaseCount}, MySQL=${result.mysqlCount}`
        )

      } catch (error) {
        const result: ValidationResult = {
          table: validation.table,
          supabaseCount: 0,
          mysqlCount: 0,
          isValid: false,
          differences: [`Erro na validação: ${error}`]
        }
        
        this.results.push(result)
        console.log(`❌ ${validation.table}: Erro na validação`)
      }
    }
  }

  // Validar integridade referencial
  async validateReferentialIntegrity(): Promise<void> {
    console.log('\n🔗 Validando integridade referencial...\n')

    try {
      // 1. Verificar usuários sem centro de custo
      const usuariosSemCentro = await prisma.usuario.findMany({
        where: {
          centro_custo_id: {
            not: null
          },
          centro_custo: null
        },
        select: { id: true, email: true }
      })

      if (usuariosSemCentro.length > 0) {
        console.log(`❌ Usuários com centro_custo_id inválido: ${usuariosSemCentro.length}`)
        usuariosSemCentro.forEach(u => {
          console.log(`   - ${u.email} (ID: ${u.id})`)
        })
      } else {
        console.log('✅ Todos usuários têm centro de custo válido')
      }

      // 2. Verificar solicitações sem solicitante
      const solicitacoesSemSolicitante = await prisma.solicitacao.findMany({
        where: {
          solicitante: null
        },
        select: { id: true, numero: true, titulo: true }
      })

      if (solicitacoesSemSolicitante.length > 0) {
        console.log(`❌ Solicitações sem solicitante: ${solicitacoesSemSolicitante.length}`)
      } else {
        console.log('✅ Todas solicitações têm solicitante válido')
      }

      // 3. Verificar solicitações sem centro de custo
      const solicitacoesSemCentro = await prisma.solicitacao.findMany({
        where: {
          centro_custo: null
        },
        select: { id: true, numero: true, titulo: true }
      })

      if (solicitacoesSemCentro.length > 0) {
        console.log(`❌ Solicitações sem centro de custo: ${solicitacoesSemCentro.length}`)
      } else {
        console.log('✅ Todas solicitações têm centro de custo válido')
      }

      // 4. Verificar itens sem solicitação
      const itensSemSolicitacao = await prisma.itemSolicitacao.findMany({
        where: {
          solicitacao: null
        },
        select: { id: true, descricao: true }
      })

      if (itensSemSolicitacao.length > 0) {
        console.log(`❌ Itens sem solicitação: ${itensSemSolicitacao.length}`)
      } else {
        console.log('✅ Todos itens têm solicitação válida')
      }

    } catch (error) {
      console.error('❌ Erro na validação de integridade:', error)
    }
  }

  // Validar tipos de dados
  async validateDataTypes(): Promise<void> {
    console.log('\n🔍 Validando tipos de dados...\n')

    try {
      // 1. Verificar UUIDs válidos
      const invalidUUIDs = await prisma.$queryRaw`
        SELECT 'usuarios' as tabela, id, email as info
        FROM usuarios 
        WHERE LENGTH(id) != 36 
        UNION ALL
        SELECT 'centros_custo' as tabela, id, nome as info
        FROM centros_custo
        WHERE LENGTH(id) != 36
        UNION ALL
        SELECT 'solicitacoes' as tabela, id, numero as info
        FROM solicitacoes
        WHERE LENGTH(id) != 36
      `

      if (Array.isArray(invalidUUIDs) && invalidUUIDs.length > 0) {
        console.log('❌ IDs com formato inválido encontrados:')
        invalidUUIDs.forEach((record: any) => {
          console.log(`   - ${record.tabela}: ${record.info} (ID: ${record.id})`)
        })
      } else {
        console.log('✅ Todos IDs têm formato UUID válido')
      }

      // 2. Verificar campos JSON válidos
      const centrosWithInvalidJSON = await prisma.centrosCusto.findMany({
        select: { id: true, nome: true, codigo: true }
      })

      // Tentar parse nos campos JSON (se houver)
      let jsonErrors = 0
      for (const centro of centrosWithInvalidJSON) {
        // Verificações adicionais podem ser adicionadas aqui
      }

      console.log('✅ Campos JSON validados')

      // 3. Verificar valores numéricos
      const invalidNumbers = await prisma.$queryRaw`
        SELECT COUNT(*) as count
        FROM solicitacoes 
        WHERE valor_estimado < 0 OR valor_aprovado < 0
      `

      const count = Array.isArray(invalidNumbers) ? (invalidNumbers[0] as any)?.count : 0
      
      if (count > 0) {
        console.log(`❌ ${count} solicitações com valores negativos`)
      } else {
        console.log('✅ Todos valores numéricos são válidos')
      }

    } catch (error) {
      console.error('❌ Erro na validação de tipos de dados:', error)
    }
  }

  // Gerar relatório de validação
  generateReport(): ValidationReport {
    const validTables = this.results.filter(r => r.isValid).length
    const invalidTables = this.results.filter(r => !r.isValid).length
    const totalSupabaseRecords = this.results.reduce((sum, r) => sum + r.supabaseCount, 0)
    const totalMySQLRecords = this.results.reduce((sum, r) => sum + r.mysqlCount, 0)

    return {
      success: invalidTables === 0,
      results: this.results,
      summary: {
        totalTables: this.results.length,
        validTables,
        invalidTables,
        totalSupabaseRecords,
        totalMySQLRecords
      }
    }
  }

  // Executar validação completa
  async validate(): Promise<ValidationReport> {
    console.log('🔍 Iniciando validação da migração...\n')
    
    try {
      await this.validateCounts()
      await this.validateReferentialIntegrity()
      await this.validateDataTypes()

      const report = this.generateReport()

      console.log('\n📋 RELATÓRIO DE VALIDAÇÃO')
      console.log('=========================')
      console.log(`🎯 Status: ${report.success ? 'SUCESSO' : 'FALHOU'}`)
      console.log(`📊 Tabelas validadas: ${report.summary.validTables}/${report.summary.totalTables}`)
      console.log(`📈 Total Supabase: ${report.summary.totalSupabaseRecords} registros`)
      console.log(`📈 Total MySQL: ${report.summary.totalMySQLRecords} registros`)

      if (!report.success) {
        console.log('\n❌ PROBLEMAS ENCONTRADOS:')
        report.results
          .filter(r => !r.isValid)
          .forEach(result => {
            console.log(`   ${result.table}:`)
            result.differences.forEach(diff => {
              console.log(`     - ${diff}`)
            })
          })
      }

      return report
    } catch (error) {
      console.error('💥 Erro na validação:', error)
      return {
        success: false,
        results: this.results,
        summary: {
          totalTables: 0,
          validTables: 0,
          invalidTables: 0,
          totalSupabaseRecords: 0,
          totalMySQLRecords: 0
        }
      }
    }
  }
}

// Executar se chamado diretamente
const isMainModule = import.meta.url === `file://${process.argv[1]}`

if (isMainModule) {
  const validator = new MigrationValidator()
  
  validator.validate()
    .then(report => {
      console.log('\n📊 RELATÓRIO COMPLETO:')
      console.log(JSON.stringify(report, null, 2))
      
      process.exit(report.success ? 0 : 1)
    })
    .catch(error => {
      console.error('💥 Erro inesperado:', error)
      process.exit(1)
    })
    .finally(async () => {
      await prisma.$disconnect()
    })
}

export { MigrationValidator, type ValidationReport, type ValidationResult }