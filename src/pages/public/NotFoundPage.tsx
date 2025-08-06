import { Link } from 'react-router-dom'
import { Button } from '@/shared/components/atoms/Button'

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        {/* Ícone 404 */}
        <div className="mb-8">
          <div className="text-6xl font-bold text-indigo-600 mb-2">404</div>
          <div className="text-2xl font-semibold text-gray-900 mb-4">
            Página não encontrada
          </div>
        </div>

        {/* Ilustração */}
        <div className="mb-8">
          <div className="text-8xl mb-4">🔍</div>
          <p className="text-gray-600 text-lg mb-6">
            Oops! A página que você está procurando não existe ou foi movida.
          </p>
        </div>

        {/* Ações */}
        <div className="space-y-4">
          <Link to="/">
            <Button size="lg" className="w-full">
              Voltar à página inicial
            </Button>
          </Link>
          
          <Link to="/admin/dashboard">
            <Button variant="outline" size="lg" className="w-full">
              Ir para o painel administrativo
            </Button>
          </Link>
        </div>

        {/* Links úteis */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-4">
            Ou experimente uma dessas opções:
          </p>
          <div className="space-y-2 text-sm">
            <Link 
              to="/solicitar" 
              className="block text-indigo-600 hover:text-indigo-500"
            >
              → Fazer uma nova solicitação
            </Link>
            <Link 
              to="/admin/solicitacoes" 
              className="block text-indigo-600 hover:text-indigo-500"
            >
              → Ver minhas solicitações
            </Link>
            <Link 
              to="/admin/relatorios" 
              className="block text-indigo-600 hover:text-indigo-500"
            >
              → Acessar relatórios
            </Link>
          </div>
        </div>

        {/* Informação de contato */}
        <div className="mt-8 text-sm text-gray-500">
          <p>
            Precisa de ajuda?{' '}
            <a 
              href="mailto:suporte@empresa.com" 
              className="text-indigo-600 hover:text-indigo-500"
            >
              Entre em contato conosco
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}