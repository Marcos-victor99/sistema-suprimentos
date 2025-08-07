import React, { useState, useEffect, useCallback } from 'react'
import { Loader2, RotateCcw, AlertCircle } from 'lucide-react'

interface LoadingWithTimeoutProps {
  /** Mensagem a ser exibida durante o loading */
  message?: string
  
  /** Timeout em milissegundos (padrão: 10 segundos) */
  timeout?: number
  
  /** Callback chamado quando ocorre timeout */
  onTimeout?: () => void
  
  /** Callback para retry manual */
  onRetry?: () => void
  
  /** Se deve mostrar barra de progresso */
  showProgress?: boolean
  
  /** Se deve mostrar botão de retry após timeout */
  showRetryButton?: boolean
  
  /** Classe CSS adicional */
  className?: string
  
  /** Se está ativo (para controlar externamente) */
  isActive?: boolean
}

export const LoadingWithTimeout: React.FC<LoadingWithTimeoutProps> = ({
  message = 'Carregando...',
  timeout = 10000, // 10 segundos
  onTimeout,
  onRetry,
  showProgress = true,
  showRetryButton = true,
  className = '',
  isActive = true
}) => {
  const [isTimedOut, setIsTimedOut] = useState(false)
  const [progress, setProgress] = useState(0)
  const [timeElapsed, setTimeElapsed] = useState(0)

  // Reset quando isActive muda
  useEffect(() => {
    if (isActive) {
      setIsTimedOut(false)
      setProgress(0)
      setTimeElapsed(0)
    }
  }, [isActive])

  // Gerenciar timeout e progresso
  useEffect(() => {
    if (!isActive) return

    const startTime = Date.now()
    
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progressPercent = Math.min((elapsed / timeout) * 100, 100)
      
      setProgress(progressPercent)
      setTimeElapsed(elapsed)
      
      if (elapsed >= timeout) {
        setIsTimedOut(true)
        onTimeout?.()
        clearInterval(progressInterval)
      }
    }, 100)

    return () => {
      clearInterval(progressInterval)
    }
  }, [isActive, timeout, onTimeout])

  const handleRetry = useCallback(() => {
    setIsTimedOut(false)
    setProgress(0)
    setTimeElapsed(0)
    onRetry?.()
  }, [onRetry])

  const formatTime = (ms: number): string => {
    const seconds = Math.floor(ms / 1000)
    return `${seconds}s`
  }

  if (!isActive) {
    return null
  }

  return (
    <div className={`flex flex-col items-center justify-center p-8 space-y-4 ${className}`}>
      {/* Status Icon */}
      <div className="relative">
        {isTimedOut ? (
          <AlertCircle className="w-12 h-12 text-orange-500" />
        ) : (
          <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
        )}
      </div>

      {/* Message */}
      <div className="text-center space-y-2">
        <p className="text-lg font-medium text-gray-700">
          {isTimedOut ? 'Tempo limite excedido' : message}
        </p>
        
        {isTimedOut ? (
          <p className="text-sm text-gray-500">
            A operação demorou mais que o esperado ({formatTime(timeout)})
          </p>
        ) : (
          <p className="text-sm text-gray-500">
            Aguarde enquanto processamos sua solicitação... ({formatTime(timeElapsed)})
          </p>
        )}
      </div>

      {/* Progress Bar */}
      {showProgress && !isTimedOut && (
        <div className="w-full max-w-xs">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Progresso</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Retry Button */}
      {isTimedOut && showRetryButton && (
        <button
          onClick={handleRetry}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Tentar Novamente</span>
        </button>
      )}

      {/* Additional Actions */}
      {isTimedOut && (
        <div className="text-center space-y-2 text-sm text-gray-500">
          <p>Possíveis soluções:</p>
          <ul className="text-xs space-y-1">
            <li>• Verifique sua conexão com a internet</li>
            <li>• Recarregue a página se o problema persistir</li>
            <li>• Entre em contato com o suporte se necessário</li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default LoadingWithTimeout