/**
 * Component para exibir timeline de workflow visual
 */

import React from 'react'
import { cn } from '@/shared/lib/utils'
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  AlertCircle, 
  User, 
  Calendar,
  MessageSquare,
  ChevronRight
} from 'lucide-react'
import type { TimelineEtapa } from '@/modules/approval/types'
import { StatusBadge } from './StatusBadge'

interface WorkflowTimelineProps {
  etapas: TimelineEtapa[]
  orientation?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md' | 'lg'
  showDetails?: boolean
  showComments?: boolean
  className?: string
}

interface TimelineStepProps {
  etapa: TimelineEtapa
  isFirst?: boolean
  isLast?: boolean
  orientation?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md' | 'lg'
  showDetails?: boolean
  showComments?: boolean
}

interface WorkflowProgressProps {
  currentStep: number
  totalSteps: number
  percentage?: number
  className?: string
}

// Configurações visuais para cada status
const stepStatusConfig = {
  pendente: {
    icon: Circle,
    color: 'text-gray-400 bg-gray-100',
    borderColor: 'border-gray-300'
  },
  atual: {
    icon: Clock,
    color: 'text-blue-600 bg-blue-100',
    borderColor: 'border-blue-300',
    animated: true
  },
  concluida: {
    icon: CheckCircle2,
    color: 'text-green-600 bg-green-100',
    borderColor: 'border-green-300'
  },
  pulada: {
    icon: ChevronRight,
    color: 'text-yellow-600 bg-yellow-100',
    borderColor: 'border-yellow-300'
  },
  erro: {
    icon: AlertCircle,
    color: 'text-red-600 bg-red-100',
    borderColor: 'border-red-300'
  }
}

