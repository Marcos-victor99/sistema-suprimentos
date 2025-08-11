/**
 * LoginPage - Página de login profissional integrada com banco de dados
 * Design moderno e autenticação real via DatabaseAuthService
 */

import React, { useState, useCallback } from 'react'
import { Navigate } from 'react-router-dom'
import DatabaseAuthService from '@/lib/auth/DatabaseAuthService'
import type { AuthResult } from '@/features/auth/types'

// Componentes visuais
import { FloatingLabelInput } from '@/components/auth/FloatingLabelInput'
import { LoadingButton } from '@/components/auth/LoadingButton'
import { SecurityBadge } from '@/components/auth/SecurityBadge'
import { BrandingSection } from '@/components/auth/BrandingSection'

interface LoginFormData {
  email: string
  password: string
}

interface ValidationErrors {
  email?: string
  password?: string
  general?: string
}

export function StandaloneLoginPage() {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  // Redirect se já logado
  if (isLoggedIn) {
    return <Navigate to="/compradores/dashboard" replace />
  }

  // Validação client-side
  const validateField = useCallback((name: string, value: string): string | undefined => {
    switch (name) {
      case 'email':
        if (!value) return 'E-mail é obrigatório'
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(value)) return 'Digite um e-mail válido'
        return undefined
      
      case 'password':
        if (!value) return 'Senha é obrigatória'
        if (value.length < 6) return 'Senha deve ter pelo menos 6 caracteres'
        return undefined
      
      default:
        return undefined
    }
  }, [])

  // Validar formulário completo
  const validateForm = useCallback((): boolean => {
    const newErrors: ValidationErrors = {}
    
    newErrors.email = validateField('email', formData.email)
    newErrors.password = validateField('password', formData.password)
    
    setErrors(newErrors)
    return !newErrors.email && !newErrors.password
  }, [formData, validateField])

  // Manipular mudanças nos campos
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Limpar erro do campo quando usuário digita
    if (errors[name as keyof ValidationErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }))
    }
  }, [errors])

  // Manipular blur (validação em tempo real)
  const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    setTouched(prev => ({ ...prev, [name]: true }))
    
    const error = validateField(name, value)
    setErrors(prev => ({
      ...prev,
      [name]: error
    }))
  }, [validateField])

  // Submissão do formulário
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Marcar todos os campos como touched
    setTouched({ email: true, password: true })
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    setErrors({})

    try {
      const databaseAuthService = DatabaseAuthService.getInstance()
      const result: AuthResult = await databaseAuthService.validateCredentials({
        email: formData.email.toLowerCase().trim(),
        password: formData.password
      })

      if (result.success && result.user) {
        // Salvar dados do usuário (compatibilidade com sistema existente)
        const userData = {
          id: result.user.id,
          email: result.user.email,
          nome_completo: result.user.nome_completo,
          papel: result.user.papel
        }
        
        // Armazenar no localStorage para compatibilidade
        if (rememberMe) {
          localStorage.setItem('auth_user', JSON.stringify(userData))
          localStorage.setItem('remember_login', 'true')
        } else {
          sessionStorage.setItem('auth_user', JSON.stringify(userData))
        }
        
        console.log('✅ [Login] Autenticação bem-sucedida:', result.user.email)
        setIsLoggedIn(true) // Vai triggear o redirect
      } else {
        setErrors({
          general: result.error?.message || 'Erro na autenticação'
        })
      }
    } catch (error) {
      console.error('❌ [Login] Erro inesperado:', error)
      setErrors({
        general: 'Erro interno do sistema. Tente novamente.'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">
      {/* Desktop: Split Screen Layout */}
      <div className="hidden lg:flex lg:flex-1">
        <BrandingSection />
      </div>

      {/* Formulário de Login */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 lg:flex-none lg:w-1/2">
        <div className="mx-auto w-full max-w-md">
          {/* Mobile: Logo compacto */}
          <div className="lg:hidden text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Sistema de Suprimentos</h1>
            <p className="text-sm text-gray-600 mt-1">Área de Compradores</p>
          </div>

          {/* Card do Formulário */}
          <div className="bg-white py-8 px-6 shadow-xl rounded-2xl sm:px-10">
            {/* Header Desktop */}
            <div className="hidden lg:block mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Bem-vindo de volta</h2>
              <p className="mt-2 text-sm text-gray-600">
                Acesse sua conta do Sistema de Suprimentos
              </p>
            </div>

            {/* Formulário */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Erro geral */}
              {errors.general && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-red-700">{errors.general}</span>
                  </div>
                </div>
              )}

              {/* Campo E-mail */}
              <FloatingLabelInput
                id="email"
                name="email"
                type="email"
                label="E-mail corporativo"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email ? errors.email : undefined}
                required
                autoComplete="email"
                icon={
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                }
              />

              {/* Campo Senha */}
              <FloatingLabelInput
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                label="Senha"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.password ? errors.password : undefined}
                required
                autoComplete="current-password"
                icon={
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                }
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                }
              />

              {/* Opções */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Lembrar-me
                  </label>
                </div>

                <button
                  type="button"
                  className="text-sm text-blue-600 hover:text-blue-500 focus:outline-none focus:underline"
                  onClick={() => {
                    // TODO: Implementar modal de esqueci senha
                    alert('Funcionalidade em desenvolvimento. Entre em contato com o administrador.')
                  }}
                >
                  Esqueceu a senha?
                </button>
              </div>

              {/* Botão de Login */}
              <LoadingButton
                type="submit"
                isLoading={isLoading}
                disabled={isLoading || !formData.email || !formData.password}
                className="w-full"
              >
                {isLoading ? 'Entrando...' : 'Entrar'}
              </LoadingButton>
            </form>

            {/* Footer com badges de segurança */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-xs">
                <SecurityBadge 
                  icon="🔒" 
                  text="Conexão Segura SSL" 
                />
                <SecurityBadge 
                  icon="🛡️" 
                  text="Dados Protegidos LGPD" 
                />
              </div>
              
              <div className="mt-4 text-center text-xs text-gray-500">
                <p>&copy; 2024 Sistema de Suprimentos</p>
                <p className="mt-1">
                  <a href="/termos" className="hover:text-gray-700">Termos de Uso</a>
                  {' • '}
                  <a href="/privacidade" className="hover:text-gray-700">Política de Privacidade</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StandaloneLoginPage