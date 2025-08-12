/**
 * BuyerRoutes - Rotas para compradores autenticados
 * Área restrita para compradores e gestores de compras
 */

import React, { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { BuyerContextProvider } from '@/domains/buyer-dashboard/contexts/BuyerContext'

// Guards de rota
import { BuyerGuard } from './guards/BuyerGuard'
import { AdminGuard } from './guards/AdminGuard'

// Layouts
import { BuyerDashboardLayout } from '@/domains/buyer-dashboard/components/layout/BuyerDashboardLayout'

// Loading component
import { Loading } from '@/shared/components/atoms/Loading'

// Lazy loading das páginas de compradores
const BuyerLogin = React.lazy(() => import('@/pages/private/CompradoresLoginPage'))
const DashboardOverview = React.lazy(() => import('@/shared/components/dashboards/CompradoresDashboard'))
const SolicitationsManagement = React.lazy(() => import('@/pages/private/SolicitationsPage'))
const SolicitationDetails = React.lazy(() => import('@/pages/private/SolicitationsPage'))
const ApprovalsQueue = React.lazy(() => import('@/pages/private/ApprovalsPage'))
const OrdersManagement = React.lazy(() => import('@/pages/private/OrdersPage'))
const SuppliersManagement = React.lazy(() => import('@/pages/private/RegistryPage'))
const ReportsAndAnalytics = React.lazy(() => import('@/pages/private/ReportsPage'))
const UserManagement = React.lazy(() => import('@/pages/private/RegistryPage'))
const SystemSettings = React.lazy(() => import('@/pages/private/DashboardPage'))
const BuyerProfile = React.lazy(() => import('@/pages/private/DashboardPage'))
const NotificationCenter = React.lazy(() => import('@/pages/private/DashboardPage'))

// Lazy loading dos novos módulos de registro
const ProductManagement = React.lazy(() => import('@/features/registry/products/pages/ProductManagementPage'))
const SupplierRegistry = React.lazy(() => import('@/features/registry/suppliers/pages/SupplierManagementPage'))
const CarrierManagement = React.lazy(() => import('@/features/registry/carriers/pages/CarrierManagementPage'))
const DeliveryTracking = React.lazy(() => import('@/features/registry/tracking/pages/DeliveryTrackingPage'))

// Componente de loading para dashboard
function BuyerLoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <Loading size="lg" />
        <p className="mt-4 text-gray-600 font-medium">Carregando dashboard...</p>
      </div>
    </div>
  )
}

// Componente de acesso negado
function AccessDenied() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-6">🚫</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Acesso Negado</h1>
        <p className="text-gray-600 mb-8">
          Você não tem permissão para acessar esta área. Entre em contato com o administrador se precisar de acesso.
        </p>
        <div className="space-y-4">
          <button
            onClick={() => window.history.back()}
            className="block w-full px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Voltar
          </button>
          <button
            onClick={() => window.location.href = '/compradores/dashboard'}
            className="block w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Ir para Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}

// Componente 404 para área de compradores
function BuyerNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl mb-6">🔍</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Página não encontrada</h1>
        <p className="text-gray-600 mb-8">
          A página que você está procurando não existe na área de compradores.
        </p>
        <div className="space-y-4">
          <button
            onClick={() => window.location.href = '/compradores/dashboard'}
            className="block w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Ir para Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * Rotas para compradores autenticados
 * Todas as rotas aqui requerem autenticação e papel de comprador
 */
