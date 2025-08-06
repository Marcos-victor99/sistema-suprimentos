# Documento de Requisitos de Produto (PRD): Sistema de Compras

## 1. Objetivo Principal

O objetivo é desenvolver um "Sistema de Compras" completo, conforme as especificações detalhadas neste documento. O sistema deve ser uma plataforma web robusta, escalável e intuitiva, destinada a otimizar e automatizar o processo de aquisição de bens e serviços dentro de uma organização.

## 2. Visão Geral do Produto

O Sistema de Compras será uma plataforma web que permitirá:

*   *Solicitantes*: Criar e gerenciar solicitações de compra.
*   *Aprovadores*: Revisar e aprovar/rejeitar solicitações com base em fluxos configuráveis.
*   *Equipe de Compras*: Converter solicitações aprovadas em pedidos de compra e acompanhar o status das entregas.
*   *Administradores*: Gerenciar usuários, permissões e cadastros gerais.

## 3. Funcionalidades do Sistema (Módulos)

### 3.1. Módulo de Solicitação de Compra

*   *Criação de Solicitação*:
    *   Campos obrigatórios: Nome do item/serviço, quantidade, descrição detalhada, data desejada para entrega, centro de custo, justificativa da compra.
    *   Anexos: Possibilidade de anexar múltiplos documentos (ex: cotações, especificações técnicas).
    *   Prioridade: Definir prioridade (Baixa, Média, Alta, Urgente).
    *   Suporte a múltiplos itens em uma única solicitação.
*   *Edição de Solicitação*:
    *   Usuários podem editar solicitações com status "Pendente".
    *   Manter um histórico de edições visível.
*   *Visualização de Solicitação*:
    *   Painel para o usuário visualizar o status de suas solicitações (pendente, aprovada, rejeitada, em pedido, concluída).
    *   Funcionalidade de filtros e busca avançada (por status, data, solicitante, etc.).

### 3.2. Módulo de Aprovação

*   *Fluxo de Aprovação Configurável*:
    *   Suporte a múltiplos níveis e sequências de aprovação (ex: Gerente de Departamento -> Gerente Financeiro -> Diretor).
    *   Definição de regras de aprovação baseadas em valores (ex: compras > R$ 5.000,00 exigem aprovação da diretoria).
*   *Notificações*:
    *   Aprovadores devem receber notificações (via e-mail e no sistema) sobre solicitações pendentes de sua ação.
*   *Aprovação/Rejeição*:
    *   Opções claras para "Aprovar" ou "Rejeitar".
    *   Campo de justificativa obrigatório para rejeição.
    *   Funcionalidade para "Solicitar Mais Informações" ao solicitante, pausando o fluxo de aprovação.
*   *Visualização Centralizada*:
    *   Aprovadores devem ter um painel com todas as solicitações pendentes de sua aprovação.

### 3.3. Módulo de Pedidos de Compra

*   *Geração de Pedido (Ordem de Compra)*:
    *   A equipe de compras pode converter uma ou mais solicitações aprovadas em um único Pedido de Compra (OC).
    *   Seleção de fornecedores de uma base pré-cadastrada ou cadastro de novos fornecedores.
    *   Campos: Condições de pagamento, prazo de entrega negociado, valor total.
*   *Envio do Pedido*:
    *   Capacidade de gerar um PDF do pedido e enviá-lo por e-mail diretamente do sistema para o fornecedor.
*   *Acompanhamento do Pedido*:
    *   Atualização de status do pedido (ex: enviado, em trânsito, entregue parcialmente, entregue, cancelado).
    *   Registro e anexo de notas fiscais e comprovantes de entrega.

### 3.4. Módulo de Cadastro (Administração)

*   *Cadastro de Usuários*:
    *   Gerenciamento de usuários e seus papéis (solicitante, aprovador, comprador, administrador).
    *   Permissões baseadas em papel (RBAC).
*   *Cadastro de Centros de Custo*:
    *   CRUD (Create, Read, Update, Delete) para centros de custo.
*   *Cadastro de Fornecedores*:
    *   CRUD para fornecedores com informações detalhadas (nome, CNPJ, contato, dados bancários, etc.).
*   *Cadastro de Produtos/Serviços (Catálogo)*:
    *   (Opcional) Funcionalidade para criar um catálogo de itens/serviços pré-aprovados para agilizar a criação de solicitações.

