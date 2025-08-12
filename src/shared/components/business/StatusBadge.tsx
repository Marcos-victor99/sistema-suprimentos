/**
 * Component para exibir badges de status do sistema
 */

import React from 'react'
import { cn } from '@/shared/lib/utils'
import { Badge } from '@/shared/components/atoms/Badge'
import type { StatusSolicitacao, PrioridadeSolicitacao } from '@/shared/types'
import type { StatusAprovacao } from '@/modules/approval/types'
import type { StatusPedido } from '@/modules/orders/types'

interface StatusBadgeProps {
  status: StatusSolicitacao | StatusAprovacao | StatusPedido
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'outline' | 'solid'
  className?: string
}

interface PriorityBadgeProps {
  priority: PrioridadeSolicitacao
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'outline' | 'solid'
  className?: string
  showIcon?: boolean
}

// Configurações de cores e textos para cada status
const statusConfig = {
  // Status de Solicitação
  fila_solicitacao: {
    label: 'Na Fila',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    icon: '⏳'
  },
  validacao: {
    label: 'Em Validação',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    icon: '🔍'
  },
  cotacao: {
    label: 'Em Cotação',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    icon: '📝'
  },
  cotacao_ganhadora: {
    label: 'Cotação Selecionada',
    color: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    icon: '🎯'
  },
  homologacao_tecnica: {
    label: 'Homologação Técnica',
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    icon: '⚙️'
  },
  homologacao_reprovada: {
    label: 'Homologação Reprovada',
    color: 'bg-red-100 text-red-800 border-red-200',
    icon: '❌'
  },
  aprovacao_solicitante: {
    label: 'Aprovação Solicitante',
    color: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    icon: '👤'
  },
  aprovacao_diretoria: {
    label: 'Aprovação Diretoria',
    color: 'bg-violet-100 text-violet-800 border-violet-200',
    icon: '👥'
  },
  pedido_aprovado: {
    label: 'Pedido Aprovado',
    color: 'bg-green-100 text-green-800 border-green-200',
    icon: '✅'
  },
  pedido_reprovado: {
    label: 'Pedido Reprovado',
    color: 'bg-red-100 text-red-800 border-red-200',
    icon: '❌'
  },
  segunda_aprovacao: {
    label: 'Segunda Aprovação',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    icon: '🔄'
  },
  contrato_oc: {
    label: 'Contrato/OC',
    color: 'bg-teal-100 text-teal-800 border-teal-200',
    icon: '📄'
  },
  pagamento: {
    label: 'Pagamento',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    icon: '💳'
  },
  recebimento: {
    label: 'Recebimento',
    color: 'bg-lime-100 text-lime-800 border-lime-200',
    icon: '📦'
  },
  concluido: {
    label: 'Concluído',
    color: 'bg-green-100 text-green-800 border-green-200',
    icon: '🎉'
  },
  arquivado_concluido: {
    label: 'Arquivado',
    color: 'bg-gray-100 text-gray-800 border-gray-200',
    icon: '📁'
  },
  arquivado_reprovado: {
    label: 'Arquivado (Reprovado)',
    color: 'bg-gray-100 text-gray-800 border-gray-200',
    icon: '📁'
  },

  // Status de Aprovação
  pendente: {
    label: 'Pendente',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    icon: '⏳'
  },
  aprovado: {
    label: 'Aprovado',
    color: 'bg-green-100 text-green-800 border-green-200',
    icon: '✅'
  },
  rejeitado: {
    label: 'Rejeitado',
    color: 'bg-red-100 text-red-800 border-red-200',
    icon: '❌'
  },
  mais_informacoes: {
    label: 'Mais Informações',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    icon: '❓'
  },
  delegado: {
    label: 'Delegado',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    icon: '👥'
  },
  cancelado: {
    label: 'Cancelado',
    color: 'bg-gray-100 text-gray-800 border-gray-200',
    icon: '🚫'
  },
  expirado: {
    label: 'Expirado',
    color: 'bg-red-100 text-red-800 border-red-200',
    icon: '⏰'
  },

  // Status de Pedido
  rascunho: {
    label: 'Rascunho',
    color: 'bg-gray-100 text-gray-800 border-gray-200',
    icon: '📝'
  },
  aguardando_envio: {
    label: 'Aguardando Envio',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    icon: '⏳'
  },
  enviado: {
    label: 'Enviado',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    icon: '📤'
  },
  confirmado_fornecedor: {
    label: 'Confirmado',
    color: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    icon: '✔️'
  },
  em_producao: {
    label: 'Em Produção',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    icon: '⚙️'
  },
  em_transito: {
    label: 'Em Trânsito',
    color: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    icon: '🚚'
  },
  entrega_parcial: {
    label: 'Entrega Parcial',
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    icon: '📦'
  },
  entregue: {
    label: 'Entregue',
    color: 'bg-green-100 text-green-800 border-green-200',
    icon: '✅'
  },
  faturado: {
    label: 'Faturado',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    icon: '💰'
  },
  devolvido: {
    label: 'Devolvido',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    icon: '↩️'
  }
}

