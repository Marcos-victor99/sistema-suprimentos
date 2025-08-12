/**
 * Card Component - Design System
 * Componente de card profissional com variantes e estados
 */

import React, { forwardRef, ReactNode } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { buyerTheme } from '@/design-system/tokens/buyer-theme'

// ===== CARD VARIANTS =====

/**
 * Card variants usando CVA
 */
const cardVariants = cva(
  // Classes base
  [
    'rounded-lg border bg-white text-neutral-950 shadow-sm',
    'transition-all duration-200 ease-out',
  ],
  {
    variants: {
      // ===== VARIANT - Tipo do card =====
      variant: {
        // Default - card padrão
        default: [
          'border-neutral-200 bg-white',
          'hover:shadow-md',
        ],
        
        // Elevated - card com elevação
        elevated: [
          'border-neutral-100 bg-white shadow-lg',
          'hover:shadow-xl hover:-translate-y-0.5',
        ],
        
        // Outlined - apenas borda
        outlined: [
          'border-neutral-300 bg-transparent shadow-none',
          'hover:border-neutral-400 hover:shadow-sm',
        ],
        
        // Ghost - mínimo visual
        ghost: [
          'border-transparent bg-neutral-50 shadow-none',
          'hover:bg-neutral-100 hover:shadow-sm',
        ],
        
        // Interactive - para cards clicáveis
        interactive: [
          'border-neutral-200 bg-white cursor-pointer',
          'hover:border-indigo-300 hover:shadow-md hover:bg-indigo-50/30',
          'active:scale-[0.99] active:shadow-sm',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2',
        ],
        
        // Success - estado de sucesso
        success: [
          'border-green-200 bg-green-50',
          'hover:border-green-300 hover:shadow-md',
        ],
        
        // Warning - estado de aviso
        warning: [
          'border-amber-200 bg-amber-50',
          'hover:border-amber-300 hover:shadow-md',
        ],
        
        // Error - estado de erro
        error: [
          'border-red-200 bg-red-50',
          'hover:border-red-300 hover:shadow-md',
        ],
        
        // Info - estado informativo
        info: [
          'border-blue-200 bg-blue-50',
          'hover:border-blue-300 hover:shadow-md',
        ],
      },
      
      // ===== SIZE - Tamanho do padding =====
      size: {
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
        xl: 'p-10',
        none: 'p-0',
      },
      
      // ===== LOADING - Estado de carregamento =====
      loading: {
        true: 'relative overflow-hidden',
        false: '',
      },
      
      // ===== HOVERABLE - Se deve ter hover =====
      hoverable: {
        true: '',
        false: 'hover:shadow-none hover:translate-y-0 hover:border-current hover:bg-current',
      },
    },
    
    defaultVariants: {
      variant: 'default',
      size: 'md',
      loading: false,
      hoverable: true,
    },
  }
)

// ===== CARD PROPS =====

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  
  // Props básicas
  children?: ReactNode
  className?: string
  
  // Renderização como outro elemento
  asChild?: boolean
  
  // Estados
  loading?: boolean
  disabled?: boolean
  
  // Interatividade
  onClick?: () => void
  href?: string
  
  // Acessibilidade
  'aria-label'?: string
  'aria-describedby'?: string
  role?: string
}

// ===== LOADING SKELETON =====

const LoadingSkeleton = () => (
  <div className="animate-pulse space-y-4">
    <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
    <div className="space-y-2">
      <div className="h-3 bg-neutral-200 rounded"></div>
      <div className="h-3 bg-neutral-200 rounded w-5/6"></div>
    </div>
  </div>
)

// ===== CARD COMPONENT =====

/**
 * Card Component
 * 
 * @example
 * ```tsx
 * // Card básico
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Título do Card</CardTitle>
 *     <CardDescription>Descrição opcional</CardDescription>
 *   </CardHeader>
 *   <CardContent>
 *     Conteúdo do card aqui
 *   </CardContent>
 * </Card>
 * 
 * // Card interativo
 * <Card variant="interactive" onClick={() => {}}>
 *   Conteúdo clicável
 * </Card>
 * 
 * // Card com loading
 * <Card loading>
 *   Este conteúdo será substituído pelo skeleton
 * </Card>
 * ```
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      className,
      variant,
      size,
      loading = false,
      disabled = false,
      hoverable = true,
      onClick,
      href,
      asChild = false,
      ...props
    },
    ref
  ) => {
    // Determinar o elemento a ser renderizado
    const getComponent = () => {
      if (asChild) return Slot
      if (href) return 'a'
      if (onClick) return 'button'
      return 'div'
    }
    
    const Comp = getComponent()
    
    // Props específicas para diferentes elementos
    const getElementProps = () => {
      const baseProps = {
        ref,
        className: cn(
          cardVariants({ 
            variant: onClick || href ? 'interactive' : variant, 
            size, 
            loading, 
            hoverable: !disabled && hoverable 
          }),
          disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
          className
        ),
        'aria-disabled': disabled,
        ...props,
      }
      
      if (href) {
        return {
          ...baseProps,
          href,
          role: props.role || 'link',
        }
      }
      
      if (onClick) {
        return {
          ...baseProps,
          onClick: disabled ? undefined : onClick,
          type: 'button',
          role: props.role || 'button',
          disabled,
        }
      }
      
      return baseProps
    }
    
    return (
      <Comp {...getElementProps()}>
        {loading ? (
          <LoadingSkeleton />
        ) : (
          children
        )}
      </Comp>
    )
  }
)

Card.displayName = 'Card'

// ===== CARD HEADER =====

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  className?: string
}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col space-y-1.5 pb-4', className)}
      {...props}
    >
      {children}
    </div>
  )
)

CardHeader.displayName = 'CardHeader'

// ===== CARD TITLE =====

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children?: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ children, className, as: Comp = 'h3', ...props }, ref) => (
    <Comp
      ref={ref}
      className={cn(
        'text-lg font-semibold leading-none tracking-tight text-neutral-900',
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  )
)

CardTitle.displayName = 'CardTitle'

// ===== CARD DESCRIPTION =====

export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode
  className?: string
}

export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ children, className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-sm text-neutral-600 leading-relaxed', className)}
      {...props}
    >
      {children}
    </p>
  )
)

CardDescription.displayName = 'CardDescription'

// ===== CARD CONTENT =====

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  className?: string
}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('text-sm text-neutral-700 leading-relaxed', className)}
      {...props}
    >
      {children}
    </div>
  )
)

CardContent.displayName = 'CardContent'

// ===== CARD FOOTER =====

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  className?: string
}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center justify-between pt-4', className)}
      {...props}
    >
      {children}
    </div>
  )
)

CardFooter.displayName = 'CardFooter'

// ===== CARD ACTIONS =====

export interface CardActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  className?: string
  align?: 'left' | 'center' | 'right'
}

export const CardActions = forwardRef<HTMLDivElement, CardActionsProps>(
  ({ children, className, align = 'right', ...props }, ref) => {
    const alignClasses = {
      left: 'justify-start',
      center: 'justify-center',
      right: 'justify-end',
    }
    
    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center gap-2 pt-4',
          alignClasses[align],
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

CardActions.displayName = 'CardActions'

// ===== EXPORT =====

export { cardVariants }
export type { 
  CardProps, 
  CardHeaderProps, 
  CardTitleProps, 
  CardDescriptionProps, 
  CardContentProps, 
  CardFooterProps, 
  CardActionsProps 
}

export default Card