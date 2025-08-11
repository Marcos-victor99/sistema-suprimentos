# 📝 Guia de Engenharia de Prompts - Sistema de Suprimentos

## 🎯 Visão Geral

Este documento estabelece as diretrizes completas para uso do sistema otimizado de prompts no Sistema de Suprimentos. O framework foi projetado para fornecer mensagens contextualizadas, reduzir confusão do usuário e acelerar o debug de problemas.

## 📊 Arquitetura do Sistema

### Estrutura Hierárquica

```
PromptSystem/
├── AuthPrompts/          # Autenticação e login
├── SolicitationPrompts/  # Solicitações de compra
├── ApprovalPrompts/      # Aprovações
├── OrderPrompts/         # Pedidos e entregas
├── MCPPrompts/          # Integração com MCP servers
├── DebugPrompts/        # Sistema de debug
├── EmailTemplates/      # Templates de email
└── I18nStrategy/        # Internacionalização
```

## 🚀 Implementação Rápida

### 1. Importar o Sistema

```typescript
import usePrompts from '@/hooks/usePrompts';
import { PromptSystem } from '@/lib/prompts/prompt-system';
```

### 2. Inicializar com Contexto

```typescript
const prompts = usePrompts({
  userRole: 'comprador',    // Role do usuário atual
  module: 'OrdersModule',   // Módulo atual
  debug: true,              // Ativar logs de debug
  locale: 'pt-BR'          // Idioma (padrão pt-BR)
});
```

### 3. Usar Prompts Contextualizados

```typescript
// Loading com narrativa progressiva
const loading = prompts.showLoading('Processando pedido...');
// ... operação assíncrona
loading.dismiss();

// Erro contextualizado
prompts.showError(error, 'Falha ao processar pedido');

// Sucesso
prompts.showSuccess('Pedido criado com sucesso!');

// Confirmação
const confirmed = await prompts.confirm(
  'Confirmar Envio',
  'Deseja enviar o pedido para aprovação?'
);
```

## 📋 Padrões por Módulo

### 🔐 Autenticação

```typescript
// Login flow
const handleLogin = async () => {
  const loading = prompts.auth.showLoginLoading();
  
  try {
    await authenticate(credentials);
    prompts.auth.showLoginSuccess();
  } catch (error) {
    prompts.showError(error);
  } finally {
    loading.dismiss();
  }
};

// Session management
if (sessionExpired) {
  prompts.auth.showSessionExpired();
  redirect('/login');
}

// Permission check
if (!hasPermission) {
  prompts.auth.showPermissionDenied();
}
```

### 📦 Solicitações

```typescript
// Criar solicitação
const handleCreateSolicitation = async () => {
  // Validar antes de enviar
  if (totalValue > budget) {
    prompts.solicitation.showBudgetExceeded(budget);
    return;
  }
  
  // Confirmar envio
  const confirmed = await prompts.solicitation.confirmSubmit();
  if (!confirmed) return;
  
  // Processar
  const loading = prompts.solicitation.showSubmitting();
  try {
    await createSolicitation(data);
    prompts.showSuccess('Solicitação enviada!');
  } catch (error) {
    prompts.showError(error);
  } finally {
    loading.dismiss();
  }
};
```

### ✅ Aprovações

```typescript
// Aprovar solicitação
const handleApprove = async (id: string) => {
  const confirmed = await prompts.approval.confirmApprove(id);
  if (!confirmed) return;
  
  const loading = prompts.showLoading('Processando aprovação...');
  try {
    await approveSolicitation(id);
    prompts.showSuccess('Solicitação aprovada!');
  } catch (error) {
    prompts.showError(error);
  } finally {
    loading.dismiss();
  }
};

// Notificar nova solicitação
prompts.approval.showNewRequest('12345', 'João Silva');
```

### 🚚 Pedidos

```typescript
// Criar pedido
const handleCreateOrder = async () => {
  const loading = prompts.orders.showConverting();
  
  try {
    // Etapa 1: Converter
    await convertToOrder(solicitation);
    
    // Etapa 2: Gerar PO
    prompts.orders.showGeneratingPO();
    const orderNumber = await generatePO(data);
    
    // Sucesso
    prompts.orders.showOrderCreated(orderNumber);
  } catch (error) {
    prompts.showError(error);
  } finally {
    loading.dismiss();
  }
};

// Status de entrega
prompts.orders.showDeliveryStatus('shipped', {
  trackingCode: 'BR123456789'
});
```

## 🔧 Sistema de Debug

### Níveis de Log

```typescript
// Debug detalhado
prompts.debug.log('Iniciando processo', { data });

// Informação
prompts.debug.info('Usuário autenticado', { userId });

// Aviso
prompts.debug.warn('Cache expirado', { key });

// Erro
prompts.debug.error('Falha na API', { error });
```

