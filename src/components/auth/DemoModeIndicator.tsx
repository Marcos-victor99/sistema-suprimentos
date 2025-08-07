import React, { useState } from 'react'
import { User, ShieldCheck, ShoppingCart, FileText, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react'

interface DemoModeIndicatorProps {
  /** Se deve mostrar o indicador (baseado em VITE_DEMO_MODE) */
  isVisible?: boolean
  
  /** Callback para login rápido */
  onQuickLogin?: (email: string, password: string, role: string) => void
  
  /** Se está em processo de login */
  isLoggingIn?: boolean
  
  /** Posição do componente */
  position?: 'top' | 'bottom' | 'inline'
  
  /** Classe CSS adicional */
  className?: string
}

// Credenciais demo (sincronizadas com UnifiedAuthService)
const DEMO_CREDENTIALS = [
  {
    role: 'admin',
    email: 'admin@empresa.com', 
    password: 'admin123',
    name: 'Administrador Sistema',
    description: 'Acesso completo ao sistema',
    icon: ShieldCheck,
    color: 'bg-purple-500 text-white',
    hoverColor: 'hover:bg-purple-600'
  },
  {
    role: 'comprador',
    email: 'comprador@empresa.com',
    password: 'comprador123', 
    name: 'Carlos Comprador',
    description: 'Gestão de pedidos e fornecedores',
    icon: ShoppingCart,
    color: 'bg-blue-500 text-white',
    hoverColor: 'hover:bg-blue-600'
  },
  {
    role: 'aprovador',
    email: 'aprovador@empresa.com',
    password: 'aprovador123',
    name: 'Ana Aprovadora',
    description: 'Aprovar/rejeitar solicitações',
    icon: User,
    color: 'bg-green-500 text-white', 
    hoverColor: 'hover:bg-green-600'
  },
  {
    role: 'solicitante',
    email: 'solicitante@empresa.com',
    password: 'solicitante123',
    name: 'João Solicitante', 
    description: 'Criar e acompanhar solicitações',
    icon: FileText,
    color: 'bg-orange-500 text-white',
    hoverColor: 'hover:bg-orange-600'
  }
]

export const DemoModeIndicator: React.FC<DemoModeIndicatorProps> = ({
  isVisible = true,
  onQuickLogin,
  isLoggingIn = false,
  position = 'inline',
  className = ''
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [showPasswords, setShowPasswords] = useState(false)

  if (!isVisible) {
    return null
  }

  const handleQuickLogin = (credential: typeof DEMO_CREDENTIALS[0]) => {
    if (isLoggingIn) return
    
    console.log(`[DemoModeIndicator] Login rápido iniciado para: ${credential.role}`)
    onQuickLogin?.(credential.email, credential.password, credential.role)
  }

  const positionClasses = {
    top: 'fixed top-0 left-0 right-0 z-50',
    bottom: 'fixed bottom-0 left-0 right-0 z-50',
    inline: 'relative'
  }

  return (
    <div className={`${positionClasses[position]} ${className}`}>
      {/* Banner Principal */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Info do Modo Demo */}
            <div className="flex items-center space-x-3">
              <div className="bg-white bg-opacity-20 rounded-full p-2">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Modo Demonstração Ativo</h3>
                <p className="text-sm opacity-90">
                  {isExpanded ? 'Clique em qualquer usuário para login automático' : 'Use as credenciais de teste para explorar o sistema'}
                </p>
              </div>
            </div>

            {/* Controles */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowPasswords(!showPasswords)}
                className="flex items-center space-x-1 px-3 py-1 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-colors"
                title={showPasswords ? 'Ocultar senhas' : 'Mostrar senhas'}
              >
                {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span className="text-sm">{showPasswords ? 'Ocultar' : 'Mostrar'}</span>
              </button>
              
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-medium"
              >
                {isExpanded ? 'Minimizar' : 'Ver Credenciais'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Painel Expandido com Credenciais */}
      {isExpanded && (
        <div className="bg-white border-t border-gray-200 shadow-lg">
          <div className="container mx-auto px-4 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {DEMO_CREDENTIALS.map((credential) => {
                const IconComponent = credential.icon
                
                return (
                  <div
                    key={credential.role}
                    className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all"
                  >
                    {/* Header do Card */}
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`p-2 rounded-lg ${credential.color}`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{credential.name}</h4>
                        <p className="text-xs text-gray-500 capitalize">{credential.role}</p>
                      </div>
                    </div>

                    {/* Descrição */}
                    <p className="text-sm text-gray-600 mb-4">{credential.description}</p>

                    {/* Credenciais */}
                    <div className="space-y-2 mb-4">
                      <div>
                        <label className="text-xs font-medium text-gray-500">Email:</label>
                        <p className="text-sm font-mono bg-white px-2 py-1 rounded border">
                          {credential.email}
                        </p>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500">Senha:</label>
                        <p className="text-sm font-mono bg-white px-2 py-1 rounded border">
                          {showPasswords ? credential.password : '••••••••'}
                        </p>
                      </div>
                    </div>

                    {/* Botão Login Rápido */}
                    <button
                      onClick={() => handleQuickLogin(credential)}
                      disabled={isLoggingIn}
                      className={`w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg transition-all ${credential.color} ${credential.hoverColor} disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      <LogIn className="w-4 h-4" />
                      <span className="font-medium">
                        {isLoggingIn ? 'Entrando...' : 'Login Rápido'}
                      </span>
                    </button>
                  </div>
                )
              })}
            </div>

            {/* Informações Adicionais */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-blue-800">
                  <p className="font-semibold mb-1">💡 Dicas para Teste:</p>
                  <ul className="space-y-1 text-blue-700">
                    <li>• Use <strong>Administrador</strong> para acessar todas as funcionalidades</li>
                    <li>• Use <strong>Comprador</strong> para gerenciar pedidos e fornecedores</li>
                    <li>• Use <strong>Aprovador</strong> para simular fluxos de aprovação</li>
                    <li>• Use <strong>Solicitante</strong> para criar solicitações de compra</li>
                    <li>• Os dados são simulados e resetam a cada reinício</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DemoModeIndicator