### 3.5. Módulo de Relatórios e Dashboard

*   *Dashboard*:
    *   Painel principal com visualização gráfica do status geral das compras (solicitações pendentes, pedidos em aberto, gastos por centro de custo, etc.).
*   *Relatórios*:
    *   Geração de relatórios personalizáveis por período, centro de custo, status, tipo de compra.
    *   Exportação de todos os relatórios para formatos Excel e PDF.

## 4. Requisitos Não Funcionais (NFRs)

*   *Desempenho*:
    *   O sistema deve responder a 95% das requisições em menos de 3 segundos.
    *   Suporte a um mínimo de 100 usuários concorrentes.
*   *Segurança*:
    *   Autenticação de usuários segura (login/senha com política de senhas fortes, opcional: integração com AD/LDAP).
    *   Controle de acesso baseado em papel (RBAC).
    *   Criptografia de dados sensíveis em trânsito (HTTPS) e em repouso (senhas, informações bancárias).
    *   Proteção contra as vulnerabilidades do OWASP Top 10.
*   *Usabilidade*:
    *   Interface intuitiva, limpa e de fácil utilização.
    *   Design responsivo para acesso em desktop, tablet e mobile.
    *   Mensagens de erro claras e informativas para o usuário.
*   *Manutenibilidade*:
    *   Código-fonte modular, bem documentado e com testes unitários/integração.
    *   Facilidade para futuras atualizações e inclusão de novas funcionalidades.
*   *Escalabilidade*:
    *   Arquitetura projetada para escalar horizontalmente para suportar o aumento de usuários e volume de dados.
*   *Confiabilidade*:
    *   Alto tempo de atividade (meta de 99.9% de uptime).
    *   Estratégia de backup e recuperação de desastres.
*   *Compatibilidade*:
    *   Compatível com as versões mais recentes dos principais navegadores web (Chrome, Firefox, Edge, Safari).

## 5. Tecnologias Propostas

*   *Frontend*:
    *   Framework: React.js / Vue.js / Angular (a ser definido com base na expertise da equipe).
    *   UI/UX: Material-UI / Ant Design / Bootstrap.
    *   Estilo: CSS, SASS/LESS.
*   *Backend*:
    *   Linguagem/Framework: Python (Django/Flask) / Node.js (Express) / Java (Spring Boot) / C# (.NET Core) (a ser definido).
    *   Banco de Dados: PostgreSQL / MySQL (Relacional).
    *   Cache: Redis.
    *   Filas de Mensagens: RabbitMQ / Kafka (para tarefas assíncronas como notificações por e-mail).
*   *Infraestrutura*:
    *   Cloud: AWS / Google Cloud Platform / Azure.
    *   Contêineres: Docker, com orquestração via Kubernetes.
*   *Outros Serviços*:
    *   Controle de Versão: Git (GitHub/GitLab/Bitbucket).
    *   E-mail: SendGrid / Amazon SES.
    *   Busca Avançada: Elasticsearch (para pesquisa rápida em grandes volumes).

## 6. Fluxo do Sistema (Processos Detalhados)

O fluxo de compras deve seguir obrigatoriamente as 17 etapas detalhadas abaixo, garantindo rastreabilidade e controle completos.

### 6.1. Fila de Solicitação

*   O que faz: Recebe e centraliza todas as novas solicitações de compra com status inicial "Pendente - Fila de Solicitação" e um ID único.
> Objetivo: Organizar todas as demandas de entrada para análise.

### 6.2. Validação

*   O que faz: Um responsável verifica a completude e a conformidade dos dados da solicitação. Pode corrigir informações ou devolver ao solicitante para ajustes.
> Objetivo: Garantir a qualidade da informação antes de iniciar o processo de cotação.

### 6.3. Cotação

*   O que faz: A equipe de compras solicita e recebe propostas de fornecedores. O sistema deve permitir o registro e a comparação das cotações recebidas.
> Objetivo: Obter as melhores condições de mercado (preço, prazo, qualidade).

### 6.4. Cotação Ganhadora

*   O que faz: A equipe de compras seleciona a melhor proposta/fornecedor e registra a escolha no sistema, formalizando a intenção de compra.
> Objetivo: Selecionar o fornecedor com o melhor custo-benefício.

### 6.5. Homologação Técnica

*   O que faz: Um especialista técnico avalia se o produto/serviço da cotação ganhadora atende a todos os requisitos técnicos necessários.
> Objetivo: Garantir que a solução adquirida é tecnicamente adequada e compatível.

### 6.6. Homologação Técnica Reprovada

*   O que faz: Se a avaliação técnica for negativa, a solicitação entra neste status. O sistema registra a justificativa e permite o retorno a etapas anteriores (ex: Cotação) ou o arquivamento.
> Objetivo: Documentar e tratar reprovações técnicas, evitando compras inadequadas.

### 6.7. Aprovação do Solicitante

*   O que faz: A proposta final (fornecedor, preço, condições) retorna ao solicitante original para sua aprovação final.
> Objetivo: Garantir que a solução cotada ainda atende à necessidade original do requisitante.

### 6.8. Aprovação da Diretoria

*   O que faz: A solicitação passa pelo fluxo de aprovação gerencial/diretoria, conforme as regras de alçada.
> Objetivo: Garantir o alinhamento financeiro e estratégico da compra.

### 6.9. Pedido Aprovado

*   O que faz: Após todas as aprovações, o status muda para "Pedido Aprovado", notificando a equipe de compras para emitir a Ordem de Compra.
> Objetivo: Sinalizar que a compra está autorizada e pronta para ser executada.

### 6.10. Pedido Reprovado

*   O que faz: Se reprovado em qualquer etapa de aprovação, a solicitação entra neste status. O sistema registra o motivo, data e responsável pela reprovação.
> Objetivo: Manter um histórico claro de todas as solicitações que não prosseguiram.

### 6.11. Segunda Aprovação Diretoria

*   O que faz: Para casos de alto valor, complexidade ou que sofreram alterações significativas, pode ser exigida uma segunda rodada de aprovação da diretoria.
> Objetivo: Fornecer uma camada extra de governança para compras críticas.

### 6.12. Contrato/NF/Ordem de Compra

*   O que faz: A equipe de compras gera e anexa os documentos formais da transação (Ordem de Compra, Contrato, Nota Fiscal) ao pedido no sistema.
> Objetivo: Formalizar legal e comercialmente a transação.

### 6.13. Pagamento

*   O que faz: O processo de pagamento ao fornecedor é executado e registrado no sistema, conforme as condições acordadas.
> Objetivo: Garantir o cumprimento das obrigações financeiras.

### 6.14. Recebimento / Recepção

*   O que faz: A área responsável (almoxarifado, solicitante) confirma o recebimento do produto/serviço, verificando a conformidade com o pedido. O sistema deve registrar esta etapa.
> Objetivo: Assegurar que o que foi entregue corresponde ao que foi comprado.

### 6.15. Concluído

*   O que faz: Após o recebimento e a finalização de todas as etapas, o status da solicitação muda para "Concluído", encerrando seu ciclo de vida ativo.
> Objetivo: Finalizar o processo de compra de forma organizada.

### 6.16. Arquivado Concluído

*   O que faz: Pedidos concluídos são movidos para um arquivo histórico após um certo período, saindo da visão ativa, mas mantendo a rastreabilidade.
> Objetivo: Gerenciar o volume de dados ativos e manter um histórico para auditoria.

### 6.17. Arquivado Reprovado

*   O que faz: Solicitações reprovadas que não serão reativadas são movidas para um arquivo morto, com todas as justificativas registradas.
> Objetivo: Manter um registro permanente de todas as solicitações reprovadas para fins de análise e conformidade.




## 7. Recursos Avançados e Tecnologias Modernas

Para garantir que o Sistema de Compras seja robusto, escalável e preparado para o futuro, propomos a inclusão de recursos avançados e a adoção de tecnologias modernas que complementam as já listadas. Estas adições visam otimizar a experiência do usuário, a eficiência operacional e a capacidade de integração com outros sistemas.

### 7.1. Inteligência Artificial e Machine Learning (IA/ML)

A incorporação de IA/ML pode trazer benefícios significativos para o sistema, automatizando tarefas repetitivas e fornecendo insights valiosos. [1]