### Modo Debug Condicional

```typescript
// Só loga em modo desenvolvimento
if (import.meta.env.VITE_DEBUG === 'true') {
  prompts.debug.log('Debug info', data);
}
```

## 🌍 Internacionalização

### Estrutura de Arquivos

```
/src/locales/
├── pt-BR/
│   ├── common.json
│   ├── auth.json
│   ├── solicitation.json
│   └── errors.json
├── en-US/
│   └── ...
└── es-ES/
    └── ...
```

### Uso com i18n

```typescript
import { useTranslation } from 'react-i18next';

function Component() {
  const { t } = useTranslation();
  const prompts = usePrompts({ locale: i18n.language });
  
  // Usar chave de tradução
  prompts.show(t('auth.login.success'));
}
```

## 📧 Templates de Email

### Estrutura Padrão

```typescript
const emailTemplate = {
  subject: 'Assunto com variáveis: #{id}',
  body: `
    Olá {userName},
    
    Conteúdo principal...
    
    Dados:
    - Campo 1: {value1}
    - Campo 2: {value2}
    
    Link de ação: {actionLink}
    
    Atenciosamente,
    Sistema
  `
};

// Uso
const formatted = formatPrompt(
  emailTemplate.body,
  {
    userName: 'João',
    value1: '100',
    value2: 'Aprovado',
    actionLink: 'https://...'
  }
);
```

## 🎨 Componentes de UI para Prompts

### Toast Customizado

```typescript
// Toast com ação
prompts.show('Novo pedido recebido', {
  type: 'info',
  duration: 5000,
  actionButton: {
    label: 'Ver Detalhes',
    onClick: () => navigateTo('/pedidos/123')
  }
});
```

### Loading States Avançados

```typescript
// Loading com progresso
const loading = prompts.showLoading('Processando...');

// Atualizar mensagem
setTimeout(() => {
  toast.loading('50% concluído...', { id: loading.id });
}, 2000);

// Finalizar
loading.dismiss();
```

## 🚨 Tratamento de Erros

### Hierarquia de Erros

```typescript
// Erro genérico
catch (error) {
  prompts.showError(error);
}

// Erro com fallback
catch (error) {
  prompts.showError(
    error,
    'Não foi possível completar a operação'
  );
}

// Erro específico do domínio
catch (error) {
  if (error.code === 'BUDGET_EXCEEDED') {
    prompts.solicitation.showBudgetExceeded(available);
  } else if (error.code === 'NETWORK_ERROR') {
    prompts.showError(error, 'Verifique sua conexão');
  } else {
    prompts.showError(error);
  }
}
```

## 📊 Métricas e Analytics

### Rastreamento de Interações

```typescript
// Rastrear ações do usuário
prompts.show('Ação realizada', {
  type: 'success',
  metadata: {
    action: 'create_order',
    module: 'orders',
    timestamp: Date.now()
  }
});

// Hook para analytics
useEffect(() => {
  if (prompts.context.metadata) {
    analytics.track('prompt_shown', prompts.context.metadata);
  }
}, [prompts.context]);
```

## 🔌 Integração com MCP Servers

### Supabase MCP

```typescript
// Consulta otimizada
const loading = prompts.showLoading(
  PromptSystem.mcp.supabase.queries.fetchingData
);

try {
  const data = await supabase.from('table').select();
  prompts.showSuccess(PromptSystem.mcp.supabase.mutations.success);
} catch (error) {
  prompts.showError(
    error,
    PromptSystem.mcp.supabase.errors.queryError
  );
}
```

### Context7 MCP

```typescript
// Buscar documentação
const loading = prompts.showLoading(
  PromptSystem.mcp.context7.searching
);

try {
  const docs = await context7.search(query);
  prompts.showSuccess(PromptSystem.mcp.context7.success);
} catch (error) {
  prompts.showError(error);
}
```

## ✅ Checklist de Implementação

### Para Desenvolvedores

- [ ] Importar `usePrompts` em todos os componentes com UI
- [ ] Configurar contexto com `userRole` e `module`
- [ ] Substituir `console.log` por `prompts.debug.*`
- [ ] Usar loading narrativo para operações > 2s
- [ ] Implementar confirmações para ações destrutivas
- [ ] Adicionar tooltips contextualizados
- [ ] Tratar todos os erros com `prompts.showError`
- [ ] Testar mensagens em modo debug
- [ ] Validar i18n para todos os prompts
- [ ] Documentar novos prompts customizados

### Para Revisão de Código

- [ ] Prompts são contextualizados por role?
- [ ] Mensagens de erro incluem soluções?
- [ ] Loading states têm narrativa progressiva?
- [ ] Debug logs estão categorizados corretamente?
- [ ] Timeout handlers implementados?
- [ ] Fallbacks para erros inesperados?
- [ ] Analytics tracking configurado?
- [ ] i18n keys mapeadas?

