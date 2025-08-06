import React from 'react'
import { cn } from '@/shared/lib/utils'

/**
 * Variantes de loading
 */
const loadingVariants = {
  size: {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4', 
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
    '2xl': 'w-16 h-16'
  },
  color: {
    primary: 'text-blue-600',
    secondary: 'text-gray-600',
    success: 'text-green-600',
    danger: 'text-red-600',
    warning: 'text-yellow-600',
    white: 'text-white'
  }
} as const

/**
 * Props do componente Spinner
 */
export interface SpinnerProps {
  size?: keyof typeof loadingVariants.size
  color?: keyof typeof loadingVariants.color
  className?: string
}

/**
 * Componente Spinner básico
 */
export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  color = 'primary',
  className
}) => (
  <svg 
    className={cn(
      'animate-spin',
      loadingVariants.size[size],
      loadingVariants.color[color],
      className
    )}
    fill="none" 
    viewBox="0 0 24 24"
  >
    <circle 
      className="opacity-25" 
      cx="12" 
      cy="12" 
      r="10" 
      stroke="currentColor" 
      strokeWidth="4"
    />
    <path 
      className="opacity-75" 
      fill="currentColor" 
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
)

/**
 * Props do componente Dots
 */
export interface DotsProps {
  size?: keyof typeof loadingVariants.size
  color?: keyof typeof loadingVariants.color
  className?: string
}

/**
 * Componente Dots (três pontos pulsantes)
 */
export const Dots: React.FC<DotsProps> = ({
  size = 'md',
  color = 'primary',
  className
}) => {
  const dotSize = {
    xs: 'w-1 h-1',
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-3 h-3',
    xl: 'w-4 h-4',
    '2xl': 'w-5 h-5'
  }

  return (
    <div className={cn('flex space-x-1 items-center', className)}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={cn(
            'rounded-full animate-pulse',
            dotSize[size],
            color === 'primary' ? 'bg-blue-600' :
            color === 'secondary' ? 'bg-gray-600' :
            color === 'success' ? 'bg-green-600' :
            color === 'danger' ? 'bg-red-600' :
            color === 'warning' ? 'bg-yellow-600' :
            'bg-white'
          )}
          style={{
            animationDelay: `${i * 0.2}s`,
            animationDuration: '1s'
          }}
        />
      ))}
    </div>
  )
}

/**
 * Props do componente LoadingBar
 */
export interface LoadingBarProps {
  progress?: number
  color?: keyof typeof loadingVariants.color
  className?: string
  height?: 'thin' | 'normal' | 'thick'
  animated?: boolean
}

/**
 * Componente LoadingBar (barra de progresso)
 */
export const LoadingBar: React.FC<LoadingBarProps> = ({
  progress,
  color = 'primary',
  className,
  height = 'normal',
  animated = true
}) => {
  const heightClasses = {
    thin: 'h-1',
    normal: 'h-2',
    thick: 'h-3'
  }

  const colorClasses = {
    primary: 'bg-blue-600',
    secondary: 'bg-gray-600',
    success: 'bg-green-600',
    danger: 'bg-red-600',
    warning: 'bg-yellow-600',
    white: 'bg-white'
  }

  return (
    <div className={cn(
      'w-full bg-gray-200 rounded-full overflow-hidden',
      heightClasses[height],
      className
    )}>
      <div
        className={cn(
          'h-full transition-all duration-300 ease-out rounded-full',
          colorClasses[color],
          animated && !progress && 'animate-pulse'
        )}
        style={{
          width: progress !== undefined ? `${Math.min(100, Math.max(0, progress))}%` : '100%',
          ...(animated && !progress && {
            background: `linear-gradient(90deg, transparent, currentColor, transparent)`,
            animation: 'loading-wave 2s ease-in-out infinite'
          })
        }}
      />
      
    </div>
  )
}

/**
 * Props do componente Loading completo
 */
