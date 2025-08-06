export function RegistryPage() {
  const registryModules = [
    {
      title: 'Usuários',
      description: 'Gerencie usuários e permissões do sistema',
      icon: '👥',
      count: '24 usuários',
      color: 'bg-blue-500'
    },
    {
      title: 'Fornecedores',
      description: 'Cadastre e gerencie fornecedores',
      icon: '🏢',
      count: '67 fornecedores',
      color: 'bg-green-500'
    },
    {
      title: 'Centros de Custo',
      description: 'Configure centros de custo organizacionais',
      icon: '💰',
      count: '12 centros',
      color: 'bg-purple-500'
    },
    {
      title: 'Produtos/Serviços',
      description: 'Catálogo de produtos e serviços',
      icon: '📦',
      count: '156 itens',
      color: 'bg-orange-500'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Cadastros</h1>
        <p className="text-gray-600 mt-1">
          Gerencie cadastros gerais do sistema
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {registryModules.map((module, index) => (
          <div key={index} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer">
            <div className="p-6">
              <div className="flex items-center">
                <div className={`flex-shrink-0 ${module.color} rounded-lg p-3 text-white text-2xl`}>
                  {module.icon}
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-medium text-gray-900">{module.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{module.description}</p>
                  <p className="text-xs text-gray-400 mt-2">{module.count}</p>
                </div>
                <div className="ml-4">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Ações rápidas */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Ações Rápidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 text-center bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
            <div className="text-2xl mb-2">👤</div>
            <span className="text-sm font-medium text-blue-900">Novo Usuário</span>
          </button>
          
          <button className="flex flex-col items-center p-4 text-center bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
            <div className="text-2xl mb-2">🏢</div>
            <span className="text-sm font-medium text-green-900">Novo Fornecedor</span>
          </button>
          
          <button className="flex flex-col items-center p-4 text-center bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
            <div className="text-2xl mb-2">💰</div>
            <span className="text-sm font-medium text-purple-900">Centro de Custo</span>
          </button>
          
          <button className="flex flex-col items-center p-4 text-center bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
            <div className="text-2xl mb-2">📦</div>
            <span className="text-sm font-medium text-orange-900">Novo Produto</span>
          </button>
        </div>
      </div>

      {/* Estatísticas dos cadastros */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Resumo dos Cadastros</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">24</div>
            <div className="text-sm text-gray-600">Usuários Ativos</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">67</div>
            <div className="text-sm text-gray-600">Fornecedores Cadastrados</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">12</div>
            <div className="text-sm text-gray-600">Centros de Custo</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-600">156</div>
            <div className="text-sm text-gray-600">Produtos/Serviços</div>
          </div>
        </div>
      </div>
    </div>
  )
}