// Component para uma etapa individual
function TimelineStep({
  etapa,
  isFirst = false,
  isLast = false,
  orientation = 'vertical',
  size = 'md',
  showDetails = true,
  showComments = true
}: TimelineStepProps) {
  const config = stepStatusConfig[etapa.status]
  const Icon = config.icon

  const sizeClasses = {
    sm: {
      icon: 'w-4 h-4',
      container: 'w-8 h-8',
      text: 'text-sm',
      spacing: 'gap-2'
    },
    md: {
      icon: 'w-5 h-5',
      container: 'w-10 h-10',
      text: 'text-base',
      spacing: 'gap-3'
    },
    lg: {
      icon: 'w-6 h-6',
      container: 'w-12 h-12',
      text: 'text-lg',
      spacing: 'gap-4'
    }
  }

  const isVertical = orientation === 'vertical'
  
  return (
    <div className={cn(
      'relative flex',
      isVertical ? 'flex-col' : 'flex-row items-center',
      sizeClasses[size].spacing
    )}>
      {/* Connector line */}
      {!isFirst && (
        <div className={cn(
          'absolute bg-gray-200',
          isVertical 
            ? 'top-0 left-1/2 w-0.5 h-4 -translate-x-1/2 -translate-y-full'
            : 'left-0 top-1/2 h-0.5 w-8 -translate-y-1/2 -translate-x-full'
        )} />
      )}

      {/* Icon container */}
      <div className={cn(
        'relative flex items-center justify-center rounded-full border-2 bg-white z-10',
        config.color,
        config.borderColor,
        sizeClasses[size].container,
        config.animated && 'animate-pulse'
      )}>
        <Icon className={sizeClasses[size].icon} />
      </div>

      {/* Content */}
      <div className={cn(
        'flex-1',
        isVertical ? 'mt-2' : 'ml-3'
      )}>
        {/* Step title */}
        <div className="flex items-center justify-between">
          <h4 className={cn(
            'font-medium text-gray-900',
            sizeClasses[size].text
          )}>
            {etapa.etapa_nome}
          </h4>
          {etapa.pode_editar && (
            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              Editar
            </button>
          )}
        </div>

        {/* Details */}
        {showDetails && (
          <div className="mt-1 space-y-1 text-sm text-gray-600">
            {etapa.aprovador_nome && (
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span>{etapa.aprovador_nome}</span>
              </div>
            )}
            
            {etapa.data_conclusao && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>
                  {new Date(etapa.data_conclusao).toLocaleDateString('pt-BR')} às{' '}
                  {new Date(etapa.data_conclusao).toLocaleTimeString('pt-BR', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </span>
              </div>
            )}

            {etapa.tempo_gasto_horas && (
              <div className="text-xs text-gray-500">
                Tempo gasto: {etapa.tempo_gasto_horas}h
              </div>
            )}
          </div>
        )}

        {/* Comments */}
        {showComments && etapa.comentarios && (
          <div className="mt-2 p-2 bg-gray-50 rounded-md border">
            <div className="flex items-start gap-1">
              <MessageSquare className="w-3 h-3 mt-0.5 text-gray-400 flex-shrink-0" />
              <p className="text-xs text-gray-700">{etapa.comentarios}</p>
            </div>
          </div>
        )}
      </div>

      {/* Connector line to next step */}
      {!isLast && (
        <div className={cn(
          'absolute bg-gray-200',
          isVertical 
            ? 'bottom-0 left-1/2 w-0.5 h-4 -translate-x-1/2 translate-y-full'
            : 'right-0 top-1/2 h-0.5 w-8 -translate-y-1/2 translate-x-full'
        )} />
      )}
    </div>
  )
}

// Barra de progresso do workflow
function WorkflowProgress({ 
  currentStep, 
  totalSteps, 
  percentage, 
  className 
}: WorkflowProgressProps) {
  const calculatedPercentage = percentage || ((currentStep - 1) / (totalSteps - 1)) * 100
  
  return (
    <div className={cn('w-full', className)}>
      <div className="flex justify-between text-sm text-gray-600 mb-2">
        <span>Etapa {currentStep} de {totalSteps}</span>
        <span>{Math.round(calculatedPercentage)}% concluído</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${Math.max(0, Math.min(100, calculatedPercentage))}%` }}
        />
      </div>
    </div>
  )
}

// Component principal
export function WorkflowTimeline({
  etapas,
  orientation = 'vertical',
  size = 'md',
  showDetails = true,
  showComments = true,
  className
}: WorkflowTimelineProps) {
  if (!etapas || etapas.length === 0) {
    return (
      <div className={cn('text-center py-8 text-gray-500', className)}>
        Nenhuma etapa encontrada no workflow
      </div>
    )
  }

  const currentStepIndex = etapas.findIndex(e => e.status === 'atual') + 1
  const totalSteps = etapas.length

  return (
    <div className={cn('w-full', className)}>
      {/* Progress bar */}
      {orientation === 'vertical' && (
        <WorkflowProgress 
          currentStep={currentStepIndex || 1}
          totalSteps={totalSteps}
          className="mb-6"
        />
      )}

      {/* Timeline */}
      <div className={cn(
        'relative',
        orientation === 'horizontal' 
          ? 'flex items-start space-x-8 overflow-x-auto pb-4'
          : 'space-y-6'
      )}>
        {etapas.map((etapa, index) => (
          <TimelineStep
            key={`${etapa.etapa_numero}-${index}`}
            etapa={etapa}
            isFirst={index === 0}
            isLast={index === etapas.length - 1}
            orientation={orientation}
            size={size}
            showDetails={showDetails}
            showComments={showComments}
          />
        ))}
      </div>

      {/* Progress bar for horizontal layout */}
      {orientation === 'horizontal' && (
        <WorkflowProgress 
          currentStep={currentStepIndex || 1}
          totalSteps={totalSteps}
          className="mt-6"
        />
      )}
    </div>
  )
}

// Component compacto para mostrar apenas o progresso
interface CompactWorkflowProps {
  currentStep: number
  totalSteps: number
  currentStepName: string
  className?: string
}

export function CompactWorkflow({ 
  currentStep, 
  totalSteps, 
  currentStepName, 
  className 
}: CompactWorkflowProps) {
  const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100

  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-900">
          {currentStepName}
        </span>
        <span className="text-xs text-gray-500">
          {currentStep}/{totalSteps}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-1.5">
        <div 
          className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
          style={{ width: `${Math.max(0, Math.min(100, percentage))}%` }}
        />
      </div>
    </div>
  )
}

// Hook para calcular informações do workflow
export function useWorkflowInfo(etapas: TimelineEtapa[]) {
  const currentStep = etapas.find(e => e.status === 'atual')
  const completedSteps = etapas.filter(e => e.status === 'concluida').length
  const totalSteps = etapas.length
  const percentage = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0
  
  const estimatedTimeRemaining = etapas
    .filter(e => ['pendente', 'atual'].includes(e.status))
    .reduce((acc, step) => {
      // Assuming average time per step if not specified
      return acc + (step.tempo_gasto_horas || 24)
    }, 0)

  return {
    currentStep,
    completedSteps,
    totalSteps,
    percentage,
    estimatedTimeRemaining,
    isCompleted: percentage === 100,
    hasErrors: etapas.some(e => e.status === 'erro')
  }
}