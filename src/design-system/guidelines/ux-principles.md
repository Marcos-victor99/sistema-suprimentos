# UX/UI Guidelines - Sistema de Suprimentos

## Princípios de Design

### 1. **Clarity First (Clareza em Primeiro Lugar)**

#### Hierarquia Visual Clara
- **Títulos principais** devem usar `heading1` ou `heading2` do design system
- **Subtítulos** usam `heading3` ou `labelLarge` 
- **Corpo de texto** usa `bodyMedium` como padrão
- **Texto auxiliar** usa `bodySmall` ou `caption`

#### Contraste e Legibilidade
- **Contraste mínimo**: 4.5:1 para texto normal
- **Contraste mínimo**: 3:1 para texto grande (18px+)
- **Cores de texto**: Usar hierarquia `text.primary` → `text.secondary` → `text.tertiary`

```typescript
// ✅ Bom exemplo - hierarquia clara
<div>
  <h1 className="text-2xl font-bold text-neutral-900">Solicitações de Compra</h1>
  <p className="text-sm text-neutral-600 mt-1">Gerencie todas as solicitações</p>
</div>

// ❌ Evitar - sem hierarquia
<div>
  <span>Solicitações de Compra</span>
  <span>Gerencie todas as solicitações</span>
</div>
```

### 2. **Efficiency (Eficiência para Produtividade)**

#### Densidade de Informação Otimizada
- **Dashboards**: Usar layout compacto com `density="compact"`
- **Formulários**: Usar `density="comfortable"` para melhor usabilidade
- **Tabelas**: Usar `size="md"` como padrão, `size="sm"` para alta densidade

#### Fluxos de Trabalho Simplificados
- **Máximo 3 cliques** para ações principais
- **Ações rápidas** sempre visíveis no dashboard
- **Atalhos de teclado** para usuários avançados

```typescript
// ✅ Bom exemplo - ações rápidas visíveis
<Card>
  <CardHeader>
    <CardTitle>Solicitações Pendentes</CardTitle>
    <CardActions>
      <Button size="sm" variant="primary">Nova Solicitação</Button>
      <Button size="sm" variant="outline">Filtrar</Button>
    </CardActions>
  </CardHeader>
</Card>
```

### 3. **Consistency (Consistência em Toda Interface)**

#### Padrões de Componentes
- **Botões primários**: Apenas 1 por tela/seção
- **Botões secundários**: Para ações de apoio
- **Botões ghost**: Para ações sutis ou terciárias

#### Espaçamento Consistente
- **Entre seções**: `spacing[8]` (32px)
- **Entre componentes**: `spacing[6]` (24px) 
- **Entre elementos**: `spacing[4]` (16px)
- **Elementos internos**: `spacing[2]` (8px)

### 4. **Accessibility (Acessibilidade Incorporada)**

#### Navegação por Teclado
- **Tab order** lógico e previsível
- **Skip links** para navegação rápida
- **Focus indicators** sempre visíveis

#### Screen Readers
- **Labels descritivos** em todos os campos
- **Landmarks** para navegação por região
- **Status updates** anunciados dinamicamente

```typescript
// ✅ Bom exemplo - acessível
<Button
  aria-label="Aprovar solicitação de João Silva"
  aria-describedby="solicitation-details"
>
  Aprovar
</Button>

// ❌ Evitar - não acessível
<Button>OK</Button>
```

### 5. **Professional Trust (Confiança Profissional)**

#### Feedback de Estado
- **Loading states** para operações > 300ms
- **Success/Error feedback** imediato e claro
- **Progress indicators** para processos longos

#### Prevenção de Erros
- **Validação em tempo real** em formulários
- **Confirmação** para ações destrutivas
- **Undo/Redo** quando possível

## Padrões de Interface

### Layout de Dashboard

#### Estrutura Hierárquica
```
Header (72px altura)
├── Breadcrumb
├── Page Title
└── Quick Actions

Sidebar (280px largura)
├── Navigation Groups
├── Quick Links
└── User Menu

Main Content
├── KPI Cards Grid (4 colunas)
├── Quick Actions Cards
└── Data Tables
```

#### Responsividade
```typescript
// Grid responsivo para KPIs
<KPIGrid 
  columns={4}
  responsive
  className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
>
  <KPICard title="Pedidos" value={42} />
  <KPICard title="Orçamento" value="R$ 850k" />
</KPIGrid>
```

### Formulários Profissionais

#### Estrutura de Campos
```typescript
// Estrutura recomendada
<form className="space-y-6">
  {/* Seção principal */}
  <div className="space-y-4">
    <h2 className="text-lg font-semibold">Informações Básicas</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <InputField 
        label="Título da Solicitação"
        required
        error={errors.title}
      />
      <InputField 
        label="Centro de Custo"
        type="select"
        required
      />
    </div>
  </div>
  
  {/* Ações */}
  <div className="flex justify-end gap-3 pt-6 border-t">
    <Button variant="secondary">Cancelar</Button>
    <Button variant="primary" type="submit">Salvar</Button>
  </div>
</form>
```

### Tabelas de Dados

