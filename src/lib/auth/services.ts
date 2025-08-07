/**
 * Auth Services - Exports principais de serviços de autenticação
 * Arquivo separado para evitar dependências circulares
 */

// Import direto da instância (que é o default export)
import authServiceInstance from './UnifiedAuthService'

// Re-export da classe para acesso aos métodos estáticos
export { UnifiedAuthService } from './UnifiedAuthService'

// Export da instância singleton
export const authService = authServiceInstance

// Compatibilidade retroativa simples
export const AuthService = {
  // Métodos principais delegados para a instância
  isDemoMode: () => (authServiceInstance.constructor as any).isDemoMode(),
  getDemoCredentials: () => (authServiceInstance.constructor as any).getDemoCredentials(),
  signIn: (email: string, password: string) => authServiceInstance.signIn(email, password),
  signOut: () => authServiceInstance.signOut(),
  getCurrentUser: () => authServiceInstance.getCurrentUser(),
  getCurrentSession: () => authServiceInstance.getCurrentSession(),
  isAuthenticated: () => authServiceInstance.isAuthenticated(),
  initialize: () => authServiceInstance.initialize(),
  addListener: (callback: any) => authServiceInstance.addListener(callback),
  getDebugInfo: () => authServiceInstance.getDebugInfo(),

  // Marcador de deprecação
  __deprecated: true,
  __message: 'AuthService está depreciado. Use UnifiedAuthService ou importe diretamente de @/lib/auth/services'
}