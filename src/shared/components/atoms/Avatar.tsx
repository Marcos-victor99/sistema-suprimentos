import React from 'react'
import { cn } from '@/shared/lib/utils'

/**
 * Variantes de tamanho do avatar
 */
const avatarVariants = {
  size: {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-20 h-20 text-2xl'
  },
  variant: {
    circular: 'rounded-full',
    square: 'rounded-md',
    rounded: 'rounded-lg'
  }
} as const

/**
 * Props do componente Avatar
 */
export interface AvatarProps {
  src?: string
  alt?: string
  name?: string
  size?: keyof typeof avatarVariants.size
  variant?: keyof typeof avatarVariants.variant
  className?: string
  fallback?: React.ReactNode
  status?: 'online' | 'offline' | 'away' | 'busy'
  showStatus?: boolean
  onClick?: () => void
  loading?: boolean
}

/**
 * Função para gerar iniciais do nome
 */
const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(part => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('')
}

/**
 * Função para gerar cor baseada no nome
 */
const getColorFromName = (name: string): string => {
  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-gray-500'
  ]
  
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  
  return colors[Math.abs(hash) % colors.length]
}

/**
 * Componente de status indicator
 */
const StatusIndicator: React.FC<{
  status: NonNullable<AvatarProps['status']>
  size: keyof typeof avatarVariants.size
}> = ({ status, size }) => {
  const statusColors = {
    online: 'bg-green-400',
    offline: 'bg-gray-400',
    away: 'bg-yellow-400',
    busy: 'bg-red-400'
  }

  const statusSizes = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-3.5 h-3.5',
    '2xl': 'w-4 h-4'
  }

  const positions = {
    xs: '-bottom-0.5 -right-0.5',
    sm: '-bottom-0.5 -right-0.5',
    md: '-bottom-0.5 -right-0.5',
    lg: '-bottom-1 -right-1',
    xl: '-bottom-1 -right-1',
    '2xl': '-bottom-1 -right-1'
  }

  return (
    <span className={cn(
      'absolute rounded-full border-2 border-white',
      statusColors[status],
      statusSizes[size],
      positions[size]
    )} />
  )
}

/**
 * Componente Avatar principal
 */
export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  name = '',
  size = 'md',
  variant = 'circular',
  className,
  fallback,
  status,
  showStatus = false,
  onClick,
  loading = false
}) => {
  const [imageError, setImageError] = React.useState(false)
  const [imageLoading, setImageLoading] = React.useState(true)

  const sizeClasses = avatarVariants.size[size]
  const variantClasses = avatarVariants.variant[variant]
  
  const isClickable = Boolean(onClick)
  const showStatusIndicator = showStatus && status
  const shouldShowImage = src && !imageError && !loading
  
  const initials = name ? getInitials(name) : ''
  const bgColor = name ? getColorFromName(name) : 'bg-gray-400'

  const handleImageLoad = () => {
    setImageLoading(false)
  }

  const handleImageError = () => {
    setImageError(true)
    setImageLoading(false)
  }

  return (
    <div className={cn(
      'relative inline-flex items-center justify-center',
      'font-medium text-white overflow-hidden',
      sizeClasses,
      variantClasses,
      bgColor,
      isClickable && 'cursor-pointer hover:opacity-80 transition-opacity',
      loading && 'animate-pulse bg-gray-300',
      className
    )}
    onClick={onClick}
    role={isClickable ? 'button' : undefined}
    tabIndex={isClickable ? 0 : undefined}
    >
      {loading ? (
        // Loading state
        <div className="w-full h-full bg-gray-300 animate-pulse" />
      ) : shouldShowImage ? (
        // Image avatar
        <img
          src={src}
          alt={alt || name}
          className={cn(
            'w-full h-full object-cover',
            variantClasses,
            imageLoading && 'opacity-0'
          )}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      ) : fallback ? (
        // Custom fallback
        fallback
      ) : initials ? (
        // Initials fallback
        <span className="font-semibold">
          {initials}
        </span>
      ) : (
        // Default icon fallback
        <svg
          className="w-full h-full text-gray-300"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
      )}

      {/* Status indicator */}
      {showStatusIndicator && (
        <StatusIndicator status={status} size={size} />
      )}
    </div>
  )
}