export interface LoadingProps {
  variant?: 'spinner' | 'dots' | 'bar'
  size?: keyof typeof loadingVariants.size
  color?: keyof typeof loadingVariants.color
  text?: string
  fullScreen?: boolean
  overlay?: boolean
  className?: string
  progress?: number // Para variant='bar'
}

/**
 * Componente Loading principal com múltiplas variantes
 */
export const Loading: React.FC<LoadingProps> = ({
  variant = 'spinner',
  size = 'md',
  color = 'primary',
  text,
  fullScreen = false,
  overlay = false,
  className,
  progress
}) => {
  const LoadingComponent = () => {
    switch (variant) {
      case 'dots':
        return <Dots size={size} color={color} />
      case 'bar':
        return <LoadingBar progress={progress} color={color} />
      default:
        return <Spinner size={size} color={color} />
    }
  }

  const content = (
    <div className={cn(
      'flex flex-col items-center justify-center',
      text && 'space-y-2',
      className
    )}>
      <LoadingComponent />
      {text && (
        <p className={cn(
          'text-sm font-medium animate-pulse',
          color === 'primary' ? 'text-blue-600' :
          color === 'secondary' ? 'text-gray-600' :
          color === 'success' ? 'text-green-600' :
          color === 'danger' ? 'text-red-600' :
          color === 'warning' ? 'text-yellow-600' :
          'text-white'
        )}>
          {text}
        </p>
      )}
    </div>
  )

  // Full screen loading
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
        {content}
      </div>
    )
  }

  // Overlay loading
  if (overlay) {
    return (
      <div className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50">
        <div className="bg-white rounded-lg p-6 shadow-lg">
          {content}
        </div>
      </div>
    )
  }

  return content
}

/**
 * Componentes de conveniência
 */
export const PageLoading: React.FC<{ text?: string }> = ({ text = "Carregando..." }) => (
  <Loading 
    fullScreen 
    size="lg" 
    text={text}
  />
)

export const OverlayLoading: React.FC<{ text?: string }> = ({ text = "Processando..." }) => (
  <Loading 
    overlay 
    size="lg" 
    text={text}
  />
)

export const InlineLoading: React.FC<{ text?: string }> = ({ text }) => (
  <Loading 
    size="sm" 
    text={text}
  />
)

export const ButtonLoading: React.FC = () => (
  <Spinner size="sm" color="white" />
)

export const TableLoading: React.FC = () => (
  <div className="flex justify-center py-8">
    <Loading size="md" text="Carregando dados..." />
  </div>
)

export const FormLoading: React.FC = () => (
  <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
    <Loading size="md" text="Salvando..." />
  </div>
)

// Skeleton loading components
export const SkeletonBox: React.FC<{ 
  width?: string
  height?: string
  className?: string 
}> = ({ width = 'w-full', height = 'h-4', className }) => (
  <div className={cn(
    'bg-gray-200 animate-pulse rounded',
    width,
    height,
    className
  )} />
)

export const SkeletonText: React.FC<{ 
  lines?: number
  className?: string 
}> = ({ lines = 3, className }) => (
  <div className={cn('space-y-2', className)}>
    {Array.from({ length: lines }).map((_, i) => (
      <SkeletonBox 
        key={i}
        width={i === lines - 1 ? 'w-3/4' : 'w-full'}
        height="h-4"
      />
    ))}
  </div>
)

export const SkeletonCard: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn('bg-white p-4 rounded-lg border', className)}>
    <SkeletonBox height="h-6" width="w-2/3" className="mb-3" />
    <SkeletonText lines={2} />
    <SkeletonBox height="h-10" width="w-1/3" className="mt-4" />
  </div>
)

// Types para uso externo
export type LoadingVariant = 'spinner' | 'dots' | 'bar'
export type LoadingSize = keyof typeof loadingVariants.size
export type LoadingColor = keyof typeof loadingVariants.color