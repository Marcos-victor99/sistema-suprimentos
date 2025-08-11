/**
 * Cliente Prisma configurado para o Sistema de Suprimentos
 * Singleton pattern para reutilização da conexão
 */

import { PrismaClient } from '@prisma/client'

// Singleton instance
let prisma: PrismaClient | null = null

export function getPrismaClient(): PrismaClient {
  if (!prisma) {
    prisma = new PrismaClient({
      log: process.env.NODE_ENV === 'development' 
        ? ['query', 'info', 'warn', 'error'] 
        : ['error'],
      errorFormat: 'pretty'
    })
  }
  
  return prisma
}

// Graceful shutdown
process.on('SIGINT', async () => {
  if (prisma) {
    await prisma.$disconnect()
    console.log('🔌 [Prisma] Conexão fechada')
  }
})

process.on('SIGTERM', async () => {
  if (prisma) {
    await prisma.$disconnect()
    console.log('🔌 [Prisma] Conexão fechada')
  }
})

export { PrismaClient }
export default getPrismaClient