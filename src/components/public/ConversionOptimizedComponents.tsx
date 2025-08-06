/**
 * Componentes Otimizados para Conversão - Interface Pública
 * Elementos UI especializados em maximizar a taxa de conversão
 */

import React, { ReactNode } from 'react'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { Button } from '@/shared/components/atoms/Button'

// ========================================
// 1. TRUST INDICATORS (Indicadores de Confiança)
// ========================================

interface TrustBadgeProps {
  icon: ReactNode
  title: string
  description: string
  color?: 'blue' | 'green' | 'purple' | 'orange'
}

export function TrustBadge({ icon, title, description, color = 'blue' }: TrustBadgeProps) {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-800',
    green: 'bg-green-50 border-green-200 text-green-800',
    purple: 'bg-purple-50 border-purple-200 text-purple-800',
    orange: 'bg-orange-50 border-orange-200 text-orange-800'
  }

  return (
    <div className={`inline-flex items-center px-4 py-2 rounded-full border ${colorClasses[color]} font-medium text-sm`}>
      <span className="mr-2">{icon}</span>
      <span className="font-semibold mr-1">{title}</span>
      <span className="hidden sm:inline">- {description}</span>
    </div>
  )
}

interface SocialProofProps {
  stats: Array<{
    value: string | number
    label: string
    color: 'blue' | 'green' | 'purple'
  }>
}

