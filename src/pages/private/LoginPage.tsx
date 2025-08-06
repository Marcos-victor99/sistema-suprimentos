import { useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { AuthService } from '@/shared/lib/authService'

export function LoginPage() {
  const { user, login, isLoading } = useAuth()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [copiedCredential, setCopiedCredential] = useState('')

  // Obter credenciais demo se disponíveis
  const demoCredentials = AuthService.isDemoMode() ? AuthService.getDemoCredentials() : []

  // Se já estiver logado, redireciona
  if (user) {
    return <Navigate to="/admin/dashboard" replace />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    try {
      const result = await login({ email: formData.email, password: formData.password })
      if (!result.success) {
        setError(result.error?.message || 'Email ou senha incorretos')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Email ou senha incorretos')
    }
  }

  const handleCopyCredential = async (email: string, password: string) => {
    try {
      await navigator.clipboard.writeText(`${email}:${password}`)
      setCopiedCredential(email)
      setTimeout(() => setCopiedCredential(''), 2000)
    } catch (err) {
      // Fallback para browsers que não suportam clipboard API
      setFormData({ email, password })
    }
  }

  const handleQuickLogin = (email: string, password: string) => {
    setFormData({ email, password })
    setError('')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Logo e título */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-4">🏢</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Sistema de Compras
          </h2>
          <p className="text-gray-600">
            Faça login para acessar o painel administrativo
          </p>
        </div>

        {/* Formulário de login */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                E-mail
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                disabled={isLoading}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="Digite sua senha"
                disabled={isLoading}
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <div className="text-red-700 text-sm">{error}</div>
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Esqueceu sua senha?{' '}
              <a href="#" className="text-indigo-600 hover:text-indigo-500 font-medium">
                Clique aqui
              </a>
            </p>
          </div>
        </div>

        {/* Link para página pública */}
        <div className="mt-8 text-center">
          <Link 
            to="/"
            className="text-indigo-600 hover:text-indigo-500 text-sm font-medium"
          >
            ← Voltar à página de solicitações
          </Link>
        </div>

        {/* Demo credentials - mostrar apenas se estiver em modo demo */}
        {AuthService.isDemoMode() && demoCredentials.length > 0 && (
          <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center mb-3">
              <div className="text-lg mr-2">🔧</div>
              <p className="text-yellow-800 text-sm font-semibold">
                Sistema em Modo Demo
              </p>
            </div>
            <p className="text-yellow-700 text-xs mb-3">
              Use uma das credenciais abaixo para testar o sistema:
            </p>
            
            <div className="space-y-2">
              {demoCredentials.map((credential, index) => (
                <div key={index} className="bg-white rounded p-3 border border-yellow-200">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-xs font-medium text-gray-900 mb-1">
                        {credential.papel.toUpperCase()} - {credential.nome}
                      </p>
                      <p className="text-xs text-gray-600 font-mono">
                        {credential.email}
                      </p>
                      <p className="text-xs text-gray-500 font-mono">
                        Senha: {credential.password}
                      </p>
                    </div>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => handleQuickLogin(credential.email, credential.password)}
                        className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                        title="Preencher formulário"
                      >
                        Usar
                      </button>
                      <button
                        onClick={() => handleCopyCredential(credential.email, credential.password)}
                        className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                        title="Copiar credenciais"
                      >
                        {copiedCredential === credential.email ? '✓' : '📋'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <p className="text-yellow-600 text-xs mt-3 italic">
              💡 Dica: Clique em "Usar" para preencher automaticamente o formulário
            </p>
          </div>
        )}
      </div>
    </div>
  )
}