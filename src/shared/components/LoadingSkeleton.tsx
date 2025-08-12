/**
 * LoadingSkeleton - Componentes de skeleton para estados de loading
 * Melhora a percepção de performance com loading states visuais
 */

import React from 'react'
import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
  animate?: boolean
}

// Skeleton base
export const Skeleton: React.FC<SkeletonProps> = ({ 
  className, 
  animate = true 
}) => {
  return (
    <div
      className={cn(
        'bg-slate-200 rounded-md',
        animate && 'animate-pulse',
        className
      )}
    />
  )
}

// Skeleton para texto
interface TextSkeletonProps extends SkeletonProps {
  lines?: number
  lineHeight?: 'sm' | 'md' | 'lg'
}

export const TextSkeleton: React.FC<TextSkeletonProps> = ({
  lines = 1,
  lineHeight = 'md',
  className,
  animate = true
}) => {
  const heights = {
    sm: 'h-3',
    md: 'h-4',
    lg: 'h-5'
  }

  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          className={cn(
            'w-full',
            heights[lineHeight],
            // Última linha um pouco menor para realismo
            index === lines - 1 && lines > 1 && 'w-3/4'
          )}
          animate={animate}
        />
      ))}
    </div>
  )
}

// Skeleton para formulário de login
export const LoginFormSkeleton: React.FC<{ className?: string }> = ({ 
  className 
}) => {
  return (
    <div className={cn('space-y-6 p-8', className)}>
      {/* Header */}
      <div className="text-center space-y-3">
        <Skeleton className="h-8 w-3/4 mx-auto" />
        <Skeleton className="h-4 w-1/2 mx-auto" />
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        {/* Email Field */}
        <div>
          <Skeleton className="h-4 w-16 mb-2" />
          <Skeleton className="h-10 w-full rounded-md" />
        </div>

        {/* Password Field */}
        <div>
          <Skeleton className="h-4 w-16 mb-2" />
          <Skeleton className="h-10 w-full rounded-md" />
        </div>

        {/* Remember Me */}
        <div className="flex items-center space-x-2">
          <Skeleton className="h-4 w-4 rounded" />
          <Skeleton className="h-4 w-24" />
        </div>

        {/* Submit Button */}
        <Skeleton className="h-11 w-full rounded-md" />
      </div>

      {/* Footer Links */}
      <div className="text-center space-y-2">
        <Skeleton className="h-4 w-32 mx-auto" />
        <Skeleton className="h-4 w-40 mx-auto" />
      </div>
    </div>
  )
}

// Skeleton para card de usuário
export const UserCardSkeleton: React.FC<{ className?: string }> = ({ 
  className 
}) => {
  return (
    <div className={cn('flex items-center space-x-4 p-4', className)}>
      {/* Avatar */}
      <Skeleton className="h-12 w-12 rounded-full" />
      
      {/* Content */}
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-24" />
      </div>
      
      {/* Action */}
      <Skeleton className="h-8 w-20 rounded-md" />
    </div>
  )
}

// Skeleton para lista de itens
interface ListSkeletonProps extends SkeletonProps {
  items?: number
  showHeader?: boolean
}

export const ListSkeleton: React.FC<ListSkeletonProps> = ({
  items = 5,
  showHeader = false,
  className,
  animate = true
}) => {
  return (
    <div className={cn('space-y-4', className)}>
      {/* Header opcional */}
      {showHeader && (
        <div className="flex justify-between items-center">
          <Skeleton className="h-6 w-32" animate={animate} />
          <Skeleton className="h-8 w-24 rounded-md" animate={animate} />
        </div>
      )}

      {/* Lista de itens */}
      <div className="space-y-3">
        {Array.from({ length: items }).map((_, index) => (
          <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <Skeleton className="h-10 w-10 rounded-full" animate={animate} />
              <div className="space-y-1">
                <Skeleton className="h-4 w-40" animate={animate} />
                <Skeleton className="h-3 w-24" animate={animate} />
              </div>
            </div>
            <div className="flex space-x-2">
              <Skeleton className="h-8 w-16 rounded-md" animate={animate} />
              <Skeleton className="h-8 w-16 rounded-md" animate={animate} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Skeleton para dashboard cards
export const DashboardCardSkeleton: React.FC<{ className?: string }> = ({ 
  className 
}) => {
  return (
    <div className={cn('p-6 bg-white rounded-lg shadow-sm border border-gray-200', className)}>
      <div className="flex items-center justify-between mb-4">
        <div className="space-y-1">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-6 w-16" />
        </div>
        <Skeleton className="h-10 w-10 rounded-md" />
      </div>
      
      <div className="space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
  )
}

// Skeleton para tabela
interface TableSkeletonProps {
  rows?: number
  columns?: number
  showHeader?: boolean
  className?: string
}

export const TableSkeleton: React.FC<TableSkeletonProps> = ({
  rows = 5,
  columns = 4,
  showHeader = true,
  className
}) => {
  return (
    <div className={cn('overflow-hidden border border-gray-200 rounded-lg', className)}>
      {/* Header da tabela */}
      {showHeader && (
        <div className="bg-gray-50 border-b border-gray-200 p-4">
          <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
            {Array.from({ length: columns }).map((_, index) => (
              <Skeleton key={index} className="h-4 w-20" />
            ))}
          </div>
        </div>
      )}

      {/* Linhas da tabela */}
      <div className="divide-y divide-gray-200">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={rowIndex} className="p-4">
            <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
              {Array.from({ length: columns }).map((_, colIndex) => (
                <Skeleton key={colIndex} className="h-4 w-full" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Skeleton para loading com mensagem
interface LoadingSkeletonProps {
  message?: string
  children?: React.ReactNode
  className?: string
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  message = 'Carregando...',
  children,
  className
}) => {
  return (
    <div className={cn('flex flex-col items-center justify-center p-8 space-y-4', className)}>
      {children || (
        <>
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          </div>
          {message && (
            <p className="text-sm text-gray-600 animate-pulse">
              {message}
            </p>
          )}
        </>
      )}
    </div>
  )
}

// Skeleton para página inteira
export const PageSkeleton: React.FC<{ className?: string }> = ({ 
  className 
}) => {
  return (
    <div className={cn('min-h-screen bg-gray-50', className)}>
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-10 w-32 rounded-md" />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6">
          <Skeleton className="h-8 w-64 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>

        {/* Grid de cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {Array.from({ length: 6 }).map((_, index) => (
            <DashboardCardSkeleton key={index} />
          ))}
        </div>

        {/* Tabela */}
        <TableSkeleton rows={8} columns={5} />
      </div>
    </div>
  )
}

export default {
  Skeleton,
  TextSkeleton,
  LoginFormSkeleton,
  UserCardSkeleton,
  ListSkeleton,
  DashboardCardSkeleton,
  TableSkeleton,
  LoadingSkeleton,
  PageSkeleton
}