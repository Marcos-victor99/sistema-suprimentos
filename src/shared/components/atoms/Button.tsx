import React, { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/shared/lib/utils'

/**
 * Variantes de estilo do botão
 */
const buttonVariants = {
  variant: {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm',
    secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-300',
    outline: 'border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-700',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-700',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    success: 'bg-green-600 hover:bg-green-700 text-white',
    warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
  },
  size: {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg',
  },
  loading: {
    true: 'opacity-70 cursor-not-allowed',
    false: '',
  },
  disabled: {
    true: 'opacity-50 cursor-not-allowed',
    false: 'cursor-pointer',
  }
} as const

/**
 * Props do componente Button
 */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonVariants.variant
  size?: keyof typeof buttonVariants.size
  loading?: boolean
  loadingText?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
  children: React.ReactNode
}

/**
 * Componente Loading Spinner
 */
const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  }

  return (
    <svg 
      className={cn('animate-spin', sizeClasses[size])} 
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
        d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}

/**
 * Componente Button com design atômico
 * Suporta múltiplas variantes, estados de loading, ícones e acessibilidade
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md',
  loading = false,
  loadingText,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  className,
  children,
  onClick,
  type = 'button',
  ...props
}, ref) => {
  const isDisabled = disabled || loading

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (loading || disabled) {
      e.preventDefault()
      return
    }
    onClick?.(e)
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      onClick={handleClick}
      className={cn(
        // Estilos base
        'inline-flex items-center justify-center font-medium rounded-md',
        'transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
        
        // Variantes de estilo
        buttonVariants.variant[variant],
        buttonVariants.size[size],
        
        // Estados
        buttonVariants.loading[loading ? 'true' : 'false'],
        buttonVariants.disabled[isDisabled ? 'true' : 'false'],
        
        // Full width
        fullWidth && 'w-full',
        
        className
      )}
      {...props}
    >
      {/* Ícone esquerdo ou loading */}
      {loading ? (
        <LoadingSpinner size={size === 'sm' ? 'sm' : 'md'} />
      ) : leftIcon ? (
        <span className="mr-2 flex-shrink-0">
          {leftIcon}
        </span>
      ) : null}

      {/* Texto do botão */}
      <span className={cn(
        loading && (leftIcon || rightIcon) && 'ml-2'
      )}>
        {loading && loadingText ? loadingText : children}
      </span>

      {/* Ícone direito */}
      {!loading && rightIcon && (
        <span className="ml-2 flex-shrink-0">
          {rightIcon}
        </span>
      )}
    </button>
  )
})

Button.displayName = 'Button'

/**
 * Componentes de conveniência para casos comuns
 */
export const PrimaryButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="primary" {...props} />
)

export const SecondaryButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="secondary" {...props} />
)

export const DangerButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="danger" {...props} />
)

export const SubmitButton: React.FC<Omit<ButtonProps, 'type'>> = (props) => (
  <Button type="submit" {...props} />
)

export const CancelButton: React.FC<Omit<ButtonProps, 'variant'>> = (props) => (
  <Button variant="outline" {...props} />
)

// Types para uso externo
export type ButtonVariant = keyof typeof buttonVariants.variant
export type ButtonSize = keyof typeof buttonVariants.size