## 📚 Exemplos Completos

### Fluxo Completo de Autenticação

```typescript
import usePrompts from '@/hooks/usePrompts';
import { useState } from 'react';

function LoginPage() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const prompts = usePrompts({ module: 'Login' });
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação
    if (!credentials.email || !credentials.password) {
      prompts.show('Preencha todos os campos', { type: 'warning' });
      return;
    }
    
    // Loading progressivo
    const loading = prompts.auth.showLoginLoading();
    
    try {
      // Etapa 1: Autenticar
      prompts.debug.log('Starting authentication', { email: credentials.email });
      const { user, session } = await supabase.auth.signInWithPassword(credentials);
      
      // Etapa 2: Verificar role
      prompts.debug.log('Checking user role', { userId: user.id });
      const role = await getUserRole(user.id);
      
      // Etapa 3: Redirecionar
      prompts.auth.showLoginSuccess();
      
      switch (role) {
        case 'admin':
          navigate('/admin/dashboard');
          break;
        case 'comprador':
          navigate('/compradores/dashboard');
          break;
        case 'aprovador':
          navigate('/aprovacao/fila');
          break;
        default:
          navigate('/solicitacoes');
      }
    } catch (error: any) {
      // Tratamento específico de erros
      if (error.message?.includes('Invalid login')) {
        prompts.showError(
          { code: 'AUTH_ERROR' },
          'Email ou senha incorretos'
        );
      } else if (error.message?.includes('Network')) {
        prompts.showError(
          { code: 'NETWORK_ERROR' },
          'Erro de conexão. Tente novamente.'
        );
      } else {
        prompts.showError(error);
      }
    } finally {
      loading.dismiss();
    }
  };
  
  return (
    <form onSubmit={handleLogin}>
      {/* Form fields */}
    </form>
  );
}
```

## 🎯 Melhores Práticas

### 1. Sempre Contextualizar

```typescript
// ❌ Ruim
prompts.show('Erro');

// ✅ Bom
prompts.showError(error, 'Falha ao criar pedido de compra');
```

### 2. Loading Narrativo

```typescript
// ❌ Ruim
setLoading(true);

// ✅ Bom
const loading = prompts.showLoading('Validando dados...');
setTimeout(() => {
  toast.loading('Enviando para aprovação...', { id: loading.id });
}, 2000);
```

### 3. Soluções nas Mensagens de Erro

```typescript
// ❌ Ruim
prompts.show('Permissão negada', { type: 'error' });

// ✅ Bom
prompts.showError(
  { code: 'PERMISSION_DENIED' },
  'Você não tem permissão para esta ação. Contate o administrador.'
);
```

### 4. Confirmações para Ações Críticas

```typescript
// ❌ Ruim
await deleteItem(id);

// ✅ Bom
const confirmed = await prompts.confirm(
  'Excluir Item',
  'Esta ação não pode ser desfeita. Confirma?'
);
if (confirmed) {
  await deleteItem(id);
}
```

## 📈 Monitoramento e Métricas

### KPIs do Sistema de Prompts

1. **Taxa de Conclusão**: % de loadings que terminam com sucesso
2. **Tempo Médio de Loading**: Duração média dos estados de loading
3. **Taxa de Timeout**: % de operações que excedem 15s
4. **Erros por Módulo**: Distribuição de erros por área
5. **Interações com Prompts**: Clicks em ações sugeridas

### Dashboard de Monitoramento

```typescript
// Coletar métricas
const metrics = {
  promptsShown: 0,
  errorsShown: 0,
  successRate: 0,
  avgLoadingTime: 0,
  timeoutRate: 0
};

// Hook para tracking
useEffect(() => {
  metrics.promptsShown++;
  
  if (prompts.context.type === 'error') {
    metrics.errorsShown++;
  }
  
  // Enviar para analytics
  analytics.track('prompt_metrics', metrics);
}, [prompts.context]);
```

## 🔄 Roadmap de Melhorias

### Versão 1.1 (Planejado)
- [ ] Suporte a prompts multimodais (imagem + texto)
- [ ] Sistema de templates reutilizáveis
- [ ] A/B testing de mensagens
- [ ] Machine learning para otimização

### Versão 1.2 (Futuro)
- [ ] Voice prompts para acessibilidade
- [ ] Personalização por usuário
- [ ] Sistema de feedback inline
- [ ] Exportação de logs estruturados

## 📞 Suporte

Para dúvidas sobre o sistema de prompts:
- Documentação: `/docs/prompts/`
- Exemplos: `/examples/prompts/`
- Issues: GitHub Issues com tag `prompts`

---

**Última atualização**: 08/08/2025
**Versão**: 1.0.0
**Mantido por**: Equipe de Engenharia de Prompts