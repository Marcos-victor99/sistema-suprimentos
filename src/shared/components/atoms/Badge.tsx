import React from 'react'
import { cn } from '@/shared/lib/utils'

/**
 * Variantes de estilo do badge
 */
const badgeVariants = {
  variant: {
    default: 'bg-gray-100 text-gray-800 border-gray-200',
    primary: 'bg-blue-100 text-blue-800 border-blue-200',
    secondary: 'bg-gray-100 text-gray-800 border-gray-200',
    success: 'bg-green-100 text-green-800 border-green-200',
    danger: 'bg-red-100 text-red-800 border-red-200',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    info: 'bg-cyan-100 text-cyan-800 border-cyan-200',
  },
  size: {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  },
  style: {
    solid: '',
    outline: 'bg-transparent border',
    dot: 'pl-4 relative'
  }
} as const

/**
 * Props do componente Badge
 */
export interface BadgeProps {
  variant?: keyof typeof badgeVariants.variant
  size?: keyof typeof badgeVariants.size
  style?: keyof typeof badgeVariants.style
  className?: string
  children: React.ReactNode
  dot?: boolean
  pulse?: boolean
  removable?: boolean
  onRemove?: () => void
}

/**
 * Componente Badge para exibir status, categorias ou contadores
 */
export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  size = 'md',
  style = 'solid',
  className,
  children,
  dot = false,
  pulse = false,
  removable = false,
  onRemove
}) => {
  const baseClasses = 'inline-flex items-center font-medium rounded-full transition-colors'
  
  const variantClasses = badgeVariants.variant[variant]
  const sizeClasses = badgeVariants.size[size]
  const styleClasses = badgeVariants.style[style]

  // Cores para o dot
  const dotColors = {
    default: 'bg-gray-400',
    primary: 'bg-blue-500',
    secondary: 'bg-gray-400',
    success: 'bg-green-500',
    danger: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-cyan-500',
  }

  return (
    <span className={cn(
      baseClasses,
      variantClasses,
      sizeClasses,
      styleClasses,
      className
    )}>
      {/* Dot indicator */}
      {(dot || style === 'dot') && (
        <span className={cn(
          'absolute left-1.5 w-1.5 h-1.5 rounded-full',
          dotColors[variant],
          pulse && 'animate-pulse'
        )} />
      )}
      
      {children}
      
      {/* Remove button */}
      {removable && onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className={cn(
            'ml-1 -mr-0.5 flex-shrink-0 h-4 w-4 rounded-full inline-flex items-center justify-center',
            'hover:bg-gray-200 focus:outline-none focus:bg-gray-200',
            'transition-colors duration-150'
          )}
        >
          <svg className="h-2 w-2" fill="currentColor" viewBox="0 0 8 8">
            <path d="M2.5 1l-1.5 1.5 1.5 1.5-1.5 1.5 1.5 1.5 1.5-1.5 1.5 1.5 1.5-1.5-1.5-1.5 1.5-1.5-1.5-1.5-1.5 1.5z"/>
          </svg>
        </button>
      )}
    </span>
  )
}

/**
 * Componente para contadores
 */
export const CounterBadge: React.FC<{
  count: number
  max?: number
  variant?: BadgeProps['variant']
  size?: BadgeProps['size']
  className?: string
}> = ({ count, max = 99, variant = 'primary', size = 'sm', className }) => {
  const displayCount = count > max ? `${max}+` : count.toString()
  
  if (count <= 0) return null
  
  return (
    <Badge
      variant={variant}
      size={size}
      className={cn('min-w-[1.5rem] text-center', className)}
    >
      {displayCount}
    </Badge>
  )
}

/**
 * Componente para status
 */
