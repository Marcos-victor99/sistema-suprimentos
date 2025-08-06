/**
 * ErrorBoundary - Componente para capturar erros React
 * Implementação padrão de Error Boundary com fallback customizável
 */

import React, { Component, ReactNode, ErrorInfo } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
  fallback?: (props: { error: Error; resetErrorBoundary: () => void }) => ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

/**
 * Error Boundary padrão para capturar erros na árvore de componentes
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary capturou um erro:', error, errorInfo)
    
    // Enviar erro para serviço de monitoramento (implementar posteriormente)
    // errorService.logError(error, errorInfo)
  }

  resetErrorBoundary = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError && this.state.error) {
      // Usar fallback customizado se fornecido
      if (this.props.fallback) {
        return this.props.fallback({
          error: this.state.error,
          resetErrorBoundary: this.resetErrorBoundary
        })
      }

      // Fallback padrão
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
          <div className="text-center max-w-md">
            <div className="text-8xl mb-6">😵</div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Algo deu errado</h1>
            <p className="text-gray-600 mb-6">
              Ocorreu um erro inesperado. Nossa equipe foi notificada e está trabalhando para resolver.
            </p>
            
            {/* Mostrar detalhes do erro apenas em desenvolvimento */}
            {import.meta.env.DEV && this.state.error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-left">
                <h3 className="font-bold text-red-800 mb-2">Detalhes do Erro (DEV):</h3>
                <p className="text-sm font-mono text-red-700 break-all">
                  {this.state.error.message}
                </p>
                <p className="text-xs text-red-600 mt-2">
                  {this.state.error.stack}
                </p>
              </div>
            )}
            
            <div className="space-y-4">
              <button
                onClick={this.resetErrorBoundary}
                className="block w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Tentar Novamente
              </button>
              <button
                onClick={() => window.location.reload()}
                className="block w-full px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Recarregar Página
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}