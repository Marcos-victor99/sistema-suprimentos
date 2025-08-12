/**
 * Button Component - Design System
 * Componente de botão profissional com variantes semânticas
 */

import React, { forwardRef, ReactNode } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { buyerTheme } from '@/design-system/tokens/buyer-theme'

// ===== BUTTON VARIANTS =====

/**
 * Button variants usando CVA (Class Variance Authority)
 * Define todas as variações possíveis do botão
 */
const buttonVariants = cva(
  // Classes base - aplicadas a todos os botões
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium',
    'transition-all duration-150 ease-out',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    'select-none cursor-pointer',
  ],
  {
    variants: {
      // ===== VARIANT - Tipo do botão =====
      variant: {
        // Primário - ação principal
        primary: [
          'bg-indigo-600 text-white shadow-sm',
          'hover:bg-indigo-700 hover:shadow-md',
          'active:bg-indigo-800 active:shadow-sm active:scale-[0.98]',
          'focus-visible:ring-indigo-500',
          'disabled:bg-neutral-300 disabled:text-neutral-500',
        ],
        
        // Secundário - ação secundária
        secondary: [
          'bg-white text-neutral-900 border border-neutral-300 shadow-sm',
          'hover:bg-neutral-50 hover:border-neutral-400',
          'active:bg-neutral-100 active:scale-[0.98]',
          'focus-visible:ring-neutral-500',
          'disabled:bg-neutral-100 disabled:text-neutral-400 disabled:border-neutral-200',
        ],
        
        // Ghost - ação sutil
        ghost: [
          'bg-transparent text-neutral-700 hover:bg-neutral-100',
          'active:bg-neutral-200 active:scale-[0.98]',
          'focus-visible:ring-neutral-400',
          'disabled:text-neutral-400',
        ],
        
        // Outline - com borda destacada
        outline: [
          'bg-transparent text-indigo-600 border border-indigo-300',
          'hover:bg-indigo-50 hover:border-indigo-400',
          'active:bg-indigo-100 active:scale-[0.98]',
          'focus-visible:ring-indigo-500',
          'disabled:text-neutral-400 disabled:border-neutral-200',
        ],
        
        // Destructive - ações perigosas
        destructive: [
          'bg-red-600 text-white shadow-sm',
          'hover:bg-red-700 hover:shadow-md',
          'active:bg-red-800 active:shadow-sm active:scale-[0.98]',
          'focus-visible:ring-red-500',
          'disabled:bg-neutral-300 disabled:text-neutral-500',
        ],
        
        // Success - ações de sucesso
        success: [
          'bg-green-600 text-white shadow-sm',
          'hover:bg-green-700 hover:shadow-md',
          'active:bg-green-800 active:shadow-sm active:scale-[0.98]',
          'focus-visible:ring-green-500',
          'disabled:bg-neutral-300 disabled:text-neutral-500',
        ],
        
        // Warning - ações de aviso
        warning: [
          'bg-amber-600 text-white shadow-sm',
          'hover:bg-amber-700 hover:shadow-md',
          'active:bg-amber-800 active:shadow-sm active:scale-[0.98]',
          'focus-visible:ring-amber-500',
          'disabled:bg-neutral-300 disabled:text-neutral-500',
        ],
        
        // Link - aparência de link
        link: [
          'bg-transparent text-indigo-600 underline-offset-4 p-0 h-auto',
          'hover:underline hover:text-indigo-700',
          'active:text-indigo-800',
          'focus-visible:ring-indigo-500 focus-visible:ring-offset-0',
          'disabled:text-neutral-400',
        ],
      },
      
      // ===== SIZE - Tamanho do botão =====
      size: {
        sm: 'h-8 px-3 text-xs gap-1.5',
        md: 'h-9 px-4 text-sm gap-2',
        lg: 'h-10 px-6 text-sm gap-2',
        xl: 'h-12 px-8 text-base gap-3',
        
        // Tamanhos especiais
        icon: 'h-9 w-9 p-0',        // Botão apenas com ícone
        iconSm: 'h-8 w-8 p-0',     // Botão ícone pequeno
        iconLg: 'h-10 w-10 p-0',   // Botão ícone grande
      },
      
      // ===== WIDTH - Largura do botão =====
      width: {
        auto: 'w-auto',
        full: 'w-full',
        fit: 'w-fit',
      },
      
      // ===== LOADING - Estado de carregamento =====
      loading: {
        true: 'relative overflow-hidden cursor-wait',
        false: '',
      },
    },
    
    // Valores padrão
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      width: 'auto',
      loading: false,
    },
  }
)