export const StatusBadge: React.FC<{
  status: 'active' | 'inactive' | 'pending' | 'approved' | 'rejected' | 'draft'
  text?: string
  className?: string
}> = ({ status, text, className }) => {
  const statusConfig = {
    active: { variant: 'success' as const, text: text || 'Ativo', dot: true },
    inactive: { variant: 'secondary' as const, text: text || 'Inativo', dot: true },
    pending: { variant: 'warning' as const, text: text || 'Pendente', dot: true, pulse: true },
    approved: { variant: 'success' as const, text: text || 'Aprovado', dot: true },
    rejected: { variant: 'danger' as const, text: text || 'Rejeitado', dot: true },
    draft: { variant: 'secondary' as const, text: text || 'Rascunho', dot: true }
  }

  const config = statusConfig[status]

  return (
    <Badge
      variant={config.variant}
      dot={config.dot}
      pulse={config.pulse || false}
      className={className}
    >
      {config.text}
    </Badge>
  )
}

/**
 * Badge para roles/papeis de usuário
 */
export const RoleBadge: React.FC<{
  role: 'admin' | 'comprador' | 'aprovador' | 'solicitante'
  className?: string
}> = ({ role, className }) => {
  const roleConfig = {
    admin: { variant: 'danger' as const, text: 'Administrador' },
    comprador: { variant: 'primary' as const, text: 'Comprador' },
    aprovador: { variant: 'warning' as const, text: 'Aprovador' },
    solicitante: { variant: 'secondary' as const, text: 'Solicitante' }
  }

  const config = roleConfig[role]

  return (
    <Badge
      variant={config.variant}
      size="sm"
      className={className}
    >
      {config.text}
    </Badge>
  )
}

/**
 * Badge para prioridades
 */
export const PriorityBadge: React.FC<{
  priority: 'baixa' | 'media' | 'alta' | 'urgente'
  className?: string
}> = ({ priority, className }) => {
  const priorityConfig = {
    baixa: { variant: 'secondary' as const, text: 'Baixa' },
    media: { variant: 'info' as const, text: 'Média' },
    alta: { variant: 'warning' as const, text: 'Alta' },
    urgente: { variant: 'danger' as const, text: 'Urgente', pulse: true }
  }

  const config = priorityConfig[priority]

  return (
    <Badge
      variant={config.variant}
      size="sm"
      pulse={config.pulse || false}
      className={className}
    >
      {config.text}
    </Badge>
  )
}

/**
 * Badge para notificações
 */
export const NotificationBadge: React.FC<{
  count: number
  max?: number
  className?: string
  show?: boolean
}> = ({ count, max = 99, className, show = true }) => {
  if (!show || count <= 0) return null
  
  return (
    <span className={cn(
      'absolute -top-1 -right-1 h-4 w-4 text-xs',
      'bg-red-500 text-white rounded-full',
      'flex items-center justify-center',
      'animate-pulse',
      className
    )}>
      {count > max ? `${max}+` : count}
    </span>
  )
}

/**
 * Componente para agrupar badges
 */
export const BadgeGroup: React.FC<{
  badges: Array<{
    id: string
    content: React.ReactNode
    variant?: BadgeProps['variant']
    removable?: boolean
    onRemove?: () => void
  }>
  className?: string
  limit?: number
}> = ({ badges, className, limit }) => {
  const visibleBadges = limit ? badges.slice(0, limit) : badges
  const remainingCount = limit && badges.length > limit ? badges.length - limit : 0

  return (
    <div className={cn('flex flex-wrap items-center gap-1', className)}>
      {visibleBadges.map(badge => (
        <Badge
          key={badge.id}
          variant={badge.variant}
          removable={badge.removable}
          onRemove={badge.onRemove}
        >
          {badge.content}
        </Badge>
      ))}
      
      {remainingCount > 0 && (
        <Badge variant="secondary" size="sm">
          +{remainingCount}
        </Badge>
      )}
    </div>
  )
}

// Types para uso externo
export type BadgeVariant = keyof typeof badgeVariants.variant
export type BadgeSize = keyof typeof badgeVariants.size
export type BadgeStyle = keyof typeof badgeVariants.style