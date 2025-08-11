/**
 * AuthGuard - Guard para FORÇAR redirecionamento para login na rota raiz
 * SEMPRE redireciona para login, ignorando qualquer estado de autenticação
 */

import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

// Adicionar animação CSS inline
if (typeof document !== 'undefined') {
  const style = document.createElement('style')
  style.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `
  document.head.appendChild(style)
}

interface AuthGuardProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

/**
 * Componente de loading para verificação de autenticação
 */
function AuthLoadingFallback() {
  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh', 
      background: '#f9fafb' 
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ 
          width: '40px', 
          height: '40px', 
          border: '4px solid #e5e7eb',
          borderTop: '4px solid #3b82f6',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 16px'
        }}></div>
        <p style={{ color: '#6b7280', fontWeight: '500' }}>Verificando autenticação...</p>
      </div>
    </div>
  )
}

/**
 * AuthGuard - FORÇA redirecionamento para login na rota raiz
 * Ignora completamente qualquer estado de autenticação existente
 */
export const AuthGuard: React.FC<AuthGuardProps> = ({ 
  children, 
  fallback = <AuthLoadingFallback /> 
}) => {
  const [isChecking, setIsChecking] = useState(true)
  const [authStatus, setAuthStatus] = useState<'checking' | 'authenticated' | 'unauthenticated'>('checking')

  useEffect(() => {
    let isMounted = true

    const checkAuthentication = async () => {
      try {
        console.log('🔒 [AuthGuard] Redirecionando para /login/comprador via React Router')
        console.log('🔒 [AuthGuard] Usando Navigate component para manter estado React')
        
        // Definir como não autenticado para acionar o Navigate
        if (isMounted) {
          setAuthStatus('unauthenticated')
          setIsChecking(false)
        }
        
      } catch (error) {
        console.error('❌ [AuthGuard] Erro na verificação de autenticação:', error)
        
        if (isMounted) {
          setAuthStatus('unauthenticated')
          setIsChecking(false)
        }
      }
    }

    // Executar verificação
    checkAuthentication()

    // Cleanup
    return () => {
      isMounted = false
    }
  }, [])

  // Função para determinar URL do dashboard baseada no papel
  function getDashboardUrl(papel: string): string {
    switch (papel) {
      case 'admin':
      case 'comprador':
      case 'aprovador':
        return '/compradores/dashboard'
      case 'solicitante':
        // Solicitantes podem acessar área pública
        return '/solicitar'
      default:
        return '/compradores/dashboard'
    }
  }

  // Enquanto está verificando, mostrar loading
  if (isChecking || authStatus === 'checking') {
    return <>{fallback}</>
  }

  // Se não autenticado, redirecionar via React Router
  if (authStatus === 'unauthenticated') {
    console.log('🔒 [AuthGuard] Redirecionando para /login/comprador...')
    return <Navigate to="/login/comprador" replace />
  }

  // Se autenticado, renderizar children
  return <>{children}</>
}

export default AuthGuard