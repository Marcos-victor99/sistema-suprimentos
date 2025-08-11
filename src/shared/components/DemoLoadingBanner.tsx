import React, { useEffect, useState } from 'react'
import { Play, CheckCircle, AlertTriangle } from 'lucide-react'

interface DemoLoadingBannerProps {
  /** Mensagem personalizada */
  message?: string
  /** Timeout em ms para ativar bypass */
  bypassTimeout?: number
  /** Callback quando bypass é ativado */
  onBypass?: () => void
  /** Se deve mostrar indicador de modo demo */
  showDemoIndicator?: boolean
}

export const DemoLoadingBanner: React.FC<DemoLoadingBannerProps> = ({
  message = "Iniciando modo demonstração...",
  bypassTimeout = 2000,
  onBypass,
  showDemoIndicator = true
}) => {
  const [progress, setProgress] = useState(0)
  const [stage, setStage] = useState<'loading' | 'ready' | 'bypassed'>('loading')
  
  useEffect(() => {
    const startTime = Date.now()
    
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progressPercent = Math.min((elapsed / bypassTimeout) * 100, 100)
      
      setProgress(progressPercent)
      
      if (elapsed >= bypassTimeout * 0.8) {
        setStage('ready')
      }
      
      if (elapsed >= bypassTimeout) {
        setStage('bypassed')
        onBypass?.()
        clearInterval(progressInterval)
      }
    }, 50)
    
    return () => clearInterval(progressInterval)
  }, [bypassTimeout, onBypass])
  
  const getIcon = () => {
    switch (stage) {
      case 'loading':
        return <Play className="w-5 h-5 text-orange-600 animate-pulse" />
      case 'ready':
        return <AlertTriangle className="w-5 h-5 text-orange-600" />
      case 'bypassed':
        return <CheckCircle className="w-5 h-5 text-green-600" />
    }
  }
  
  const getMessage = () => {
    switch (stage) {
      case 'loading':
        return message
      case 'ready':
        return "Preparando área de compras..."
      case 'bypassed':
        return "Sistema pronto em modo demonstração"
    }
  }
  
  return (
    <div className="bg-gradient-to-r from-orange-100 to-orange-50 border border-orange-200 p-4 shadow-sm">
      <div className="flex items-center space-x-3">
        {getIcon()}
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <span className="text-orange-800 font-medium">
              {showDemoIndicator && "🎭 MODO DEMO - "}
              {getMessage()}
            </span>
            <span className="text-xs text-orange-600">
              {Math.round(progress)}%
            </span>
          </div>
          
          {stage === 'loading' && (
            <div className="mt-2 w-full bg-orange-200 rounded-full h-1.5">
              <div 
                className="bg-orange-600 h-1.5 rounded-full transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
          
          {stage !== 'loading' && (
            <p className="text-xs text-orange-600 mt-1">
              {stage === 'ready' ? 
                "Carregando dados de demonstração..." : 
                "Dados simulados para teste. Para usar dados reais, configure o backend."
              }
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default DemoLoadingBanner