// ===== BUTTON PROPS =====

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  
  // Props básicas
  children?: ReactNode
  className?: string
  
  // Renderização como outro elemento
  asChild?: boolean
  
  // Estados especiais
  loading?: boolean
  disabled?: boolean
  
  // Ícones
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  
  // Tooltip
  tooltip?: string
  
  // Acessibilidade
  'aria-label'?: string
  'aria-describedby'?: string
}

// ===== LOADING SPINNER =====

const LoadingSpinner = ({ size = 'sm' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  }
  
  return (
    <svg
      className={cn('animate-spin', sizeClasses[size])}
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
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
}

// ===== BUTTON COMPONENT =====

/**
 * Button Component
 * 
 * @example
 * ```tsx
 * // Botão primário básico
 * <Button>Salvar</Button>
 * 
 * // Botão secundário com ícone
 * <Button variant="secondary" leftIcon={<PlusIcon />}>
 *   Adicionar Item
 * </Button>
 * 
 * // Botão com loading
 * <Button loading variant="primary">
 *   Processando...
 * </Button>
 * 
 * // Botão destrutivo
 * <Button variant="destructive" size="sm">
 *   Excluir
 * </Button>
 * ```
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant,
      size,
      width,
      loading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      asChild = false,
      tooltip,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button'
    
    // Determinar o tamanho do spinner baseado no tamanho do botão
    const getSpinnerSize = () => {
      if (size === 'sm' || size === 'iconSm') return 'sm'
      if (size === 'xl' || size === 'iconLg') return 'lg'
      return 'md'
    }
    
    // Verificar se é um botão apenas com ícone
    const isIconOnly = size === 'icon' || size === 'iconSm' || size === 'iconLg'
    
    const buttonContent = (
      <>
        {/* Loading overlay */}
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center bg-inherit">
            <LoadingSpinner size={getSpinnerSize()} />
          </span>
        )}
        
        {/* Conteúdo do botão */}
        <span className={cn('flex items-center gap-inherit', loading && 'opacity-0')}>
          {leftIcon && !isIconOnly && (
            <span className="flex-shrink-0" aria-hidden="true">
              {leftIcon}
            </span>
          )}
          
          {isIconOnly ? (
            // Para botões apenas com ícone, renderizar o ícone diretamente
            leftIcon || children
          ) : (
            // Para botões com texto
            children && <span className="flex-1">{children}</span>
          )}
          
          {rightIcon && !isIconOnly && (
            <span className="flex-shrink-0" aria-hidden="true">
              {rightIcon}
            </span>
          )}
        </span>
      </>
    )
    
    const buttonElement = (
      <Comp
        ref={ref}
        className={cn(
          buttonVariants({ variant, size, width, loading }),
          className
        )}
        disabled={disabled || loading}
        aria-disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {buttonContent}
      </Comp>
    )
    
    // Se há tooltip, envolver com elemento apropriado
    if (tooltip) {
      return (
        <span title={tooltip}>
          {buttonElement}
        </span>
      )
    }
    
    return buttonElement
  }
)

Button.displayName = 'Button'

// ===== EXPORT =====

export { buttonVariants }
export type { ButtonProps }
export default Button