/**
 * Auth Library - Biblioteca unificada de autenticação
 * Exports centralizados para facilitar importações
 */

// Serviço principal unificado
export { default as UnifiedAuthService } from './UnifiedAuthService'

// Sistema de configuração
export { default as AuthConfigManager } from './AuthConfig'
export type { AuthConfiguration, AuthMode } from './AuthConfig'

// AuthProvider simplificado
export { AuthProvider as SimplifiedAuthProvider, useAuthContext as useSimplifiedAuthContext } from './SimplifiedAuthProvider'

// Sistema de tratamento de erros
export { AuthErrorHandler } from './AuthErrorHandler'
export type { StandardAuthError, ErrorContext, ErrorRecoveryAction } from './AuthErrorHandler'
export { AuthErrorType } from './AuthErrorHandler'

// Hooks e queries do React Query
export {
  // Hooks principais
  useAuth,
  useAuthData,
  useAuthInitialization,
  useAuthDebugData,
  
  // Mutations
  useLoginMutation,
  useLogoutMutation,
  useSignupMutation,
  useResetPasswordMutation,
  useUpdatePasswordMutation,
  useUpdateProfileMutation,
  useRefreshSessionMutation,
  
  // Utilitários
  AuthQueryUtils,
  
  // Query keys
  AUTH_QUERY_KEYS,
} from './AuthQueries'

// Hooks refatorados
export { useAuth as useAuthRefactored, useAuthDebug as useAuthDebugRefactored } from './useAuthRefactored'

// Ferramentas de debug avançado
export { AuthDebugTools, useAuthDebug } from './AuthDebugTools'
export type { AuthDebugInfo } from './AuthDebugTools'

// Debug Dashboard e Error Tracking
export { default as AuthDebugDashboard } from './components/AuthDebugDashboard'
export { 
  default as AuthErrorNotifications, 
  AuthErrorBadge
} from './components/AuthErrorNotifications'
export { useAuthErrorTracking, useAuthErrorCounts } from './hooks/useAuthErrorTracking'

// Serviços de segurança
export { default as PasswordService } from './PasswordService'
export { authRateLimiter } from './RateLimiter'
export { default as SecureCookieManager } from './SecureCookieManager'
export { default as CsrfProtection } from '@/lib/security/CsrfProtection'

// Schemas de validação (re-export das validações)
export {
  loginSchema,
  signupSchema,
  resetPasswordSchema,
  newPasswordSchema,
  changePasswordSchema,
  profileSchema,
  authValidationUtils
} from '@/features/auth/schemas/loginSchema'

// Componentes de loading (re-export)
export {
  Skeleton,
  TextSkeleton,
  LoginFormSkeleton,
  UserCardSkeleton,
  ListSkeleton,
  DashboardCardSkeleton,
  TableSkeleton,
  LoadingSkeleton,
  PageSkeleton
} from '@/shared/components/LoadingSkeleton'

// Re-exports de tipos importantes
export type {
  Usuario,
  AuthResult,
  LoginCredentials,
  SignupCredentials,
  AuthError,
  DatabaseError,
  SessionError,
  AuthState,
  AuthContextValue,
  Role,
  Permission,
} from '@/features/auth/types'

// Types dos schemas de validação
export type {
  LoginFormData,
  SignupFormData,
  ResetPasswordFormData,
  NewPasswordFormData,
  ChangePasswordFormData,
  ProfileFormData
} from '@/features/auth/schemas/loginSchema'

// Hooks de autenticação (para facilitar importação)
export { useAuth as useAuthMain } from '@/features/auth/hooks/useAuth'

// Instância singleton pronta para uso
export const authService = UnifiedAuthService

/**
 * COMPATIBILIDADE RETROATIVA
 * Mantém compatibilidade com código existente que usa AuthService
 * @deprecated Use UnifiedAuthService ao invés de AuthService
 */
export const AuthService = {
  // Métodos principais mapeados para o UnifiedAuthService
  isDemoMode: () => UnifiedAuthService.isDemoMode(),
  getDemoCredentials: () => UnifiedAuthService.getDemoCredentials(),
  signIn: (email: string, password: string) => UnifiedAuthService.signIn(email, password),
  signOut: () => UnifiedAuthService.signOut(),
  getCurrentUser: () => UnifiedAuthService.getCurrentUser(),
  getCurrentSession: () => UnifiedAuthService.getCurrentSession(),
  isAuthenticated: () => UnifiedAuthService.isAuthenticated(),
  initialize: () => UnifiedAuthService.initialize(),
  addListener: (callback: any) => UnifiedAuthService.addListener(callback),
  getDebugInfo: () => UnifiedAuthService.getDebugInfo(),

  // Marcador de deprecação
  __deprecated: true,
  __message: 'AuthService está depreciado. Use UnifiedAuthService ou importe diretamente de @/lib/auth'
}

/**
 * Exemplo de uso:
 * 
 * ```typescript
 * import { UnifiedAuthService, useAuth, AuthConfigManager } from '@/lib/auth'
 * 
 * // Em um componente React
 * const { user, login, logout, isLoading } = useAuth()
 * 
 * // Uso direto do serviço
 * const result = await UnifiedAuthService.signIn(email, password)
 * 
 * // Configuração
 * const config = AuthConfigManager.getConfig()
 * ```
 */