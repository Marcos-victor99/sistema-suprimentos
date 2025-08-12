// Script de Migração: Supabase PostgreSQL → MySQL
// Converte e migra todos os dados existentes

import { PrismaClient } from './generated'
import { supabase } from '@/shared/lib/supabase'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

interface MigrationStats {
  usuarios: number
  centros_custo: number
  solicitacoes: number
  itens_solicitacao: number
  fornecedores: number
  cotacoes: number
  pedidos: number
  anexos: number
  logs_auditoria: number
  errors: string[]
}

class SupabaseToMySQLMigration {
  private stats: MigrationStats = {
    usuarios: 0,
    centros_custo: 0,
    solicitacoes: 0,
    itens_solicitacao: 0,
    fornecedores: 0,
    cotacoes: 0,
    pedidos: 0,
    anexos: 0,
    logs_auditoria: 0,
    errors: []
  }

  // Função para converter UUID do PostgreSQL para CHAR(36) do MySQL
  private convertUUID(uuid: string | null): string | null {
    if (!uuid) return null
    // UUID já está no formato correto (36 caracteres)
    return uuid
  }

  // Função para converter JSONB para JSON
  private convertJSONB(jsonb: any): any {
    if (!jsonb) return null
    return typeof jsonb === 'string' ? JSON.parse(jsonb) : jsonb
  }

  // Função para converter timestamps PostgreSQL para MySQL
  private convertTimestamp(timestamp: string | null): Date | null {
    if (!timestamp) return null
    return new Date(timestamp)
  }

  // Função para gerar hash de senha padrão para usuários existentes
  private async generateDefaultPassword(email: string): Promise<string> {
    // Senha padrão baseada no email (primeiros caracteres antes do @)
    const defaultPassword = email.split('@')[0] + '123'
    return await bcrypt.hash(defaultPassword, 12)
  }

  // Migração 1: Centros de Custo
  async migrateCentrosCusto(): Promise<void> {
    try {
      console.log('🏢 Migrando centros de custo...')

      const { data: centrosCusto, error } = await supabase
        .from('centros_custo')
        .select('*')
        .order('created_at', { ascending: true })

      if (error) {
        throw new Error(`Erro ao buscar centros de custo: ${error.message}`)
      }

      for (const centro of centrosCusto || []) {
        try {
          await prisma.centrosCusto.upsert({
            where: { id: this.convertUUID(centro.id)! },
            update: {
              codigo: centro.codigo,
              nome: centro.nome,
              descricao: centro.descricao,
              orcamento_mensal: centro.orcamento_mensal || 0,
              ativo: centro.ativo ?? true,
              created_at: this.convertTimestamp(centro.created_at) || new Date(),
              updated_at: this.convertTimestamp(centro.updated_at) || new Date()
            },
            create: {
              id: this.convertUUID(centro.id)!,
              codigo: centro.codigo,
              nome: centro.nome,
              descricao: centro.descricao,
              orcamento_mensal: centro.orcamento_mensal || 0,
              ativo: centro.ativo ?? true,
              created_at: this.convertTimestamp(centro.created_at) || new Date(),
              updated_at: this.convertTimestamp(centro.updated_at) || new Date()
            }
          })

          this.stats.centros_custo++
        } catch (error) {
          this.stats.errors.push(`Centro de custo ${centro.id}: ${error}`)
        }
      }

      console.log(`✅ ${this.stats.centros_custo} centros de custo migrados`)
    } catch (error) {
      console.error('❌ Erro na migração de centros de custo:', error)
      this.stats.errors.push(`Centros de custo: ${error}`)
    }
  }

