// AuthProviderAdapter - Wrapper que alterna entre Supabase e MySQL
// Permite migração gradual sem quebrar código existente

import React from 'react'
import { AuthProvider as SupabaseAuthProvider } from '@/features/auth/components/AuthProvider'
import { MySQLAuthProvider, useMySQLAuthContext } from './MySQLAuthProvider'
import { useAuthContext } from '@/features/auth/components/AuthProvider'
import type { AuthProviderProps } from '@/features/auth/types'

// Configuração do provedor de auth
interface AuthConfig {
  provider: 'supabase' | 'mysql'
  fallbackToDemo: boolean
  enableMigrationMode: boolean
}

// Função para determinar qual provider usar
function getAuthConfig(): AuthConfig {
  // Verificar variáveis de ambiente
  const useMySQL = process.env.VITE_USE_MYSQL_AUTH === 'true'
  const migrationMode = process.env.VITE_AUTH_MIGRATION_MODE === 'true'
  
  // Verificar feature flags no localStorage (para desenvolvimento)
  const localFeatureFlags = typeof window !== 'undefined' 
    ? localStorage.getItem('auth_feature_flags')
    : null
  
  let config: AuthConfig = {
    provider: 'supabase', // Padrão atual
    fallbackToDemo: true,
    enableMigrationMode: false
  }

  if (localFeatureFlags) {
    try {
      const flags = JSON.parse(localFeatureFlags)
      if (flags.useMySQL) config.provider = 'mysql'
      if (flags.migrationMode) config.enableMigrationMode = true
    } catch (error) {
      console.warn('Erro ao parsear feature flags de auth:', error)
    }
  }

  // Override com variável de ambiente
  if (useMySQL) {
    config.provider = 'mysql'
    console.log('🔄 AuthAdapter: Forçando MySQL via env var')
  }

  if (migrationMode) {
    config.enableMigrationMode = true
    console.log('🔄 AuthAdapter: Modo migração ativo')
  }

  console.log('🔧 AuthAdapter configurado:', config)
  return config
}

// Hook unificado que funciona com ambos providers
export function useAuthAdapter() {
  const config = getAuthConfig()
  
  try {
    if (config.provider === 'mysql') {
      return useMySQLAuthContext()
    } else {
      return useAuthContext()
    }
  } catch (error) {
    console.error('❌ Erro no AuthAdapter hook:', error)
    
    // Se um provider falhar, tentar o outro (se modo migração ativo)
    if (config.enableMigrationMode) {
      try {
        console.log('🔄 Tentando provider alternativo...')
        if (config.provider === 'mysql') {
          return useAuthContext() // Fallback para Supabase
        } else {
          return useMySQLAuthContext() // Fallback para MySQL
        }
      } catch (fallbackError) {
        console.error('❌ Ambos providers falharam:', fallbackError)
        throw new Error('Nenhum provider de auth disponível')
      }
    }
    
    throw error
  }
}

// Componente adaptador principal
export function AuthProviderAdapter({ children, ...props }: AuthProviderProps) {
  const config = getAuthConfig()

  console.log('🚀 AuthProviderAdapter renderizando com:', config.provider)

  // Modo migração - renderizar ambos (para testes A/B)
  if (config.enableMigrationMode) {
    console.log('⚡ Modo migração ativo - dual providers')
    
    return (
      <SupabaseAuthProvider {...props}>
        <MySQLAuthProvider {...props}>
          <div data-auth-provider="migration-mode">
            {children}
          </div>
        </MySQLAuthProvider>
      </SupabaseAuthProvider>
    )
  }

  // Modo MySQL
  if (config.provider === 'mysql') {
    console.log('🔧 Usando MySQLAuthProvider')
    
    return (
      <MySQLAuthProvider {...props}>
        <div data-auth-provider="mysql">
          {children}
        </div>
      </MySQLAuthProvider>
    )
  }

  // Modo Supabase (padrão atual)
  console.log('🔧 Usando SupabaseAuthProvider (padrão)')
  
  return (
    <SupabaseAuthProvider {...props}>
      <div data-auth-provider="supabase">
        {children}
      </div>
    </SupabaseAuthProvider>
  )
}

// Utilitários para controle de feature flags
export const AuthFeatureFlags = {
  // Habilitar MySQL Auth (armazena no localStorage)
  enableMySQL(): void {
    if (typeof window !== 'undefined') {
      const flags = { useMySQL: true, migrationMode: false }
      localStorage.setItem('auth_feature_flags', JSON.stringify(flags))
      console.log('✅ MySQL Auth habilitado. Recarregue a página.')
    }
  },

  // Habilitar modo migração (ambos providers)
  enableMigrationMode(): void {
    if (typeof window !== 'undefined') {
      const flags = { useMySQL: false, migrationMode: true }
      localStorage.setItem('auth_feature_flags', JSON.stringify(flags))
      console.log('✅ Modo migração habilitado. Recarregue a página.')
    }
  },

  // Voltar para Supabase (padrão)
  enableSupabase(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_feature_flags')
      console.log('✅ Supabase Auth habilitado (padrão). Recarregue a página.')
    }
  },

  // Ver configuração atual
  getCurrentConfig(): AuthConfig {
    return getAuthConfig()
  },

  // Limpar todas as flags
  clearFlags(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_feature_flags')
      console.log('✅ Feature flags limpos. Recarregue a página.')
    }
  }
}

// Componente de debug para desenvolvedores
export function AuthProviderDebug() {
  const config = getAuthConfig()
  
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return (
    <div 
      style={{
        position: 'fixed',
        top: '10px',
        right: '10px',
        background: '#000',
        color: '#fff',
        padding: '8px 12px',
        borderRadius: '6px',
        fontSize: '12px',
        fontFamily: 'monospace',
        zIndex: 9999,
        border: '1px solid #333'
      }}
      title="Auth Provider Debug Info"
    >
      🔧 Auth: {config.provider}
      {config.enableMigrationMode && ' (Migration)'}
    </div>
  )
}

// Tornar funcionalidades disponíveis globalmente para debug
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  (window as any).AuthFeatureFlags = AuthFeatureFlags
  
  console.log('🔧 Auth Feature Flags disponíveis globalmente:')
  console.log('- AuthFeatureFlags.enableMySQL()')
  console.log('- AuthFeatureFlags.enableSupabase()')
  console.log('- AuthFeatureFlags.enableMigrationMode()')
  console.log('- AuthFeatureFlags.getCurrentConfig()')
  console.log('- AuthFeatureFlags.clearFlags()')
}

export default AuthProviderAdapter