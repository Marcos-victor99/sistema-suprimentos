/**
 * Página de Ajuda/FAQ - Sistema de Suprimentos
 * Central de ajuda com perguntas frequentes e guias
 */

import React, { useState } from 'react'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'

// Tipos
interface FAQItem {
  id: string
  category: string
  question: string
  answer: string
  tags: string[]
}

// FAQ Data
const FAQ_DATA: FAQItem[] = [
  {
    id: 'como-solicitar',
    category: 'Solicitações',
    question: 'Como fazer uma nova solicitação de compra?',
    answer: 'Para fazer uma nova solicitação, acesse a página "Solicitar" no menu principal. Preencha todas as informações obrigatórias, anexe os documentos necessários (cotações, especificações técnicas) e envie. Você receberá um número de protocolo por e-mail para acompanhar o andamento.',
    tags: ['solicitar', 'nova', 'compra', 'pedido']
  },
  {
    id: 'como-rastrear',
    category: 'Rastreamento',
    question: 'Como rastrear o status da minha solicitação?',
    answer: 'Use a página "Rastrear" inserindo o número de protocolo que você recebeu por e-mail. O sistema mostrará o status atual, histórico de aprovações e próximos passos. Você também pode acompanhar através do link direto enviado por e-mail.',
    tags: ['rastrear', 'status', 'protocolo', 'acompanhar']
  },
  {
    id: 'status-pedidos',
    category: 'Status',
    question: 'Quais são os possíveis status de um pedido?',
    answer: 'Os status seguem esta ordem: Fila de Solicitação → Validação → Cotação → Cotação Ganhadora → Homologação Técnica → Aprovação do Solicitante → Aprovação da Diretoria → Pedido Aprovado → Contrato/Ordem de Compra → Pagamento → Recebimento → Concluído.',
    tags: ['status', 'fluxo', 'aprovação', 'etapas']
  },
  {
    id: 'alterar-pedido',
    category: 'Alterações',
    question: 'Posso alterar uma solicitação já enviada?',
    answer: 'Solicitações no status "Pendente" ou "Fila de Solicitação" podem ser editadas. Para solicitações em andamento, entre em contato conosco informando o protocolo e as alterações desejadas. Alterações em pedidos já aprovados podem ter custos adicionais.',
    tags: ['alterar', 'editar', 'modificar', 'pendente']
  },
  {
    id: 'tempo-aprovacao',
    category: 'Prazos',
    question: 'Quanto tempo demora para uma solicitação ser aprovada?',
    answer: 'O prazo varia conforme o valor e complexidade: Até R$ 1.000 (24-48h), R$ 1.000-10.000 (2-5 dias), Acima de R$ 10.000 (5-10 dias). Solicitações urgentes podem ter fluxo acelerado mediante justificativa.',
    tags: ['prazo', 'tempo', 'aprovação', 'demora']
  },
  {
    id: 'documentos-necessarios',
    category: 'Documentos',
    question: 'Quais documentos preciso anexar?',
    answer: 'Documentos obrigatórios: especificação técnica detalhada, pelo menos 3 cotações (exceto fornecedor único). Documentos opcionais: catálogos, manuais, justificativas técnicas. Todos os arquivos devem estar em PDF, DOC ou XLS com até 10MB cada.',
    tags: ['documentos', 'anexos', 'cotação', 'especificação']
  },
  {
    id: 'fornecedor-unico',
    category: 'Fornecedores',
    question: 'E se só houver um fornecedor disponível?',
    answer: 'Em casos de fornecedor único, você deve apresentar justificativa técnica detalhada explicando por que apenas este fornecedor pode atender. Inclua documentos que comprovem exclusividade (carta do fabricante, especificações únicas, etc.).',
    tags: ['fornecedor', 'único', 'exclusivo', 'justificativa']
  },
  {
    id: 'cancelar-pedido',
    category: 'Cancelamento',
    question: 'Como cancelar uma solicitação?',
    answer: 'Solicitações pendentes podem ser canceladas diretamente no sistema. Para pedidos em andamento, use o formulário de contato ou ligue para (11) 3000-0000. Cancelamentos após aprovação podem gerar custos conforme contrato.',
    tags: ['cancelar', 'cancelamento', 'desistir']
  },
  {
    id: 'urgencia',
    category: 'Urgência',
    question: 'Como solicitar urgência em um pedido?',
    answer: 'Marque "Urgente" na prioridade e preencha detalhadamente a justificativa. Pedidos urgentes passam por fluxo acelerado, mas precisam de aprovação especial. Use apenas para necessidades realmente críticas ao funcionamento da empresa.',
    tags: ['urgente', 'prioridade', 'emergência', 'rápido']
  },
  {
    id: 'problemas-sistema',
    category: 'Suporte',
    question: 'O sistema está com problemas, o que fazer?',
    answer: 'Primeiro, tente atualizar a página (Ctrl+F5). Se persistir, limpe o cache do navegador. Para problemas urgentes, ligue para (11) 99999-9999 (WhatsApp 24h) ou envie e-mail para suporte@empresa.com.br com print do erro.',
    tags: ['problema', 'erro', 'sistema', 'suporte', 'técnico']
  }
]

const CATEGORIES = [...new Set(FAQ_DATA.map(item => item.category))]

