/**
 * Layout Público Otimizado - Interface responsiva para conversão
 * Header, Footer e estrutura principal para páginas públicas
 */

import React, { ReactNode } from 'react'
import { useTheme, useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { Button } from '@/shared/components/atoms/Button'
import { TrustBadge, SocialProof } from './ConversionOptimizedComponents'

interface PublicLayoutProps {
  children: ReactNode
  showTrustIndicators?: boolean
  className?: string
}

export function PublicLayout({ 
  children, 
  showTrustIndicators = true, 
  className = '' 
}: PublicLayoutProps) {
  const { currentTheme } = useTheme()
  const classes = useThemeClasses()

  return (
    <div className={`${classes.background} min-h-screen`}>
      {/* Header Otimizado */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="container-public">
          <div className="flex items-center justify-between h-16">
            {/* Logo e Brand */}
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <div>
                  <h1 className="font-bold text-gray-900">Sistema Suprimentos</h1>
                  <p className="text-xs text-gray-600">Portal de Compras</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                Início
              </a>
              <a href="/solicitar" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
                Nova Solicitação
              </a>
              <a href="/rastrear" className="text-gray-600 hover:text-gray-900 transition-colors">
                Rastrear
              </a>
              <a href="/ajuda" className="text-gray-600 hover:text-gray-900 transition-colors">
                Ajuda
              </a>
            </nav>

            {/* CTA Button */}
            <div className="flex items-center space-x-4">
              <Button 
                variant="secondary" 
                size="sm"
                onClick={() => window.location.href = '/rastrear'}
                className="hidden sm:inline-flex"
              >
                🔍 Rastrear Pedido
              </Button>
              <Button 
                size="sm"
                onClick={() => window.location.href = '/solicitar'}
                className="shadow-md hover:shadow-lg transition-all"
              >
                🚀 Solicitar Agora
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 text-gray-600 hover:text-gray-900">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Trust Indicators Bar */}
        {showTrustIndicators && (
          <div className="border-t border-gray-100 bg-gray-50/50">
            <div className="container-public py-3">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <TrustBadge
                  icon={<span>🔒</span>}
                  title="100% Seguro"
                  description="SSL Certificado"
                  color="green"
                />
                <TrustBadge
                  icon={<span>⚡</span>}
                  title="Rápido"
                  description="24h processamento"
                  color="blue"
                />
                <TrustBadge
                  icon={<span>🏆</span>}
                  title="Confiável"
                  description="95% aprovação"
                  color="purple"
                />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className={`flex-1 ${className}`}>
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        {/* Main Footer Content */}
        <div className="container-public py-12">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">S</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Sistema de Suprimentos</h3>
                  <p className="text-gray-400 text-sm">Portal oficial de compras</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Simplifique suas solicitações de compra com nosso sistema integrado. 
                Processo rápido, transparente e seguro para toda a organização.
              </p>
              
              {/* Stats */}
              <SocialProof 
                stats={[
                  { value: '+500', label: 'solicitações processadas', color: 'blue' },
                  { value: '24h', label: 'tempo médio resposta', color: 'green' },
                  { value: '95%', label: 'taxa de aprovação', color: 'purple' }
                ]}
              />
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                <li>
                  <a href="/solicitar" className="text-gray-400 hover:text-white transition-colors">
                    Nova Solicitação
                  </a>
                </li>
                <li>
                  <a href="/rastrear" className="text-gray-400 hover:text-white transition-colors">
                    Rastrear Pedido
                  </a>
                </li>
                <li>
                  <a href="/ajuda" className="text-gray-400 hover:text-white transition-colors">
                    Central de Ajuda
                  </a>
                </li>
                <li>
                  <a href="/sobre" className="text-gray-400 hover:text-white transition-colors">
                    Sobre o Sistema
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2 text-gray-400">
                  <span>📞</span>
                  <span>(11) 1234-5678</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-400">
                  <span>📧</span>
                  <span>suporte@empresa.com</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-400">
                  <span>⏰</span>
                  <span>Seg-Sex 8h-18h</span>
                </li>
                <li className="flex items-center space-x-2 text-gray-400">
                  <span>🌐</span>
                  <span>Chat online disponível</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800">
          <div className="container-public py-4">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">
                © 2024 Sistema de Suprimentos. Todos os direitos reservados.
              </div>
              <div className="flex items-center space-x-6">
                <a href="/termos" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Termos de Uso
                </a>
                <a href="/privacidade" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Privacidade
                </a>
                <div className="flex items-center space-x-2 text-gray-400 text-sm">
                  <span>🔒</span>
                  <span>Dados protegidos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Help Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <Button
          size="lg"
          onClick={() => window.open('/ajuda', '_blank')}
          className="rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 animate-pulse"
        >
          <span className="mr-2">💬</span>
          <span className="hidden sm:inline">Precisa de Ajuda?</span>
          <span className="sm:hidden">?</span>
        </Button>
      </div>

      {/* Cookie Notice (seria controlado por estado) */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 transform translate-y-full transition-transform duration-300 z-50">
        <div className="container-public">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex-1 text-sm">
              <span>🍪 Este site utiliza cookies para melhorar sua experiência. </span>
              <a href="/privacidade" className="underline hover:no-underline">
                Saiba mais sobre nossa política de privacidade
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="secondary" size="sm">
                Configurar
              </Button>
              <Button size="sm">
                Aceitar Todos
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PublicLayout