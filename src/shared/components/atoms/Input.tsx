import React, { InputHTMLAttributes, forwardRef, useState } from 'react'
import { cn } from '@/shared/lib/utils'

/**
 * Variantes de estilo do input
 */
const inputVariants = {
  variant: {
    default: 'border-gray-300 focus:border-blue-500 focus:ring-blue-500',
    error: 'border-red-300 focus:border-red-500 focus:ring-red-500',
    success: 'border-green-300 focus:border-green-500 focus:ring-green-500',
    warning: 'border-yellow-300 focus:border-yellow-500 focus:ring-yellow-500',
  },
  size: {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base',
  }
} as const

/**
 * Props do componente Input
 */
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: keyof typeof inputVariants.variant
  size?: keyof typeof inputVariants.size
  label?: string
  helperText?: string
  errorMessage?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  loading?: boolean
  containerClassName?: string
  labelClassName?: string
  helperClassName?: string
  showPasswordToggle?: boolean
}

/**
 * Ícone de loading para input
 */
const InputLoadingSpinner: React.FC = () => (
  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
    <svg 
      className="animate-spin h-4 w-4 text-gray-400" 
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
  </div>
)

/**
 * Ícone para mostrar/esconder senha
 */
const PasswordToggleIcon: React.FC<{ 
  isVisible: boolean 
  onToggle: () => void 
}> = ({ isVisible, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
  >
    {isVisible ? (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ) : (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L12 12m6.121-6.121L21 3m-6.879 6.878L12 12" />
      </svg>
    )}
  </button>
)

/**
 * Componente Input com design atômico
 * Suporta ícones, estados de erro, loading e acessibilidade completa
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(({
  variant = 'default',
  size = 'md',
  label,
  helperText,
  errorMessage,
  leftIcon,
  rightIcon,
  loading = false,
  containerClassName,
  labelClassName,
  helperClassName,
  showPasswordToggle = false,
  className,
  type = 'text',
  id,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
  const hasError = Boolean(errorMessage)
  const finalVariant = hasError ? 'error' : variant
  const actualType = type === 'password' && showPassword ? 'text' : type

  return (
    <div className={cn('w-full', containerClassName)}>
      {/* Label */}
      {label && (
        <label 
          htmlFor={inputId}
          className={cn(
            'block text-sm font-medium text-gray-700 mb-1',
            labelClassName
          )}
        >
          {label}
        </label>
      )}

      {/* Input container */}
      <div className="relative">
        {/* Ícone esquerdo */}
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-400">
              {leftIcon}
            </span>
          </div>
        )}

        {/* Input field */}
        <input
          ref={ref}
          id={inputId}
          type={actualType}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={cn(
            // Estilos base
            'block w-full border rounded-md shadow-sm',
            'placeholder-gray-400 focus:outline-none focus:ring-1',
            'transition-colors duration-200',
            
            // Variantes
            inputVariants.variant[finalVariant],
            inputVariants.size[size],
            
            // Padding condicional para ícones
            leftIcon && 'pl-10',
            (rightIcon || loading || (type === 'password' && showPasswordToggle)) && 'pr-10',
            
            // Estados
            props.disabled && 'bg-gray-50 cursor-not-allowed',
            isFocused && 'ring-1',
            
            className
          )}
          {...props}
        />

        {/* Loading spinner */}
        {loading && <InputLoadingSpinner />}

        {/* Toggle de senha */}
        {type === 'password' && showPasswordToggle && !loading && (
          <PasswordToggleIcon 
            isVisible={showPassword}
            onToggle={() => setShowPassword(!showPassword)}
          />
        )}

        {/* Ícone direito */}
        {!loading && !(type === 'password' && showPasswordToggle) && rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-gray-400">
              {rightIcon}
            </span>
          </div>
        )}
      </div>

      {/* Helper text ou mensagem de erro */}
      {(helperText || errorMessage) && (
        <p className={cn(
          'mt-1 text-sm',
          hasError ? 'text-red-600' : 'text-gray-500',
          helperClassName
        )}>
          {errorMessage || helperText}
        </p>
      )}
    </div>
  )
})

Input.displayName = 'Input'

/**
 * Componentes de conveniência para casos comuns
 */
export const PasswordInput: React.FC<Omit<InputProps, 'type' | 'showPasswordToggle'>> = (props) => (
  <Input 
    type="password" 
    showPasswordToggle={true} 
    {...props} 
  />
)

export const EmailInput: React.FC<Omit<InputProps, 'type'>> = (props) => (
  <Input 
    type="email" 
    autoComplete="email"
    {...props} 
  />
)

export const SearchInput: React.FC<Omit<InputProps, 'type' | 'leftIcon'>> = (props) => (
  <Input 
    type="search"
    leftIcon={
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    }
    {...props} 
  />
)

export const NumberInput: React.FC<Omit<InputProps, 'type'>> = (props) => (
  <Input 
    type="number"
    {...props} 
  />
)

export const PhoneInput: React.FC<Omit<InputProps, 'type'>> = (props) => (
  <Input 
    type="tel"
    autoComplete="tel"
    {...props} 
  />
)

// Types para uso externo
export type InputVariant = keyof typeof inputVariants.variant
export type InputSize = keyof typeof inputVariants.size