export function BuyerRoutes() {
  // 🚨 BYPASS TEMPORÁRIO PARA DESENVOLVIMENTO - DASHBOARD SEM GUARD
  const isDevelopment = process.env.NODE_ENV === 'development'
  
  console.log('[BuyerRoutes] 🔍 Modo:', { 
    NODE_ENV: process.env.NODE_ENV, 
    isDevelopment,
    bypassAtivo: isDevelopment 
  })

  return (
    <BuyerContextProvider>
      <Suspense fallback={<BuyerLoadingFallback />}>
        <Routes>
          {/* Login de comprador (semi-público) */}
          <Route path="/login/comprador" element={<BuyerLogin />} />
          
          {/* 🚨 BYPASS DESENVOLVIMENTO - Dashboard COM BuyerDashboardLayout */}
          {isDevelopment && (
            <Route 
              path="/compradores/dashboard" 
              element={
                <BuyerDashboardLayout>
                  <div>
                    <div style={{ 
                      position: 'fixed', 
                      top: 0, 
                      left: 0, 
                      right: 0, 
                      backgroundColor: '#ff6b35', 
                      color: 'white', 
                      padding: '8px', 
                      textAlign: 'center', 
                      fontSize: '14px', 
                      zIndex: 9999 
                    }}>
                      🚨 MODO DESENVOLVIMENTO - Bypass de autenticação ativo (com sidebar)
                    </div>
                    <div style={{ paddingTop: '40px' }}>
                      <DashboardOverview />
                    </div>
                  </div>
                </BuyerDashboardLayout>
              } 
            />
          )}
          
          {/* Rotas protegidas - requerem autenticação de comprador */}
          <Route
            path="/compradores/*"
            element={
              <BuyerGuard fallback={<AccessDenied />}>
                <BuyerDashboardLayout>
                  <Routes>
                    {/* Dashboard principal */}
                    <Route path="/" element={<Navigate to="/compradores/dashboard" replace />} />
                    {!isDevelopment && <Route path="/dashboard" element={<DashboardOverview />} />}
                    
                    {/* Gestão de Solicitações */}
                    <Route path="/solicitacoes" element={<SolicitationsManagement />} />
                    <Route path="/solicitacoes/:id" element={<SolicitationDetails />} />
                    <Route path="/solicitacoes/categoria/:categoria" element={<SolicitationsManagement />} />
                    <Route path="/solicitacoes/status/:status" element={<SolicitationsManagement />} />
                    
                    {/* Fila de Aprovações */}
                    <Route path="/aprovacoes" element={<ApprovalsQueue />} />
                    <Route path="/aprovacoes/pendentes" element={<ApprovalsQueue />} />
                    <Route path="/aprovacoes/historico" element={<ApprovalsQueue />} />
                    
                    {/* Gestão de Pedidos */}
                    <Route path="/pedidos" element={<OrdersManagement />} />
                    <Route path="/pedidos/novo" element={<OrdersManagement />} />
                    <Route path="/pedidos/:id" element={<OrdersManagement />} />
                    
                    {/* Gestão de Fornecedores - Rota legada mantida por compatibilidade */}
                    <Route path="/fornecedores" element={<SuppliersManagement />} />
                    <Route path="/fornecedores/novo" element={<SuppliersManagement />} />
                    <Route path="/fornecedores/:id" element={<SuppliersManagement />} />
                    
                    {/* Módulos de Cadastro */}
                    <Route path="/cadastros/produtos" element={<ProductManagement />} />
                    <Route path="/cadastros/produtos/novo" element={<ProductManagement />} />
                    <Route path="/cadastros/produtos/:id" element={<ProductManagement />} />
                    
                    <Route path="/cadastros/fornecedores" element={<SupplierRegistry />} />
                    <Route path="/cadastros/fornecedores/novo" element={<SupplierRegistry />} />
                    <Route path="/cadastros/fornecedores/:id" element={<SupplierRegistry />} />
                    
                    <Route path="/cadastros/transportadoras" element={<CarrierManagement />} />
                    <Route path="/cadastros/transportadoras/novo" element={<CarrierManagement />} />
                    <Route path="/cadastros/transportadoras/:id" element={<CarrierManagement />} />
                    
                    {/* Módulo de Rastreamento */}
                    <Route path="/rastreamento" element={<DeliveryTracking />} />
                    <Route path="/rastreamento/:trackingId" element={<DeliveryTracking />} />
                    
                    {/* Relatórios e Analytics */}
                    <Route path="/relatorios" element={<ReportsAndAnalytics />} />
                    <Route path="/relatorios/:tipo" element={<ReportsAndAnalytics />} />
                    <Route path="/analytics" element={<ReportsAndAnalytics />} />
                    
                    {/* Perfil do usuário */}
                    <Route path="/perfil" element={<BuyerProfile />} />
                    <Route path="/configuracoes" element={<BuyerProfile />} />
                    
                    {/* Central de notificações */}
                    <Route path="/notificacoes" element={<NotificationCenter />} />
                    
                    {/* Área administrativa (apenas admins) */}
                    <Route
                      path="/admin/*"
                      element={
                        <AdminGuard fallback={<AccessDenied />}>
                          <Routes>
                            <Route path="/usuarios" element={<UserManagement />} />
                            <Route path="/sistema" element={<SystemSettings />} />
                            <Route path="/auditoria" element={<ReportsAndAnalytics />} />
                            <Route path="*" element={<BuyerNotFound />} />
                          </Routes>
                        </AdminGuard>
                      }
                    />
                    
                    {/* 404 para área de compradores */}
                    <Route path="*" element={<BuyerNotFound />} />
                  </Routes>
                </BuyerDashboardLayout>
              </BuyerGuard>
            }
          />
          
          {/* Redirects para compatibilidade */}
          <Route path="/login" element={<Navigate to="/login/comprador" replace />} />
          <Route path="/dashboard" element={<Navigate to="/compradores/dashboard" replace />} />
          <Route path="/compras" element={<Navigate to="/compradores/solicitacoes" replace />} />
          
          {/* Catch-all */}
          <Route path="*" element={<AccessDenied />} />
        </Routes>
      </Suspense>
    </BuyerContextProvider>
  )
}

