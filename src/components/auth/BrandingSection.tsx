/**
 * BrandingSection - Seção de branding para layout split-screen
 * Side esquerdo da tela de login com valores e identidade da empresa
 */

import React from 'react'

export function BrandingSection() {
  return (
    <div className="relative w-full bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Conteúdo principal */}
      <div className="relative z-10 max-w-lg p-12 text-white">
        {/* Logo e título principal */}
        <div className="mb-12">
          <div className="w-20 h-20 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          
          <h1 className="text-4xl font-bold mb-4">
            Sistema de Suprimentos
          </h1>
          <p className="text-xl text-blue-100 font-light">
            Gestão inteligente de compras corporativas
          </p>
        </div>

        {/* Features destacados */}
        <div className="space-y-6 mb-12">
          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Fluxo de aprovação automatizado</h3>
              <p className="text-blue-100 text-sm">Agilize processos com regras inteligentes</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Controle completo de fornecedores</h3>
              <p className="text-blue-100 text-sm">Cadastro e avaliação centralizada</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Rastreabilidade total</h3>
              <p className="text-blue-100 text-sm">Acompanhe cada etapa do processo</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Relatórios em tempo real</h3>
              <p className="text-blue-100 text-sm">Dashboards inteligentes e personalizáveis</p>
            </div>
          </div>
        </div>

        {/* Testimonial/Estatística */}
        <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
            </div>
            <div>
              <p className="text-lg italic mb-3">
                "Reduzimos 40% do tempo em processos de compra e aumentamos a transparência em 100%."
              </p>
              <div className="text-sm">
                <p className="font-semibold">João Silva</p>
                <p className="text-blue-100">CFO, TechCorp Brasil</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats rápidos */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">500+</div>
            <div className="text-xs text-blue-100">Empresas</div>
          </div>
          <div>
            <div className="text-2xl font-bold">99.9%</div>
            <div className="text-xs text-blue-100">Uptime</div>
          </div>
          <div>
            <div className="text-2xl font-bold">24/7</div>
            <div className="text-xs text-blue-100">Suporte</div>
          </div>
        </div>
      </div>

      {/* Elementos decorativos */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-white opacity-5 rounded-full"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 bg-white opacity-5 rounded-full"></div>
    </div>
  )
}

export default BrandingSection