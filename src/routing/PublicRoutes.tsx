/**
 * PublicRoutes - Rotas públicas do sistema
 * Rotas acessíveis sem autenticação
 */

import React, { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { PublicContextProvider } from '@/domains/public-portal/contexts/PublicContext'

// Layouts
import { PublicLayout } from '@/shared/components/layout/PublicLayout'

// Loading component
import { Loading } from '@/shared/components/atoms/Loading'

// Lazy loading das páginas públicas
const LandingPage = React.lazy(() => import('@/pages/public/PublicSolicitationPage'))
const SolicitarPage = React.lazy(() => import('@/pages/public/SolicitarPage'))
const TrackingPage = React.lazy(() => import('@/pages/public/TrackingPage'))
const AboutPage = React.lazy(() => import('@/pages/public/AboutPage'))
const ContactPage = React.lazy(() => import('@/pages/public/ContactPage'))
const HelpPage = React.lazy(() => import('@/pages/public/HelpPage'))
const PrivacyPage = React.lazy(() => import('@/pages/public/PrivacyPage'))
const TermsPage = React.lazy(() => import('@/pages/public/TermsPage'))

// Componente de loading público customizado
function PublicLoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="text-center">
        <Loading size="lg" />
        <p className="mt-4 text-gray-600">Carregando...</p>
      </div>
    </div>
  )
}

// Componente de fallback para páginas não encontradas
function PublicNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-green-50 px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-6">🔍</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Página não encontrada</h1>
        <p className="text-gray-600 mb-8">
          A página que você está procurando não existe ou foi removida.
        </p>
        <div className="space-y-4">
          <button
            onClick={() => window.history.back()}
            className="block w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Voltar
          </button>
          <button
            onClick={() => window.location.href = '/'}
            className="block w-full px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Ir para página inicial
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * Rotas públicas do sistema
 * Todas as rotas aqui são acessíveis sem autenticação
 */
export function PublicRoutes() {
  return (
    <PublicContextProvider>
      <PublicLayout>
        <Suspense fallback={<PublicLoadingFallback />}>
          <Routes>
            {/* Página inicial / Landing */}
            <Route path="/" element={<LandingPage />} />
            
            {/* Funcionalidade principal - Solicitação */}
            <Route path="/solicitar" element={<SolicitarPage />} />
            <Route path="/solicitar/:step" element={<SolicitarPage />} />
            
            {/* Rastreamento de solicitações */}
            <Route path="/rastrear" element={<TrackingPage />} />
            <Route path="/rastrear/:token" element={<TrackingPage />} />
            
            {/* Páginas informativas */}
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="/contato" element={<ContactPage />} />
            <Route path="/ajuda" element={<HelpPage />} />
            <Route path="/faq" element={<HelpPage />} />
            
            {/* Páginas legais */}
            <Route path="/privacidade" element={<PrivacyPage />} />
            <Route path="/termos" element={<TermsPage />} />
            
            {/* Redirects para manter compatibilidade */}
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/nova-solicitacao" element={<Navigate to="/solicitar" replace />} />
            <Route path="/acompanhar" element={<Navigate to="/rastrear" replace />} />
            
            {/* Catch-all para 404 público */}
            <Route path="*" element={<PublicNotFound />} />
          </Routes>
        </Suspense>
      </PublicLayout>
    </PublicContextProvider>
  )
}

// Utilidades para roteamento público
export const publicPaths = {
  home: '/',
  solicitar: '/solicitar',
  rastrear: '/rastrear',
  sobre: '/sobre',
  contato: '/contato',
  ajuda: '/ajuda',
  privacidade: '/privacidade',
  termos: '/termos'
} as const

// Helper para verificar se uma rota é pública
export function isPublicRoute(pathname: string): boolean {
  const publicRoutes = [
    '/',
    '/solicitar',
    '/rastrear',
    '/sobre',
    '/contato',
    '/ajuda',
    '/faq',
    '/privacidade',
    '/termos',
    '/home',
    '/nova-solicitacao',
    '/acompanhar'
  ]
  
  // Verificar rotas exatas
  if (publicRoutes.includes(pathname)) {
    return true
  }
  
  // Verificar rotas com parâmetros
  if (pathname.startsWith('/solicitar/')) return true
  if (pathname.startsWith('/rastrear/')) return true
  
  return false
}

// Configurações de SEO para rotas públicas
export const publicSEOConfig = {
  '/': {
    title: 'Sistema de Suprimentos - Faça sua solicitação online',
    description: 'Portal oficial para solicitações de compra. Processo rápido, seguro e transparente.',
    keywords: 'solicitação, compras, suprimentos, empresa'
  },
  '/solicitar': {
    title: 'Nova Solicitação - Sistema de Suprimentos',
    description: 'Crie uma nova solicitação de compra de forma rápida e simples.',
    keywords: 'nova solicitação, comprar, pedir'
  },
  '/rastrear': {
    title: 'Rastrear Solicitação - Sistema de Suprimentos',
    description: 'Acompanhe o status da sua solicitação em tempo real.',
    keywords: 'rastrear, acompanhar, status, protocolo'
  },
  '/sobre': {
    title: 'Sobre - Sistema de Suprimentos',
    description: 'Conheça mais sobre nosso sistema de gestão de suprimentos.',
    keywords: 'sobre, empresa, sistema, suprimentos'
  }
} as const

export default PublicRoutes