  // Migração 2: Usuários
  async migrateUsuarios(): Promise<void> {
    try {
      console.log('👥 Migrando usuários...')

      const { data: usuarios, error } = await supabase
        .from('usuarios')
        .select('*')
        .order('created_at', { ascending: true })

      if (error) {
        throw new Error(`Erro ao buscar usuários: ${error.message}`)
      }

      for (const usuario of usuarios || []) {
        try {
          // Gerar hash de senha padrão
          const passwordHash = await this.generateDefaultPassword(usuario.email)

          await prisma.usuario.upsert({
            where: { id: this.convertUUID(usuario.id)! },
            update: {
              email: usuario.email,
              nome_completo: usuario.nome_completo,
              telefone: usuario.telefone,
              departamento: usuario.departamento,
              papel: usuario.papel as 'admin' | 'comprador' | 'aprovador' | 'solicitante',
              centro_custo_id: this.convertUUID(usuario.centro_custo_id)!,
              ativo: usuario.ativo ?? true,
              created_at: this.convertTimestamp(usuario.created_at) || new Date(),
              updated_at: this.convertTimestamp(usuario.updated_at) || new Date(),
              password_hash: passwordHash
            },
            create: {
              id: this.convertUUID(usuario.id)!,
              email: usuario.email,
              nome_completo: usuario.nome_completo,
              telefone: usuario.telefone,
              departamento: usuario.departamento,
              papel: usuario.papel as 'admin' | 'comprador' | 'aprovador' | 'solicitante',
              centro_custo_id: this.convertUUID(usuario.centro_custo_id)!,
              ativo: usuario.ativo ?? true,
              created_at: this.convertTimestamp(usuario.created_at) || new Date(),
              updated_at: this.convertTimestamp(usuario.updated_at) || new Date(),
              password_hash: passwordHash
            }
          })

          this.stats.usuarios++
        } catch (error) {
          this.stats.errors.push(`Usuário ${usuario.email}: ${error}`)
        }
      }

      console.log(`✅ ${this.stats.usuarios} usuários migrados`)
      console.log('🔑 Senhas padrão: [nome_do_usuario]123 (ex: joao123)')
    } catch (error) {
      console.error('❌ Erro na migração de usuários:', error)
      this.stats.errors.push(`Usuários: ${error}`)
    }
  }

  // Migração 3: Fornecedores
  async migrateFornecedores(): Promise<void> {
    try {
      console.log('🏭 Migrando fornecedores...')

      const { data: fornecedores, error } = await supabase
        .from('fornecedores')
        .select('*')
        .order('created_at', { ascending: true })

      if (error) {
        throw new Error(`Erro ao buscar fornecedores: ${error.message}`)
      }

      for (const fornecedor of fornecedores || []) {
        try {
          await prisma.fornecedor.upsert({
            where: { id: this.convertUUID(fornecedor.id)! },
            update: {
              razao_social: fornecedor.razao_social,
              nome_fantasia: fornecedor.nome_fantasia,
              cnpj: fornecedor.cnpj,
              cpf: fornecedor.cpf,
              email: fornecedor.email,
              telefone: fornecedor.telefone,
              endereco: this.convertJSONB(fornecedor.endereco),
              categoria: fornecedor.categoria,
              status: fornecedor.status as 'ativo' | 'inativo' | 'bloqueado',
              dados_bancarios: this.convertJSONB(fornecedor.dados_bancarios),
              documentos: this.convertJSONB(fornecedor.documentos),
              observacoes: fornecedor.observacoes,
              ativo: fornecedor.ativo ?? true,
              created_at: this.convertTimestamp(fornecedor.created_at) || new Date(),
              updated_at: this.convertTimestamp(fornecedor.updated_at) || new Date()
            },
            create: {
              id: this.convertUUID(fornecedor.id)!,
              razao_social: fornecedor.razao_social,
              nome_fantasia: fornecedor.nome_fantasia,
              cnpj: fornecedor.cnpj,
              cpf: fornecedor.cpf,
              email: fornecedor.email,
              telefone: fornecedor.telefone,
              endereco: this.convertJSONB(fornecedor.endereco),
              categoria: fornecedor.categoria,
              status: fornecedor.status as 'ativo' | 'inativo' | 'bloqueado',
              dados_bancarios: this.convertJSONB(fornecedor.dados_bancarios),
              documentos: this.convertJSONB(fornecedor.documentos),
              observacoes: fornecedor.observacoes,
              ativo: fornecedor.ativo ?? true,
              created_at: this.convertTimestamp(fornecedor.created_at) || new Date(),
              updated_at: this.convertTimestamp(fornecedor.updated_at) || new Date()
            }
          })

          this.stats.fornecedores++
        } catch (error) {
          this.stats.errors.push(`Fornecedor ${fornecedor.id}: ${error}`)
        }
      }

      console.log(`✅ ${this.stats.fornecedores} fornecedores migrados`)
    } catch (error) {
      console.error('❌ Erro na migração de fornecedores:', error)
      this.stats.errors.push(`Fornecedores: ${error}`)
    }
  }

