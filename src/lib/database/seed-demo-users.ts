// Script para popular MySQL com usuários demo
// Equivalente aos usuários do modo demo do Supabase

import { PrismaClient } from './generated'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

interface DemoUser {
  email: string
  nome_completo: string
  telefone: string
  departamento: string
  papel: 'admin' | 'comprador' | 'aprovador' | 'solicitante'
  senha: string
}

const DEMO_USERS: DemoUser[] = [
  {
    email: 'admin@empresa.com',
    nome_completo: 'Administrador Sistema',
    telefone: '(11) 99999-0000',
    departamento: 'Administração',
    papel: 'admin',
    senha: 'admin123'
  },
  {
    email: 'comprador@empresa.com',
    nome_completo: 'Carlos Comprador Silva',
    telefone: '(11) 98765-4321',
    departamento: 'Compras',
    papel: 'comprador',
    senha: 'comprador123'
  },
  {
    email: 'aprovador@empresa.com',
    nome_completo: 'Ana Aprovadora Santos',
    telefone: '(11) 91234-5678',
    departamento: 'Administração',
    papel: 'aprovador',
    senha: 'aprovador123'
  },
  {
    email: 'solicitante@empresa.com',
    nome_completo: 'João Solicitante Costa',
    telefone: '(11) 95678-1234',
    departamento: 'Tecnologia da Informação',
    papel: 'solicitante',
    senha: 'solicitante123'
  }
]

async function seedDemoUsers() {
  console.log('🌱 Iniciando seed dos usuários demo...')
  
  try {
    // 1. Criar centro de custo padrão se não existir
    const centroCustoAdmin = await prisma.centrosCusto.upsert({
      where: { codigo: 'ADM-001' },
      update: {},
      create: {
        codigo: 'ADM-001',
        nome: 'Administração Geral',
        descricao: 'Centro de custo para área administrativa',
        ativo: true
      }
    })

    const centroCustoCompras = await prisma.centrosCusto.upsert({
      where: { codigo: 'CPR-001' },
      update: {},
      create: {
        codigo: 'CPR-001',
        nome: 'Departamento de Compras',
        descricao: 'Centro de custo para área de compras',
        ativo: true
      }
    })

    const centroCustoTI = await prisma.centrosCusto.upsert({
      where: { codigo: 'TI-001' },
      update: {},
      create: {
        codigo: 'TI-001',
        nome: 'Tecnologia da Informação',
        descricao: 'Centro de custo para área de TI',
        ativo: true
      }
    })

    console.log('✅ Centros de custo criados/atualizados')

    // 2. Criar usuários demo
    let usersCreated = 0
    let usersUpdated = 0

    for (const demoUser of DEMO_USERS) {
      // Determinar centro de custo baseado no departamento
      let centroCustoId = centroCustoAdmin.id
      if (demoUser.departamento === 'Compras') {
        centroCustoId = centroCustoCompras.id
      } else if (demoUser.departamento === 'Tecnologia da Informação') {
        centroCustoId = centroCustoTI.id
      }

      // Hash da senha
      const passwordHash = await bcrypt.hash(demoUser.senha, 12)

      // Upsert usuário
      const user = await prisma.usuario.upsert({
        where: { email: demoUser.email },
        update: {
          nome_completo: demoUser.nome_completo,
          telefone: demoUser.telefone,
          departamento: demoUser.departamento,
          papel: demoUser.papel,
          centro_custo_id: centroCustoId,
          ativo: true
          // NOTA: password_hash será adicionado quando atualizarmos o schema
        },
        create: {
          email: demoUser.email,
          nome_completo: demoUser.nome_completo,
          telefone: demoUser.telefone,
          departamento: demoUser.departamento,
          papel: demoUser.papel,
          centro_custo_id: centroCustoId,
          ativo: true
          // NOTA: password_hash será adicionado quando atualizarmos o schema
        },
        include: {
          centro_custo: true
        }
      })

      if (user) {
        console.log(`✅ Usuário ${user.papel}: ${user.email} (${user.nome_completo})`)
        usersCreated++
      }
    }

    console.log(`\n🎉 Seed concluído com sucesso!`)
    console.log(`👥 Usuários: ${usersCreated} criados/atualizados`)
    console.log(`🏢 Centros de custo: 3 configurados`)

    // 3. Exibir resumo dos usuários criados
    console.log('\n📋 USUÁRIOS DEMO DISPONÍVEIS:')
    console.log('===============================')
    
    const users = await prisma.usuario.findMany({
      include: {
        centro_custo: {
          select: {
            nome: true,
            codigo: true
          }
        }
      },
      orderBy: {
        papel: 'asc'
      }
    })

    for (const user of users) {
      const demoPassword = DEMO_USERS.find(d => d.email === user.email)?.senha
      console.log(`👤 ${user.papel.toUpperCase()} | ${user.email} | ${demoPassword} | ${user.nome_completo}`)
      console.log(`   📍 ${user.centro_custo.nome} (${user.centro_custo.codigo})`)
      console.log('')
    }

    console.log('🔐 SENHAS DEMO PARA TESTE:')
    console.log('=========================')
    DEMO_USERS.forEach(user => {
      console.log(`${user.email} → ${user.senha}`)
    })

    return {
      success: true,
      users: usersCreated,
      message: 'Usuários demo criados com sucesso'
    }

  } catch (error) {
    console.error('❌ Erro no seed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    }
  } finally {
    await prisma.$disconnect()
  }
}

// Executar se chamado diretamente
const isMainModule = import.meta.url === `file://${process.argv[1]}`

if (isMainModule) {
  seedDemoUsers()
    .then(result => {
      console.log('\n📊 RESULTADO DO SEED:')
      console.log(JSON.stringify(result, null, 2))
      process.exit(result.success ? 0 : 1)
    })
    .catch(error => {
      console.error('💥 Erro inesperado no seed:', error)
      process.exit(1)
    })
}

export default seedDemoUsers