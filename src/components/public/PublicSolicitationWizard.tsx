/**
 * Wizard de Solicitação Público
 * Interface step-by-step otimizada para conversão
 */

import React, { useState, useEffect } from 'react'
import { usePublicContext } from '@/domains/public-portal/contexts/PublicContext'
import { useTheme, useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'
import { Alert } from '@/shared/components/atoms/Alert'

// Tipos
interface WizardStep {
  id: number
  title: string
  description: string
  icon: string
  required: boolean
}

interface FormData {
  // Passo 1 - Informações Pessoais
  nome: string
  email: string
  telefone: string
  departamento: string
  // Passo 2 - Detalhes da Solicitação
  titulo: string
  descricao: string
  categoria: string
  prioridade: 'baixa' | 'media' | 'alta' | 'urgente'
  // Passo 3 - Informações Adicionais
  justificativa: string
  prazoDesejado: string
  observacoes: string
  // Passo 4 - Confirmação
  aceiteTermos: boolean
}

// Configuração dos passos
const WIZARD_STEPS: WizardStep[] = [
  {
    id: 1,
    title: "Suas Informações",
    description: "Identifique-se para prosseguir",
    icon: "👤",
    required: true
  },
  {
    id: 2,
    title: "Detalhes da Compra",
    description: "O que você precisa comprar?",
    icon: "🛍️",
    required: true
  },
  {
    id: 3,
    title: "Informações Extras",
    description: "Complementos e observações",
    icon: "📝",
    required: false
  },
  {
    id: 4,
    title: "Confirmação",
    description: "Revise e envie sua solicitação",
    icon: "✅",
    required: true
  }
]

const INITIAL_FORM_DATA: FormData = {
  nome: '',
  email: '',
  telefone: '',
  departamento: '',
  titulo: '',
  descricao: '',
  categoria: '',
  prioridade: 'media',
  justificativa: '',
  prazoDesejado: '',
  observacoes: '',
  aceiteTermos: false
}

export function PublicSolicitationWizard() {
  const { theme } = useTheme()
  const classes = useThemeClasses()
  const { 
    createDraft, 
    submitSolicitation, 
    isLoading, 
    error 
  } = usePublicContext()

  // Estado do wizard
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA)
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Auto-save draft
  useEffect(() => {
    const timer = setTimeout(() => {
      if (Object.keys(formData).some(key => formData[key as keyof FormData] !== '')) {
        createDraft({
          ...formData,
          currentStep,
          lastUpdated: new Date()
        })
      }
    }, 2000)

    return () => clearTimeout(timer)
  }, [formData, currentStep])

  // Atualizar form data
  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Limpar erro do campo ao modificar
    if (validationErrors[field]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  // Validação por passo
  const validateStep = (step: number): boolean => {
    const errors: Record<string, string> = {}

    switch (step) {
      case 1:
        if (!formData.nome.trim()) errors.nome = 'Nome é obrigatório'
        if (!formData.email.trim()) errors.email = 'E-mail é obrigatório'
        else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'E-mail inválido'
        if (!formData.departamento.trim()) errors.departamento = 'Departamento é obrigatório'
        break

      case 2:
        if (!formData.titulo.trim()) errors.titulo = 'Título é obrigatório'
        if (!formData.descricao.trim()) errors.descricao = 'Descrição é obrigatória'
        if (!formData.categoria.trim()) errors.categoria = 'Categoria é obrigatória'
        break

      case 3:
        if (!formData.justificativa.trim()) errors.justificativa = 'Justificativa é obrigatória'
        break

      case 4:
        if (!formData.aceiteTermos) errors.aceiteTermos = 'Você deve aceitar os termos'
        break
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  // Navegação
  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, WIZARD_STEPS.length))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  // Submit final
  const handleSubmit = async () => {
    if (!validateStep(4)) return

    setIsSubmitting(true)
    try {
      const resultado = await submitSolicitation({
        informacoesGerais: {
          nome: formData.nome,
          email: formData.email,
          telefone: formData.telefone,
          departamento: formData.departamento
        },
        detalhes: {
          titulo: formData.titulo,
          descricao: formData.descricao,
          categoria: formData.categoria,
          prioridade: formData.prioridade,
          justificativa: formData.justificativa,
          prazoDesejado: formData.prazoDesejado,
          observacoes: formData.observacoes
        }
      })

      // Feedback de sucesso
      alert(`🎉 Solicitação enviada com sucesso!\n\n📄 Protocolo: ${resultado.trackingToken}\n📧 Confirmação enviada para: ${formData.email}`)
      
      // Reset form
      setFormData(INITIAL_FORM_DATA)
      setCurrentStep(1)
      
    } catch (error) {
      console.error('Erro ao enviar solicitação:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Progress calculation
  const progress = (currentStep / WIZARD_STEPS.length) * 100

  return (
    <div className={`${classes.card} max-w-4xl mx-auto`}>
      {/* Header do Wizard */}
      <div className="border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className={`${classes.text.heading} text-xl`}>
              {WIZARD_STEPS[currentStep - 1].title}
            </h2>
            <p className={`${classes.text.muted} mt-1`}>
              {WIZARD_STEPS[currentStep - 1].description}
            </p>
          </div>
          <div className="text-right">
            <span className={`${classes.text.muted} text-sm`}>
              Passo {currentStep} de {WIZARD_STEPS.length}
            </span>
          </div>
        </div>

        {/* Barra de Progresso */}
        <div className="mt-4">
          <div className="flex items-center space-x-2 mb-2">
            {WIZARD_STEPS.map((step) => (
              <div
                key={step.id}
                className={`flex-1 h-2 rounded-full ${
                  step.id <= currentStep 
                    ? 'bg-blue-500' 
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            {WIZARD_STEPS.map((step) => (
              <span key={step.id} className="flex items-center">
                <span className="mr-1">{step.icon}</span>
                {step.title}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Conteúdo do Passo */}
      <div className="px-8 py-8">
        {/* Passo 1: Informações Pessoais */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-theme-fade-in">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome Completo *
                </label>
                <Input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => updateFormData('nome', e.target.value)}
                  placeholder="Digite seu nome completo"
                  className={validationErrors.nome ? 'border-red-500' : ''}
                />
                {validationErrors.nome && (
                  <p className="mt-1 text-sm text-red-600">{validationErrors.nome}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  E-mail Corporativo *
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  placeholder="seu.nome@empresa.com"
                  className={validationErrors.email ? 'border-red-500' : ''}
                />
                {validationErrors.email && (
                  <p className="mt-1 text-sm text-red-600">{validationErrors.email}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone
                </label>
                <Input
                  type="tel"
                  value={formData.telefone}
                  onChange={(e) => updateFormData('telefone', e.target.value)}
                  placeholder="(11) 99999-9999"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Departamento *
                </label>
                <select
                  value={formData.departamento}
                  onChange={(e) => updateFormData('departamento', e.target.value)}
                  className={`${classes.input} ${validationErrors.departamento ? 'border-red-500' : ''}`}
                >
                  <option value="">Selecione seu departamento</option>
                  <option value="ti">Tecnologia da Informação</option>
                  <option value="rh">Recursos Humanos</option>
                  <option value="financeiro">Financeiro</option>
                  <option value="marketing">Marketing</option>
                  <option value="vendas">Vendas</option>
                  <option value="operacoes">Operações</option>
                  <option value="outro">Outro</option>
                </select>
                {validationErrors.departamento && (
                  <p className="mt-1 text-sm text-red-600">{validationErrors.departamento}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Passo 2: Detalhes da Solicitação */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-theme-fade-in">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título da Solicitação *
              </label>
              <Input
                type="text"
                value={formData.titulo}
                onChange={(e) => updateFormData('titulo', e.target.value)}
                placeholder="Ex: Computadores para equipe de desenvolvimento"
                className={validationErrors.titulo ? 'border-red-500' : ''}
              />
              {validationErrors.titulo && (
                <p className="mt-1 text-sm text-red-600">{validationErrors.titulo}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descrição Detalhada *
              </label>
              <textarea
                value={formData.descricao}
                onChange={(e) => updateFormData('descricao', e.target.value)}
                placeholder="Descreva em detalhes o que precisa ser comprado, especificações, quantidades, etc."
                rows={4}
                className={`${classes.input} ${validationErrors.descricao ? 'border-red-500' : ''}`}
              />
              {validationErrors.descricao && (
                <p className="mt-1 text-sm text-red-600">{validationErrors.descricao}</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Categoria *
                </label>
                <select
                  value={formData.categoria}
                  onChange={(e) => updateFormData('categoria', e.target.value)}
                  className={`${classes.input} ${validationErrors.categoria ? 'border-red-500' : ''}`}
                >
                  <option value="">Selecione a categoria</option>
                  <option value="equipamentos">Equipamentos</option>
                  <option value="software">Software/Licenças</option>
                  <option value="materiais">Materiais de Escritório</option>
                  <option value="servicos">Serviços</option>
                  <option value="manutencao">Manutenção</option>
                  <option value="consultoria">Consultoria</option>
                  <option value="treinamento">Treinamento</option>
                  <option value="outro">Outro</option>
                </select>
                {validationErrors.categoria && (
                  <p className="mt-1 text-sm text-red-600">{validationErrors.categoria}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prioridade
                </label>
                <select
                  value={formData.prioridade}
                  onChange={(e) => updateFormData('prioridade', e.target.value as FormData['prioridade'])}
                  className={classes.input}
                >
                  <option value="baixa">🟢 Baixa - Pode aguardar</option>
                  <option value="media">🟡 Média - Normal</option>
                  <option value="alta">🟠 Alta - Importante</option>
                  <option value="urgente">🔴 Urgente - Crítico</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Passo 3: Informações Extras */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-theme-fade-in">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Justificativa *
              </label>
              <textarea
                value={formData.justificativa}
                onChange={(e) => updateFormData('justificativa', e.target.value)}
                placeholder="Explique por que esta compra é necessária para sua área/projeto"
                rows={3}
                className={`${classes.input} ${validationErrors.justificativa ? 'border-red-500' : ''}`}
              />
              {validationErrors.justificativa && (
                <p className="mt-1 text-sm text-red-600">{validationErrors.justificativa}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prazo Desejado
              </label>
              <Input
                type="date"
                value={formData.prazoDesejado}
                onChange={(e) => updateFormData('prazoDesejado', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
              <p className="mt-1 text-xs text-gray-500">
                Quando você precisa que este item/serviço esteja disponível?
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Observações Adicionais
              </label>
              <textarea
                value={formData.observacoes}
                onChange={(e) => updateFormData('observacoes', e.target.value)}
                placeholder="Alguma informação adicional que possa ajudar no processo de compra"
                rows={3}
                className={classes.input}
              />
            </div>
          </div>
        )}

        {/* Passo 4: Confirmação */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-theme-fade-in">
            <div className={`${classes.card} bg-blue-50 p-6 border-l-4 border-blue-400`}>
              <h3 className="font-semibold text-blue-900 mb-4">Resumo da Solicitação</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Solicitante:</span>
                  <p className="text-gray-900">{formData.nome}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Departamento:</span>
                  <p className="text-gray-900">{formData.departamento}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Título:</span>
                  <p className="text-gray-900">{formData.titulo}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Categoria:</span>
                  <p className="text-gray-900">{formData.categoria}</p>
                </div>
                <div className="md:col-span-2">
                  <span className="font-medium text-gray-700">Descrição:</span>
                  <p className="text-gray-900">{formData.descricao}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  checked={formData.aceiteTermos}
                  onChange={(e) => updateFormData('aceiteTermos', e.target.checked)}
                  className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">
                  Declaro que as informações fornecidas são verdadeiras e estou ciente de que 
                  esta solicitação seguirá o processo interno de aprovação da empresa. *
                </span>
              </label>
              {validationErrors.aceiteTermos && (
                <p className="text-sm text-red-600">{validationErrors.aceiteTermos}</p>
              )}
            </div>

            <div className={`${classes.card} bg-green-50 p-4 border border-green-200`}>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm text-green-800">
                  Tudo pronto! Sua solicitação será enviada para análise da equipe de compras.
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="px-8">
          <Alert variant="danger" title="Erro" description={error} />
        </div>
      )}

      {/* Footer com Navegação */}
      <div className="border-t border-gray-200 px-8 py-6 flex justify-between">
        <div>
          {currentStep > 1 && (
            <Button
              variant="secondary"
              onClick={prevStep}
              disabled={isLoading || isSubmitting}
            >
              ← Voltar
            </Button>
          )}
        </div>

        <div>
          {currentStep < WIZARD_STEPS.length ? (
            <Button
              onClick={nextStep}
              disabled={isLoading}
              size="lg"
            >
              Próximo →
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isLoading || isSubmitting || !formData.aceiteTermos}
              size="lg"
            >
              {isSubmitting ? 'Enviando...' : '🚀 Enviar Solicitação'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default PublicSolicitationWizard