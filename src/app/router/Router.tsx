import { Routes, Route } from 'react-router-dom'

import { PublicLayout } from '@/shared/components/layout/PublicLayout'
import { PrivateLayout } from '@/shared/components/layout/PrivateLayout'
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute'

// Páginas públicas (lazy loading)
import { PublicSolicitationPage } from '@/pages/public/PublicSolicitationPage'
import { NotFoundPage } from '@/pages/public/NotFoundPage'

// Páginas privadas (lazy loading)
import { LoginPage } from '@/pages/private/LoginPage'
import { DashboardPage } from '@/pages/private/DashboardPage'
import { SolicitationsPage } from '@/pages/private/SolicitationsPage'
import { ApprovalsPage } from '@/pages/private/ApprovalsPage'
import { OrdersPage } from '@/pages/private/OrdersPage'
import { RegistryPage } from '@/pages/private/RegistryPage'
import { ReportsPage } from '@/pages/private/ReportsPage'

export function Router() {
  return (
    <Routes>
      {/* Rotas públicas */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<PublicSolicitationPage />} />
        <Route path="/solicitar" element={<PublicSolicitationPage />} />
      </Route>

      {/* Rota de login (semi-pública) */}
      <Route path="/login" element={<LoginPage />} />

      {/* Rotas privadas (protegidas por autenticação) */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <PrivateLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        
        {/* Solicitações */}
        <Route path="solicitacoes" element={<SolicitationsPage />} />
        
        {/* Aprovações (apenas para aprovadores) */}
        <Route 
          path="aprovacoes" 
          element={
            <ProtectedRoute requiredRole="aprovador">
              <ApprovalsPage />
            </ProtectedRoute>
          } 
        />
        
        {/* Pedidos (apenas para compradores) */}
        <Route 
          path="pedidos" 
          element={
            <ProtectedRoute requiredRole="comprador">
              <OrdersPage />
            </ProtectedRoute>
          } 
        />
        
        {/* Cadastros (apenas para admin/comprador) */}
        <Route 
          path="cadastros" 
          element={
            <ProtectedRoute requiredRole={['admin', 'comprador']}>
              <RegistryPage />
            </ProtectedRoute>
          } 
        />
        
        {/* Relatórios */}
        <Route path="relatorios" element={<ReportsPage />} />
      </Route>

      {/* Rota 404 - deve ser a última */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}