export function SocialProof({ stats }: SocialProofProps) {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500', 
    purple: 'bg-purple-500'
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
      {stats.map((stat, index) => (
        <div key={index} className="flex items-center text-gray-600">
          <div className={`w-2 h-2 ${colorClasses[stat.color]} rounded-full mr-2`}></div>
          <span className="font-semibold mr-1">{stat.value}</span>
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  )
}

// ========================================
// 2. CTA COMPONENTS (Call-to-Action)
// ========================================

interface UrgencyBannerProps {
  message: string
  icon?: ReactNode
  className?: string
}

export function UrgencyBanner({ message, icon, className = '' }: UrgencyBannerProps) {
  return (
    <div className={`inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-full shadow-lg ${className}`}>
      {icon && <span className="mr-2">{icon}</span>}
      <span className="font-medium">{message}</span>
    </div>
  )
}

interface CTASectionProps {
  title: string
  description: string
  primaryAction: {
    text: string
    onClick: () => void
    loading?: boolean
  }
  secondaryAction?: {
    text: string
    onClick: () => void
  }
  className?: string
}

export function CTASection({ 
  title, 
  description, 
  primaryAction, 
  secondaryAction, 
  className = '' 
}: CTASectionProps) {
  const classes = useThemeClasses()

  return (
    <div className={`text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-green-50 border border-blue-200 ${className}`}>
      <h3 className={`${classes.text.heading} text-2xl mb-4`}>
        {title}
      </h3>
      <p className={`${classes.text.body} max-w-2xl mx-auto mb-6`}>
        {description}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          size="lg"
          onClick={primaryAction.onClick}
          disabled={primaryAction.loading}
          className="shadow-lg hover:shadow-xl transition-all duration-200"
        >
          {primaryAction.loading ? 'Processando...' : primaryAction.text}
        </Button>
        {secondaryAction && (
          <Button
            variant="secondary"
            size="lg"
            onClick={secondaryAction.onClick}
          >
            {secondaryAction.text}
          </Button>
        )}
      </div>
    </div>
  )
}

// ========================================
// 3. PROGRESS INDICATORS
// ========================================

interface StepIndicatorProps {
  steps: Array<{
    id: number
    title: string
    icon: string
    completed: boolean
    active: boolean
  }>
}

export function StepIndicator({ steps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center">
            <div className={`
              w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold
              ${step.completed 
                ? 'bg-green-500 text-white' 
                : step.active 
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-500'
              }
            `}>
              {step.completed ? '✓' : step.icon}
            </div>
            <span className={`
              mt-2 text-xs text-center max-w-20
              ${step.active ? 'text-blue-600 font-semibold' : 'text-gray-500'}
            `}>
              {step.title}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div className={`
              flex-1 h-1 mx-4
              ${step.completed ? 'bg-green-500' : 'bg-gray-200'}
            `} />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

interface ProgressBarProps {
  current: number
  total: number
  showPercentage?: boolean
  color?: 'blue' | 'green'
  className?: string
}

export function ProgressBar({ 
  current, 
  total, 
  showPercentage = true, 
  color = 'blue',
  className = '' 
}: ProgressBarProps) {
  const percentage = Math.round((current / total) * 100)
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500'
  }

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">Progresso</span>
        {showPercentage && (
          <span className="text-sm text-gray-600">{percentage}%</span>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3">
        <div 
          className={`h-3 rounded-full transition-all duration-300 ${colorClasses[color]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

// ========================================
// 4. FEEDBACK COMPONENTS
// ========================================

interface ValidationFeedbackProps {
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  icon?: ReactNode
  className?: string
}

export function ValidationFeedback({ type, message, icon, className = '' }: ValidationFeedbackProps) {
  const typeClasses = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800'
  }

  const defaultIcons = {
    success: '✅',
    error: '❌', 
    warning: '⚠️',
    info: 'ℹ️'
  }

  return (
    <div className={`flex items-center p-3 rounded-lg border ${typeClasses[type]} ${className}`}>
      <span className="mr-2 text-lg">
        {icon || defaultIcons[type]}
      </span>
      <span className="text-sm font-medium">{message}</span>
    </div>
  )
}

interface LoadingStateProps {
  message?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function LoadingState({ 
  message = 'Carregando...', 
  size = 'md',
  className = '' 
}: LoadingStateProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6', 
    lg: 'w-8 h-8'
  }

  return (
    <div className={`flex items-center justify-center p-6 ${className}`}>
      <div className="flex items-center space-x-3">
        <div className={`${sizeClasses[size]} animate-spin rounded-full border-2 border-blue-200 border-t-blue-500`} />
        <span className="text-gray-600 font-medium">{message}</span>
      </div>
    </div>
  )
}

// ========================================
// 5. HELP & SUPPORT COMPONENTS
// ========================================

interface HelpSectionProps {
  title: string
  description: string
  contacts: Array<{
    type: 'phone' | 'email' | 'chat'
    value: string
    label: string
  }>
  className?: string
}

export function HelpSection({ title, description, contacts, className = '' }: HelpSectionProps) {
  const classes = useThemeClasses()

  const contactIcons = {
    phone: '📞',
    email: '📧', 
    chat: '💬'
  }

  return (
    <div className={`text-center p-6 ${className}`}>
      <h4 className={`${classes.text.heading} text-lg mb-4`}>
        {title}
      </h4>
      <p className={`${classes.text.muted} mb-6`}>
        {description}
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {contacts.map((contact, index) => (
          <Button key={index} variant="secondary" size="lg">
            {contactIcons[contact.type]} {contact.label}: {contact.value}
          </Button>
        ))}
      </div>
    </div>
  )
}

interface TooltipProps {
  content: string
  children: ReactNode
  position?: 'top' | 'bottom' | 'left' | 'right'
}

export function Tooltip({ content, children, position = 'top' }: TooltipProps) {
  const [isVisible, setIsVisible] = React.useState(false)

  const positionClasses = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2'
  }

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className={`
          absolute z-10 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg
          ${positionClasses[position]}
          animate-theme-fade-in
        `}>
          {content}
          <div className="absolute w-2 h-2 bg-gray-900 transform rotate-45" />
        </div>
      )}
    </div>
  )
}

// ========================================
// 6. FEATURE HIGHLIGHT COMPONENTS
// ========================================

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
  highlight?: string
  className?: string
}

export function FeatureCard({ icon, title, description, highlight, className = '' }: FeatureCardProps) {
  const classes = useThemeClasses()

  return (
    <div className={`${classes.card} p-6 text-center hover:shadow-lg transition-all duration-200 ${className}`}>
      <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
        {icon}
      </div>
      <h4 className="font-semibold text-gray-900 mb-2">{title}</h4>
      <p className={`${classes.text.muted} mb-3`}>{description}</p>
      {highlight && (
        <div className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
          {highlight}
        </div>
      )}
    </div>
  )
}

interface BenefitsListProps {
  benefits: Array<{
    icon: ReactNode
    title: string
    description: string
  }>
  className?: string
}

export function BenefitsList({ benefits, className = '' }: BenefitsListProps) {
  return (
    <div className={`space-y-6 ${className}`}>
      {benefits.map((benefit, index) => (
        <div key={index} className="flex items-start space-x-4">
          <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            {benefit.icon}
          </div>
          <div>
            <h5 className="font-semibold text-gray-900 mb-1">{benefit.title}</h5>
            <p className="text-gray-600 text-sm">{benefit.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

// Export all components
export default {
  TrustBadge,
  SocialProof,
  UrgencyBanner,
  CTASection,
  StepIndicator,
  ProgressBar,
  ValidationFeedback,
  LoadingState,
  HelpSection,
  Tooltip,
  FeatureCard,
  BenefitsList
}