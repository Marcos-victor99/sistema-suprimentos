/**
 * StandaloneLoginPage - Página de login COMPLETAMENTE independente
 * Não usa NENHUM serviço de auth externo para evitar problemas
 * Solução de emergência para resolver bloqueio crítico
 */

import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'

// Credenciais hardcoded para emergência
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

export function StandaloneLoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Se já logado, redirecionar
  if (isLoggedIn) {
    return <Navigate to="/compradores/dashboard" replace />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // Simular delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Verificar credenciais
      const user = DEMO_USERS.find(u => 
        u.email === formData.email && u.password === formData.password
      )
      
      if (user) {
        // Login bem-sucedido - salvar no localStorage
        localStorage.setItem('standalone_auth_user', JSON.stringify({
          id: user.id,
          email: user.email,
          nome_completo: user.nome_completo,
          papel: user.papel
        }))
        
        console.log('✅ [Standalone] Login bem-sucedido:', user.email)
        setIsLoggedIn(true) // Vai triggar o redirect
      } else {
        setError('Email ou senha incorretos')
      }
    } catch (error) {
      console.error('❌ [Standalone] Erro no login:', error)
      setError('Erro interno do servidor')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const fillDemo = (email: string, password: string) => {
    setFormData({ email, password })
    setError('')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">
              Sistema de Suprimentos
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Área de Compradores - Standalone Mode
            </p>
          </div>

          {/* Credenciais Demo */}
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Credenciais Demo:</h3>
            <div className="space-y-2 text-xs">
              <button 
                type="button"
                onClick={() => fillDemo('admin@empresa.com', 'admin123')}
                className="block w-full text-left p-2 bg-white rounded border hover:bg-gray-50"
              >
                👑 <strong>Admin:</strong> admin@empresa.com / admin123
              </button>
              <button 
                type="button"
                onClick={() => fillDemo('comprador@empresa.com', 'comprador123')}
                className="block w-full text-left p-2 bg-white rounded border hover:bg-gray-50"
              >
                🛒 <strong>Comprador:</strong> comprador@empresa.com / comprador123
              </button>
              <button 
                type="button"
                onClick={() => fillDemo('aprovador@empresa.com', 'aprovador123')}
                className="block w-full text-left p-2 bg-white rounded border hover:bg-gray-50"
              >
                ✅ <strong>Aprovador:</strong> aprovador@empresa.com / aprovador123
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Digite seu email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Senha
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Digite sua senha"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin -ml-1 mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                  Entrando...
                </>
              ) : (
                'Entrar'
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center text-xs text-gray-500">
            <p>🚨 <strong>Modo Standalone</strong> - Login de emergência</p>
            <p>Sistema funcional sem dependências externas</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StandaloneLoginPage