// Caminhos das rotas de compradores expandidos
export const buyerPaths = {
  login: '/login/comprador',
  dashboard: '/compradores/dashboard',
  solicitacoes: '/compradores/solicitacoes',
  aprovacoes: '/compradores/aprovacoes',
  pedidos: '/compradores/pedidos',
  fornecedores: '/compradores/fornecedores', // Rota legada
  relatorios: '/compradores/relatorios',
  perfil: '/compradores/perfil',
  notificacoes: '/compradores/notificacoes',
  // Novos módulos de cadastro
  cadastros: {
    produtos: '/compradores/cadastros/produtos',
    fornecedores: '/compradores/cadastros/fornecedores',
    transportadoras: '/compradores/cadastros/transportadoras'
  },
  rastreamento: '/compradores/rastreamento',
  admin: {
    usuarios: '/compradores/admin/usuarios',
    sistema: '/compradores/admin/sistema',
    auditoria: '/compradores/admin/auditoria'
  }
} as const

// Helpers para verificar rotas - importados do utilitário
export { isBuyerRoute, requiresBuyerAuth, requiresAdminAuth } from '@/shared/utils/route-utils'

// Navegação breadcrumb para área de compradores
export function getBuyerBreadcrumb(pathname: string): Array<{ label: string; path?: string }> {
  const breadcrumbs = [{ label: 'Dashboard', path: '/compradores/dashboard' }]
  
  if (pathname.startsWith('/compradores/solicitacoes')) {
    breadcrumbs.push({ label: 'Solicitações' })
    if (pathname.includes('/categoria/')) {
      const categoria = pathname.split('/categoria/')[1]
      breadcrumbs.push({ label: categoria })
    } else if (pathname.match(/\/solicitacoes\/[^/]+$/)) {
      breadcrumbs.push({ label: 'Detalhes' })
    }
  } else if (pathname.startsWith('/compradores/aprovacoes')) {
    breadcrumbs.push({ label: 'Aprovações' })
  } else if (pathname.startsWith('/compradores/pedidos')) {
    breadcrumbs.push({ label: 'Pedidos' })
  } else if (pathname.startsWith('/compradores/fornecedores')) {
    breadcrumbs.push({ label: 'Fornecedores' })
  } else if (pathname.startsWith('/compradores/relatorios')) {
    breadcrumbs.push({ label: 'Relatórios' })
  } else if (pathname.startsWith('/compradores/admin')) {
    breadcrumbs.push({ label: 'Administração' })
    if (pathname.includes('/usuarios')) {
      breadcrumbs.push({ label: 'Usuários' })
    } else if (pathname.includes('/sistema')) {
      breadcrumbs.push({ label: 'Sistema' })
    }
  }
  
  return breadcrumbs
}

export default BuyerRoutes