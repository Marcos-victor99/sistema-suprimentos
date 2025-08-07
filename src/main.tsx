import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, useLocation } from 'react-router-dom'

import { AppProviders } from '@/app/providers/AppProviders'
import { AppRouter } from '@/routing/AppRouter'

// Debug: log para confirmar que main.tsx foi modificado
console.log('🚨 [DEBUG] main.tsx carregado - versão com BYPASS de AuthProvider para login', new Date().toISOString())

import '@/globals.css'
import '@/design-system/styles/themes.css'

// Remove loading fallback
const loadingElement = document.getElementById('loading-fallback')
if (loadingElement) {
  loadingElement.style.display = 'none'
}

/**
 * Componente que decide se deve usar AppProviders ou não
 * Para rotas de login, usar providers mínimos sem AuthProvider
 */
function AppWithConditionalProviders() {
  const location = useLocation()
  const isLoginRoute = location.pathname.startsWith('/login')
  
  console.log('🚨 [DEBUG] Rota atual:', location.pathname, 'É rota de login:', isLoginRoute)
  
  // ===== FORÇAR REDIRECIONAMENTO PARA LOGIN NA ROTA RAIZ =====
  if (location.pathname === '/') {
    console.log('🔒 [FORCE LOGIN] Forçando redirecionamento para login na rota raiz...')
    console.log('🔒 [FORCE LOGIN] Ignorando qualquer estado de autenticação existente')
    
    // Forçar redirecionamento para login independente do estado de autenticação
    setTimeout(() => {
      window.location.replace('/login.html')
    }, 100)
    
    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        minHeight: '100vh', 
        background: '#f9fafb' 
      }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#6b7280', fontWeight: '500' }}>Redirecionando para login...</p>
          <p style={{ color: '#9ca3af', fontSize: '14px', marginTop: '8px' }}>Validação obrigatória</p>
        </div>
      </div>
    )
  }
  
  if (isLoginRoute) {
    // Para login: usar apenas providers básicos, sem AuthProvider problemático
    return <AppRouter />
  }
  
  // Para outras rotas: usar AppProviders completo
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  )
}

// Função auxiliar para determinar dashboard URL
function getDashboardUrl(papel: string): string {
  switch (papel) {
    case 'admin':
    case 'comprador':
    case 'aprovador':
      return '/compradores/dashboard'
    case 'solicitante':
      return '/solicitar'
    default:
      return '/compradores/dashboard'
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppWithConditionalProviders />
    </BrowserRouter>
  </React.StrictMode>
)