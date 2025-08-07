/**
 * CompradoresLoginPageEnhanced - Versão otimizada com melhorias de segurança e UX
 * Integra validação Zod, skeletons, animações e proteções avançadas
 */

import React, { useState, useEffect, useMemo } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme, useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { loginSchema, type LoginFormData, authValidationUtils } from '@/features/auth/schemas/loginSchema'
import { LoginFormSkeleton, LoadingSkeleton } from '@/shared/components/LoadingSkeleton'
import UnifiedAuthService from '@/lib/auth/UnifiedAuthService'
import { cn } from '@/lib/utils'

// Animations
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 }
}

const scaleIn = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: { scale: 1, opacity: 1 }
}

export function CompradoresLoginPageEnhanced() {
  const { currentTheme, isBuyerTheme } = useTheme()
  const classes = useThemeClasses()
  const { user, login, isLoading } = useAuth()

  // Estados
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')
  const [copiedCredential, setCopiedCredential] = useState('')
  const [showSecurityInfo, setShowSecurityInfo] = useState(false)
  const [isInitializing, setIsInitializing] = useState(true)
  const [demoCredentials, setDemoCredentials] = useState<any[]>([])

  // Form com React Hook Form + Zod
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid, isSubmitting }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange', // Validação em tempo real
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false
    }
  })

  const watchedValues = watch()

  // Inicializar componente
  useEffect(() => {
    const initializeComponent = async () => {
      try {
        // Carregar credenciais demo
        if (UnifiedAuthService.isDemoMode()) {
          const credentials = await UnifiedAuthService.getDemoCredentials()
          setDemoCredentials(credentials)
        }
        
        // Simular tempo mínimo de carregamento para suavidade
        await new Promise(resolve => setTimeout(resolve, 800))
      } catch (error) {
        console.error('Erro na inicialização:', error)
      } finally {
        setIsInitializing(false)
      }
    }

    initializeComponent()
  }, [])

  // Redirect se já logado
  if (user) {
    return <Navigate to="/compradores/dashboard" replace />
  }

  // Loading inicial
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSkeleton message="Carregando sistema de autenticação..." />
      </div>
    )
  }

  // Submit handler
  const onSubmit = async (data: LoginFormData) => {
    setAuthError('')
    
    try {
      const result = await login({
        email: data.email,
        password: data.password
      })
      
      if (!result.success) {
        setAuthError(result.error?.message || 'Credenciais inválidas')
        
        // Mostrar informações de segurança se houver múltiplas tentativas
        if (result.error?.message?.includes('bloqueado') || result.error?.message?.includes('tentativas')) {
          setShowSecurityInfo(true)
        }
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Erro interno do servidor')
    }
  }

  // Quick login para demo
  const handleQuickLogin = (email: string, password: string) => {
    setValue('email', email)
    setValue('password', password)
    setAuthError('')
  }

  // Copy credential
  const handleCopyCredential = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email)
      setCopiedCredential(email)
      setTimeout(() => setCopiedCredential(''), 2000)
    } catch (err) {
      // Fallback
      console.warn('Clipboard not available')
    }
  }

  // Memoized components para performance
  const PasswordStrengthIndicator = useMemo(() => {
    if (!watchedValues.password || watchedValues.password.length < 3) return null
    
    const strength = authValidationUtils.validatePasswordStrength(watchedValues.password)
    const colorMap = {
      0: 'bg-red-500',
      1: 'bg-red-400', 
      2: 'bg-yellow-500',
      3: 'bg-yellow-400',
      4: 'bg-green-400',
      5: 'bg-green-500'
    }
    
    const strengthLevel = Math.floor(strength.score / 20)
    
    return (
      <motion.div 
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        className="mt-2"
      >
        <div className="flex space-x-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                'h-1 flex-1 rounded-full transition-colors duration-300',
                i <= strengthLevel ? colorMap[strengthLevel as keyof typeof colorMap] : 'bg-gray-200'
              )}
            />
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Força da senha: {['Muito fraca', 'Fraca', 'Regular', 'Boa', 'Forte', 'Muito forte'][strengthLevel]}
        </p>
      </motion.div>
    )
  }, [watchedValues.password])

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Side - Branding & Info */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-slate-800 via-slate-900 to-blue-900 flex-col justify-center px-12"
      >
        <div className="max-w-md">
          {/* Logo Corporativo */}
          <motion.div
            variants={slideInRight}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center mb-8"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mr-4 shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Sistema de Suprimentos</h1>
              <p className="text-slate-300 text-sm">Portal de Gestão Avançada</p>
            </div>
          </motion.div>

          {/* Value Props */}
          <motion.div
            variants={fadeIn}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="space-y-6 text-white"
          >
            <div>
              <h2 className="text-xl font-semibold mb-3">
                Central de Controle Inteligente
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Gerencie todo o ciclo de compras com segurança enterprise. 
                Análise preditiva, automação de fluxos e auditoria completa.
              </p>
            </div>

            {/* Enhanced Features */}
            <div className="space-y-4">
              {[
                {
                  icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
                  title: "Analytics Avançado",
                  desc: "BI integrado e KPIs preditivos",
                  color: "bg-blue-500"
                },
                {
                  icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
                  title: "Automação Inteligente", 
                  desc: "AI para aprovações e sugestões",
                  color: "bg-green-500"
                },
                {
                  icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
                  title: "Segurança Zero-Trust",
                  desc: "Criptografia end-to-end",
                  color: "bg-purple-500"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  variants={slideInRight}
                  transition={{ delay: 0.6 + (index * 0.1), duration: 0.4 }}
                  className="flex items-center space-x-3"
                >
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", feature.color)}>
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium">{feature.title}</p>
                    <p className="text-slate-400 text-sm">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Enhanced Stats */}
            <motion.div
              variants={fadeIn}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="pt-8 border-t border-slate-700"
            >
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-2xl font-bold text-blue-400"
                  >
                    99.9%
                  </motion.div>
                  <div className="text-slate-400 text-xs">Uptime</div>
                </div>
                <div>
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, delay: 1, repeat: Infinity }}
                    className="text-2xl font-bold text-green-400"
                  >
                    &lt;2s
                  </motion.div>
                  <div className="text-slate-400 text-xs">Response</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Right Side - Login Form */}
      <div className="flex-1 lg:flex-shrink-0 lg:max-w-md xl:max-w-lg flex items-center justify-center px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={scaleIn}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-sm"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-16 h-16 bg-gradient-to-br from-slate-800 to-blue-900 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg"
            >
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-900">Portal Executivo</h2>
          </div>

          {/* Header */}
          <motion.div
            variants={fadeIn}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Acesso Seguro
            </h2>
            <p className="text-gray-600 text-sm">
              Entre com suas credenciais para acessar o painel de controle avançado.
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            variants={fadeIn}
            transition={{ delay: 0.4 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                E-mail Corporativo
              </label>
              <Input
                id="email"
                type="email"
                placeholder="usuario@empresa.com"
                disabled={isLoading || isSubmitting}
                className={cn(
                  'h-12 text-sm border-2 transition-all duration-200',
                  errors.email 
                    ? 'border-red-300 focus:border-red-500' 
                    : 'border-gray-200 focus:border-blue-500'
                )}
                {...register('email')}
              />
              <AnimatePresence>
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-red-600 text-xs mt-1"
                  >
                    {errors.email.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Senha
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Digite sua senha"
                  disabled={isLoading || isSubmitting}
                  className={cn(
                    'h-12 text-sm border-2 pr-12 transition-all duration-200',
                    errors.password 
                      ? 'border-red-300 focus:border-red-500' 
                      : 'border-gray-200 focus:border-blue-500'
                  )}
                  {...register('password')}
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {showPassword ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    )}
                  </svg>
                </motion.button>
              </div>
              
              <AnimatePresence>
                {errors.password && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-red-600 text-xs mt-1"
                  >
                    {errors.password.message}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Password Strength - apenas para desenvolvimento */}
              {import.meta.env.DEV && PasswordStrengthIndicator}
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500 transition-colors"
                  {...register('rememberMe')}
                />
                <span className="ml-2 text-sm text-gray-700">Lembrar-me</span>
              </label>
              <motion.a
                whileHover={{ scale: 1.05 }}
                href="#"
                className="text-sm text-blue-600 hover:text-blue-500 font-medium transition-colors"
              >
                Esqueceu a senha?
              </motion.a>
            </div>

            {/* Error */}
            <AnimatePresence>
              {authError && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="bg-red-50 border-2 border-red-200 rounded-lg p-4"
                >
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <span className="text-red-800 text-sm font-medium">{authError}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                size="lg"
                className="w-full h-12 text-sm font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
                disabled={isLoading || isSubmitting || !isValid}
              >
                {(isLoading || isSubmitting) ? (
                  <div className="flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                    Autenticando...
                  </div>
                ) : (
                  'Entrar no Sistema'
                )}
              </Button>
            </motion.div>
          </motion.form>

          {/* Security Notice */}
          <AnimatePresence>
            {(showSecurityInfo || UnifiedAuthService.isDemoMode()) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg"
              >
                <div className="flex items-start">
                  <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <div>
                    <p className="text-blue-900 text-xs font-medium">Sistema Seguro</p>
                    <p className="text-blue-800 text-xs mt-1">
                      {showSecurityInfo 
                        ? 'Conta temporariamente bloqueada por segurança. Aguarde alguns minutos.'
                        : 'Acesso monitorado e auditado para compliance empresarial.'
                      }
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Back to Public */}
          <motion.div
            whileHover={{ x: -5 }}
            className="mt-8 text-center"
          >
            <Link 
              to="/"
              className="text-gray-500 hover:text-gray-700 text-sm font-medium inline-flex items-center transition-colors"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Voltar ao Portal Público
            </Link>
          </motion.div>

          {/* Demo Credentials */}
          <AnimatePresence>
            {UnifiedAuthService.isDemoMode() && demoCredentials.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-8 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-lg p-4"
              >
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
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + (index * 0.1) }}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white border border-amber-200 rounded-lg p-3 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-gray-900 uppercase tracking-wide">
                            {credential.papel}
                          </p>
                          <p className="text-xs text-gray-600 font-mono mt-1">
                            {credential.email}
                          </p>
                          {credential.note && (
                            <p className="text-xs text-amber-600 mt-1">
                              {credential.note}
                            </p>
                          )}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleQuickLogin(credential.email, 'Verifique o console')}
                          className="text-xs px-3 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium shadow-sm"
                        >
                          Preencher
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <p className="text-xs text-amber-700 mt-3 text-center">
                  💡 Senhas atuais disponíveis no console do navegador (F12)
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}

export default CompradoresLoginPageEnhanced