*   *Previsão de Demanda*: Utilizar algoritmos de ML para analisar o histórico de compras e prever futuras necessidades, otimizando o planejamento e reduzindo custos.
*   *Automação de Classificação*: Classificar automaticamente itens e serviços com base em descrições textuais, sugerindo centros de custo e categorias, o que agiliza a criação de solicitações.
*   *Detecção de Fraudes*: Analisar padrões de compra para identificar anomalias e potenciais atividades fraudulentas, aumentando a segurança do processo.
*   *Otimização de Fornecedores*: Recomendar fornecedores com base em critérios como histórico de desempenho, preço e prazo de entrega, utilizando modelos preditivos.

### 7.2. Automação de Processos Robóticos (RPA)

RPA pode ser utilizada para automatizar interações com sistemas externos legados ou tarefas manuais repetitivas que não possuem APIs diretas. [2]

*   *Preenchimento Automático de Formulários*: Automatizar o preenchimento de formulários em sistemas de fornecedores ou financeiros.
*   *Conciliação de Dados*: Comparar e conciliar dados entre o Sistema de Compras e outros sistemas (ex: ERP, contabilidade) para garantir a consistência.

### 7.3. Blockchain para Transparência e Rastreabilidade

A tecnologia Blockchain pode ser explorada para aumentar a transparência e a imutabilidade dos registros de transações, especialmente em cadeias de suprimentos complexas. [3]

*   *Registro Imutável de Transações*: Registrar cada etapa do processo de compra (solicitação, aprovação, pedido, pagamento, recebimento) em uma blockchain privada, garantindo a integridade e a auditabilidade dos dados.
*   *Contratos Inteligentes (Smart Contracts)*: Automatizar a execução de cláusulas contratuais (ex: liberação de pagamento após confirmação de recebimento) quando condições pré-definidas são atendidas.

### 7.4. Microsserviços e Serverless

Adoção de uma arquitetura de microsserviços e funções serverless para maior flexibilidade, escalabilidade e resiliência. [4]

*   *Decomposição de Módulos*: Cada módulo (Solicitação, Aprovação, Pedidos, Cadastro) pode ser implementado como um microsserviço independente, facilitando o desenvolvimento, a implantação e a manutenção.
*   *Funções Serverless*: Utilizar funções serverless (ex: AWS Lambda, Google Cloud Functions) para tarefas assíncronas e de processamento de eventos, como notificações, geração de PDFs e processamento de anexos.

### 7.5. GraphQL para APIs Flexíveis

Complementar as APIs RESTful com GraphQL para permitir que os clientes solicitem exatamente os dados de que precisam, reduzindo o excesso de dados e o número de requisições. [5]

*   *Consultas Otimizadas*: Frontend pode construir consultas complexas para obter dados de múltiplos recursos em uma única requisição.
*   *Evolução da API*: Adicionar novos campos e recursos à API sem impactar os clientes existentes.

### 7.6. Observabilidade e Monitoramento Avançado

Implementar ferramentas de observabilidade para monitorar o desempenho, a saúde e o comportamento do sistema em tempo real. [6]

*   *Monitoramento de Logs*: Coleta centralizada de logs (ex: ELK Stack, Grafana Loki) para análise e depuração.
*   *Métricas e Tracing*: Utilizar ferramentas como Prometheus/Grafana para métricas e Jaeger/Zipkin para tracing distribuído, permitindo identificar gargalos e problemas de desempenho.
*   *Alertas Proativos*: Configurar alertas para anomalias e eventos críticos, garantindo uma resposta rápida a incidentes.




## 8. Consulta de Informações via API de Outros Sistemas

A capacidade de consultar e integrar informações de sistemas externos via API é crucial para a eficiência e a automação do Sistema de Compras. Isso permite a validação de dados, o enriquecimento de informações e a sincronização com outras plataformas corporativas, como ERPs, sistemas de gestão de fornecedores, ou bancos de dados financeiros. [7]

### 8.1. Princípios de Integração via API

Para garantir uma integração robusta e segura, o sistema seguirá as melhores práticas de design e consumo de APIs:

*   *Padrões RESTful*: Priorizar o uso de APIs RESTful para a maioria das integrações, devido à sua simplicidade, escalabilidade e ampla adoção. [8]
*   *Autenticação e Autorização*: Implementar mecanismos de segurança robustos, como OAuth 2.0 ou chaves de API, para garantir que apenas sistemas autorizados possam acessar os dados. [9]
*   *Tratamento de Erros*: Implementar tratamento de erros abrangente para lidar com falhas de rede, respostas inválidas ou indisponibilidade de APIs externas, com mecanismos de retry e fallback.
*   *Versionamento de API*: Utilizar versionamento (ex: /api/v1/) para garantir a compatibilidade retroativa e permitir a evolução das integrações sem quebrar funcionalidades existentes.
*   *Monitoramento de Integrações*: Monitorar o desempenho e a saúde das integrações com APIs externas, com alertas para latência, erros ou indisponibilidade.