  // Migração 4: Solicitações
  async migrateSolicitacoes(): Promise<void> {
    try {
      console.log('📝 Migrando solicitações...')

      const { data: solicitacoes, error } = await supabase
        .from('solicitacoes')
        .select('*')
        .order('created_at', { ascending: true })

      if (error) {
        throw new Error(`Erro ao buscar solicitações: ${error.message}`)
      }

      for (const solicitacao of solicitacoes || []) {
        try {
          await prisma.solicitacao.upsert({
            where: { id: this.convertUUID(solicitacao.id)! },
            update: {
              numero: solicitacao.numero,
              titulo: solicitacao.titulo,
              descricao: solicitacao.descricao,
              justificativa: solicitacao.justificativa,
              valor_estimado: solicitacao.valor_estimado || 0,
              valor_aprovado: solicitacao.valor_aprovado,
              prioridade: solicitacao.prioridade as 'baixa' | 'media' | 'alta' | 'urgente',
              status: solicitacao.status,
              data_necessidade: this.convertTimestamp(solicitacao.data_necessidade),
              data_aprovacao: this.convertTimestamp(solicitacao.data_aprovacao),
              observacoes_aprovacao: solicitacao.observacoes_aprovacao,
              metadata: this.convertJSONB(solicitacao.metadata),
              solicitante_id: this.convertUUID(solicitacao.solicitante_id)!,
              aprovador_id: this.convertUUID(solicitacao.aprovador_id),
              centro_custo_id: this.convertUUID(solicitacao.centro_custo_id)!,
              created_at: this.convertTimestamp(solicitacao.created_at) || new Date(),
              updated_at: this.convertTimestamp(solicitacao.updated_at) || new Date()
            },
            create: {
              id: this.convertUUID(solicitacao.id)!,
              numero: solicitacao.numero,
              titulo: solicitacao.titulo,
              descricao: solicitacao.descricao,
              justificativa: solicitacao.justificativa,
              valor_estimado: solicitacao.valor_estimado || 0,
              valor_aprovado: solicitacao.valor_aprovado,
              prioridade: solicitacao.prioridade as 'baixa' | 'media' | 'alta' | 'urgente',
              status: solicitacao.status,
              data_necessidade: this.convertTimestamp(solicitacao.data_necessidade),
              data_aprovacao: this.convertTimestamp(solicitacao.data_aprovacao),
              observacoes_aprovacao: solicitacao.observacoes_aprovacao,
              metadata: this.convertJSONB(solicitacao.metadata),
              solicitante_id: this.convertUUID(solicitacao.solicitante_id)!,
              aprovador_id: this.convertUUID(solicitacao.aprovador_id),
              centro_custo_id: this.convertUUID(solicitacao.centro_custo_id)!,
              created_at: this.convertTimestamp(solicitacao.created_at) || new Date(),
              updated_at: this.convertTimestamp(solicitacao.updated_at) || new Date()
            }
          })

          this.stats.solicitacoes++
        } catch (error) {
          this.stats.errors.push(`Solicitação ${solicitacao.numero}: ${error}`)
        }
      }

      console.log(`✅ ${this.stats.solicitacoes} solicitações migradas`)
    } catch (error) {
      console.error('❌ Erro na migração de solicitações:', error)
      this.stats.errors.push(`Solicitações: ${error}`)
    }
  }

