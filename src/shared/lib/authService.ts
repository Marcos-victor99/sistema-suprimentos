import { supabase } from './supabase'
import type { Usuario, AuthResult, CreateUserData } from '@/shared/types'

// Dados de demonstração
const DEMO_USERS = [
  {
    id: 'demo-admin-123',
    email: 'admin@empresa.com',
    nome_completo: 'Administrador Sistema',
    telefone: '(11) 99999-0000',
    departamento: 'Administração',
    centro_custo_id: 'centro-adm-123',
    papel: 'admin' as const,
    ativo: true,
    data_criacao: new Date().toISOString(),
    data_atualizacao: new Date().toISOString(),
    password: 'admin123'
  },
  {
    id: 'demo-comprador-123',
    email: 'comprador@empresa.com',
    nome_completo: 'Carlos Comprador Silva',
    telefone: '(11) 98765-4321',
    departamento: 'Compras',
    centro_custo_id: 'centro-compras-123',
    papel: 'comprador' as const,
    ativo: true,
    data_criacao: new Date().toISOString(),
    data_atualizacao: new Date().toISOString(),
    password: 'comprador123'
  },
  {
    id: 'demo-aprovador-123',
    email: 'aprovador@empresa.com',
    nome_completo: 'Ana Aprovadora Santos',
    telefone: '(11) 91234-5678',
    departamento: 'Administração',
    centro_custo_id: 'centro-adm-123',
    papel: 'aprovador' as const,
    ativo: true,
    data_criacao: new Date().toISOString(),
    data_atualizacao: new Date().toISOString(),
    password: 'aprovador123'
  },
  {
    id: 'demo-solicitante-123',
    email: 'solicitante@empresa.com',
    nome_completo: 'João Solicitante Costa',
    telefone: '(11) 95678-1234',
    departamento: 'Tecnologia da Informação',
    centro_custo_id: 'centro-ti-123',
    papel: 'solicitante' as const,
    ativo: true,
    data_criacao: new Date().toISOString(),
    data_atualizacao: new Date().toISOString(),
    password: 'solicitante123'
  }
] as const

// Verificar se está em modo demo
const isDemoMode = (): boolean => {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
  
  // Está em demo se as URLs são de demonstração ou estão vazias
  return (
    !supabaseUrl || 
    !supabaseKey ||
    supabaseUrl.includes('demo') || 
    supabaseUrl === 'https://demo-project.supabase.co' ||
    supabaseKey === 'demo_anon_key_replace_with_real_key_in_production' ||
    import.meta.env.VITE_DEMO_MODE === 'true'
  )
}

// Interface para sessão simulada
interface DemoSession {
  user: {
    id: string
    email: string
  }
  access_token: string
  expires_at: number
}

// Classe principal do AuthService
export class AuthService {
  private static currentUser: Usuario | null = null
  private static currentSession: DemoSession | null = null
  private static listeners: Array<(user: Usuario | null) => void> = []

  // Verificar se está em modo demo
  static isDemoMode(): boolean {
    return isDemoMode()
  }

  // Obter credenciais de demonstração
  static getDemoCredentials() {
    return DEMO_USERS.map(user => ({
      email: user.email,
      password: user.password,
      papel: user.papel,
      nome: user.nome_completo
    }))
  }

  // Login com fallback automático
  static async signIn(email: string, password: string): Promise<AuthResult> {
    console.log('🔐 AuthService.signIn:', { email, isDemo: this.isDemoMode() })

    try {
      if (this.isDemoMode()) {
        return await this.demoSignIn(email, password)
      } else {
        return await this.supabaseSignIn(email, password)
      }
    } catch (error) {
      console.error('❌ Erro no login, tentando fallback para demo:', error)
      
      // Em caso de erro com Supabase, tentar demo como fallback
      if (!this.isDemoMode()) {
        console.log('🔄 Tentando login demo como fallback...')
        return await this.demoSignIn(email, password)
      }
      
      throw error
    }
  }

