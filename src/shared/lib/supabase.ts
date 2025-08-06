import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/shared/types/database'

// Validar variáveis de ambiente obrigatórias
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl) {
  throw new Error('Missing env.VITE_SUPABASE_URL')
}

if (!supabaseAnonKey) {
  throw new Error('Missing env.VITE_SUPABASE_ANON_KEY')
}

// Criar cliente Supabase com configurações otimizadas
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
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

// Tipos úteis exportados
export type SupabaseClient = typeof supabase
export type { Database }

// Função helper para verificar se o usuário está autenticado
export const getCurrentUser = async () => {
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
  try {
    const { data: { session } } = await supabase.auth.getSession()
    return session?.access_token || null
  } catch (error) {
    console.error('Error getting access token:', error)
    return null
  }
}