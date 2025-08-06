# Sistema de Compras e Suprimentos 🛒

Uma plataforma completa para gestão de solicitações, aprovações e pedidos de compra, desenvolvida com React, TypeScript e Supabase.

## 🚀 Funcionalidades

### Módulo Público
- ✅ **Solicitação de Compras**: Formulário intuitivo com wizard de 4 etapas
- 📎 **Upload de Anexos**: Suporte a múltiplos arquivos e tipos
- 🔄 **Auto-save**: Salvamento automático do progresso
- 📱 **Responsivo**: Interface adaptada para mobile e desktop

### Módulo Privado (Administrativo)
- 📊 **Dashboard**: Métricas KPI e visão geral do sistema
- ✅ **Gestão de Aprovações**: Fluxo configurável com 17 status
- 📋 **Lista de Solicitações**: Busca avançada e filtros
- 👥 **Gestão de Usuários**: Sistema RBAC com 4 perfis
- 🏢 **Cadastros**: Fornecedores, centros de custo, produtos
- 📈 **Relatórios**: Dashboard gerencial com gráficos interativos

### Sistema de Status (17 Etapas Obrigatórias)
1. **Fila de Solicitação** → 2. **Validação** → 3. **Cotação** → 4. **Cotação Ganhadora** → 5. **Homologação Técnica** → 6. **Homologação Técnica Reprovada** → 7. **Aprovação do Solicitante** → 8. **Aprovação da Diretoria** → 9. **Pedido Aprovado** → 10. **Pedido Reprovado** → 11. **Segunda Aprovação Diretoria** → 12. **Contrato/NF/Ordem de Compra** → 13. **Pagamento** → 14. **Recebimento/Recepção** → 15. **Concluído** → 16. **Arquivado Concluído** → 17. **Arquivado Reprovado**

## 🛠️ Stack Tecnológica

### Frontend
- **React 18** + **TypeScript** (strict mode)
- **Vite** (build tool otimizado)
- **shadcn/ui** + **Radix UI** + **Tailwind CSS**
- **React Hook Form** + **Zod** (validação)
- **TanStack Query** (server state)
- **Zustand** (client state)
- **React Router v6** (roteamento)

### Backend & Database
- **Supabase** (BaaS completo)
- **PostgreSQL** (banco principal)
- **Row Level Security** (RLS)
- **Supabase Auth** (autenticação)
- **Realtime subscriptions** (notificações)

## 📁 Arquitetura do Projeto

### Estrutura de Pastas (Clean Architecture + Atomic Design)
```
src/
├── app/                    # Configuração da aplicação
│   ├── providers/         # Context providers
│   ├── router/           # Configuração de rotas
│   └── store/            # Store global (Zustand)
├── shared/               # Código compartilhado
│   ├── components/       # Componentes reutilizáveis
│   │   ├── ui/          # shadcn/ui components
│   │   ├── forms/       # Componentes de formulário
│   │   ├── layout/      # Layout components
│   │   └── feedback/    # Loading, error, toast
│   ├── hooks/           # Custom hooks globais
│   ├── lib/             # Utilitários e configurações
│   ├── constants/       # Constantes da aplicação
│   └── types/           # Tipos TypeScript globais
├── entities/            # Entidades de negócio
│   ├── user/           # User entity
│   ├── supplier/       # Supplier entity
│   └── cost-center/    # Cost Center entity
├── features/           # Features por módulo
│   ├── auth/           # Autenticação
│   ├── solicitation/   # Solicitação de Compra
│   ├── approval/       # Aprovação
│   ├── orders/         # Pedidos
│   ├── registry/       # Cadastros
│   └── reports/        # Relatórios
├── pages/              # Páginas da aplicação
│   ├── public/         # Páginas públicas
│   └── private/        # Páginas privadas
└── widgets/            # Widgets compostos
```

### Padrões Arquiteturais
- **Domain-Driven Design (DDD)**: Separação por domínios de negócio
- **Feature-Sliced Design**: Organização por funcionalidades
- **RBAC (Role-Based Access Control)**: 4 perfis (Solicitante, Aprovador, Comprador, Admin)
- **Clean Architecture**: Separação de responsabilidades em camadas

## 🚀 Início Rápido

### Pré-requisitos
- **Node.js** ≥ 18.0.0
- **npm** ≥ 8.0.0
- **Conta Supabase** (para banco de dados)

### Instalação

1. **Clone o repositório**
```bash
git clone <repository-url>
cd Suprimento
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env.local
```

Edite o arquivo `.env.local` com suas credenciais:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Execute o projeto**
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:8080`

### Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev              # Iniciar servidor de desenvolvimento
npm run build            # Build para produção  
npm run build:dev        # Build para desenvolvimento
npm run preview          # Visualizar build de produção

# Qualidade de Código
npm run lint            # Executar ESLint
npm run typecheck       # Verificar tipos TypeScript
npm run format          # Formatar código com Prettier
npm run format:check    # Verificar formatação

# Testes
npm run test            # Executar testes unitários
npm run test:watch      # Executar testes em modo watch
npm run test:coverage   # Gerar relatório de cobertura
```

## 🔧 Configuração do Banco de Dados

O sistema utiliza **Supabase** com 10 tabelas principais:

1. **usuarios** - Sistema de usuários com RBAC
2. **centros_custo** - Centros de custo organizacionais  
3. **fornecedores** - Base de fornecedores homologados
4. **solicitacoes** - Solicitações de compra principais
5. **itens_solicitacao** - Itens detalhados (1:N)
6. **anexos** - Documentos e arquivos
7. **historico_status** - Auditoria completa
8. **cotacoes** - Propostas de fornecedores
9. **aprovacoes** - Fluxo de aprovação
10. **pedidos_compra** - Ordens de compra

### Scripts SQL de Migração
Os scripts estão organizados em:
- `migrations/` - Migrações do banco
- `database-schema.sql` - Schema completo
- `seed-data.sql` - Dados iniciais

## 👥 Sistema de Permissões (RBAC)

### Perfis de Usuário
- **👤 Solicitante**: Criar e gerenciar suas solicitações
- **✅ Aprovador**: Revisar e aprovar/rejeitar solicitações
- **🛒 Comprador**: Converter solicitações em pedidos, gerenciar fornecedores
- **⚙️ Admin**: Acesso completo ao sistema

### Permissões Granulares
- Baseadas em ações específicas (create, read, update, delete)
- Políticas RLS no Supabase para segurança em nível de linha
- Middleware de autorização no frontend

## 🔒 Segurança

- **Row Level Security (RLS)** no Supabase
- **Validação dupla** (frontend + backend)
- **Sanitização de inputs** para prevenir XSS
- **Rate limiting** nas APIs
- **Audit logging** para ações críticas

## 📈 Performance

- **Code splitting** por rota e feature
- **Lazy loading** de componentes
- **Cache strategy** com TanStack Query
- **Bundle optimization** com Tree shaking
- **Image optimization** e compressão

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 📞 Suporte

- **Email**: suporte@sistema.com
- **Documentação**: [Link para docs]
- **Issues**: [GitHub Issues]

---

Desenvolvido com ❤️ usando React + TypeScript + Supabase