// Configurações de prioridade
const priorityConfig = {
  baixa: {
    label: 'Baixa',
    color: 'bg-gray-100 text-gray-700 border-gray-200',
    icon: '🔵'
  },
  media: {
    label: 'Média',
    color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    icon: '🟡'
  },
  alta: {
    label: 'Alta',
    color: 'bg-orange-100 text-orange-700 border-orange-200',
    icon: '🟠'
  },
  urgente: {
    label: 'Urgente',
    color: 'bg-red-100 text-red-700 border-red-200',
    icon: '🔴'
  }
}

export function StatusBadge({ status, size = 'md', variant = 'default', className }: StatusBadgeProps) {
  const config = statusConfig[status as keyof typeof statusConfig]
  
  if (!config) {
    return (
      <Badge variant="outline" className={cn('text-gray-500', className)}>
        {status}
      </Badge>
    )
  }

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base'
  }

  const variantClasses = {
    default: config.color,
    outline: `border ${config.color.split(' ')[1]} ${config.color.split(' ')[2]} bg-transparent`,
    solid: config.color
  }

  return (
    <span className={cn(
      'inline-flex items-center gap-1 rounded-full border font-medium',
      sizeClasses[size],
      variantClasses[variant],
      className
    )}>
      <span className={size === 'sm' ? 'text-xs' : 'text-sm'}>
        {config.icon}
      </span>
      {config.label}
    </span>
  )
}

export function PriorityBadge({ 
  priority, 
  size = 'md', 
  variant = 'default', 
  className, 
  showIcon = true 
}: PriorityBadgeProps) {
  const config = priorityConfig[priority]
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base'
  }

  const variantClasses = {
    default: config.color,
    outline: `border ${config.color.split(' ')[1]} ${config.color.split(' ')[2]} bg-transparent`,
    solid: config.color
  }

  return (
    <span className={cn(
      'inline-flex items-center gap-1 rounded-full border font-medium',
      sizeClasses[size],
      variantClasses[variant],
      className
    )}>
      {showIcon && (
        <span className={size === 'sm' ? 'text-xs' : 'text-sm'}>
          {config.icon}
        </span>
      )}
      {config.label}
    </span>
  )
}

// Component composto para mostrar status e prioridade juntos
interface StatusPriorityBadgeProps {
  status: StatusSolicitacao | StatusAprovacao | StatusPedido
  priority?: PrioridadeSolicitacao
  size?: 'sm' | 'md' | 'lg'
  layout?: 'horizontal' | 'vertical'
  className?: string
}

export function StatusPriorityBadge({ 
  status, 
  priority, 
  size = 'md', 
  layout = 'horizontal',
  className 
}: StatusPriorityBadgeProps) {
  const layoutClasses = {
    horizontal: 'flex items-center gap-2',
    vertical: 'flex flex-col gap-1'
  }

  return (
    <div className={cn(layoutClasses[layout], className)}>
      <StatusBadge status={status} size={size} />
      {priority && <PriorityBadge priority={priority} size={size} />}
    </div>
  )
}

// Hook para obter configuração de status
export function useStatusConfig(status: string) {
  return statusConfig[status as keyof typeof statusConfig] || null
}

// Hook para obter configuração de prioridade
export function usePriorityConfig(priority: PrioridadeSolicitacao) {
  return priorityConfig[priority]
}