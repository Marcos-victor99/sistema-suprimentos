import type { Usuario, Role, Permission } from '@/shared/types'

// Sessão MySQL personalizada (substitui Supabase Session)
export interface MySQLSession {
  access_token: string
  refresh_token?: string
  expires_at: number
  user_id: string
  created_at: number
}

// Estado da autenticação
export interface AuthState {
  /** Sessão MySQL */
  session: MySQLSession | null
  /** Dados completos do usuário da tabela usuarios */
  user: Usuario | null
  /** Indica se está carregando dados de auth */
  isLoading: boolean
  /** Indica se o usuário está autenticado */
  isAuthenticated: boolean
  /** Indica se o sistema foi inicializado */
  isInitialized: boolean
  /** Erro de autenticação, se houver */
  error: AuthError | null
}

// Context value completo
export interface AuthContextValue extends AuthState {
  // Métodos de autenticação
  signIn: (email: string, password: string) => Promise<AuthResult>
  signOut: () => Promise<void>
  signUp: (email: string, password: string, userData: CreateUserData) => Promise<AuthResult>
  resetPassword: (email: string) => Promise<void>
  updatePassword: (newPassword: string) => Promise<void>
  refreshSession: () => Promise<void>
  
  // Métodos de perfil
  updateProfile: (data: UpdateProfileData) => Promise<Usuario>
  
  // Métodos de permissão
  hasPermission: (permission: Permission | string) => boolean
  hasRole: (role: Role | Role[]) => boolean
  hasAnyRole: (roles: Role[]) => boolean
  canAccess: (resource: string, action: string) => boolean
  
  // Métodos utilitários
  getUserRole: () => Role | null
  getUserPermissions: () => string[]
  isAdmin: () => boolean
  isSolicitante: () => boolean
  isAprovador: () => boolean
  isComprador: () => boolean
}

// Dados para criação de usuário
export interface CreateUserData {
  nome_completo: string
  telefone?: string
  departamento?: string
  centro_custo_id?: string
  papel?: Role
}

// Dados para atualização de perfil
export interface UpdateProfileData {
  nome_completo?: string
  telefone?: string
  departamento?: string
  centro_custo_id?: string
}

// Resultado de operações de auth
export interface AuthResult {
  success: boolean
  user?: Usuario
  session?: MySQLSession
  error?: AuthError
  message?: string
}

// Credenciais de login
export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

// Credenciais de signup
export interface SignupCredentials extends LoginCredentials {
  nome_completo: string
  telefone?: string
  departamento?: string
  centro_custo_id?: string
}

// Dados para reset de senha
export interface ResetPasswordData {
  email: string
  redirectTo?: string
}

// Dados para atualização de senha
export interface UpdatePasswordData {
  newPassword: string
  currentPassword?: string
}

// Classes de erro customizadas
export class AuthError extends Error {
  public code?: string
  public statusCode?: number
  
  constructor(
    message: string, 
    code?: string, 
    statusCode?: number
  ) {
    super(message)
    this.name = 'AuthError'
    this.code = code
    this.statusCode = statusCode
  }
}

export class DatabaseError extends AuthError {
  constructor(message: string, code?: string) {
    super(message, code)
    this.name = 'DatabaseError'
  }
}

export class PermissionError extends AuthError {
  constructor(message: string = 'Permissão negada') {
    super(message, 'PERMISSION_DENIED', 403)
    this.name = 'PermissionError'
  }
}

export class SessionError extends AuthError {
  constructor(message: string = 'Sessão inválida') {
    super(message, 'SESSION_INVALID', 401)
    this.name = 'SessionError'
  }
}

// Tipos para eventos de auth
export type AuthEventType = 
  | 'SIGNED_IN' 
  | 'SIGNED_OUT' 
  | 'TOKEN_REFRESHED' 
  | 'USER_UPDATED' 
  | 'PASSWORD_RECOVERY'

export interface AuthEvent {
  type: AuthEventType
  session: MySQLSession | null
  user: Usuario | null
  timestamp: Date
}

// Configurações do auth
export interface AuthConfig {
  /** URL de redirecionamento após login */
  redirectUrl?: string
  /** URL de redirecionamento após logout */
  logoutRedirectUrl?: string
  /** Tempo de expiração da sessão em segundos */
  sessionTimeout?: number
  /** Habilitar refresh automático de tokens */
  autoRefresh?: boolean
  /** Habilitar persistência de sessão */
  persistSession?: boolean
  /** Habilitar detecção de sessão na URL */
  detectSessionInUrl?: boolean
}

// Tipos para middleware de auth
export interface AuthMiddleware {
  beforeSignIn?: (credentials: LoginCredentials) => Promise<boolean>
  afterSignIn?: (user: Usuario, session: MySQLSession) => Promise<void>
  beforeSignOut?: (user: Usuario) => Promise<boolean>
  afterSignOut?: () => Promise<void>
  onError?: (error: AuthError) => void
}

// Provider props
export interface AuthProviderProps {
  children: React.ReactNode
  config?: AuthConfig
  middleware?: AuthMiddleware
  fallback?: React.ReactNode
}

// Hook options
export interface UseAuthOptions {
  required?: boolean
  redirectTo?: string
  roles?: Role[]
  permissions?: string[]
}

export interface UsePermissionsOptions {
  user?: Usuario | null
  strict?: boolean
}

// Tipos para queries do React Query
export interface AuthQueryKeys {
  all: ['auth'] 
  session: ['auth', 'session']
  user: ['auth', 'user']
  profile: (userId: string) => ['auth', 'profile', userId]
  permissions: (userId: string) => ['auth', 'permissions', userId]
}

// Tipos para cache do auth
export interface AuthCache {
  user: Usuario | null
  permissions: string[]
  lastRefresh: Date
  expiresAt: Date
}

// Storage keys para persistência
export const AUTH_STORAGE_KEYS = {
  SESSION: 'mysql.auth.session',
  USER: 'suprimentos.auth.user',
  PERMISSIONS: 'suprimentos.auth.permissions',
  LAST_REFRESH: 'suprimentos.auth.last_refresh',
} as const

// Constantes de tempo
export const AUTH_TIMEOUTS = {
  SESSION_REFRESH: 5 * 60 * 1000, // 5 minutos
  USER_REFRESH: 10 * 60 * 1000,   // 10 minutos
  PERMISSION_REFRESH: 15 * 60 * 1000, // 15 minutos
} as const

// Tipos de validação
export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

export interface AuthValidation {
  email: (email: string) => ValidationResult
  password: (password: string) => ValidationResult
  confirmPassword: (password: string, confirm: string) => ValidationResult
  nome: (nome: string) => ValidationResult
}

// Utilitários de tipo
export type AuthStateKeys = keyof AuthState
export type RequiredAuthState = Required<AuthState>
export type AuthUserData = Omit<Usuario, 'id' | 'data_criacao' | 'data_atualizacao' | 'ativo'>

// Re-exports úteis
export type { MySQLSession as Session }
export type { Usuario, Role, Permission } from '@/shared/types'