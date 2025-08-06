import React from 'react'
import { cn } from '@/shared/lib/utils'

/**
 * Variantes de estilo do alert
 */
const alertVariants = {
  variant: {
    default: {
      container: 'bg-gray-50 border-gray-200 text-gray-800',
      icon: 'text-gray-400',
      title: 'text-gray-800',
      description: 'text-gray-600'
    },
    success: {
      container: 'bg-green-50 border-green-200 text-green-800',
      icon: 'text-green-400',
      title: 'text-green-800',
      description: 'text-green-700'
    },
    danger: {
      container: 'bg-red-50 border-red-200 text-red-800',
      icon: 'text-red-400',
      title: 'text-red-800',
      description: 'text-red-700'
    },
    warning: {
      container: 'bg-yellow-50 border-yellow-200 text-yellow-800',
      icon: 'text-yellow-400',
      title: 'text-yellow-800',
      description: 'text-yellow-700'
    },
    info: {
      container: 'bg-blue-50 border-blue-200 text-blue-800',
      icon: 'text-blue-400',
      title: 'text-blue-800',
      description: 'text-blue-700'
    }
  },
  size: {
    sm: 'p-3 text-sm',
    md: 'p-4 text-base',
    lg: 'p-6 text-lg'
  }
} as const

/**
 * Props do componente Alert
 */
export interface AlertProps {
  variant?: keyof typeof alertVariants.variant
  size?: keyof typeof alertVariants.size
  title?: string
  description?: string
  icon?: React.ReactNode
  showIcon?: boolean
  dismissible?: boolean
  onDismiss?: () => void
  actions?: React.ReactNode
  className?: string
  children?: React.ReactNode
}

/**
 * Ícones padrão para cada variante
 */
const defaultIcons = {
  default: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
    </svg>
  ),
  success: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  ),
  danger: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
    </svg>
  ),
  warning: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
  ),
  info: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
    </svg>
  )
}

/**
 * Componente Alert para exibir notificações e mensagens
 */
export const Alert: React.FC<AlertProps> = ({
  variant = 'default',
  size = 'md',
  title,
  description,
  icon,
  showIcon = true,
  dismissible = false,
  onDismiss,
  actions,
  className,
  children
}) => {
  const [dismissed, setDismissed] = React.useState(false)
  
  const variantStyles = alertVariants.variant[variant]
  const sizeStyles = alertVariants.size[size]
  
  const handleDismiss = () => {
    setDismissed(true)
    onDismiss?.()
  }

  if (dismissed) return null

  const displayIcon = icon || (showIcon ? defaultIcons[variant] : null)

  return (
    <div className={cn(
      'border rounded-md',
      variantStyles.container,
      sizeStyles,
      className
    )}>
      <div className="flex">
        {/* Ícone */}
        {displayIcon && (
          <div className={cn('flex-shrink-0', variantStyles.icon)}>
            {displayIcon}
          </div>
        )}

        {/* Conteúdo */}
        <div className={cn('flex-1', displayIcon && 'ml-3')}>
          {/* Título */}
          {title && (
            <h3 className={cn('font-medium', variantStyles.title)}>
              {title}
            </h3>
          )}

          {/* Descrição */}
          {description && (
            <div className={cn(
              'mt-2 text-sm',
              title && 'mt-1',
              variantStyles.description
            )}>
              {description}
            </div>
          )}

          {/* Conteúdo customizado */}
          {children && (
            <div className={cn(
              'mt-2',
              (title || description) && 'mt-3'
            )}>
              {children}
            </div>
          )}

          {/* Ações */}
          {actions && (
            <div className={cn(
              'mt-4 flex space-x-2',
              size === 'sm' && 'mt-3'
            )}>
              {actions}
            </div>
          )}
        </div>

        {/* Botão de dispensar */}
        {dismissible && (
          <div className="ml-auto pl-3">
            <button
              type="button"
              onClick={handleDismiss}
              className={cn(
                'inline-flex rounded-md p-1.5 transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-offset-2',
                variantStyles.icon,
                variant === 'default' && 'hover:bg-gray-100 focus:ring-gray-600',
                variant === 'success' && 'hover:bg-green-100 focus:ring-green-600',
                variant === 'danger' && 'hover:bg-red-100 focus:ring-red-600',
                variant === 'warning' && 'hover:bg-yellow-100 focus:ring-yellow-600',
                variant === 'info' && 'hover:bg-blue-100 focus:ring-blue-600'
              )}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Componentes de conveniência para cada variante
 */
export const SuccessAlert: React.FC<Omit<AlertProps, 'variant'>> = (props) => (
  <Alert variant="success" {...props} />
)

export const DangerAlert: React.FC<Omit<AlertProps, 'variant'>> = (props) => (
  <Alert variant="danger" {...props} />
)

export const WarningAlert: React.FC<Omit<AlertProps, 'variant'>> = (props) => (
  <Alert variant="warning" {...props} />
)

export const InfoAlert: React.FC<Omit<AlertProps, 'variant'>> = (props) => (
  <Alert variant="info" {...props} />
)

/**
 * Alert para validação de formulários
 */
export const FormAlert: React.FC<{
  errors: string[]
  variant?: 'danger' | 'warning'
  title?: string
  className?: string
}> = ({ errors, variant = 'danger', title = 'Erro de validação', className }) => {
  if (errors.length === 0) return null

  return (
    <Alert
      variant={variant}
      title={title}
      className={className}
    >
      <ul className="mt-2 text-sm list-disc list-inside space-y-1">
        {errors.map((error, index) => (
          <li key={index}>{error}</li>
        ))}
      </ul>
    </Alert>
  )
}

/**
 * Alert toast para notificações temporárias
 */
export const ToastAlert: React.FC<AlertProps & {
  duration?: number
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
  autoHide?: boolean
}> = ({ 
  duration = 5000,
  position = 'top-right',
  autoHide = true,
  onDismiss,
  ...props 
}) => {
  const [visible, setVisible] = React.useState(true)

  React.useEffect(() => {
    if (autoHide) {
      const timer = setTimeout(() => {
        setVisible(false)
        onDismiss?.()
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [autoHide, duration, onDismiss])

  if (!visible) return null

  const positionClasses = {
    'top-right': 'fixed top-4 right-4 z-50',
    'top-left': 'fixed top-4 left-4 z-50',
    'bottom-right': 'fixed bottom-4 right-4 z-50',
    'bottom-left': 'fixed bottom-4 left-4 z-50'
  }

  return (
    <div className={positionClasses[position]}>
      <Alert
        {...props}
        dismissible={true}
        onDismiss={() => {
          setVisible(false)
          onDismiss?.()
        }}
        className={cn('min-w-[320px] shadow-lg', props.className)}
      />
    </div>
  )
}

/**
 * Container para múltiplos alerts
 */
export const AlertContainer: React.FC<{
  alerts: Array<{
    id: string
    variant: AlertProps['variant']
    title?: string
    description?: string
    dismissible?: boolean
  }>
  onDismiss?: (id: string) => void
  className?: string
}> = ({ alerts, onDismiss, className }) => {
  if (alerts.length === 0) return null

  return (
    <div className={cn('space-y-4', className)}>
      {alerts.map(alert => (
        <Alert
          key={alert.id}
          variant={alert.variant}
          title={alert.title}
          description={alert.description}
          dismissible={alert.dismissible}
          onDismiss={() => onDismiss?.(alert.id)}
        />
      ))}
    </div>
  )
}

// Types para uso externo
export type AlertVariant = keyof typeof alertVariants.variant
export type AlertSize = keyof typeof alertVariants.size