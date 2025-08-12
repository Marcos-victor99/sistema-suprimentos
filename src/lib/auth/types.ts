/**
 * Auth Types - Tipos unificados para autenticação
 * Compatibilidade entre HttpAuthService, DemoAuthService e UnifiedAuthService
 */

// ===== TIPOS BASE =====

export interface Usuario {
  id: string
  email: string
  nome_completo: string
  telefone?: string
  departamento?: string
  papel: Role
  ativo: boolean
  centro_custo_id: string
  centro_custo?: CentroCusto
  created_at: Date
  updated_at: Date
}

export interface CentroCusto {
  id: string
  nome: string
  codigo: string
  orcamento_mensal?: number
  ativo: boolean
}

export type Role = 'admin' | 'comprador' | 'aprovador' | 'solicitante'

export type Permission = 
  | 'solicitation:create'
  | 'solicitation:read'
  | 'solicitation:read:own'
  | 'solicitation:update'
  | 'solicitation:update:own'
  | 'solicitation:delete'
  | 'approval:read'
  | 'approval:approve'
  | 'approval:reject'
  | 'order:create'
  | 'order:read'
  | 'order:update'
  | 'order:delete'
  | 'supplier:manage'
  | 'reports:read'
  | '*'

// ===== TIPOS DE AUTENTICAÇÃO =====

export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

export interface AuthTokens {
  access_token: string
  refresh_token: string
  expires_in: number
  expires_at?: number
  token_type: 'Bearer'
}

export interface AuthSession {
  access_token: string
  refresh_token: string
  expires_at: number
  token_type: 'Bearer'
  user?: Usuario
}

export interface AuthResult {
  success: boolean
  user?: Usuario
  tokens?: AuthTokens
  session?: AuthSession
  message?: string
  error?: AuthError | string
}

// ===== TIPOS DE DADOS PARA CRIAÇÃO/ATUALIZAÇÃO =====

export interface CreateUserData {
  email: string
  password: string
  nome_completo: string
  telefone?: string
  departamento?: string
  centro_custo_id: string
  papel?: Role
}

export interface UpdateProfileData {
  nome_completo?: string
  telefone?: string
  departamento?: string
}

export interface UpdatePasswordData {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

// ===== TIPOS DE RESPOSTA DA API =====

export interface ApiResponse<T = any> {
  success: boolean
  message?: string
  data?: T
  error?: string
  code?: string
  details?: any
}

export interface LoginResponse {
  user: Usuario
  tokens: AuthTokens
}

export interface ProfileResponse extends Usuario {}

export interface PermissionsResponse {
  permissions: Permission[]
  role: Role
}

export interface TokenVerificationResult {
  success: boolean
  userId?: string
  expiresAt?: number
  error?: string
}

// ===== TIPOS DE ERRO =====

export class AuthError extends Error {
  code?: string
  details?: any

  constructor(message: string, code?: string, details?: any) {
    super(message)
    this.name = 'AuthError'
    this.code = code
    this.details = details
  }
}

export class SessionError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'SessionError'
  }
}

export class DatabaseError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'DatabaseError'
  }
}

export class ValidationError extends Error {
  field?: string
  
  constructor(message: string, field?: string) {
    super(message)
    this.name = 'ValidationError'
    this.field = field
  }
}

// ===== TIPOS PARA DEMO AUTH SERVICE =====

export interface DemoUser extends Omit<Usuario, 'created_at' | 'updated_at'> {
  password: string // Senha em texto plano para demo
  created_at: string
  updated_at: string
}

export interface DemoAuthResult {
  success: boolean
  user?: Usuario
  token?: string
  error?: string
}

export interface DemoTokenData {
  userId: string
  email: string
  role: Role
  iat: number
  exp: number
}

// ===== TIPOS PARA UNIFIED AUTH SERVICE =====

export type AuthStateListener = (user: Usuario | null) => void

export interface AuthServiceInterface {
  // Login/Logout
  signIn(email: string, password: string): Promise<AuthResult>
  signOut(): Promise<void>
  
  // User management
  createUser?(data: CreateUserData): Promise<AuthResult>
  updateUser?(id: string, data: UpdateProfileData): Promise<AuthResult>
  updatePassword?(id: string, newPassword: string): Promise<AuthResult>
  
  // Token management
  verifyToken?(token: string): Promise<TokenVerificationResult>
  refreshToken?(refreshToken: string): Promise<AuthResult>
  
  // User lookup
  getUserById?(id: string): Promise<Usuario | null>
  getCurrentUser?(): Promise<{ user: Usuario | null; error?: string }>
}

// ===== TIPOS PARA HTTP AUTH SERVICE =====

export interface HttpAuthConfig {
  baseURL: string
  timeout: number
  retries: number
}

export interface HttpClientOptions extends RequestInit {
  timeout?: number
  retries?: number
}

// ===== USER ALIAS PARA COMPATIBILIDADE =====

// Alias para compatibilidade com código existente
export type User = Usuario

// ===== EXPORT DEFAULT TYPES =====

export default {
  Usuario,
  User,
  CentroCusto,
  Role,
  Permission,
  LoginCredentials,
  AuthTokens,
  AuthSession,
  AuthResult,
  CreateUserData,
  UpdateProfileData,
  UpdatePasswordData,
  ApiResponse,
  LoginResponse,
  ProfileResponse,
  PermissionsResponse,
  TokenVerificationResult,
  AuthError,
  SessionError,
  DatabaseError,
  ValidationError,
  DemoUser,
  DemoAuthResult,
  DemoTokenData,
  AuthStateListener,
  AuthServiceInterface,
  HttpAuthConfig,
  HttpClientOptions
}