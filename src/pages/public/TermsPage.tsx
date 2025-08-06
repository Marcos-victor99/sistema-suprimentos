/**
 * Página de Termos de Uso - Sistema de Suprimentos
 * Condições e termos para uso do sistema
 */

import React from 'react'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { Button } from '@/shared/components/atoms/Button'

export function TermsPage() {
  const classes = useThemeClasses()

  return (
    <div className={`${classes.background} min-h-screen py-12`}>
      <div className="container-public">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`${classes.text.heading} mb-4`}>
            Termos de Uso
          </h1>
          <p className={`${classes.text.body} max-w-3xl mx-auto`}>
            Estes termos estabelecem as condições para uso do Sistema de Suprimentos 
            e definem direitos e responsabilidades dos usuários.
          </p>
          <div className="mt-4 text-sm text-gray-600">
            <strong>Última atualização:</strong> 01 de Janeiro de 2024
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className={`${classes.card} p-8 space-y-8`}>
            
            {/* Aceitação dos Termos */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. Aceitação dos Termos
              </h2>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
                <p className="text-blue-900 font-medium">
                  Ao acessar e utilizar o Sistema de Suprimentos, você concorda 
                  automaticamente com estes Termos de Uso.
                </p>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Estes termos constituem um contrato legal entre você (usuário) e a 
                <strong> Organização</strong>, proprietária e operadora do sistema. 
                Se você não concorda com algum destes termos, não deve utilizar o sistema.
              </p>
              <p className="text-gray-700 leading-relaxed">
                O uso continuado do sistema após modificações nos termos implica 
                em aceitação das alterações.
              </p>
            </section>

            {/* Definições */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. Definições
              </h2>
              
              <div className="space-y-3">
                <div>
                  <strong className="text-gray-900">Sistema:</strong>
                  <span className="text-gray-700 ml-2">
                    Plataforma digital para gestão de suprimentos e solicitações de compra
                  </span>
                </div>
                
                <div>
                  <strong className="text-gray-900">Usuário:</strong>
                  <span className="text-gray-700 ml-2">
                    Funcionário, colaborador ou pessoa autorizada a utilizar o sistema
                  </span>
                </div>
                
                <div>
                  <strong className="text-gray-900">Solicitação:</strong>
                  <span className="text-gray-700 ml-2">
                    Pedido formal de aquisição de produtos ou serviços através do sistema
                  </span>
                </div>
                
                <div>
                  <strong className="text-gray-900">Aprovador:</strong>
                  <span className="text-gray-700 ml-2">
                    Usuário com autorização para aprovar ou rejeitar solicitações
                  </span>
                </div>
                
                <div>
                  <strong className="text-gray-900">Administrador:</strong>
                  <span className="text-gray-700 ml-2">
                    Usuário com privilégios de configuração e gestão completa do sistema
                  </span>
                </div>
              </div>
            </section>

            {/* Elegibilidade e Registro */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. Elegibilidade e Registro
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    3.1 Requisitos de Elegibilidade
                  </h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Ser funcionário ativo ou colaborador autorizado</li>
                    <li>Ter 18 anos ou mais</li>
                    <li>Possuir e-mail corporativo válido</li>
                    <li>Concordar com as políticas internas da organização</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    3.2 Responsabilidades do Registro
                  </h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Fornecer informações verdadeiras e atualizadas</li>
                    <li>Manter confidencialidade das credenciais de acesso</li>
                    <li>Notificar imediatamente sobre uso não autorizado</li>
                    <li>Atualizar dados pessoais quando necessário</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Uso Apropriado */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Uso Apropriado do Sistema
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-green-900 mb-2">
                    ✅ Usos Permitidos
                  </h3>
                  <ul className="list-disc list-inside text-green-800 space-y-1 ml-4">
                    <li>Criar solicitações de compra para necessidades legítimas de trabalho</li>
                    <li>Aprovar/rejeitar solicitações dentro de sua alçada</li>
                    <li>Consultar status e histórico de suas solicitações</li>
                    <li>Atualizar informações pessoais e preferências</li>
                    <li>Gerar relatórios autorizados para sua função</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-red-900 mb-2">
                    ❌ Usos Proibidos
                  </h3>
                  <ul className="list-disc list-inside text-red-800 space-y-1 ml-4">
                    <li>Solicitar produtos para uso pessoal ou não relacionado ao trabalho</li>
                    <li>Tentar acessar dados ou funcionalidades não autorizadas</li>
                    <li>Compartilhar credenciais de acesso com terceiros</li>
                    <li>Realizar atividades que comprometam a segurança do sistema</li>
                    <li>Usar o sistema para fins fraudulentos ou ilegais</li>
                    <li>Sobrecarregar o sistema com uso excessivo ou automated</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Processo de Solicitações */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Processo de Solicitações
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    5.1 Responsabilidades do Solicitante
                  </h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Fornecer especificações técnicas precisas e completas</li>
                    <li>Anexar cotações válidas conforme política da empresa</li>
                    <li>Justificar adequadamente a necessidade da compra</li>
                    <li>Respeitar orçamentos e políticas de aquisição</li>
                    <li>Acompanhar o andamento e responder a questionamentos</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    5.2 Fluxo de Aprovação
                  </h3>
                  <p className="text-gray-700 mb-2">
                    Todas as solicitações seguem fluxo pré-definido baseado em:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Valor monetário da solicitação</li>
                    <li>Categoria do produto/serviço</li>
                    <li>Centro de custo e departamento</li>
                    <li>Nível hierárquico do solicitante</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Propriedade Intelectual */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Propriedade Intelectual
              </h2>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                O Sistema de Suprimentos, incluindo mas não limitado a software, 
                design, conteúdo, documentação e marcas, é propriedade exclusiva da 
                organização e está protegido por leis de propriedade intelectual.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    🏢 Direitos da Organização
                  </h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Código-fonte e arquitetura do sistema</li>
                    <li>• Interface visual e experiência do usuário</li>
                    <li>• Documentação e manuais</li>
                    <li>• Logotipos e identidade visual</li>
                    <li>• Algoritmos e metodologias</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    👤 Direitos dos Usuários
                  </h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Dados pessoais inseridos no sistema</li>
                    <li>• Conteúdo criado nas solicitações</li>
                    <li>• Documentos anexados (originais)</li>
                    <li>• Preferências e configurações</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Limitações de Responsabilidade */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Limitações de Responsabilidade
              </h2>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <p className="text-yellow-900 font-medium mb-2">
                  ⚠️ Importante: Leia atentamente as limitações abaixo
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    7.1 Disponibilidade do Sistema
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Embora nos esforcemos para manter 99,5% de uptime, não garantimos 
                    disponibilidade ininterrupta. Manutenções programadas serão 
                    comunicadas com antecedência mínima de 24 horas.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    7.2 Decisões de Compra
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    O sistema é ferramenta de apoio. Decisões finais de aprovação ou 
                    rejeição são de responsabilidade dos gestores autorizados, não 
                    do sistema ou seus operadores.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    7.3 Conteúdo de Terceiros
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Não somos responsáveis por conteúdo, links ou informações 
                    fornecidas por fornecedores ou terceiros através do sistema.
                  </p>
                </div>
              </div>
            </section>

            {/* Segurança */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. Segurança e Confidencialidade
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    8.1 Compromissos da Organização
                  </h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Implementar medidas técnicas adequadas de proteção</li>
                    <li>Realizar backups regulares dos dados</li>
                    <li>Monitorar atividades suspeitas 24/7</li>
                    <li>Manter equipe treinada em segurança da informação</li>
                    <li>Notificar incidentes de segurança conforme LGPD</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    8.2 Responsabilidades dos Usuários
                  </h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Criar senhas fortes e alterá-las periodicamente</li>
                    <li>Não compartilhar credenciais com terceiros</li>
                    <li>Fazer logout ao sair de computadores compartilhados</li>
                    <li>Reportar atividades suspeitas imediatamente</li>
                    <li>Manter software atualizado (navegador, antivírus)</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Modificações */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                9. Modificações do Sistema e Termos
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    9.1 Atualizações do Sistema
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Reservamo-nos o direito de modificar, atualizar ou descontinuar 
                    funcionalidades do sistema a qualquer momento, mediante aviso 
                    prévio adequado aos usuários.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    9.2 Alterações dos Termos
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Estes termos podem ser alterados periodicamente. Mudanças 
                    substanciais serão comunicadas com antecedência mínima de 30 dias 
                    através do sistema ou e-mail corporativo.
                  </p>
                </div>
              </div>
            </section>

            {/* Encerramento */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                10. Encerramento de Conta
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    🔐 Encerramento pela Organização
                  </h3>
                  <p className="text-sm text-gray-700 mb-2">
                    Podemos encerrar ou suspender sua conta por:
                  </p>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Violação destes termos</li>
                    <li>• Uso fraudulento do sistema</li>
                    <li>• Encerramento do vínculo empregatício</li>
                    <li>• Atividade suspeita ou maliciosa</li>
                    <li>• Solicitação do próprio usuário</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    👤 Encerramento pelo Usuário
                  </h3>
                  <p className="text-sm text-gray-700 mb-2">
                    Você pode solicitar encerramento da conta:
                  </p>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• A qualquer momento via suporte</li>
                    <li>• Dados serão retidos conforme política</li>
                    <li>• Solicitações em andamento serão mantidas</li>
                    <li>• Histórico permanece para auditoria</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Legislação */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                11. Legislação Aplicável e Foro
              </h2>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 leading-relaxed mb-4">
                  Estes Termos de Uso são regidos pelas leis da República Federativa 
                  do Brasil, especialmente:
                </p>
                
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4 mb-4">
                  <li>Lei Geral de Proteção de Dados (LGPD - Lei 13.709/2018)</li>
                  <li>Marco Civil da Internet (Lei 12.965/2014)</li>
                  <li>Código de Defesa do Consumidor (Lei 8.078/1990)</li>
                  <li>Código Civil Brasileiro (Lei 10.406/2002)</li>
                </ul>
                
                <p className="text-gray-700 text-sm">
                  <strong>Foro competente:</strong> Comarca da sede da organização 
                  para dirimir quaisquer controvérsias relacionadas a estes termos.
                </p>
              </div>
            </section>

            {/* Contato */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                12. Contato e Suporte
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl mb-3">📧</div>
                  <h3 className="font-semibold text-gray-900 mb-2">E-mail</h3>
                  <p className="text-sm text-gray-700">suporte@empresa.com.br</p>
                  <p className="text-xs text-gray-500">Resposta em 24h</p>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl mb-3">📞</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Telefone</h3>
                  <p className="text-sm text-gray-700">(11) 3000-0000</p>
                  <p className="text-xs text-gray-500">Seg-Sex, 8h às 18h</p>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl mb-3">⚖️</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Jurídico</h3>
                  <p className="text-sm text-gray-700">juridico@empresa.com.br</p>
                  <p className="text-xs text-gray-500">Questões legais</p>
                </div>
              </div>
            </section>

            {/* Data e Validade */}
            <section className="border-t pt-6">
              <div className="text-center text-gray-600">
                <p className="text-sm mb-2">
                  <strong>Vigência:</strong> 01 de Janeiro de 2024
                </p>
                <p className="text-xs">
                  Documento aprovado pelo departamento jurídico e diretoria
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 max-w-2xl mx-auto text-center">
          <div className={`${classes.card} p-6 bg-gradient-to-r from-green-50 to-blue-50`}>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Pronto para começar?
            </h3>
            <p className="text-gray-700 mb-4">
              Agora que você conhece os termos, está pronto para utilizar 
              nosso sistema de suprimentos de forma segura e eficiente.
            </p>
            <div className="space-y-3 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Button 
                onClick={() => window.location.href = '/solicitar'}
                size="lg"
              >
                📝 Fazer Primera Solicitação
              </Button>
              <Button 
                variant="secondary"
                onClick={() => window.location.href = '/privacidade'}
              >
                🔒 Ver Política de Privacidade
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TermsPage