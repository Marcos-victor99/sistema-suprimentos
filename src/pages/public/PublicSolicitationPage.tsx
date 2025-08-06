import { useState } from 'react'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'

export function PublicSolicitationPage() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    departamento: '',
    descricao: '',
    justificativa: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Solicitação enviada:', formData)
    alert('Solicitação enviada com sucesso! Você receberá um e-mail com o número do protocolo.')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Solicitação de Compra
          </h1>
          <p className="text-lg text-gray-600">
            Solicite a compra de produtos e serviços de forma simples e rápida
          </p>
        </div>

        {/* Formulário */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                  Nome Completo *
                </label>
                <Input
                  id="nome"
                  name="nome"
                  type="text"
                  required
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Digite seu nome completo"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  E-mail *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="departamento" className="block text-sm font-medium text-gray-700 mb-2">
                Departamento *
              </label>
              <Input
                id="departamento"
                name="departamento"
                type="text"
                required
                value={formData.departamento}
                onChange={handleChange}
                placeholder="Nome do departamento"
              />
            </div>

            <div>
              <label htmlFor="descricao" className="block text-sm font-medium text-gray-700 mb-2">
                Descrição do Item/Serviço *
              </label>
              <textarea
                id="descricao"
                name="descricao"
                rows={4}
                required
                value={formData.descricao}
                onChange={handleChange}
                placeholder="Descreva detalhadamente o que precisa ser comprado..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="justificativa" className="block text-sm font-medium text-gray-700 mb-2">
                Justificativa *
              </label>
              <textarea
                id="justificativa"
                name="justificativa"
                rows={3}
                required
                value={formData.justificativa}
                onChange={handleChange}
                placeholder="Justifique a necessidade desta compra..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div className="flex justify-center">
              <Button type="submit" size="lg" className="w-full md:w-auto">
                Enviar Solicitação
              </Button>
            </div>
          </form>
        </div>

        {/* Informações Adicionais */}
        <div className="mt-12 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">
            Como funciona o processo?
          </h3>
          <div className="space-y-3 text-blue-800">
            <div className="flex items-start">
              <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-800 mr-3">1</span>
              <p>Sua solicitação será analisada pela equipe de compras</p>
            </div>
            <div className="flex items-start">
              <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-800 mr-3">2</span>
              <p>Buscaremos as melhores cotações no mercado</p>
            </div>
            <div className="flex items-start">
              <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-800 mr-3">3</span>
              <p>Você receberá atualizações por e-mail sobre o status</p>
            </div>
            <div className="flex items-start">
              <span className="flex-shrink-0 h-6 w-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-800 mr-3">4</span>
              <p>Após aprovação, o produto será entregue no local solicitado</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}