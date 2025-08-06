export function ApprovalsPage() {
  const pendingApprovals = [
    { 
      id: '001', 
      title: 'Equipamentos de TI', 
      requester: 'Maria Silva', 
      department: 'Tecnologia',
      date: '2024-01-15', 
      value: 'R$ 15.000,00',
      priority: 'Alta' 
    },
    { 
      id: '004', 
      title: 'Serviços de Consultoria', 
      requester: 'João Santos', 
      department: 'Recursos Humanos',
      date: '2024-01-14', 
      value: 'R$ 8.500,00',
      priority: 'Média' 
    },
    { 
      id: '005', 
      title: 'Material de Limpeza', 
      requester: 'Ana Costa', 
      department: 'Administração',
      date: '2024-01-13', 
      value: 'R$ 1.200,00',
      priority: 'Baixa' 
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Alta': return 'bg-red-100 text-red-800'
      case 'Média': return 'bg-yellow-100 text-yellow-800'
      case 'Baixa': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleApprove = (id: string) => {
    console.log('Aprovando solicitação:', id)
    alert(`Solicitação #${id} aprovada com sucesso!`)
  }

  const handleReject = (id: string) => {
    const reason = prompt('Motivo da rejeição:')
    if (reason) {
      console.log('Rejeitando solicitação:', id, 'Motivo:', reason)
      alert(`Solicitação #${id} rejeitada.`)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Aprovações</h1>
        <p className="text-gray-600 mt-1">
          Revise e aprove solicitações pendentes
        </p>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-wrap gap-4">
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>Todas as prioridades</option>
            <option>Alta</option>
            <option>Média</option>
            <option>Baixa</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>Todos os departamentos</option>
            <option>Tecnologia</option>
            <option>Recursos Humanos</option>
            <option>Administração</option>
          </select>
          <input 
            type="date" 
            className="border border-gray-300 rounded-md px-3 py-2 text-sm"
            placeholder="Data inicial"
          />
        </div>
      </div>

      {/* Lista de aprovações */}
      <div className="space-y-4">
        {pendingApprovals.map((approval) => (
          <div key={approval.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">
                    #{approval.id} - {approval.title}
                  </h3>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(approval.priority)}`}>
                    {approval.priority}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                  <div>
                    <span className="font-medium">Solicitante:</span>
                    <p>{approval.requester}</p>
                  </div>
                  <div>
                    <span className="font-medium">Departamento:</span>
                    <p>{approval.department}</p>
                  </div>
                  <div>
                    <span className="font-medium">Data:</span>
                    <p>{new Date(approval.date).toLocaleDateString('pt-BR')}</p>
                  </div>
                  <div>
                    <span className="font-medium">Valor:</span>
                    <p className="text-lg font-semibold text-gray-900">{approval.value}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
              <button
                onClick={() => console.log('Ver detalhes:', approval.id)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Ver Detalhes
              </button>
              <button
                onClick={() => handleReject(approval.id)}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700"
              >
                Rejeitar
              </button>
              <button
                onClick={() => handleApprove(approval.id)}
                className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md hover:bg-green-700"
              >
                Aprovar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Estatísticas */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Estatísticas de Aprovação
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">8</div>
            <div className="text-sm text-gray-600">Aguardando Aprovação</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">42</div>
            <div className="text-sm text-gray-600">Aprovadas este Mês</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600">5</div>
            <div className="text-sm text-gray-600">Rejeitadas este Mês</div>
          </div>
        </div>
      </div>
    </div>
  )
}