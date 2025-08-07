/**
 * AuthGuard - Guard para FORÇAR redirecionamento para login na rota raiz
 * SEMPRE redireciona para login, ignorando qualquer estado de autenticação
 */

import React, { useEffect, useState } from 'react'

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
        console.log('🔒 [AuthGuard] Forçando redirecionamento para login')
        console.log('🔒 [AuthGuard] Ignorando qualquer estado de autenticação existente')
        
        // FORÇAR redirecionamento para login independente do estado de autenticação
        if (isMounted) {
          setAuthStatus('unauthenticated')
          
          // Redirecionar para login HTML imediatamente
          setTimeout(() => {
            window.location.replace('/login.html')
          }, 100)
        }
        
      } catch (error) {
        console.error('❌ [AuthGuard] Erro no redirecionamento forçado:', error)
        
        if (isMounted) {
          setAuthStatus('unauthenticated')
          
          // Em caso de erro, também redirecionar para login
          setTimeout(() => {
            window.location.replace('/login.html')
          }, 100)
        }
      } finally {
        if (isMounted) {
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

  // Se chegou até aqui sem redirecionar, algo deu errado
  // Mostrar loading enquanto o redirecionamento acontece
  return <>{fallback}</>
}

export default AuthGuard