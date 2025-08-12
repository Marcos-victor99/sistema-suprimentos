/**
 * SecurityBadge - Badge de segurança/confiança
 * Elemento visual para transmitir credibilidade
 */

import React from 'react'

interface SecurityBadgeProps {
  icon: string
  text: string
  className?: string
}

export function SecurityBadge({ icon, text, className = '' }: SecurityBadgeProps) {
  return (
    <div className={`flex items-center space-x-2 text-gray-600 ${className}`}>
      <span className="text-base" role="img" aria-hidden="true">
        {icon}
      </span>
      <span className="text-xs font-medium">
        {text}
      </span>
    </div>
  )
}

export default SecurityBadge