/**
 * Página de Solicitação Pública - Wizard Step-by-Step
 * Interface acolhedora otimizada para conversão
 */

import React from 'react'
import { useTheme, useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { PublicSolicitationWizard } from '@/components/public/PublicSolicitationWizard'
import { Button } from '@/shared/components/atoms/Button'

export function SolicitarPage() {
  const { isPublicTheme } = useTheme()
  const classes = useThemeClasses()

  return (
    <div className={`${classes.background} min-h-screen`}>
      {/* Hero Section Otimizada para Conversão */}
      <div className="py-12 lg:py-16">
        <div className="container-public">
          {/* Header Acolhedor */}
          <div className="text-center mb-8 lg:mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-4 animate-theme-fade-in">
              🚀 Rápido e Simples
            </div>
            
            <h1 className={`${classes.text.heading} mb-4 animate-theme-slide-up`}>
              Faça sua Solicitação de Compra
            </h1>
            
            <p className={`${classes.text.body} max-w-2xl mx-auto mb-6`}>
              Em poucos passos, sua solicitação será analisada pela nossa equipe especializada. 
              Garantimos agilidade e transparência em todo o processo.
            </p>
            
            {/* Social Proof */}
            <div className="flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center text-gray-600">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                +500 solicitações processadas
              </div>
              <div className="flex items-center text-gray-600">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                Tempo médio: 24h
              </div>
              <div className="flex items-center text-gray-600">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                95% de aprovação
              </div>
            </div>
          </div>

          {/* Wizard Container com Design Otimizado */}
          <div className="max-w-4xl mx-auto">
            <PublicSolicitationWizard />
          </div>

          {/* Seção de Confiança */}
          <div className="mt-16 max-w-3xl mx-auto">
            <div className={`${classes.card} p-8`}>
              <div className="text-center mb-8">
                <h3 className={`${classes.text.heading} text-xl mb-4`}>
                  Por que escolher nosso sistema?
                </h3>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                {/* Vantagem 1 */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Super Rápido</h4>
                  <p className={classes.text.muted}>
                    Processo digitalizado que reduz o tempo de aprovação em até 70%
                  </p>
                </div>

                {/* Vantagem 2 */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">100% Seguro</h4>
                  <p className={classes.text.muted}>
                    Seus dados são protegidos com criptografia de nível bancário
                  </p>
                </div>

                {/* Vantagem 3 */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM7 7h.01M7 3a4 4 0 014 4v4a4 4 0 01-4 4H3V3h4z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Suporte 24/7</h4>
                  <p className={classes.text.muted}>
                    Nossa equipe está sempre disponível para ajudá-lo
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call-to-Action de Urgência */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-full shadow-lg">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">
                Solicitações enviadas hoje são processadas ainda esta semana
              </span>
            </div>
          </div>

          {/* Help Section */}
          <div className="mt-16 border-t border-gray-200 pt-12">
            <div className="text-center">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                Precisa de ajuda?
              </h4>
              <p className={`${classes.text.muted} mb-6`}>
                Nossa equipe está pronta para esclarecer suas dúvidas
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="lg">
                  📞 (11) 1234-5678
                </Button>
                <Button variant="secondary" size="lg">
                  📧 suporte@empresa.com
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SolicitarPage