/**
 * Página Sobre - Sistema de Suprimentos
 * Informações sobre a empresa e o sistema
 */

import React from 'react'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { Button } from '@/shared/components/atoms/Button'
import { FeatureCard } from '@/components/public/ConversionOptimizedComponents'

export function AboutPage() {
  const classes = useThemeClasses()

  return (
    <div className={`${classes.background} min-h-screen py-12`}>
      <div className="container-public">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`${classes.text.heading} mb-4`}>
            Sobre o Sistema de Suprimentos
          </h1>
          <p className={`${classes.text.body} max-w-3xl mx-auto`}>
            Conheça mais sobre nossa plataforma de gestão de suprimentos e como 
            estamos transformando o processo de compras da sua empresa.
          </p>
        </div>

        {/* Mission Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className={`${classes.card} p-8`}>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Nossa Missão
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Simplificar e otimizar o processo de compras corporativas, proporcionando 
                transparência, eficiência e controle em cada etapa do fluxo de aprovação.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="font-semibold text-gray-900 mb-2">Eficiência</h3>
                <p className="text-gray-600 text-sm">
                  Automatização de processos para reduzir tempo e eliminar gargalos
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="font-semibold text-gray-900 mb-2">Transparência</h3>
                <p className="text-gray-600 text-sm">
                  Rastreabilidade completa do processo, desde a solicitação até a entrega
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="font-semibold text-gray-900 mb-2">Agilidade</h3>
                <p className="text-gray-600 text-sm">
                  Aprovações rápidas com fluxos inteligentes baseados em regras
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
            Principais Funcionalidades
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
              title="Solicitações Inteligentes"
              description="Interface intuitiva para criar solicitações com validação automática e sugestões contextuais"
            />
            
            <FeatureCard
              icon={
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Fluxo de Aprovação"
              description="Aprovações automáticas baseadas em regras configuráveis por departamento e valor"
            />
            
            <FeatureCard
              icon={
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              }
              title="Dashboard Executivo"
              description="Visão completa de métricas, KPIs e relatórios para tomada de decisão estratégica"
            />
            
            <FeatureCard
              icon={
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              }
              title="Gestão de Fornecedores"
              description="Cadastro completo de fornecedores com histórico de performance e avaliações"
            />
            
            <FeatureCard
              icon={
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
              title="Relatórios Avançados"
              description="Análises detalhadas de custos, prazos e performance com exportação para Excel/PDF"
            />
            
            <FeatureCard
              icon={
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              }
              title="Segurança Avançada"
              description="Controle de acesso baseado em roles com auditoria completa de todas as ações"
            />
          </div>
        </div>

        {/* Technology Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className={`${classes.card} p-8 bg-gradient-to-r from-blue-50 to-purple-50`}>
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
              Tecnologia de Ponta
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">🚀 Performance</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Interface moderna construída com React e TypeScript</li>
                  <li>• Otimizações avançadas para carregamento ultra-rápido</li>
                  <li>• Cache inteligente para melhor experiência do usuário</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">🔒 Segurança</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Criptografia de ponta-a-ponta para dados sensíveis</li>
                  <li>• Autenticação multi-fator e controle de sessão</li>
                  <li>• Conformidade com LGPD e padrões internacionais</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className={`${classes.card} p-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white`}>
            <h2 className="text-2xl font-bold mb-4">
              Pronto para Revolucionar seus Processos?
            </h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Junte-se às empresas que já transformaram seus processos de suprimentos 
              com nossa plataforma inovadora.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Button 
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50"
                onClick={() => window.location.href = '/solicitar'}
              >
                📝 Fazer Primeira Solicitação
              </Button>
              <Button 
                variant="secondary"
                size="lg"
                className="border-white text-white hover:bg-white/10"
                onClick={() => window.location.href = '/contato'}
              >
                💬 Falar com Especialista
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage