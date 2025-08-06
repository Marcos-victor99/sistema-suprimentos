export function OrdersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pedidos de Compra</h1>
        <p className="text-gray-600 mt-1">
          Gerencie pedidos e ordens de compra
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-8 text-center">
        <div className="text-6xl mb-4">📦</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Módulo de Pedidos
        </h3>
        <p className="text-gray-600 mb-6">
          Esta página está em desenvolvimento. Em breve você poderá gerenciar todos os seus pedidos de compra aqui.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Funcionalidades Planejadas:</h4>
            <ul className="text-sm text-blue-700 text-left space-y-1">
              <li>• Conversão de solicitações em pedidos</li>
              <li>• Gestão de fornecedores</li>
              <li>• Geração de ordens de compra</li>
              <li>• Acompanhamento de entregas</li>
            </ul>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Status Atual:</h4>
            <ul className="text-sm text-green-700 text-left space-y-1">
              <li>• ✅ Estrutura base criada</li>
              <li>• ⏳ Interface em desenvolvimento</li>
              <li>• ⏳ Integração com fornecedores</li>
              <li>• ⏳ Sistema de notificações</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}