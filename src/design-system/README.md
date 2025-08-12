# Design System - Sistema de Suprimentos

## Visão Geral

O Design System do Sistema de Suprimentos é um conjunto abrangente de padrões de design, componentes reutilizáveis e diretrizes que garantem consistência e qualidade na experiência do usuário em toda a aplicação.

## Princípios de Design

### 1. **Clarity (Clareza)**
- Interfaces claras e objetivas
- Hierarquia visual bem definida
- Comunicação direta e eficiente

### 2. **Efficiency (Eficiência)**
- Redução de cliques e navegação
- Densidade de informação otimizada
- Fluxos de trabalho simplificados

### 3. **Consistency (Consistência)**
- Padrões visuais uniformes
- Comportamentos previsíveis
- Linguagem de design coesa

### 4. **Accessibility (Acessibilidade)**
- Conformidade com WCAG 2.1 AA
- Suporte a tecnologias assistivas
- Design inclusivo por padrão

### 5. **Professional (Profissionalismo)**
- Estética corporativa e sóbria
- Confiabilidade visual
- Credibilidade empresarial

## Arquitetura do Sistema

```
/design-system/
├── tokens/           # Design tokens (cores, tipografia, etc.)
├── foundations/      # Fundações (layout, grid, etc.)
├── components/       # Componentes reutilizáveis
├── patterns/         # Padrões de design complexos
├── guidelines/       # Diretrizes de uso
└── documentation/    # Documentação e exemplos
```

## Design Tokens

### Hierarquia de Tokens

1. **Global Tokens** - Valores primitivos (cores hex, tamanhos px)
2. **Semantic Tokens** - Significado semântico (primary, secondary)
3. **Component Tokens** - Específicos de componentes

### Categorias de Tokens

- **Colors** - Paleta completa com variações semânticas
- **Typography** - Escalas, pesos e famílias de fonte
- **Spacing** - Sistema de espaçamento consistente
- **Elevation** - Sombras e profundidade
- **Animation** - Durações e curvas de animação
- **Border Radius** - Arredondamento de bordas
- **Grid & Layout** - Sistema de grid e breakpoints

## Componentes Base

### Atomic Design Structure

```
Atoms (Átomos)
├── Button
├── Input
├── Label
├── Icon
└── Badge

Molecules (Moléculas)
├── SearchBox
├── FormField
├── Card
└── DropdownMenu

Organisms (Organismos)
├── Header
├── Sidebar
├── DataTable
└── Dashboard

Templates (Templates)
├── DashboardLayout
├── FormLayout
└── ListLayout

Pages (Páginas)
├── DashboardPage
├── SolicitationPage
└── ReportsPage
```

## Padrões de Interação

### Estados de Interface

- **Loading** - Indicadores de carregamento
- **Empty** - Estados vazios informativos
- **Error** - Tratamento de erros
- **Success** - Confirmações de sucesso

### Feedback Visual

- **Animations** - Transições fluidas
- **Micro-interactions** - Feedback imediato
- **Progress Indicators** - Progresso de tarefas
- **Notifications** - Sistema de notificações

## Guidelines de Uso

### Layout e Grid

- **Container máximo**: 1400px
- **Grid**: 12 colunas com gaps de 24px
- **Breakpoints**: 
  - Mobile: 320px-767px
  - Tablet: 768px-1023px
  - Desktop: 1024px+

### Tipografia

- **Fonte primária**: Inter (sistema)
- **Fonte monospace**: JetBrains Mono
- **Escala modular**: 1.25 (quinta perfeita)
- **Line height**: 1.4-1.6 para legibilidade

### Cores

- **Primária**: Azul profissional (#2563eb)
- **Secundária**: Cinza neutro (#64748b)
- **Semânticas**: Verde (sucesso), Amarelo (aviso), Vermelho (erro)
- **Contraste**: Mínimo 4.5:1 para texto

### Espaçamento

- **Base**: 4px (0.25rem)
- **Escala**: 4, 8, 12, 16, 24, 32, 48, 64px
- **Padding de componentes**: Múltiplos de 8px
- **Margins**: Múltiplos de 16px

## Implementação

### Como Usar

1. **Importar tokens**:
```typescript
import { buyerTheme } from '@/design-system/tokens/buyer-theme'
```

2. **Usar componentes**:
```typescript
import { Button, Card } from '@/design-system/components'
```

3. **Aplicar classes utilitárias**:
```typescript
className={cn('bg-primary-500 text-white', className)}
```

### Extensibilidade

O sistema é projetado para ser extensível através de:

- **Theme variants** - Diferentes temas por contexto
- **Component composition** - Composição de componentes
- **Custom hooks** - Hooks reutilizáveis
- **Utility classes** - Classes utilitárias customizadas

## Ferramentas de Desenvolvimento

### Storybook
- Documentação interativa de componentes
- Testes visuais automatizados
- Design review colaborativo

### Design Tokens Studio
- Sincronização com Figma
- Versionamento de tokens
- Exportação automática

### Accessibility Testing
- axe-core integration
- Lighthouse audits
- Screen reader testing

## Roadmap

### Versão 1.0 (Atual)
- ✅ Design tokens base
- ✅ Componentes fundamentais
- ✅ Layout system
- ✅ Color system

### Versão 1.1 (Próxima)
- 🔄 Componentes avançados (DataTable, Charts)
- 🔄 Dark mode support
- 🔄 Animation system
- 🔄 Mobile optimizations

### Versão 2.0 (Futuro)
- 📋 Design system automation
- 📋 Advanced theming
- 📋 Component marketplace
- 📋 AI-powered suggestions

## Contribuição

Para contribuir com o design system:

1. Siga as diretrizes de nomenclatura
2. Mantenha a documentação atualizada
3. Teste acessibilidade em todas as contribuições
4. Use semantic versioning para mudanças

## Recursos

- [Figma Design Library](link-figma)
- [Component Storybook](link-storybook)
- [Accessibility Guidelines](link-a11y)
- [Design Principles](link-principles)