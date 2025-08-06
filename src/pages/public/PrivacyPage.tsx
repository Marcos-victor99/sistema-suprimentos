/**
 * Página de Política de Privacidade - Sistema de Suprimentos
 * Informações sobre coleta, uso e proteção de dados pessoais
 */

import React from 'react'
import { useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { Button } from '@/shared/components/atoms/Button'

export function PrivacyPage() {
  const classes = useThemeClasses()

  return (
    <div className={`${classes.background} min-h-screen py-12`}>
      <div className="container-public">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`${classes.text.heading} mb-4`}>
            Política de Privacidade
          </h1>
          <p className={`${classes.text.body} max-w-3xl mx-auto`}>
            Sua privacidade é fundamental para nós. Conheça como coletamos, 
            usamos e protegemos suas informações pessoais.
          </p>
          <div className="mt-4 text-sm text-gray-600">
            <strong>Última atualização:</strong> 01 de Janeiro de 2024
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className={`${classes.card} p-8 space-y-8`}>
            
            {/* Introdução */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. Introdução
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                A presente Política de Privacidade estabelece as diretrizes sobre coleta, 
                armazenamento, tratamento e proteção dos dados pessoais dos usuários do 
                <strong> Sistema de Suprimentos</strong>, em conformidade com a Lei Geral 
                de Proteção de Dados (LGPD - Lei 13.709/2018) e demais normas aplicáveis.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Ao utilizar nosso sistema, você concorda com os termos desta política. 
                Recomendamos a leitura completa deste documento para compreender como 
                seus dados são tratados.
              </p>
            </section>

            {/* Dados Coletados */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. Dados Pessoais Coletados
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    2.1 Dados Fornecidos pelo Usuário
                  </h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Nome completo e CPF</li>
                    <li>Endereço de e-mail corporativo</li>
                    <li>Telefone e departamento</li>
                    <li>Informações de solicitações de compra</li>
                    <li>Documentos anexados (cotações, especificações)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    2.2 Dados Coletados Automaticamente
                  </h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Endereço IP e informações de acesso</li>
                    <li>Tipo de navegador e sistema operacional</li>
                    <li>Horários de acesso e páginas visitadas</li>
                    <li>Logs de auditoria e histórico de ações</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Finalidades */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. Finalidades do Tratamento
              </h2>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <p className="text-gray-700">
                    <strong>Processamento de Solicitações:</strong> Analisar, aprovar e 
                    processar pedidos de compra conforme políticas internas.
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <p className="text-gray-700">
                    <strong>Comunicação:</strong> Enviar notificações sobre status de 
                    solicitações, aprovações e informações relevantes.
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <p className="text-gray-700">
                    <strong>Auditoria e Compliance:</strong> Manter registros para 
                    auditoria interna e conformidade com políticas corporativas.
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <p className="text-gray-700">
                    <strong>Melhoria do Sistema:</strong> Analisar uso do sistema para 
                    implementar melhorias e otimizações.
                  </p>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <p className="text-gray-700">
                    <strong>Segurança:</strong> Detectar atividades suspeitas e 
                    proteger contra acessos não autorizados.
                  </p>
                </div>
              </div>
            </section>

            {/* Base Legal */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Base Legal para Tratamento
              </h2>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                O tratamento dos dados pessoais tem como base legal:
              </p>
              
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>
                  <strong>Execução de contrato:</strong> Necessário para executar 
                  contratos de trabalho e política interna de suprimentos;
                </li>
                <li>
                  <strong>Legítimo interesse:</strong> Para fins de auditoria, 
                  controle interno e melhoria dos processos;
                </li>
                <li>
                  <strong>Cumprimento de obrigação legal:</strong> Para atender 
                  exigências regulatórias e fiscais;
                </li>
                <li>
                  <strong>Consentimento:</strong> Para funcionalidades opcionais 
                  que dependam de sua autorização expressa.
                </li>
              </ul>
            </section>

            {/* Compartilhamento */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Compartilhamento de Dados
              </h2>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <p className="text-yellow-800">
                  <strong>Importante:</strong> Não vendemos, alugamos ou transferimos 
                  dados pessoais para terceiros para fins comerciais.
                </p>
              </div>
              
              <p className="text-gray-700 mb-4">
                Seus dados podem ser compartilhados apenas nos seguintes casos:
              </p>
              
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>
                  <strong>Fornecedores e Parceiros:</strong> Para execução de 
                  pedidos aprovados, com contratos de confidencialidade;
                </li>
                <li>
                  <strong>Prestadores de Serviços:</strong> Para manutenção do 
                  sistema, backup e suporte técnico;
                </li>
                <li>
                  <strong>Autoridades Competentes:</strong> Quando exigido por 
                  ordem judicial ou determinação legal;
                </li>
                <li>
                  <strong>Auditoria Externa:</strong> Para fins de auditoria 
                  contábil e fiscal, sob termos de confidencialidade.
                </li>
              </ul>
            </section>

            {/* Segurança */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. Segurança dos Dados
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    🔒 Medidas Técnicas
                  </h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Criptografia de dados em trânsito e repouso</li>
                    <li>• Firewall e sistemas de detecção de intrusão</li>
                    <li>• Controle de acesso baseado em roles</li>
                    <li>• Backup automático e recuperação de desastres</li>
                    <li>• Monitoramento 24/7 de segurança</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    👥 Medidas Organizacionais
                  </h3>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Treinamento em segurança da informação</li>
                    <li>• Políticas de acesso e confidencialidade</li>
                    <li>• Auditoria regular dos processos</li>
                    <li>• Comitê de proteção de dados</li>
                    <li>• Procedimentos de resposta a incidentes</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Direitos do Titular */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Seus Direitos (LGPD)
              </h2>
              
              <div className="bg-blue-50 border-l-4 border-blue-400 p-6">
                <p className="text-blue-900 mb-4">
                  <strong>Você tem os seguintes direitos em relação aos seus dados:</strong>
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-blue-600">✓</span>
                      <span className="text-blue-900">Confirmação da existência de tratamento</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-blue-600">✓</span>
                      <span className="text-blue-900">Acesso aos dados pessoais</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-blue-600">✓</span>
                      <span className="text-blue-900">Correção de dados incompletos/inexatos</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-blue-600">✓</span>
                      <span className="text-blue-900">Anonimização/bloqueio/eliminação</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-blue-600">✓</span>
                      <span className="text-blue-900">Portabilidade dos dados</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-blue-600">✓</span>
                      <span className="text-blue-900">Eliminação dos dados tratados</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-blue-600">✓</span>
                      <span className="text-blue-900">Informação sobre compartilhamento</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-blue-600">✓</span>
                      <span className="text-blue-900">Revogação do consentimento</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Retenção */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. Retenção de Dados
              </h2>
              
              <p className="text-gray-700 mb-4">
                Os dados pessoais são mantidos pelo tempo necessário para:
              </p>
              
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>
                  <strong>Dados de solicitações:</strong> 5 anos após conclusão 
                  (para fins contábeis e auditoria);
                </li>
                <li>
                  <strong>Logs de acesso:</strong> 1 ano (para fins de segurança);
                </li>
                <li>
                  <strong>Dados de contato:</strong> Enquanto você mantiver 
                  vínculo com a organização;
                </li>
                <li>
                  <strong>Documentos anexados:</strong> Conforme política de 
                  retenção documental da empresa.
                </li>
              </ul>
              
              <p className="text-gray-700 mt-4">
                Após esses períodos, os dados são eliminados de forma segura ou 
                anonimizados para estudos estatísticos.
              </p>
            </section>

            {/* Cookies */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                9. Cookies e Tecnologias Similares
              </h2>
              
              <p className="text-gray-700 mb-4">
                Utilizamos cookies e tecnologias similares para:
              </p>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">
                    🍪 Essenciais
                  </h4>
                  <p className="text-sm text-green-800">
                    Necessários para funcionamento básico (login, sessão, segurança)
                  </p>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">
                    📊 Analíticos
                  </h4>
                  <p className="text-sm text-blue-800">
                    Para entender como você usa o sistema e melhorar a experiência
                  </p>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">
                    ⚙️ Funcionais
                  </h4>
                  <p className="text-sm text-purple-800">
                    Para lembrar suas preferências e personalizar a interface
                  </p>
                </div>
              </div>
              
              <p className="text-gray-700 text-sm mt-4">
                Você pode gerenciar cookies nas configurações do seu navegador, 
                mas isso pode afetar algumas funcionalidades do sistema.
              </p>
            </section>

            {/* Contato DPO */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                10. Contato - Encarregado de Dados (DPO)
              </h2>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-4">
                  Para exercer seus direitos ou esclarecer dúvidas sobre esta política, 
                  entre em contato com nosso Encarregado de Proteção de Dados:
                </p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="font-semibold text-gray-900">📧 E-mail:</p>
                    <p className="text-gray-700">dpo@empresa.com.br</p>
                  </div>
                  
                  <div>
                    <p className="font-semibold text-gray-900">📞 Telefone:</p>
                    <p className="text-gray-700">(11) 3000-0000 ramal 100</p>
                  </div>
                </div>
                
                <p className="text-gray-700 text-sm mt-4">
                  <strong>Prazo de resposta:</strong> Até 15 dias úteis conforme LGPD
                </p>
              </div>
            </section>

            {/* Alterações */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                11. Alterações na Política
              </h2>
              
              <p className="text-gray-700 leading-relaxed">
                Esta Política de Privacidade pode ser atualizada periodicamente para 
                refletir mudanças em nossas práticas ou na legislação. Alterações 
                substanciais serão comunicadas através do sistema ou por e-mail, com 
                pelo menos 30 dias de antecedência. A data da última atualização está 
                sempre indicada no início deste documento.
              </p>
            </section>

            {/* Data e Validade */}
            <section className="border-t pt-6">
              <div className="text-center text-gray-600">
                <p className="text-sm mb-2">
                  <strong>Data de vigência:</strong> 01 de Janeiro de 2024
                </p>
                <p className="text-xs">
                  Documento aprovado pela Diretoria e validado juridicamente
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 max-w-2xl mx-auto text-center">
          <div className={`${classes.card} p-6 bg-gradient-to-r from-blue-50 to-green-50`}>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Dúvidas sobre Privacidade?
            </h3>
            <p className="text-gray-700 mb-4">
              Nossa equipe está pronta para esclarecer qualquer questão 
              sobre o tratamento dos seus dados pessoais.
            </p>
            <div className="space-y-3 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Button 
                onClick={() => window.location.href = '/contato'}
              >
                💬 Entrar em Contato
              </Button>
              <Button 
                variant="secondary"
                onClick={() => window.location.href = '/termos'}
              >
                📋 Ver Termos de Uso
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPage