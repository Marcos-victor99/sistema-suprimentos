import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/shared/types/database'

// Variáveis de ambiente (opcionais para modo demo)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true'

// Verificar se está em modo demo
if (isDemoMode && (!supabaseUrl || !supabaseAnonKey)) {
  console.log('🎭 [Supabase] Modo demo ativo - Supabase desabilitado')
}

// Criar cliente Supabase apenas se as variáveis existirem
let supabaseClient: any = null

if (supabaseUrl && supabaseAnonKey) {
  supabaseClient = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Configurações de autenticação
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce', // Usar PKCE flow para máxima segurança
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  },
  db: {
    // Configurações do banco
    schema: 'public',
  },
  global: {
    // Headers globais
    headers: {
      'X-Client-Info': 'supabase-js-react',
    },
  },
    realtime: {
      // Configurações de realtime (para notificações futuras)
      params: {
        eventsPerSecond: 10,
      },
    },
  })
} else {
  console.log('🎭 [Supabase] Cliente não inicializado - variáveis ausentes ou modo demo')
}

// Cliente mock para modo demo
const mockSupabaseClient = {
  auth: {
    getUser: async () => ({ data: { user: null }, error: new Error('Demo mode - Supabase disabled') }),
    getSession: async () => ({ data: { session: null }, error: new Error('Demo mode - Supabase disabled') }),
    signOut: async () => ({ error: new Error('Demo mode - Supabase disabled') }),
    onAuthStateChange: () => ({ data: { subscription: null }, unsubscribe: () => {} })
  }
}

// Export do cliente (real ou mock)
export const supabase = supabaseClient || mockSupabaseClient

// Tipos úteis exportados
export type SupabaseClient = typeof supabase
export type { Database }

// Função helper para verificar se o usuário está autenticado
export const getCurrentUser = async () => {
  if (!supabaseClient) {
    console.log('🎭 [getCurrentUser] Modo demo - retornando null')
    return null
  }
  
  try {
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) throw error
    return user
  } catch (error) {
    console.error('Error getting current user:', error)
    return null
  }
}

// Função helper para verificar a sessão atual
export const getCurrentSession = async () => {
  if (!supabaseClient) {
    console.log('🎭 [getCurrentSession] Modo demo - retornando null')
    return null
  }
  
  try {
    const { data: { session }, error } = await supabase.auth.getSession()
    if (error) throw error
    return session
  } catch (error) {
    console.error('Error getting current session:', error)
    return null
  }
}

// Função helper para sign out
export const signOut = async () => {
  if (!supabaseClient) {
    console.log('🎭 [signOut] Modo demo - sign out simulado')
    return true
  }
  
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    return true
  } catch (error) {
    console.error('Error signing out:', error)
    return false
  }
}

// Event listeners para mudanças de auth (usado no AuthProvider)
export const onAuthStateChange = supabase.auth.onAuthStateChange

// Função para obter JWT token atual (útil para debug)
export const getAccessToken = async () => {
  if (!supabaseClient) {
    console.log('🎭 [getAccessToken] Modo demo - retornando null')
    return null
  }
  
  try {
    const { data: { session } } = await supabase.auth.getSession()
    return session?.access_token || null
  } catch (error) {
    console.error('Error getting access token:', error)
    return null
  }
}

// Função para verificar se Supabase está disponível
export const isSupabaseAvailable = () => {
  return supabaseClient !== null
}

// Log de inicialização
console.log(`🔧 [Supabase] Cliente ${isSupabaseAvailable() ? 'inicializado' : 'em modo demo'}`)