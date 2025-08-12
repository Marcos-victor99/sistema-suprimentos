/**
 * DemoAuthService - Serviço de autenticação para modo demo
 * Substitui MySQLAuthService para funcionar no frontend sem Prisma
 */

import type { 
  Usuario, 
  Role, 
  CreateUserData,
  UpdateProfileData,
  AuthResult
} from '@/features/auth/types'

// Usuários demo para sistema
const demoUsers: Usuario[] = [
  {
    id: 'demo-admin-001',
    email: 'admin@empresa.com',
    nome_completo: 'Administrador Sistema',
    telefone: '(11) 99999-0001',
    departamento: 'TI',
    papel: 'admin' as Role,
    centro_custo_id: 'cc-admin-001',
    ativo: true,
    data_criacao: new Date('2024-01-01'),
    data_atualizacao: new Date(),
    password_hash: 'hashed_admin123' // Em produção seria hash real
  },
  {
    id: 'demo-comprador-001',
    email: 'comprador@empresa.com',
    nome_completo: 'João Comprador Silva',
    telefone: '(11) 99999-0002',
    departamento: 'Compras',
    papel: 'comprador' as Role,
    centro_custo_id: 'cc-compras-001',
    ativo: true,
    data_criacao: new Date('2024-01-15'),
    data_atualizacao: new Date(),
    password_hash: 'hashed_comprador123'
  },
  {
    id: 'demo-aprovador-001',
    email: 'aprovador@empresa.com',
    nome_completo: 'Maria Aprovadora Santos',
    telefone: '(11) 99999-0003',
    departamento: 'Gestão',
    papel: 'aprovador' as Role,
    centro_custo_id: 'cc-gestao-001',
    ativo: true,
    data_criacao: new Date('2024-01-20'),
    data_atualizacao: new Date(),
    password_hash: 'hashed_aprovador123'
  },
  {
    id: 'demo-solicitante-001',
    email: 'solicitante@empresa.com',
    nome_completo: 'Carlos Solicitante Oliveira',
    telefone: '(11) 99999-0004',
    departamento: 'Operações',
    papel: 'solicitante' as Role,
    centro_custo_id: 'cc-operacoes-001',
    ativo: true,
    data_criacao: new Date('2024-01-25'),
    data_atualizacao: new Date(),
    password_hash: 'hashed_solicitante123'
  }
]

export class DemoAuthService {
  // Simular delay de rede
  private async delay(ms: number = 100): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  // Login com credenciais demo
  async login(email: string, password: string): Promise<AuthResult> {
    await this.delay(200) // Simular delay de rede

    console.log(`[DemoAuthService] Tentativa de login: ${email}`)

    // Buscar usuário por email
    const user = demoUsers.find(u => u.email === email)
    
    if (!user) {
      console.log(`[DemoAuthService] Usuário não encontrado: ${email}`)
      return {
        success: false,
        error: 'Email não encontrado no sistema',
        user: null,
        token: null
      }
    }

    // Verificar senha (em modo demo, aceitar senhas básicas)
    const validPasswords = ['admin123', 'comprador123', 'aprovador123', 'solicitante123']
    if (!validPasswords.includes(password)) {
      console.log(`[DemoAuthService] Senha inválida para: ${email}`)
      return {
        success: false,
        error: 'Senha incorreta',
        user: null,
        token: null
      }
    }

    // Login bem-sucedido
    const token = `demo_token_${user.id}_${Date.now()}`
    
    console.log(`✅ [DemoAuthService] Login bem-sucedido: ${user.nome_completo} (${user.papel})`)
    
    return {
      success: true,
      user,
      token,
      refreshToken: `demo_refresh_${user.id}_${Date.now()}`,
      expiresAt: Date.now() + (24 * 60 * 60 * 1000) // 24 horas
    }
  }

  // Verificar token
  async verifyToken(token: string): Promise<{ success: boolean; userId?: string; expiresAt?: number }> {
    await this.delay(50)

    if (!token || !token.startsWith('demo_token_')) {
      return { success: false }
    }

    // Extrair userId do token demo
    const parts = token.split('_')
    if (parts.length >= 3) {
      const userId = parts[2]
      return {
        success: true,
        userId,
        expiresAt: Date.now() + (24 * 60 * 60 * 1000)
      }
    }

    return { success: false }
  }

  // Buscar usuário por ID
  async getUserById(userId: string): Promise<Usuario | null> {
    await this.delay(50)
    
    const user = demoUsers.find(u => u.id === userId)
    if (user) {
      console.log(`[DemoAuthService] Usuário encontrado: ${user.nome_completo}`)
    }
    
    return user || null
  }

  // Atualizar perfil
  async updateProfile(userId: string, data: UpdateProfileData): Promise<AuthResult> {
    await this.delay(100)

    const userIndex = demoUsers.findIndex(u => u.id === userId)
    if (userIndex === -1) {
      return {
        success: false,
        error: 'Usuário não encontrado',
        user: null,
        token: null
      }
    }

    // Atualizar dados
    demoUsers[userIndex] = {
      ...demoUsers[userIndex],
      ...data,
      data_atualizacao: new Date()
    }

    return {
      success: true,
      user: demoUsers[userIndex],
      token: null
    }
  }

  // Criar usuário
  async createUser(userData: CreateUserData): Promise<AuthResult> {
    await this.delay(200)

    // Verificar se email já existe
    if (demoUsers.some(u => u.email === userData.email)) {
      return {
        success: false,
        error: 'Email já cadastrado no sistema',
        user: null,
        token: null
      }
    }

    const newUser: Usuario = {
      id: `demo-${userData.papel}-${Date.now()}`,
      email: userData.email,
      nome_completo: userData.nome_completo,
      telefone: userData.telefone || null,
      departamento: userData.departamento || null,
      papel: userData.papel,
      centro_custo_id: userData.centro_custo_id,
      ativo: true,
      data_criacao: new Date(),
      data_atualizacao: new Date(),
      password_hash: `hashed_${userData.password || 'demo123'}`
    }

    demoUsers.push(newUser)

    console.log(`✅ [DemoAuthService] Usuário criado: ${newUser.nome_completo}`)

    return {
      success: true,
      user: newUser,
      token: null
    }
  }

  // Logout
  async logout(): Promise<{ success: boolean }> {
    await this.delay(50)
    console.log('[DemoAuthService] Logout executado')
    return { success: true }
  }

  // Listar usuários (para admin)
  async listUsers(): Promise<Usuario[]> {
    await this.delay(100)
    return demoUsers.filter(u => u.ativo)
  }

  // Redefinir senha
  async resetPassword(email: string): Promise<{ success: boolean; message?: string }> {
    await this.delay(150)

    const user = demoUsers.find(u => u.email === email)
    if (!user) {
      return {
        success: false,
        message: 'Email não encontrado no sistema'
      }
    }

    console.log(`[DemoAuthService] Reset de senha solicitado para: ${email}`)
    
    return {
      success: true,
      message: 'Instruções de reset enviadas por email (modo demo)'
    }
  }
}