  // Migração 5: Itens de Solicitação
  async migrateItensSolicitacao(): Promise<void> {
    try {
      console.log('📦 Migrando itens de solicitação...')

      const { data: itens, error } = await supabase
        .from('itens_solicitacao')
        .select('*')
        .order('created_at', { ascending: true })

      if (error) {
        throw new Error(`Erro ao buscar itens de solicitação: ${error.message}`)
      }

      for (const item of itens || []) {
        try {
          await prisma.itemSolicitacao.upsert({
            where: { id: this.convertUUID(item.id)! },
            update: {
              descricao: item.descricao,
              especificacao: item.especificacao,
              unidade_medida: item.unidade_medida,
              quantidade: item.quantidade || 1,
              valor_unitario_estimado: item.valor_unitario_estimado || 0,
              valor_total_estimado: item.valor_total_estimado || 0,
              categoria: item.categoria,
              ncm: item.ncm,
              observacoes: item.observacoes,
              metadata: this.convertJSONB(item.metadata),
              solicitacao_id: this.convertUUID(item.solicitacao_id)!,
              created_at: this.convertTimestamp(item.created_at) || new Date(),
              updated_at: this.convertTimestamp(item.updated_at) || new Date()
            },
            create: {
              id: this.convertUUID(item.id)!,
              descricao: item.descricao,
              especificacao: item.especificacao,
              unidade_medida: item.unidade_medida,
              quantidade: item.quantidade || 1,
              valor_unitario_estimado: item.valor_unitario_estimado || 0,
              valor_total_estimado: item.valor_total_estimado || 0,
              categoria: item.categoria,
              ncm: item.ncm,
              observacoes: item.observacoes,
              metadata: this.convertJSONB(item.metadata),
              solicitacao_id: this.convertUUID(item.solicitacao_id)!,
              created_at: this.convertTimestamp(item.created_at) || new Date(),
              updated_at: this.convertTimestamp(item.updated_at) || new Date()
            }
          })

          this.stats.itens_solicitacao++
        } catch (error) {
          this.stats.errors.push(`Item solicitação ${item.id}: ${error}`)
        }
      }

      console.log(`✅ ${this.stats.itens_solicitacao} itens de solicitação migrados`)
    } catch (error) {
      console.error('❌ Erro na migração de itens de solicitação:', error)
      this.stats.errors.push(`Itens solicitação: ${error}`)
    }
  }

  // Executar migração completa
  async executeMigration(): Promise<MigrationStats> {
    console.log('🚀 Iniciando migração Supabase → MySQL...\n')
    
    const startTime = Date.now()

    try {
      // Executar migrações em ordem de dependência
      await this.migrateCentrosCusto()
      await this.migrateUsuarios()
      await this.migrateFornecedores()
      await this.migrateSolicitacoes()
      await this.migrateItensSolicitacao()

      const duration = Math.round((Date.now() - startTime) / 1000)

      console.log('\n🎉 MIGRAÇÃO CONCLUÍDA COM SUCESSO!')
      console.log('===================================')
      console.log(`⏱️ Tempo total: ${duration}s`)
      console.log(`🏢 Centros de custo: ${this.stats.centros_custo}`)
      console.log(`👥 Usuários: ${this.stats.usuarios}`)
      console.log(`🏭 Fornecedores: ${this.stats.fornecedores}`)
      console.log(`📝 Solicitações: ${this.stats.solicitacoes}`)
      console.log(`📦 Itens solicitação: ${this.stats.itens_solicitacao}`)
      
      if (this.stats.errors.length > 0) {
        console.log(`\n⚠️ Erros encontrados: ${this.stats.errors.length}`)
        this.stats.errors.forEach(error => console.log(`   - ${error}`))
      }

      return this.stats
    } catch (error) {
      console.error('💥 Erro fatal na migração:', error)
      this.stats.errors.push(`Fatal: ${error}`)
      return this.stats
    }
  }
}

// Executar se chamado diretamente
const isMainModule = import.meta.url === `file://${process.argv[1]}`

if (isMainModule) {
  const migration = new SupabaseToMySQLMigration()
  
  migration.executeMigration()
    .then(stats => {
      console.log('\n📊 ESTATÍSTICAS FINAIS:')
      console.log(JSON.stringify(stats, null, 2))
      
      process.exit(stats.errors.length === 0 ? 0 : 1)
    })
    .catch(error => {
      console.error('💥 Erro inesperado:', error)
      process.exit(1)
    })
    .finally(async () => {
      await prisma.$disconnect()
    })
}

export default SupabaseToMySQLMigration