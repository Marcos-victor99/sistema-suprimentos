/**
 * SimpleAuthFallback - Provider de autenticação simplificado
 * Usado como fallback quando o UnifiedAuthService falha
 * Foca apenas em funcionalidade básica para resolver o problema crítico
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// Tipos básicos para o fallback
interface User {
  id: string
  email: string
  nome_completo: string
  papel: 'admin' | 'comprador' | 'aprovador' | 'solicitante'
}

interface AuthContextValue {
  user: User | null
  isLoading: boolean
  isInitialized: boolean
  login: (credentials: { email: string; password: string }) => Promise<{ success: boolean; error?: { message: string } }>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

// Credenciais demo hardcoded para emergência
const DEMO_USERS = [
  {
    id: 'demo-admin-123',
    email: 'admin@empresa.com',
    password: 'admin123',
    nome_completo: 'Administrador Sistema',
    papel: 'admin' as const
  },
  {
    id: 'demo-comprador-123', 
    email: 'comprador@empresa.com',
    password: 'comprador123',
    nome_completo: 'Carlos Comprador Silva',
    papel: 'comprador' as const
  },
  {
    id: 'demo-aprovador-123',
    email: 'aprovador@empresa.com', 
    password: 'aprovador123',
    nome_completo: 'Ana Aprovadora Santos',
    papel: 'aprovador' as const
  },
  {
    id: 'demo-solicitante-123',
    email: 'solicitante@empresa.com',
    password: 'solicitante123', 
    nome_completo: 'João Solicitante Costa',
    papel: 'solicitante' as const
  }
]

export function SimpleAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    // Simular inicialização rápida
    const timer = setTimeout(() => {
      // Verificar se há usuário salvo no localStorage
      const savedUser = localStorage.getItem('simple_auth_user')
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser))
        } catch (error) {
          console.warn('Erro ao carregar usuário salvo:', error)
          localStorage.removeItem('simple_auth_user')
        }
      }
      
      setIsLoading(false)
      setIsInitialized(true)
      console.log('🔧 [SimpleAuth] Fallback inicializado com sucesso')
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  const login = async (credentials: { email: string; password: string }) => {
    setIsLoading(true)
    
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Verificar credenciais demo
      const demoUser = DEMO_USERS.find(u => 
        u.email === credentials.email && u.password === credentials.password
      )
      
      if (demoUser) {
        const user: User = {
          id: demoUser.id,
          email: demoUser.email,
          nome_completo: demoUser.nome_completo,
          papel: demoUser.papel
        }
        
        setUser(user)
        localStorage.setItem('simple_auth_user', JSON.stringify(user))
        console.log('✅ [SimpleAuth] Login bem-sucedido:', user.email)
        
        return { success: true }
      } else {
        console.warn('❌ [SimpleAuth] Credenciais inválidas')
        return { 
          success: false, 
          error: { message: 'Email ou senha incorretos' }
        }
      }
    } catch (error) {
      console.error('❌ [SimpleAuth] Erro no login:', error)
      return { 
        success: false, 
        error: { message: 'Erro interno do servidor' }
      }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('simple_auth_user')
    console.log('🔄 [SimpleAuth] Logout realizado')
  }

  const value: AuthContextValue = {
    user,
    isLoading,
    isInitialized,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useSimpleAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useSimpleAuth deve ser usado dentro de SimpleAuthProvider')
  }
  return context
}

// Hook compatível com o sistema existente
export function useAuthFallback() {
  return useSimpleAuth()
}

export default SimpleAuthProvider