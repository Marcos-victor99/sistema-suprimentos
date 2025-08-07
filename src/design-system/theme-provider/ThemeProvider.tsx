/**
 * ThemeProvider - Provedor de temas dinâmico
 * Aplica automaticamente o tema baseado na área (pública vs compradores)
 */

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

// Temas
import { publicTheme } from '../tokens/public-theme'
import { buyerTheme } from '../tokens/buyer-theme'

// Utilitários
import { isPublicRoute, isBuyerRoute } from '@/shared/utils/route-utils'

// Tipos
export type ThemeType = 'public' | 'buyer'

export interface ThemeContextValue {
  currentTheme: ThemeType
  theme: typeof publicTheme | typeof buyerTheme
  setTheme: (theme: ThemeType) => void
  isPublicTheme: boolean
  isBuyerTheme: boolean
}

// Context
const ThemeContext = createContext<ThemeContextValue | null>(null)

// Props do provider
interface ThemeProviderProps {
  children: ReactNode
  defaultTheme?: ThemeType
  enableAutoTheme?: boolean
}

/**
 * Provider que gerencia temas dinamicamente
 */
export function ThemeProvider({ 
  children, 
  defaultTheme = 'public',
  enableAutoTheme = true 
}: ThemeProviderProps) {
  const location = useLocation()
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(defaultTheme)
  
  // Auto-detectar tema baseado na rota
  useEffect(() => {
    if (enableAutoTheme) {
      if (isBuyerRoute(location.pathname)) {
        setCurrentTheme('buyer')
      } else if (isPublicRoute(location.pathname)) {
        setCurrentTheme('public')
      }
    }
  }, [location.pathname, enableAutoTheme])
  
  // Aplicar variáveis CSS quando o tema muda
  useEffect(() => {
    const root = document.documentElement
    const theme = currentTheme === 'buyer' ? buyerTheme : publicTheme
    
    // Aplicar cores como CSS custom properties
    Object.entries(theme.colors.primary).forEach(([key, value]) => {
      root.style.setProperty(`--color-primary-${key}`, value)
    })
    
    Object.entries(theme.colors.secondary).forEach(([key, value]) => {
      root.style.setProperty(`--color-secondary-${key}`, value)
    })
    
    Object.entries(theme.colors.neutral).forEach(([key, value]) => {
      root.style.setProperty(`--color-neutral-${key}`, value)
    })
    
    // Aplicar espaçamento
    Object.entries(theme.spacing).forEach(([key, value]) => {
      root.style.setProperty(`--spacing-${key}`, value)
    })
    
    // Aplicar border radius
    Object.entries(theme.borderRadius).forEach(([key, value]) => {
      root.style.setProperty(`--radius-${key}`, value)
    })
    
    // Aplicar shadows
    Object.entries(theme.boxShadow).forEach(([key, value]) => {
      root.style.setProperty(`--shadow-${key}`, value)
    })
    
    // Aplicar tipografia
    root.style.setProperty('--font-family-sans', theme.typography.fontFamily.sans.join(', '))
    
    // Aplicar classes no body para styling específico
    document.body.className = document.body.className.replace(
      /theme-(public|buyer)/g, 
      ''
    ).trim()
    document.body.classList.add(`theme-${currentTheme}`)
    
    // Meta theme color para PWA
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', 
        currentTheme === 'buyer' 
          ? buyerTheme.colors.primary[600] 
          : publicTheme.colors.primary[500]
      )
    }
    
  }, [currentTheme])
  
  const theme = currentTheme === 'buyer' ? buyerTheme : publicTheme
  
  const value: ThemeContextValue = {
    currentTheme,
    theme,
    setTheme: setCurrentTheme,
    isPublicTheme: currentTheme === 'public',
    isBuyerTheme: currentTheme === 'buyer'
  }
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

/**
 * Hook para usar o tema
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider')
  }
  
  return context
}

/**
 * HOC para componentes que precisam de tema específico
 */
export function withTheme<P extends object>(
  Component: React.ComponentType<P>,
  requiredTheme: ThemeType
) {
  return function ThemedComponent(props: P) {
    const { currentTheme, setTheme } = useTheme()
    
    useEffect(() => {
      if (currentTheme !== requiredTheme) {
        setTheme(requiredTheme)
      }
    }, [currentTheme, setTheme])
    
    return <Component {...props} />
  }
}

/**
 * Componente para renderizar apenas em tema específico
 */
export function ThemeOnly({ 
  theme, 
  children, 
  fallback 
}: { 
  theme: ThemeType
  children: ReactNode
  fallback?: ReactNode 
}) {
  const { currentTheme } = useTheme()
  
  if (currentTheme !== theme) {
    return fallback ? <>{fallback}</> : null
  }
  
  return <>{children}</>
}

/**
 * Utilitários para CSS-in-JS e Tailwind
 */

// Gerar classes Tailwind baseadas no tema atual
export function useThemeClasses() {
  const { currentTheme, theme } = useTheme()
  
  return {
    // Classes base
    background: currentTheme === 'public' 
      ? 'bg-gradient-to-br from-blue-50 to-green-50'
      : 'bg-gray-50',
    
    card: currentTheme === 'public'
      ? 'bg-white rounded-xl shadow-md border border-gray-200'
      : 'bg-white rounded-lg shadow-sm border border-gray-200',
    
    button: {
      primary: currentTheme === 'public'
        ? 'bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md font-semibold'
        : 'bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium',
      
      secondary: currentTheme === 'public'
        ? 'bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-lg border border-gray-300'
        : 'bg-transparent hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-md border border-gray-300 text-sm'
    },
    
    text: {
      heading: currentTheme === 'public'
        ? 'text-3xl font-bold text-gray-900'
        : 'text-2xl font-bold text-gray-900',
      
      body: currentTheme === 'public'
        ? 'text-base text-gray-700'
        : 'text-sm text-gray-900',
      
      muted: currentTheme === 'public'
        ? 'text-sm text-gray-600'
        : 'text-xs text-gray-500'
    },
    
    input: currentTheme === 'public'
      ? 'w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-0'
      : 'w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-0 text-sm'
  }
}

/**
 * Hook para valores do tema atual
 */
export function useThemeValues() {
  const { theme } = useTheme()
  
  return {
    colors: theme.colors,
    spacing: theme.spacing,
    typography: theme.typography,
    borderRadius: theme.borderRadius,
    boxShadow: theme.boxShadow,
    animations: theme.animations
  }
}

/**
 * Componente para debug do tema (apenas desenvolvimento)
 */
export function ThemeDebug() {
  const { currentTheme, theme } = useTheme()
  
  if (import.meta.env.PROD) {
    return null
  }
  
  return (
    <div className="fixed bottom-4 right-4 z-50 bg-black bg-opacity-75 text-white p-3 rounded-lg text-xs font-mono">
      <div>Tema: {currentTheme}</div>
      <div>Rota: {window.location.pathname}</div>
      <div>Cores: {Object.keys(theme.colors).length}</div>
    </div>
  )
}

export default ThemeProvider