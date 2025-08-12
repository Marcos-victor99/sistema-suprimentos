// Tipos para sistema de autenticação Supabase
// Arquivo: src/services/auth/AuthTypes.ts

export interface LoginCredentials {
  email: string
  password: string
}

export interface Usuario {
  id: string
  nome: string
  email: string
  papel: 'admin' | 'comprador' | 'aprovador' | 'solicitante'
  departamento?: string
  cargo?: string
  ativo: boolean
  ultimo_login?: string
  data_criacao: string
  data_atualizacao: string
  auth_user_id?: string
  telefone?: string
  configuracoes?: Record<string, any>
  preferencias?: Record<string, any>
}

export interface AuthResult {
  success: boolean
  user?: Usuario | null
  session?: any
  error?: string
}

export interface AuthContextValue {
  user: Usuario | null
  isAuthenticated: boolean
  isLoading: boolean
  isInitialized: boolean
  error: string | null
  login: (email: string, password: string) => Promise<AuthResult>
  logout: () => Promise<boolean>
  retry: () => void
}

export interface AuthError {
  code: string
  message: string
  details?: string
}

export interface AuthSession {
  access_token: string
  refresh_token: string
  expires_in: number
  expires_at?: number
  token_type: string
  user: any
}

export interface AuthEventLog {
  usuario_id?: string
  email: string
  evento: 'login' | 'logout' | 'login_failed' | 'password_reset' | 'session_refresh'
  sucesso: boolean
  ip_address?: string
  user_agent?: string
  detalhes?: Record<string, any>
}

export type UserRole = 'admin' | 'comprador' | 'aprovador' | 'solicitante'

export interface PermissionCheck {
  canAccessBuyerArea: boolean
  canAccessAdminArea: boolean
  canApprove: boolean
  canManageUsers: boolean
}

// Estados de loading específicos para auth
export type AuthLoadingState = 
  | 'initializing' 
  | 'authenticating' 
  | 'authorizing' 
  | 'redirecting' 
  | 'idle'

// Configurações do serviço de auth
export interface AuthServiceConfig {
  enableLogs: boolean
  sessionTimeout: number // em horas
  maxLoginAttempts: number
  lockoutDuration: number // em minutos
  enableRateLimit: boolean
}