### 8.2. Casos de Uso para Integração via API

Diversos cenários se beneficiarão da consulta de informações via API:

*   *Validação de Fornecedores*: Ao cadastrar um novo fornecedor ou ao selecionar um existente, o sistema pode consultar uma API externa (ex: Receita Federal para CNPJ, ou um sistema de gestão de fornecedores) para validar dados cadastrais, status legal e informações financeiras. Isso garante a conformidade e a precisão dos dados do fornecedor.
*   *Consulta de Catálogo de Produtos/Serviços (ERP)*: Se a organização possuir um catálogo centralizado de produtos e serviços em um sistema ERP, o Sistema de Compras pode consultar essa API para preencher automaticamente detalhes de itens (descrição, unidade de medida, preço de referência) ao criar uma solicitação de compra. Isso evita a duplicação de dados e garante a padronização.
*   *Verificação de Saldo Orçamentário (Financeiro)*: Antes de aprovar uma solicitação de compra, o sistema pode consultar uma API do sistema financeiro para verificar o saldo disponível no centro de custo ou projeto associado. Isso garante que a compra está dentro do orçamento e agiliza o processo de aprovação.
*   *Status de Pagamento (Financeiro)*: Após a emissão de um pedido de compra, o sistema pode consultar a API do sistema financeiro para obter o status de pagamento (ex: pago, pendente, atrasado) e atualizar o status do pedido no Sistema de Compras.
*   *Informações de Entrega (Logística/Transportadora)*: Para pedidos que envolvem entrega física, o sistema pode integrar-se com APIs de transportadoras ou sistemas de logística para rastrear o status da entrega e atualizar o solicitante e a equipe de compras.
*   *Sincronização de Usuários e Permissões (RH/AD)*: Integrar com APIs de sistemas de RH ou Active Directory (AD/LDAP) para sincronizar informações de usuários, papéis e permissões, simplificando a gestão de acessos e garantindo que as informações de colaboradores estejam sempre atualizadas.

### 8.3. Exemplo de Implementação (Conceitual)

Considerando a necessidade de consultar informações de fornecedores, um fluxo de integração via API poderia ser:

1.  *Evento*: Usuário insere o CNPJ de um fornecedor no formulário de cadastro ou seleção.
2.  *Chamada API*: O backend do Sistema de Compras faz uma requisição HTTP GET para a API externa de validação de CNPJ (ex: GET /api/v1/fornecedores/cnpj/{cnpj}).
3.  *Autenticação*: A requisição inclui um token de autenticação (OAuth 2.0) no cabeçalho Authorization.
4.  *Resposta*: A API externa retorna um JSON com os dados do fornecedor (razão social, endereço, status, etc.) ou um erro se o CNPJ for inválido ou não encontrado.
5.  *Processamento*: O backend do Sistema de Compras processa a resposta:
    *   Se sucesso: Preenche automaticamente os campos do formulário com os dados retornados.
    *   Se erro: Exibe uma mensagem de erro clara para o usuário e registra o incidente.

python
import requests

def consultar_fornecedor_por_cnpj(cnpj: str, api_key: str) -> dict:
    """
    Consulta informações de um fornecedor via API externa usando o CNPJ.
    """
    url = f"https://api.provedor-externo.com/v1/fornecedores/cnpj/{cnpj}"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }
    try:
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()  # Levanta exceção para status de erro HTTP
        return response.json()
    except requests.exceptions.HTTPError as http_err:
        print(f"Erro HTTP ao consultar fornecedor: {http_err}")
        return {"error": "Erro na API externa", "details": str(http_err)}
    except requests.exceptions.ConnectionError as conn_err:
        print(f"Erro de conexão ao consultar fornecedor: {conn_err}")
        return {"error": "Erro de conexão", "details": str(conn_err)}
    except requests.exceptions.Timeout as timeout_err:
        print(f"Timeout ao consultar fornecedor: {timeout_err}")
        return {"error": "Tempo limite excedido", "details": str(timeout_err)}
    except requests.exceptions.RequestException as req_err:
        print(f"Erro inesperado ao consultar fornecedor: {req_err}")
        return {"error": "Erro desconhecido", "details": str(req_err)}