/**
 * Grupo de avatars sobrepostos
 */
export const AvatarGroup: React.FC<{
  avatars: Array<{
    id: string
    src?: string
    name?: string
    alt?: string
  }>
  size?: keyof typeof avatarVariants.size
  max?: number
  className?: string
  spacing?: 'tight' | 'normal' | 'loose'
  onClick?: (id: string) => void
}> = ({ 
  avatars, 
  size = 'md', 
  max = 5, 
  className,
  spacing = 'normal',
  onClick 
}) => {
  const visibleAvatars = avatars.slice(0, max)
  const remainingCount = avatars.length - max

  const spacingClasses = {
    tight: '-space-x-1',
    normal: '-space-x-2',
    loose: '-space-x-1'
  }

  return (
    <div className={cn(
      'flex items-center',
      spacingClasses[spacing],
      className
    )}>
      {visibleAvatars.map((avatar, index) => (
        <Avatar
          key={avatar.id}
          src={avatar.src}
          name={avatar.name}
          alt={avatar.alt}
          size={size}
          onClick={onClick ? () => onClick(avatar.id) : undefined}
          className={cn(
            'border-2 border-white',
            index > 0 && 'hover:z-10 relative'
          )}
        />
      ))}
      
      {remainingCount > 0 && (
        <div className={cn(
          'flex items-center justify-center',
          'bg-gray-200 text-gray-600 font-medium border-2 border-white',
          'rounded-full',
          avatarVariants.size[size]
        )}>
          <span className="text-xs">+{remainingCount}</span>
        </div>
      )}
    </div>
  )
}

/**
 * Avatar com informações do usuário
 */
export const UserAvatar: React.FC<{
  user: {
    id: string
    name: string
    email?: string
    avatar?: string
    role?: string
    status?: 'online' | 'offline' | 'away' | 'busy'
  }
  size?: keyof typeof avatarVariants.size
  showInfo?: boolean
  showStatus?: boolean
  className?: string
  onClick?: (userId: string) => void
}> = ({ 
  user, 
  size = 'md', 
  showInfo = false, 
  showStatus = false, 
  className,
  onClick 
}) => {
  return (
    <div className={cn(
      'flex items-center',
      showInfo ? 'space-x-3' : '',
      className
    )}>
      <Avatar
        src={user.avatar}
        name={user.name}
        alt={user.name}
        size={size}
        status={user.status}
        showStatus={showStatus}
        onClick={onClick ? () => onClick(user.id) : undefined}
      />
      
      {showInfo && (
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-gray-900 truncate">
            {user.name}
          </p>
          {user.email && (
            <p className="text-sm text-gray-500 truncate">
              {user.email}
            </p>
          )}
          {user.role && (
            <p className="text-xs text-gray-400 truncate">
              {user.role}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

/**
 * Avatar com upload de imagem
 */
export const UploadAvatar: React.FC<{
  currentSrc?: string
  name?: string
  size?: keyof typeof avatarVariants.size
  onUpload: (file: File) => void
  uploading?: boolean
  className?: string
}> = ({ 
  currentSrc, 
  name = '', 
  size = 'xl', 
  onUpload, 
  uploading = false,
  className 
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      onUpload(file)
    }
  }

  return (
    <div className={cn('relative', className)}>
      <Avatar
        src={currentSrc}
        name={name}
        size={size}
        loading={uploading}
        onClick={handleClick}
        className="cursor-pointer hover:opacity-80 transition-opacity"
      />
      
      {/* Upload overlay */}
      <div 
        className={cn(
          'absolute inset-0 flex items-center justify-center',
          'bg-black bg-opacity-50 rounded-full opacity-0 hover:opacity-100',
          'transition-opacity cursor-pointer',
          avatarVariants.variant.circular
        )}
        onClick={handleClick}
      >
        <svg 
          className="w-6 h-6 text-white" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" 
          />
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" 
          />
        </svg>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  )
}

// Types para uso externo
export type AvatarSize = keyof typeof avatarVariants.size
export type AvatarVariant = keyof typeof avatarVariants.variant
export type AvatarStatus = 'online' | 'offline' | 'away' | 'busy'