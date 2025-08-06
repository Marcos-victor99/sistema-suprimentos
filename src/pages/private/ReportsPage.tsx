export function ReportsPage() {
  const reportTypes = [
    {
      title: 'Relatório de Solicitações',
      description: 'Análise completa das solicitações por período',
      icon: '📊',
      period: 'Mensal',
      format: 'PDF/Excel'
    },
    {
      title: 'Relatório Financeiro',
      description: 'Resumo de gastos por centro de custo',
      icon: '💰',
      period: 'Trimestral',
      format: 'PDF/Excel'
    },
    {
      title: 'Performance de Fornecedores',
      description: 'Avaliação de desempenho dos fornecedores',
      icon: '⭐',
      period: 'Semestral',
      format: 'PDF'
    },
    {
      title: 'Tempo de Aprovação',
      description: 'Análise do tempo médio de aprovação',
      icon: '⏱️',
      period: 'Mensal',
      format: 'Excel'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Relatórios</h1>
        <p className="text-gray-600 mt-1">
          Análises e relatórios do sistema de compras
        </p>
      </div>

      {/* Filtros de período */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Filtros de Período</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Data Inicial</label>
            <input type="date" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Data Final</label>
            <input type="date" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Centro de Custo</label>
            <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
              <option>Todos</option>
              <option>Administração</option>
              <option>Tecnologia</option>
              <option>Recursos Humanos</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tipos de relatórios */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportTypes.map((report, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="text-3xl mr-3">{report.icon}</div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{report.title}</h3>
                  <p className="text-sm text-gray-500">{report.description}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Periodicidade:</span>
                <span className="text-gray-900">{report.period}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Formato:</span>
                <span className="text-gray-900">{report.format}</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700">
                Gerar Relatório
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm hover:bg-gray-50">
                Agendar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Gráficos/Dashboards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gastos por mês */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Gastos por Mês</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <div className="text-4xl mb-2">📈</div>
              <p className="text-gray-600">Gráfico será implementado aqui</p>
              <p className="text-sm text-gray-500">Integração com biblioteca de gráficos</p>
            </div>
          </div>
        </div>

        {/* Status das solicitações */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Status das Solicitações</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
                <span className="text-sm">Pendentes</span>
              </div>
              <span className="text-sm font-medium">32%</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                <span className="text-sm">Em Análise</span>
              </div>
              <span className="text-sm font-medium">28%</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                <span className="text-sm">Aprovadas</span>
              </div>
              <span className="text-sm font-medium">35%</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-400 rounded-full mr-2"></div>
                <span className="text-sm">Rejeitadas</span>
              </div>
              <span className="text-sm font-medium">5%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Relatórios recentes */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Relatórios Gerados Recentemente</h3>
        <div className="space-y-3">
          {[
            { name: 'Relatório Mensal - Janeiro 2024', date: '2024-02-01', size: '2.3 MB' },
            { name: 'Performance Fornecedores - Q4 2023', date: '2024-01-15', size: '1.8 MB' },
            { name: 'Gastos por Centro de Custo - Dezembro', date: '2024-01-05', size: '945 KB' },
          ].map((report, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <div className="text-lg mr-3">📄</div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{report.name}</p>
                  <p className="text-xs text-gray-500">{report.date} • {report.size}</p>
                </div>
              </div>
              <button className="text-indigo-600 hover:text-indigo-500 text-sm">
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}