# Exemplo de uso (em um ambiente de desenvolvimento)
# if __name__ == "__main__":
#     cnpj_exemplo = "12345678000190"  # CNPJ fictício
#     minha_api_key = "sua_chave_api_aqui" # Substitua pela sua chave de API real
#     dados_fornecedor = consultar_fornecedor_por_cnpj(cnpj_exemplo, minha_api_key)
#     print(dados_fornecedor)


### 8.4. Ferramentas e Gerenciamento de APIs

Para gerenciar e monitorar as integrações de API de forma eficaz, serão utilizadas ferramentas como: [10]

*   *Postman/Insomnia*: Para testes e documentação de APIs durante o desenvolvimento.
*   *Swagger/OpenAPI*: Para descrever e documentar as APIs internas e externas, facilitando o consumo e a manutenção.
*   *API Gateway (ex: AWS API Gateway, Google Apigee)*: Para gerenciar o tráfego de API, aplicar políticas de segurança, rate limiting, caching e monitoramento centralizado. [11]

## 9. Fluxo do Sistema (Processos Detalhados - Continuação)

O fluxo de compras detalhado anteriormente (Seção 6) será aprimorado com as integrações de API nos pontos relevantes, como:

*   *Validação (6.2)*: Integração com API de validação de fornecedores.
*   *Cotação (6.3)*: Possibilidade de consultar APIs de fornecedores para cotações em tempo real (se disponível).
*   *Contrato/NF/Ordem de Compra (6.12)*: Integração com APIs financeiras para validação de documentos.
*   *Pagamento (6.13)*: Integração com APIs de sistemas financeiros para registro e acompanhamento de pagamentos.
*   *Recebimento / Recepção (6.14)*: Integração com APIs de logística para confirmação de entrega.

## 10. Referências

[1] Novas Tecnologias no Desenvolvimento de Software 2025. Disponível em: [https://programadoresbrasil.com/mercado/novas-tecnologias-desenvolvimento-software-2025/](https://programadoresbrasil.com/mercado/novas-tecnologias-desenvolvimento-software-2025/)
[2] Automação de Processos Robóticos (RPA). Disponível em: [https://www.ibm.com/br-pt/topics/robotic-process-automation](https://www.ibm.com/br-pt/topics/robotic-process-automation)
[3] Blockchain. Disponível em: [https://aws.amazon.com/pt/blockchain/what-is-blockchain/](https://aws.amazon.com/pt/blockchain/what-is-blockchain/)
[4] Microsserviços e Serverless. Disponível em: [https://aws.amazon.com/pt/microservices/](https://aws.amazon.com/pt/microservices/) e [https://aws.amazon.com/pt/serverless/](https://aws.amazon.com/pt/serverless/)
[5] GraphQL. Disponível em: [https://graphql.org/](https://graphql.org/)
[6] Observabilidade. Disponível em: [https://aws.amazon.com/pt/what-is/observability/](https://aws.amazon.com/pt/what-is/observability/)
[7] Melhores práticas para APIs. Disponível em: [https://blog.engdb.com.br/melhores-praticas-para-apis/](https://blog.engdb.com.br/melhores-praticas-para-apis/)
[8] O que é API REST? Disponível em: [https://www.redhat.com/pt-br/topics/api/what-is-a-rest-api](https://www.redhat.com/pt-br/topics/api/what-is-a-rest-api)
[9] Segurança de API: 8 práticas essenciais ao fazer integração. Disponível em: [https://www.docusign.com/pt-br/blog/seguranca-de-api](https://www.docusign.com/pt-br/blog/seguranca-de-api)
[10] As 5 melhores ferramentas de gerenciamento de API para 2025. Disponível em: [https://www.jitterbit.com/pt/blog/best-api-management-tools/](https://www.jitterbit.com/pt/blog/best-api-management-tools/)
[11] Gerenciamento de APIs – Ferramentas, serviços e melhores práticas. Disponível em: [https://aws.amazon.com/pt/api-gateway/api-management/](https://aws.amazon.com/pt/api-gateway/api-management/