export function HelpPage() {
  const classes = useThemeClasses()
  
  // Estados
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())

  // Filtrar FAQs
  const filteredFAQs = FAQ_DATA.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  // Toggle expand/collapse
  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedItems(newExpanded)
  }

  return (
    <div className={`${classes.background} min-h-screen py-12`}>
      <div className="container-public">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`${classes.text.heading} mb-4`}>
            Central de Ajuda
          </h1>
          <p className={`${classes.text.body} max-w-2xl mx-auto`}>
            Encontre respostas rápidas para as perguntas mais comuns sobre nosso 
            sistema de suprimentos.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className={`${classes.card} p-6`}>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                  🔍 Buscar na central de ajuda
                </label>
                <Input
                  id="search"
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Digite sua dúvida ou palavras-chave..."
                  className="text-base"
                />
              </div>
              
              <div className="md:w-64">
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  📂 Categoria
                </label>
                <select
                  id="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">Todas as categorias</option>
                  {CATEGORIES.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
            
            {searchTerm && (
              <div className="mt-4 text-sm text-gray-600">
                Mostrando {filteredFAQs.length} resultado(s) para "{searchTerm}"
              </div>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="max-w-6xl mx-auto mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
            🚀 Ações Rápidas
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => window.location.href = '/solicitar'}
              className={`${classes.card} p-4 text-center hover:shadow-lg transition-shadow`}
            >
              <div className="text-3xl mb-2">📝</div>
              <h3 className="font-semibold text-gray-900 mb-1">Nova Solicitação</h3>
              <p className="text-sm text-gray-600">Criar pedido de compra</p>
            </button>
            
            <button
              onClick={() => window.location.href = '/rastrear'}
              className={`${classes.card} p-4 text-center hover:shadow-lg transition-shadow`}
            >
              <div className="text-3xl mb-2">🔍</div>
              <h3 className="font-semibold text-gray-900 mb-1">Rastrear Pedido</h3>
              <p className="text-sm text-gray-600">Consultar status</p>
            </button>
            
            <button
              onClick={() => window.location.href = '/contato'}
              className={`${classes.card} p-4 text-center hover:shadow-lg transition-shadow`}
            >
              <div className="text-3xl mb-2">💬</div>
              <h3 className="font-semibold text-gray-900 mb-1">Falar Conosco</h3>
              <p className="text-sm text-gray-600">Suporte personalizado</p>
            </button>
            
            <button
              onClick={() => setSearchTerm('urgente')}
              className={`${classes.card} p-4 text-center hover:shadow-lg transition-shadow`}
            >
              <div className="text-3xl mb-2">🚨</div>
              <h3 className="font-semibold text-gray-900 mb-1">Pedidos Urgentes</h3>
              <p className="text-sm text-gray-600">Como solicitar urgência</p>
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            ❓ Perguntas Frequentes
          </h2>
          
          {filteredFAQs.length === 0 ? (
            <div className={`${classes.card} p-8 text-center`}>
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Nenhum resultado encontrado
              </h3>
              <p className="text-gray-600 mb-6">
                Não encontramos conteúdo relacionado à sua busca. 
                Tente usar outras palavras-chave ou navegue pelas categorias.
              </p>
              <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
                <Button 
                  onClick={() => setSearchTerm('')}
                  variant="secondary"
                >
                  🔄 Limpar Busca
                </Button>
                <Button 
                  onClick={() => window.location.href = '/contato'}
                >
                  💬 Falar com Suporte
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => {
                const isExpanded = expandedItems.has(faq.id)
                
                return (
                  <div key={faq.id} className={`${classes.card} overflow-hidden`}>
                    <button
                      onClick={() => toggleExpanded(faq.id)}
                      className="w-full px-6 py-4 text-left hover:bg-gray-50 focus:outline-none focus:bg-gray-50"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 pr-4">
                          <div className="flex items-center mb-2">
                            <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full mr-3">
                              {faq.category}
                            </span>
                            <span className="text-sm text-gray-500">
                              #{index + 1}
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {faq.question}
                          </h3>
                        </div>
                        <div className="flex-shrink-0">
                          <svg 
                            className={`w-5 h-5 text-gray-400 transform transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`} 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </button>
                    
                    {isExpanded && (
                      <div className="px-6 pb-6">
                        <div className="border-t pt-4">
                          <p className="text-gray-700 leading-relaxed mb-4">
                            {faq.answer}
                          </p>
                          
                          <div className="flex flex-wrap gap-2">
                            <span className="text-xs text-gray-500">Tags:</span>
                            {faq.tags.map(tag => (
                              <button
                                key={tag}
                                onClick={() => setSearchTerm(tag)}
                                className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition-colors"
                              >
                                {tag}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className={`${classes.card} p-8 bg-gradient-to-r from-blue-50 to-green-50 border-l-4 border-blue-400`}>
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                🤝 Não encontrou o que procura?
              </h3>
              <p className="text-gray-700 mb-6">
                Nossa equipe de suporte está pronta para ajudar com qualquer dúvida específica 
                que você tenha sobre o sistema ou seus pedidos.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl mb-2">📞</div>
                  <p className="font-semibold text-gray-900">Telefone</p>
                  <p className="text-sm text-gray-600">(11) 3000-0000</p>
                  <p className="text-xs text-gray-500">Seg-Sex, 8h às 18h</p>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl mb-2">📱</div>
                  <p className="font-semibold text-gray-900">WhatsApp</p>
                  <p className="text-sm text-gray-600">(11) 99999-9999</p>
                  <p className="text-xs text-gray-500">Urgências 24h</p>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl mb-2">✉️</div>
                  <p className="font-semibold text-gray-900">E-mail</p>
                  <p className="text-sm text-gray-600">suprimentos@empresa.com.br</p>
                  <p className="text-xs text-gray-500">Resposta em 24h</p>
                </div>
              </div>
              
              <div className="mt-6">
                <Button 
                  size="lg"
                  onClick={() => window.location.href = '/contato'}
                >
                  💬 Entrar em Contato
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HelpPage