  // Login via Supabase
  private static async supabaseSignIn(email: string, password: string): Promise<AuthResult> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) {
        throw new Error(error.message === 'Invalid login credentials' 
          ? 'Email ou senha incorretos' 
          : `Erro de autenticação: ${error.message}`)
      }

      if (!data.session || !data.user) {
        throw new Error('Sessão inválida após login')
      }

      // Buscar dados completos do usuário
      const userData = await this.fetchUserData(data.user.id)
      if (!userData) {
        throw new Error('Dados do usuário não encontrados')
      }

      this.currentUser = userData
      this.notifyListeners(userData)

      return {
        success: true,
        user: userData,
        session: data.session,
        message: 'Login realizado com sucesso'
      }
    } catch (error) {
      console.error('❌ Erro no login Supabase:', error)
      throw error
    }
  }

  // Login demo (simulado)
  private static async demoSignIn(email: string, password: string): Promise<AuthResult> {
    // Simular delay de rede
    await new Promise(resolve => setTimeout(resolve, 500))

    const demoUser = DEMO_USERS.find(user => 
      user.email === email && user.password === password
    )

    if (!demoUser) {
      throw new Error('Email ou senha incorretos (modo demo)')
    }

    // Criar sessão simulada
    const demoSession: DemoSession = {
      user: {
        id: demoUser.id,
        email: demoUser.email
      },
      access_token: `demo_token_${Date.now()}`,
      expires_at: Date.now() + (3600 * 1000) // 1 hora
    }

    // Remover password do objeto usuário
    const { password: _, ...userData } = demoUser

    this.currentUser = userData as Usuario
    this.currentSession = demoSession
    this.notifyListeners(userData as Usuario)

    // Salvar no localStorage para persistência
    localStorage.setItem('demo_session', JSON.stringify(demoSession))
    localStorage.setItem('demo_user', JSON.stringify(userData))

    return {
      success: true,
      user: userData as Usuario,
      session: demoSession as any,
      message: 'Login demo realizado com sucesso'
    }
  }

  // Buscar dados do usuário no Supabase
  private static async fetchUserData(userId: string): Promise<Usuario | null> {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('id', userId)
        .eq('ativo', true)
        .single()

      if (error) {
        console.error('❌ Erro ao buscar dados do usuário:', error)
        return null
      }

      return data
    } catch (error) {
      console.error('❌ Erro inesperado ao buscar usuário:', error)
      return null
    }
  }

  // Logout
  static async signOut(): Promise<void> {
    try {
      if (this.isDemoMode()) {
        // Logout demo
        localStorage.removeItem('demo_session')
        localStorage.removeItem('demo_user')
      } else {
        // Logout Supabase
        await supabase.auth.signOut()
      }

      this.currentUser = null
      this.currentSession = null
      this.notifyListeners(null)
    } catch (error) {
      console.error('❌ Erro no logout:', error)
      throw error
    }
  }

  // Obter usuário atual
  static getCurrentUser(): Usuario | null {
    return this.currentUser
  }

  // Obter sessão atual
  static getCurrentSession(): any {
    return this.currentSession
  }

  // Verificar se está autenticado
  static isAuthenticated(): boolean {
    if (this.isDemoMode()) {
      return this.currentUser !== null
    }
    return this.currentUser !== null
  }

  // Inicializar (verificar sessão existente)
  static async initialize(): Promise<Usuario | null> {
    try {
      if (this.isDemoMode()) {
        return await this.initializeDemo()
      } else {
        return await this.initializeSupabase()
      }
    } catch (error) {
      console.error('❌ Erro na inicialização:', error)
      
      // Tentar demo como fallback
      if (!this.isDemoMode()) {
        return await this.initializeDemo()
      }
      
      return null
    }
  }

  // Inicializar demo
  private static async initializeDemo(): Promise<Usuario | null> {
    try {
      const savedSession = localStorage.getItem('demo_session')
      const savedUser = localStorage.getItem('demo_user')

      if (!savedSession || !savedUser) {
        return null
      }

      const session: DemoSession = JSON.parse(savedSession)
      const user: Usuario = JSON.parse(savedUser)

      // Verificar se a sessão não expirou
      if (Date.now() > session.expires_at) {
        localStorage.removeItem('demo_session')
        localStorage.removeItem('demo_user')
        return null
      }

      this.currentUser = user
      this.currentSession = session
      this.notifyListeners(user)

      return user
    } catch (error) {
      console.error('❌ Erro ao inicializar demo:', error)
      return null
    }
  }

  // Inicializar Supabase
  private static async initializeSupabase(): Promise<Usuario | null> {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session?.user) {
        return null
      }

      const userData = await this.fetchUserData(session.user.id)
      if (!userData) {
        return null
      }

      this.currentUser = userData
      this.notifyListeners(userData)

      return userData
    } catch (error) {
      console.error('❌ Erro ao inicializar Supabase:', error)
      return null
    }
  }

  // Sistema de listeners para mudanças de estado
  static addListener(callback: (user: Usuario | null) => void): () => void {
    this.listeners.push(callback)
    
    // Retorna função para remover o listener
    return () => {
      this.listeners = this.listeners.filter(listener => listener !== callback)
    }
  }

  private static notifyListeners(user: Usuario | null): void {
    this.listeners.forEach(listener => {
      try {
        listener(user)
      } catch (error) {
        console.error('❌ Erro em auth listener:', error)
      }
    })
  }

  // Método para obter informações de debug
  static getDebugInfo() {
    return {
      isDemoMode: this.isDemoMode(),
      currentUser: this.currentUser,
      currentSession: this.currentSession,
      environment: import.meta.env.MODE,
      supabaseUrl: import.meta.env.VITE_SUPABASE_URL
    }
  }
}