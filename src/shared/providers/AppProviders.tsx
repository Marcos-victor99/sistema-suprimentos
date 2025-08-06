import React from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '@/features/auth/components/AuthProvider'
import type { AuthConfig, AuthMiddleware } from '@/features/auth/types'

// Configuração do React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutos
      gcTime: 10 * 60 * 1000,   // 10 minutos (anteriormente cacheTime)
      retry: (failureCount, error: any) => {
        // Não fazer retry para erros de autenticação
        if (error?.status === 401 || error?.status === 403) {
          return false
        }
        // Máximo 2 tentativas para outros erros
        return failureCount < 2
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
})

// Configuração padrão do Auth
const defaultAuthConfig: AuthConfig = {
  redirectUrl: '/dashboard',
  logoutRedirectUrl: '/',
  sessionTimeout: 24 * 60 * 60, // 24 horas
  autoRefresh: true,
  persistSession: true,
  detectSessionInUrl: true,
}

// Middleware padrão do Auth
const defaultAuthMiddleware: AuthMiddleware = {
  beforeSignIn: async (credentials) => {
    console.debug('Tentando fazer login:', credentials.email)
    return true
  },
  
  afterSignIn: async (user, session) => {
    console.debug('Login realizado:', user.nome_completo, session.access_token?.slice(0, 10) + '...')
    
    // Aqui podemos adicionar lógica adicional após o login:
    // - Analytics tracking
    // - Precarregamento de dados
    // - Notificações
  },
  
  beforeSignOut: async (user) => {
    console.debug('Fazendo logout:', user.nome_completo)
    return true
  },
  
  afterSignOut: async () => {
    console.debug('Logout realizado')
    
    // Limpar cache do React Query
    queryClient.clear()
    
    // Limpar outros estados/caches se necessário
    // localStorage.removeItem('user-preferences')
  },
  
  onError: (error) => {
    console.error('Erro de autenticação:', error)
    
    // Aqui podemos adicionar:
    // - Logging para serviço de monitoramento
    // - Notificações de erro para o usuário
    // - Métricas de erro
  },
}

// Loading fallback component
const AuthLoadingFallback: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
      <p className="text-gray-600">Carregando sistema...</p>
    </div>
  </div>
)

interface AppProvidersProps {
  children: React.ReactNode
  authConfig?: Partial<AuthConfig>
  authMiddleware?: Partial<AuthMiddleware>
}

export function AppProviders({ 
  children, 
  authConfig = {}, 
  authMiddleware = {} 
}: AppProvidersProps) {
  const finalAuthConfig = { ...defaultAuthConfig, ...authConfig }
  const finalAuthMiddleware = { ...defaultAuthMiddleware, ...authMiddleware }

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider
        config={finalAuthConfig}
        middleware={finalAuthMiddleware}
        fallback={<AuthLoadingFallback />}
      >
        {children}
      </AuthProvider>
    </QueryClientProvider>
  )
}

// Export do queryClient para uso em outros locais
export { queryClient }