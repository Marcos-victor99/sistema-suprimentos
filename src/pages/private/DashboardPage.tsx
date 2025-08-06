export function DashboardPage() {
  const stats = [
    { name: 'Solicitações Pendentes', value: '12', icon: '📝', color: 'bg-yellow-500' },
    { name: 'Aprovações Aguardando', value: '8', icon: '⏳', color: 'bg-orange-500' },
    { name: 'Pedidos em Andamento', value: '15', icon: '🚀', color: 'bg-blue-500' },
    { name: 'Concluídos este Mês', value: '47', icon: '✅', color: 'bg-green-500' },
  ]

  const recentActivities = [
    { action: 'Nova solicitação', description: 'Equipamento de TI - Maria Silva', time: '2 min atrás' },
    { action: 'Aprovação concluída', description: 'Material de escritório - João Santos', time: '15 min atrás' },
    { action: 'Pedido entregue', description: 'Mobiliário - Depto. RH', time: '1 hora atrás' },
    { action: 'Nova cotação', description: 'Serviços de limpeza - Admin', time: '2 horas atrás' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Visão geral do sistema de compras
        </p>
      </div>

      {/* Métricas principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className={`flex-shrink-0 ${stat.color} rounded-lg p-3 text-white text-xl`}>
                {stat.icon}
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de fluxo */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Fluxo de Solicitações
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-400 rounded-full mr-3"></div>
                <span className="text-sm font-medium">Pendentes</span>
              </div>
              <span className="text-sm text-gray-600">12 solicitações</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-400 rounded-full mr-3"></div>
                <span className="text-sm font-medium">Em Análise</span>
              </div>
              <span className="text-sm text-gray-600">8 solicitações</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-3"></div>
                <span className="text-sm font-medium">Aprovadas</span>
              </div>
              <span className="text-sm text-gray-600">15 solicitações</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-400 rounded-full mr-3"></div>
                <span className="text-sm font-medium">Rejeitadas</span>
              </div>
              <span className="text-sm text-gray-600">3 solicitações</span>
            </div>
          </div>
        </div>

        {/* Atividades recentes */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Atividades Recentes
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-indigo-500 rounded-full mt-2"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {activity.action}
                  </p>
                  <p className="text-sm text-gray-500">
                    {activity.description}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ações rápidas */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Ações Rápidas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center p-4 text-left bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors">
            <div className="text-2xl mr-4">📝</div>
            <div>
              <p className="font-medium text-indigo-900">Nova Solicitação</p>
              <p className="text-sm text-indigo-700">Criar uma nova solicitação de compra</p>
            </div>
          </button>
          
          <button className="flex items-center p-4 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
            <div className="text-2xl mr-4">✅</div>
            <div>
              <p className="font-medium text-green-900">Aprovar Pendentes</p>
              <p className="text-sm text-green-700">Revisar solicitações aguardando aprovação</p>
            </div>
          </button>
          
          <button className="flex items-center p-4 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
            <div className="text-2xl mr-4">📈</div>
            <div>
              <p className="font-medium text-blue-900">Ver Relatórios</p>
              <p className="text-sm text-blue-700">Analisar métricas e performance</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}