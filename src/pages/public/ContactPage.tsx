/**
 * Página de Contato - Sistema de Suprimentos
 * Informações de contato e formulário para dúvidas
 */

import React, { useState } from 'react'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'
import { 
  ValidationFeedback, 
  LoadingState,
  FeatureCard 
} from '@/components/public/ConversionOptimizedComponents'

// Tipos
interface ContactForm {
  name: string
  email: string
  subject: string
  department: string
  message: string
}

export function ContactPage() {
  const classes = useThemeClasses()
  
  // Estados
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    department: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Handler para mudanças nos campos
  const handleChange = (field: keyof ContactForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  // Validação básica
  const isValid = formData.name && formData.email && formData.subject && formData.message

  // Submit do formulário
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isValid) {
      setError('Por favor, preencha todos os campos obrigatórios.')
      return
    }

    setIsSubmitting(true)
    setError(null)

    try {
      // Simular envio
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setSubmitted(true)
      setFormData({
        name: '',
        email: '',
        subject: '',
        department: '',
        message: ''
      })
    } catch (err) {
      setError('Ocorreu um erro ao enviar sua mensagem. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={`${classes.background} min-h-screen py-12`}>
      <div className="container-public">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`${classes.text.heading} mb-4`}>
            Entre em Contato
          </h1>
          <p className={`${classes.text.body} max-w-2xl mx-auto`}>
            Nossa equipe está pronta para ajudar você. Entre em contato conosco 
            através dos canais abaixo ou envie sua mensagem pelo formulário.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                Informações de Contato
              </h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">E-mail Geral</h3>
                    <p className="text-gray-600">suprimentos@empresa.com.br</p>
                    <p className="text-sm text-gray-500 mt-1">Respondemos em até 24 horas</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Telefone</h3>
                    <p className="text-gray-600">(11) 3000-0000</p>
                    <p className="text-sm text-gray-500 mt-1">Segunda a Sexta, 8h às 18h</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-purple-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Endereço</h3>
                    <p className="text-gray-600">
                      Av. Principal, 1234<br />
                      Centro, São Paulo - SP<br />
                      CEP: 01000-000
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-red-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Suporte Urgente</h3>
                    <p className="text-gray-600">(11) 99999-9999 (WhatsApp)</p>
                    <p className="text-sm text-gray-500 mt-1">Disponível 24h para emergências</p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="grid sm:grid-cols-2 gap-4">
                <FeatureCard
                  icon={
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  }
                  title="Central de Ajuda"
                  description="Encontre respostas rápidas para as dúvidas mais comuns"
                  onClick={() => window.location.href = '/ajuda'}
                />
                
                <FeatureCard
                  icon={
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                  title="Rastrear Pedido"
                  description="Acompanhe o status da sua solicitação em tempo real"
                  onClick={() => window.location.href = '/rastrear'}
                />
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className={`${classes.card} p-8`}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Envie sua Mensagem
                </h2>

                {submitted && (
                  <div className="mb-6">
                    <ValidationFeedback
                      type="success"
                      message="Mensagem enviada com sucesso! Entraremos em contato em breve."
                    />
                  </div>
                )}

                {error && (
                  <div className="mb-6">
                    <ValidationFeedback
                      type="error"
                      message={error}
                    />
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Nome Completo *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Seu nome completo"
                        required
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        E-mail *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="seu@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-2">
                        Departamento
                      </label>
                      <select
                        id="department"
                        value={formData.department}
                        onChange={(e) => handleChange('department', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">Selecione...</option>
                        <option value="financeiro">Financeiro</option>
                        <option value="rh">Recursos Humanos</option>
                        <option value="ti">Tecnologia</option>
                        <option value="operacoes">Operações</option>
                        <option value="comercial">Comercial</option>
                        <option value="outro">Outro</option>
                      </select>
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Assunto *
                      </label>
                      <select
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      >
                        <option value="">Selecione...</option>
                        <option value="duvida_geral">Dúvida Geral</option>
                        <option value="problema_tecnico">Problema Técnico</option>
                        <option value="solicitacao_cancelamento">Cancelamento de Solicitação</option>
                        <option value="alteracao_pedido">Alteração de Pedido</option>
                        <option value="reclamacao">Reclamação</option>
                        <option value="sugestao">Sugestão</option>
                        <option value="outro">Outro</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Mensagem *
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      rows={5}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Descreva sua dúvida ou solicitação de forma detalhada..."
                      required
                    />
                    <p className="mt-2 text-xs text-gray-500">
                      Mínimo 10 caracteres. Seja específico para receber uma resposta mais rápida.
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">
                      * Campos obrigatórios
                    </p>
                    <Button
                      type="submit"
                      disabled={!isValid || isSubmitting}
                      size="lg"
                    >
                      {isSubmitting ? 'Enviando...' : '📩 Enviar Mensagem'}
                    </Button>
                  </div>
                </form>

                {isSubmitting && (
                  <div className="mt-6">
                    <LoadingState message="Enviando sua mensagem..." />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Quick Links */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className={`${classes.card} p-8 bg-blue-50 border-l-4 border-blue-400`}>
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              💡 Dica: Antes de entrar em contato
            </h3>
            <p className="text-blue-800 mb-4">
              Muitas dúvidas podem ser resolvidas rapidamente na nossa central de ajuda:
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              <button
                onClick={() => window.location.href = '/ajuda#como-rastrear'}
                className="text-left p-3 bg-white rounded border hover:shadow-md transition-shadow"
              >
                <span className="text-sm font-medium text-blue-900">🔍 Como rastrear pedidos</span>
              </button>
              <button
                onClick={() => window.location.href = '/ajuda#status-pedido'}
                className="text-left p-3 bg-white rounded border hover:shadow-md transition-shadow"
              >
                <span className="text-sm font-medium text-blue-900">📋 Status dos pedidos</span>
              </button>
              <button
                onClick={() => window.location.href = '/ajuda#alterar-pedido'}
                className="text-left p-3 bg-white rounded border hover:shadow-md transition-shadow"
              >
                <span className="text-sm font-medium text-blue-900">✏️ Como alterar pedidos</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage