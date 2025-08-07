/**
 * Página de Login dos Compradores - Interface Profissional (VERSÃO LEGADA)
 * Design corporativo otimizado para produtividade
 * 
 * @deprecated Esta é a versão legada. Use CompradoresLoginPageEnhanced.tsx
 * para melhor segurança, validação e UX. Mantida apenas para compatibilidade.
 * 
 * DIFERENÇAS DA VERSÃO ENHANCED:
 * - ❌ Sem validação Zod em tempo real
 * - ❌ Sem animações Framer Motion 
 * - ❌ Sem indicador de força de senha
 * - ❌ Sem loading states avançados
 * - ❌ Sem proteção contra rate limiting visual
 * - ✅ Usa UnifiedAuthService (via compatibilidade)
 */

import React, { useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { useTheme, useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { AuthService } from '@/lib/auth' // Versão unificada com compatibilidade retroativa

// Tipos
interface LoginFormData {
  email: string
  password: string
  remember: boolean
}

export function CompradoresLoginPage() {
  const { currentTheme, isBuyerTheme } = useTheme()
  const classes = useThemeClasses()
  const { user, login, isLoading } = useAuth()

  // Estados
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    remember: false
  })
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [copiedCredential, setCopiedCredential] = useState('')

  // Demo credentials
  const demoCredentials = AuthService.isDemoMode() ? AuthService.getDemoCredentials() : []

  // Redirect se já estiver logado
  if (user) {
    return <Navigate to="/compradores/dashboard" replace />
  }

  // Handlers
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    try {
      const result = await login({ 
        email: formData.email, 
        password: formData.password 
      })
      
      if (!result.success) {
        setError(result.error?.message || 'Credenciais inválidas')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao fazer login')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }))
  }

  const handleQuickLogin = (email: string, password: string) => {
    setFormData(prev => ({ ...prev, email, password }))
    setError('')
  }

  const handleCopyCredential = async (email: string, password: string) => {
    try {
      await navigator.clipboard.writeText(`${email}:${password}`)
      setCopiedCredential(email)
      setTimeout(() => setCopiedCredential(''), 2000)
    } catch (err) {
      handleQuickLogin(email, password)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Side - Branding & Info */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-slate-800 to-slate-900 flex-col justify-center px-12">
        <div className="max-w-md">
          {/* Logo Corporativo */}
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Sistema de Suprimentos</h1>
              <p className="text-slate-300 text-sm">Portal de Gestão</p>
            </div>
          </div>

          {/* Value Props */}
          <div className="space-y-6 text-white">
            <div>
              <h2 className="text-xl font-semibold mb-3">
                Central de Controle Profissional
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Gerencie todo o ciclo de compras da empresa de forma eficiente. 
                Análise, aprovação e controle em uma interface integrada.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Dashboard Avançado</p>
                  <p className="text-slate-400 text-sm">KPIs em tempo real</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Fluxo de Aprovação</p>
                  <p className="text-slate-400 text-sm">Processo automatizado</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Segurança Empresarial</p>
                  <p className="text-slate-400 text-sm">Controle total de acesso</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="pt-8 border-t border-slate-700">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-400">98%</div>
                  <div className="text-slate-400 text-xs">Eficiência</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-400">24/7</div>
                  <div className="text-slate-400 text-xs">Disponibilidade</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 lg:flex-shrink-0 lg:max-w-md xl:max-w-lg flex items-center justify-center px-8">
        <div className="w-full max-w-sm">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="w-16 h-16 bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Portal de Gestão</h2>
          </div>

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Acesso Restrito
            </h2>
            <p className="text-gray-600 text-sm">
              Entre com suas credenciais corporativas para acessar o sistema de gestão de suprimentos.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                E-mail Corporativo
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="usuario@empresa.com"
                disabled={isLoading}
                className="h-12 text-sm border-2 border-gray-200 focus:border-blue-500"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Senha
              </label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Digite sua senha"
                  disabled={isLoading}
                  className="h-12 text-sm border-2 border-gray-200 focus:border-blue-500 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {showPassword ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  name="remember"
                  type="checkbox"
                  checked={formData.remember}
                  onChange={handleChange}
                  className="w-4 h-4 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Lembrar-me</span>
              </label>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-500 font-medium">
                Esqueceu a senha?
              </a>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <span className="text-red-800 text-sm font-medium">{error}</span>
                </div>
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              size="lg"
              className="w-full h-12 text-sm font-semibold"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Autenticando...
                </div>
              ) : (
                'Entrar no Sistema'
              )}
            </Button>
          </form>

          {/* Security Notice */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <div>
                <p className="text-blue-900 text-xs font-medium">Acesso Seguro</p>
                <p className="text-blue-800 text-xs mt-1">
                  Esta é uma área restrita. Todas as ações são registradas para auditoria.
                </p>
              </div>
            </div>
          </div>

          {/* Back to Public */}
          <div className="mt-8 text-center">
            <Link 
              to="/"
              className="text-gray-500 hover:text-gray-700 text-sm font-medium inline-flex items-center"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Voltar ao Portal Público
            </Link>
          </div>

          {/* Demo Credentials */}
          {AuthService.isDemoMode() && demoCredentials.length > 0 && (
            <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <svg className="w-5 h-5 text-amber-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <p className="text-amber-800 text-sm font-semibold">
                  Ambiente de Demonstração
                </p>
              </div>
              
              <div className="space-y-3">
                {demoCredentials.slice(0, 3).map((credential, index) => (
                  <div key={index} className="bg-white border border-amber-200 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-gray-900">
                          {credential.papel.toUpperCase()}
                        </p>
                        <p className="text-xs text-gray-600 font-mono mt-1">
                          {credential.email}
                        </p>
                      </div>
                      <button
                        onClick={() => handleQuickLogin(credential.email, credential.password)}
                        className="text-xs px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                      >
                        Testar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CompradoresLoginPage