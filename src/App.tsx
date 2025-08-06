import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProviders } from '@/shared/providers'

// Layouts
import { PublicLayout } from '@/shared/components/layout/PublicLayout'
import { PrivateLayout } from '@/shared/components/layout/PrivateLayout'

// Páginas públicas
import { PublicSolicitationPage } from '@/pages/public/PublicSolicitationPage'
import { NotFoundPage } from '@/pages/public/NotFoundPage'

// Páginas privadas  
import { LoginPage } from '@/pages/private/LoginPage'
import { DashboardPage } from '@/pages/private/DashboardPage'
import { SolicitacoesPage } from '@/pages/private/SolicitacoesPage'
import { AprovacaoPage } from '@/pages/private/AprovacaoPage'
import { PedidosPage } from '@/pages/private/PedidosPage'
import { UsuariosPage } from '@/pages/private/UsuariosPage'
import { FornecedoresPage } from '@/pages/private/FornecedoresPage'
import { RelatoriosPage } from '@/pages/private/RelatoriosPage'
import { ConfiguracoesPage } from '@/pages/private/ConfiguracoesPage'

// Hook de autenticação
import { useAuth } from '@/features/auth/hooks/useAuth'

// Componente de rota protegida
const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoggedIn, isInitialized } = useAuth()
  
  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }
  
  return isLoggedIn ? <>{children}</> : <Navigate to="/admin/login" replace />
}

// Componente de rotas
const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Rotas públicas */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<PublicSolicitationPage />} />
        <Route path="solicitar" element={<PublicSolicitationPage />} />
      </Route>

      {/* Login (página isolada) */}
      <Route path="/admin/login" element={<LoginPage />} />

      {/* Rotas privadas (protegidas) */}
      <Route path="/admin" element={
        <PrivateRoute>
          <PrivateLayout />
        </PrivateRoute>
      }>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="solicitacoes" element={<SolicitacoesPage />} />
        <Route path="aprovacao" element={<AprovacaoPage />} />
        <Route path="pedidos" element={<PedidosPage />} />
        <Route path="usuarios" element={<UsuariosPage />} />
        <Route path="fornecedores" element={<FornecedoresPage />} />
        <Route path="relatorios" element={<RelatoriosPage />} />
        <Route path="configuracoes" element={<ConfiguracoesPage />} />
      </Route>

      {/* Página 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </BrowserRouter>
  )
}

export default App