#### Configuração Padrão
```typescript
const columns: TableColumn[] = [
  {
    key: 'id',
    title: 'ID',
    dataIndex: 'id',
    width: '80px',
    sortable: true
  },
  {
    key: 'title',
    title: 'Título',
    dataIndex: 'title',
    sortable: true,
    ellipsis: true,
    render: (value, record) => (
      <div>
        <div className="font-medium">{value}</div>
        <div className="text-xs text-neutral-500">{record.category}</div>
      </div>
    )
  },
  {
    key: 'status',
    title: 'Status',
    dataIndex: 'status',
    width: '120px',
    render: (status) => <StatusBadge status={status} />
  }
]
```

## Estados de Interface

### Loading States

#### Skeleton Loading
```typescript
// Para cards/listas
<Card loading>
  <div className="animate-pulse space-y-4">
    <div className="h-4 bg-neutral-200 rounded w-3/4"></div>
    <div className="h-8 bg-neutral-200 rounded w-1/2"></div>
  </div>
</Card>

// Para tabelas
<DataTable loading data={[]} columns={columns} />
```

#### Progress Indicators
```typescript
// Para uploads/processos
<div className="space-y-2">
  <div className="flex justify-between text-sm">
    <span>Enviando arquivo...</span>
    <span>65%</span>
  </div>
  <div className="w-full bg-neutral-200 rounded-full h-2">
    <div className="bg-indigo-600 h-2 rounded-full transition-all duration-300" 
         style={{ width: '65%' }} />
  </div>
</div>
```

### Empty States

#### Guidelines
- **Sempre informativos**, nunca apenas "Nenhum dado"
- **Incluir ação** quando relevante
- **Usar ilustração** ou ícone apropriado

```typescript
// ✅ Bom exemplo
<EmptyState
  icon={<ShoppingCartIcon />}
  title="Nenhuma solicitação encontrada"
  description="Crie sua primeira solicitação de compra para começar"
  action={
    <Button variant="primary">Nova Solicitação</Button>
  }
/>

// ❌ Evitar
<div>Nenhum dado</div>
```

### Error States

#### Tratamento de Erros
```typescript
// Para erros de validação
<InputField 
  label="Email"
  error="Digite um email válido"
  status="error"
/>

// Para erros de sistema
<Alert variant="error">
  <AlertIcon />
  <AlertTitle>Erro ao carregar dados</AlertTitle>
  <AlertDescription>
    Não foi possível carregar as solicitações. 
    <Button variant="link" size="sm">Tentar novamente</Button>
  </AlertDescription>
</Alert>
```

## Microinterações

### Hover States
```typescript
// Botões - elevação sutil
.button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

// Cards - elevação e escala
.card:hover {
  transform: translateY(-2px) scale(1.01);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}
```

### Focus States
```typescript
// Estados de foco sempre visíveis
.focusable:focus-visible {
  outline: 2px solid theme('colors.indigo.500');
  outline-offset: 2px;
}
```

### Loading Animations
```typescript
// Pulse para placeholders
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

// Spin para loaders
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

## Boas Práticas por Contexto

### Dashboard
- **KPIs no topo** com dados mais importantes
- **Gráficos centrais** para análise visual
- **Tabelas na base** para drill-down
- **Actions rápidas** sempre acessíveis

### Formulários
- **Labels claros** e consistentes
- **Validação em tempo real** não invasiva
- **Agrupamento lógico** de campos relacionados
- **Progress indicators** para formulários longos

### Listagens
- **Filtros acessíveis** mas não obstrutivos
- **Paginação clara** com informações de contexto
- **Ações bulk** quando apropriado
- **Estados empty/loading** informativos

### Modais
- **Overlay escuro** para contexto
- **Escape key** sempre funcional
- **Focus trap** dentro do modal
- **Máximo 2 ações** primárias

## Checklist de Qualidade

### ✅ Antes de Implementar
- [ ] Layout responsivo testado
- [ ] Navegação por teclado funcional
- [ ] Cores com contraste adequado
- [ ] Estados de loading/erro implementados
- [ ] Feedback visual para ações
- [ ] Labels acessíveis em formulários

### ✅ Antes de Deploy
- [ ] Testes de usabilidade realizados
- [ ] Performance otimizada (< 3s load)
- [ ] Compatibilidade cross-browser
- [ ] Acessibilidade validada (WCAG 2.1 AA)
- [ ] Design system components utilizados
- [ ] Documentação atualizada

## Recursos de Referência

### Design Tokens
- [Foundations](../tokens/foundations.ts) - Tokens primitivos
- [Semantic Tokens](../tokens/semantic-tokens.ts) - Tokens semânticos
- [Buyer Theme](../tokens/buyer-theme.ts) - Tema corporativo

### Componentes
- [Button](../components/Button.tsx) - Botões e ações
- [Card](../components/Card.tsx) - Containers e layouts
- [KPICard](../components/KPICard.tsx) - Métricas e indicadores
- [DataTable](../components/DataTable.tsx) - Tabelas de dados

### Ferramentas
- **Figma** - Design e prototipação
- **Storybook** - Documentação de componentes
- **axe-core** - Testes de acessibilidade
- **Lighthouse** - Auditoria de performance