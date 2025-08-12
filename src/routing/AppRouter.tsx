/**
 * AppRouter - Roteador principal da aplicação
 * Integra rotas públicas e rotas de compradores com detecção automática
 */

import React, { Suspense } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'

// Routers específicos
import { PublicRoutes } from './PublicRoutes'
import { BuyerRoutes } from './BuyerRoutes'

// Guards
import { AuthGuard } from './guards/AuthGuard'

// Utilitários de rota
import { isPublicRoute, isBuyerRoute, getCurrentAreaType, getAreaBaseUrl } from '@/shared/utils/route-utils'

// Componentes de loading
import { Loading } from '@/shared/components/atoms/Loading'

// Error Boundary
import { ErrorBoundary } from '@/shared/components/atoms/ErrorBoundary'

/**
 * Componente de loading global
 */
function GlobalLoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="text-center">
        <Loading size="lg" />
        <p className="mt-4 text-gray-600 font-medium">Carregando aplicação...</p>
        <div className="mt-2 text-xs text-gray-500">
          Sistema de Suprimentos
        </div>
      </div>
    </div>
  )
}

/**
 * Componente que detecta o tipo de rota e renderiza o router apropriado
 */
function RouteDetector() {
  const location = useLocation()
  
  // Debug: log da detecção de rota
  console.log('🔍 RouteDetector - Pathname:', location.pathname)
  console.log('🔍 isBuyerRoute:', isBuyerRoute(location.pathname))
  console.log('🔍 isPublicRoute:', isPublicRoute(location.pathname))
  
  // Detectar se é rota de comprador
  if (isBuyerRoute(location.pathname)) {
    console.log('✅ Direcionando para BuyerRoutes')
    return <BuyerRoutes />
  }
  
  // Detectar se é rota pública
  if (isPublicRoute(location.pathname)) {
    console.log('✅ Direcionando para PublicRoutes')
    return <PublicRoutes />
  }
  
  // Fallback para rotas desconhecidas - tentar rota pública primeiro
  console.log('⚠️ Rota desconhecida - usando PublicRoutes como fallback')
  return <PublicRoutes />
}

/**
 * Error fallback para problemas de roteamento
 */
function RouterErrorFallback({ error, resetErrorBoundary }: any) {
  console.error('Erro no roteamento:', error)
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-6">💥</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Erro de Navegação</h1>
        <p className="text-gray-600 mb-6">
          Ocorreu um erro inesperado na navegação. Por favor, tente novamente.
        </p>
        
        {/* Detalhes do erro apenas em desenvolvimento */}
        {import.meta.env.DEV && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-left">
            <p className="text-sm font-mono text-red-800 break-all">
              {error.message}
            </p>
          </div>
        )}
        
        <div className="space-y-4">
          <button
            onClick={resetErrorBoundary}
            className="block w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Tentar Novamente
          </button>
          <button
            onClick={() => window.location.href = '/'}
            className="block w-full px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Ir para Página Inicial
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * Configuração de roteamento global
 */
const routerConfig = {
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }
}

/**
 * Router principal da aplicação
 */
export function AppRouter() {
  return (
    <ErrorBoundary fallback={RouterErrorFallback}>
      <Suspense fallback={<GlobalLoadingFallback />}>
        <Routes>
          {/* Rota raiz com AuthGuard - FORÇA redirecionamento para login */}
          <Route 
            path="/" 
            element={
              <AuthGuard>
                <div>Redirecionando para login...</div>
              </AuthGuard>
            } 
          />
          
          {/* Rotas de login STANDALONE - completamente independentes */}
          <Route path="/login" element={<Navigate to="/login/comprador" replace />} />
          <Route 
            path="/login/comprador" 
            element={React.createElement(React.lazy(() => import('@/pages/private/StandaloneLoginPage')))}
          />
          
          {/* Sistema de detecção automática para outras rotas */}
          <Route path="*" element={<RouteDetector />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}

/**
 * Utilidades de roteamento - movidas para @/shared/utils/route-utils
 */

// Re-exportar para compatibilidade (deprecado)
export { getCurrentAreaType, getAreaBaseUrl, navigateToArea } from '@/shared/utils/route-utils'

// Hook para obter informações da rota atual
export function useRouteInfo() {
  const location = useLocation()
  
  return {
    pathname: location.pathname,
    areaType: getCurrentAreaType(location.pathname),
    isPublicArea: isPublicRoute(location.pathname),
    isBuyerArea: isBuyerRoute(location.pathname),
    search: location.search,
    hash: location.hash
  }
}

// Configurações de SEO baseadas na área
export function getAreaSEODefaults(areaType: 'public' | 'buyer') {
  const defaults = {
    public: {
      titleSuffix: ' - Sistema de Suprimentos',
      defaultTitle: 'Sistema de Suprimentos - Portal de Solicitações',
      defaultDescription: 'Portal oficial para solicitações de compra da empresa.',
      defaultKeywords: 'suprimentos, compras, solicitações, empresa'
    },
    buyer: {
      titleSuffix: ' - Dashboard Compradores',
      defaultTitle: 'Dashboard - Sistema de Suprimentos',
      defaultDescription: 'Área restrita para gestão de compras e suprimentos.',
      defaultKeywords: 'dashboard, compras, gestão, suprimentos, admin'
    }
  }
  
  return defaults[areaType]
}

export default AppRouter