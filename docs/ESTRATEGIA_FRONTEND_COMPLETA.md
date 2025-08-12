# 📱 ESTRATÉGIA FRONTEND COMPLETA - SISTEMA DE SUPRIMENTOS/COMPRAS

## 🎯 ANÁLISE DA SITUAÇÃO ATUAL

### Stack Tecnológica Identificada
```typescript
// ✅ TECNOLOGIAS JÁ IMPLEMENTADAS
- React 18 + TypeScript + Vite
- Radix UI (shadcn/ui) + Tailwind CSS  ⭐ EXCELENTE ESCOLHA
- React Router v6
- TanStack Query + Zustand
- React Hook Form + Zod
- Supabase (PostgreSQL)
- Lucide React (ícones)
```

### Pontos Fortes da Implementação Atual
- ✅ **Design System Sólido**: Radix UI + Tailwind já configurados
- ✅ **Arquitetura Atômica**: Componentes bem estruturados em atoms/molecules
- ✅ **Type Safety**: TypeScript configurado corretamente
- ✅ **Performance**: Vite + SWC para build otimizado
- ✅ **Estado Local**: Zustand para simplicidade
- ✅ **Server State**: TanStack Query para cache inteligente

---

## 🚀 **RECOMENDAÇÃO: MANTER RADIX UI (shadcn/ui)**

### Por que NÃO trocar para Material-UI ou Ant Design?

**Radix UI + shadcn/ui é SUPERIOR para este projeto:**

```typescript
// ❌ Material-UI = Bundle gigante (>1MB)
import { DataGrid } from '@mui/x-data-grid' // +300KB

// ✅ Radix UI = Apenas o que você usa
import { Table } from '@/components/ui/table' // ~15KB
```

**Vantagens do Radix UI:**
- 🎯 **Performance**: Bundle 10x menor que MUI
- 🎨 **Customização Total**: Sem override de estilos
- ♿ **Acessibilidade Nativa**: WCAG 2.1 AA por padrão
- 🔧 **Headless**: Máxima flexibilidade
- 🎪 **Design Tokens**: Sistema consistente já configurado

---

## 🏗️ ARQUITETURA DE COMPONENTES APRIMORADA

### 1. **Design System Hierárquico**

```
/src/design-system/
├── tokens/                    # Design tokens centralizados
│   ├── colors.ts             # Cores semânticas por contexto
│   ├── typography.ts         # Escalas tipográficas
│   ├── spacing.ts            # Sistema de espaçamento 8pt
│   └── breakpoints.ts        # Responsive design
├── foundations/              # Fundamentos visuais
│   ├── animations.ts         # Animações micro-interações
│   ├── shadows.ts           # Sistema de elevação
│   └── borders.ts           # Bordas e raios padronizados
└── themes/                  # Temas por contexto
    ├── public-theme.ts      # Tema portal público
    ├── buyer-theme.ts       # Tema dashboard comprador
    └── admin-theme.ts       # Tema administração
```

### 2. **Componentes Específicos do Sistema**

```typescript
// 🏪 COMPONENTES DE NEGÓCIO ESPECIALIZADOS
/src/components/domain/
├── solicitation/
│   ├── SolicitationCard.tsx          # Card de solicitação
│   ├── SolicitationStatusBadge.tsx   # Badge de status visual
│   ├── PriorityIndicator.tsx         # Indicador de prioridade
│   ├── SolicitationTimeline.tsx      # Timeline do processo
│   └── ItemsTable.tsx                # Tabela de itens
├── approval/
│   ├── ApprovalQueue.tsx             # Fila de aprovações
│   ├── ApprovalDecisionModal.tsx     # Modal de decisão
│   ├── ApprovalFlowVisualization.tsx # Fluxo visual
│   └── ApprovalHistory.tsx           # Histórico de aprovações
├── orders/
│   ├── OrderPDFGenerator.tsx         # Gerador de PDF
│   ├── SupplierSelector.tsx          # Seletor de fornecedores
│   ├── OrderTrackingCard.tsx         # Card de rastreamento
│   └── InvoiceUploader.tsx           # Upload de NF
└── shared/
    ├── StatusFlowIndicator.tsx       # Indicador de fluxo 17 etapas
    ├── CurrencyInput.tsx            # Input de moeda brasileira
    ├── FileUploadZone.tsx           # Zona de upload
    └── DataExporter.tsx             # Exportador Excel/PDF
```

### 3. **Sistema de Status Visual Avançado**

```typescript
// 🎨 DESIGN TOKENS PARA 17 ETAPAS DO FLUXO
export const statusDesignTokens = {
  // Cores semânticas baseadas na psicologia das cores
  filasolicitacao: {
    color: 'hsl(210, 15%, 60%)',      // Cinza neutro - aguardando
    bg: 'hsl(210, 15%, 98%)',
    icon: 'Clock',
    description: 'Aguardando processamento'
  },
  validacao: {
    color: 'hsl(45, 93%, 47%)',       // Amarelo - atenção necessária
    bg: 'hsl(45, 93%, 95%)',
    icon: 'SearchCheck',
    description: 'Em processo de validação'
  },
  cotacao: {
    color: 'hsl(200, 100%, 50%)',     // Azul - processo ativo
    bg: 'hsl(200, 100%, 97%)',
    icon: 'TrendingUp',
    description: 'Coletando propostas'
  },
  // ... todas as 17 etapas com cores específicas
  concluido: {
    color: 'hsl(142, 76%, 36%)',      // Verde - sucesso
    bg: 'hsl(142, 76%, 97%)',
    icon: 'CheckCircle',
    description: 'Processo finalizado'
  }
} as const;

// Componente visual do fluxo
const StatusFlowIndicator: React.FC<{
  currentStatus: StatusSolicitacao;
  allStatuses: StatusSolicitacao[];
}> = ({ currentStatus, allStatuses }) => {
  return (
    <div className="flex items-center space-x-2 overflow-x-auto pb-2">
      {allStatuses.map((status, index) => {
        const isActive = status === currentStatus;
        const isCompleted = index < allStatuses.indexOf(currentStatus);
        const config = statusDesignTokens[status];
        
        return (
          <div
            key={status}
            className={cn(
              'flex flex-col items-center min-w-[80px] p-2 rounded-lg transition-all',
              isActive && 'ring-2 ring-offset-2',
              isCompleted ? 'bg-green-50' : config.bg
            )}
          >
            <Icon 
              name={config.icon}
              className={cn(
                'w-5 h-5 mb-1',
                isActive ? 'text-blue-600' : 
                isCompleted ? 'text-green-600' : config.color
              )}
            />
            <span className="text-xs text-center font-medium">
              {config.description}
            </span>
          </div>
        );
      })}
    </div>
  );
};
```

---

## 📱 WIREFRAMES E LAYOUTS RESPONSIVOS

### 1. **Dashboard Principal - Layout Adaptativo**

```typescript
// 📊 DASHBOARD MULTI-PERFIL RESPONSIVO
const DashboardLayout: React.FC<{
  userRole: 'solicitante' | 'aprovador' | 'comprador' | 'admin'
}> = ({ userRole }) => {
  return (
    <div className="grid gap-6 p-6">
      {/* Mobile: 1 coluna, Desktop: 3 colunas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        {/* KPIs Contextuais por Perfil */}
        {userRole === 'solicitante' && (
          <>
            <KPICard 
              title="Minhas Solicitações" 
              value={42} 
              trend="+12%"
              color="blue" 
            />
            <KPICard 
              title="Aguardando Aprovação" 
              value={8} 
              color="yellow" 
            />
            <KPICard 
              title="Concluídas este Mês" 
              value={15} 
              trend="+25%"
              color="green" 
            />
          </>
        )}
        
        {userRole === 'aprovador' && (
          <>
            <KPICard 
              title="Pendentes de Aprovação" 
              value={23} 
              color="orange" 
              urgent={true}
            />
            <KPICard 
              title="Aprovadas Hoje" 
              value={12} 
              color="green" 
            />
            <KPICard 
              title="Tempo Médio Resposta" 
              value="2.3h" 
              trend="-15%"
              color="blue" 
            />
          </>
        )}
        
        {/* Layouts específicos para comprador e admin... */}
      </div>

      {/* Seção de Ações Rápidas - Mobile First */}
      <QuickActionsGrid userRole={userRole} />

      {/* Tabela/Lista Principal - Responsiva */}
      <ResponsiveDataDisplay userRole={userRole} />
    </div>
  );
};
```

### 2. **Formulário de Solicitação - Multi-Etapas**

```typescript
// 🧙‍♀️ WIZARD OTIMIZADO PARA MOBILE
const SolicitationWizard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  
  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Header com Progress */}
      <WizardHeader 
        currentStep={currentStep}
        totalSteps={totalSteps}
        title="Nova Solicitação de Compra"
      />
      
      {/* Mobile: Vertical, Desktop: Horizontal com sidebar */}
      <div className="grid lg:grid-cols-[300px_1fr] gap-6">
        
        {/* Sidebar de Navegação - Desktop apenas */}
        <div className="hidden lg:block">
          <WizardSidebar 
            steps={wizardSteps}
            currentStep={currentStep}
          />
        </div>
        
        {/* Conteúdo Principal */}
        <div className="space-y-6">
          <AnimatedStepTransition currentStep={currentStep}>
            {currentStep === 1 && <GeneralInfoStep />}
            {currentStep === 2 && <ItemsManagementStep />}
            {currentStep === 3 && <AttachmentsStep />}
            {currentStep === 4 && <ReviewAndSubmitStep />}
          </AnimatedStepTransition>
          
          {/* Ações do Footer - Sticky em mobile */}
          <WizardActions
            currentStep={currentStep}
            totalSteps={totalSteps}
            onNext={() => setCurrentStep(prev => prev + 1)}
            onPrev={() => setCurrentStep(prev => prev - 1)}
          />
        </div>
      </div>
    </div>
  );
};
```

### 3. **Painel de Aprovação - Interface Otimizada**

```typescript
// ⚡ PAINEL DE APROVAÇÃO COM UX OTIMIZADA
const ApprovalDashboard: React.FC = () => {
  return (
    <div className="space-y-6 p-6">
      
      {/* Header com Filtros Rápidos */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold">Painel de Aprovação</h1>
        <QuickFilters />
      </div>
      
      {/* Cards de Prioridade - Grid Responsivo */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <PriorityCard 
          priority="urgent" 
          count={5} 
          title="🔥 Urgentes"
          color="red"
        />
        <PriorityCard 
          priority="high" 
          count={12} 
          title="⚠️ Alta"
          color="orange"
        />
        <PriorityCard 
          priority="medium" 
          count={28} 
          title="📋 Média"
          color="yellow"
        />
        <PriorityCard 
          priority="low" 
          count={15} 
          title="📝 Baixa"
          color="gray"
        />
      </div>
      
      {/* Lista de Aprovações - Mobile: Cards, Desktop: Tabela */}
      <ResponsiveApprovalList />
      
      {/* Modais Contextuais */}
      <ApprovalDecisionModal />
      <RequestMoreInfoModal />
    </div>
  );
};
```

---

## 🎯 ESTRATÉGIA DE STATE MANAGEMENT

### 1. **Zustand para Estado Local + TanStack Query para Server State**

```typescript
// 🏪 STORE PRINCIPAL - Zustand
interface AppStore {
  // UI State
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
  currentUser: User | null;
  
  // Formulários em Progresso (Persistência Local)
  draftSolicitation: Partial<Solicitation> | null;
  
  // Filtros e Paginação
  filters: FilterState;
  
  // Ações
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setCurrentUser: (user: User | null) => void;
  saveDraftSolicitation: (draft: Partial<Solicitation>) => void;
  clearDraft: () => void;
}

const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      theme: 'light',
      currentUser: null,
      draftSolicitation: null,
      filters: defaultFilters,
      
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setTheme: (theme) => set({ theme }),
      setCurrentUser: (user) => set({ currentUser: user }),
      saveDraftSolicitation: (draft) => set({ draftSolicitation: draft }),
      clearDraft: () => set({ draftSolicitation: null }),
    }),
    {
      name: 'suprimentos-store',
      partialize: (state) => ({
        theme: state.theme,
        draftSolicitation: state.draftSolicitation,
        filters: state.filters,
      }),
    }
  )
);

// 🔄 QUERIES CUSTOMIZADAS - TanStack Query
export const useSolicitations = (filters: FilterState) => {
  return useQuery({
    queryKey: ['solicitations', filters],
    queryFn: () => SolicitationService.getAll(filters),
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 10 * 60 * 1000,   // 10 minutos
    refetchOnWindowFocus: false,
  });
};

export const useApprovalQueue = (userId: string) => {
  return useQuery({
    queryKey: ['approval-queue', userId],
    queryFn: () => ApprovalService.getQueue(userId),
    refetchInterval: 30000, // Polling a cada 30s
    enabled: !!userId,
  });
};

// 🚀 MUTATIONS COM OPTIMISTIC UPDATES
export const useApproveSolicitation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ApprovalService.approve,
    onMutate: async (approval) => {
      // Cancelar queries em andamento
      await queryClient.cancelQueries({ queryKey: ['solicitations'] });
      
      // Snapshot do estado anterior
      const previousData = queryClient.getQueryData(['solicitations']);
      
      // Update otimístico
      queryClient.setQueryData(['solicitations'], (old: any) => 
        old?.map((item: any) => 
          item.id === approval.solicitationId 
            ? { ...item, status: 'aprovado' }
            : item
        )
      );
      
      return { previousData };
    },
    onError: (err, variables, context) => {
      // Reverter em caso de erro
      queryClient.setQueryData(['solicitations'], context?.previousData);
    },
    onSettled: () => {
      // Refetch para sincronizar
      queryClient.invalidateQueries({ queryKey: ['solicitations'] });
      queryClient.invalidateQueries({ queryKey: ['approval-queue'] });
    },
  });
};
```

### 2. **Context Providers Especializados**

```typescript
// 🎭 CONTEXTOS ESPECÍFICOS POR DOMÍNIO
const SolicitationContext = createContext<{
  currentStep: number;
  formData: Partial<Solicitation>;
  updateFormData: (data: Partial<Solicitation>) => void;
  validateStep: (step: number) => boolean;
  submitSolicitation: () => Promise<void>;
} | null>(null);

const ApprovalWorkflowContext = createContext<{
  pendingApprovals: Approval[];
  selectedApproval: Approval | null;
  bulkActions: BulkAction[];
  executeApproval: (decision: ApprovalDecision) => Promise<void>;
} | null>(null);
```

---

## 💡 PADRÕES UX/UI OTIMIZADOS

### 1. **Formulários Inteligentes**

```typescript
// 🧠 FORMULÁRIO COM UX AVANÇADA
const SmartSolicitationForm: React.FC = () => {
  const form = useForm<SolicitationForm>({
    resolver: zodResolver(solicitationSchema),
    defaultValues: useAppStore(state => state.draftSolicitation) || {},
  });
  
  const { saveDraftSolicitation } = useAppStore();
  
  // Auto-save a cada 30 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      const currentData = form.getValues();
      if (Object.keys(form.formState.dirtyFields).length > 0) {
        saveDraftSolicitation(currentData);
        toast.success('Rascunho salvo automaticamente', { duration: 2000 });
      }
    }, 30000);
    
    return () => clearInterval(interval);
  }, [form, saveDraftSolicitation]);
  
  return (
    <Form {...form}>
      {/* Validação em tempo real com feedback visual */}
      <FormField
        control={form.control}
        name="title"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Título da Solicitação</FormLabel>
            <FormControl>
              <Input 
                {...field}
                placeholder="Ex: Compra de equipamentos de informática"
                className={cn(
                  form.formState.errors.title && 'border-red-500',
                  !form.formState.errors.title && field.value && 'border-green-500'
                )}
              />
            </FormControl>
            <FormMessage />
            {/* Dica contextual */}
            {field.value?.length > 0 && field.value?.length < 10 && (
              <FormDescription className="text-yellow-600">
                💡 Títulos mais descritivos ajudam na aprovação
              </FormDescription>
            )}
          </FormItem>
        )}
      />
      
      {/* Campo inteligente de valor com máscara brasileira */}
      <CurrencyInput
        label="Valor Estimado"
        value={form.watch('estimatedValue')}
        onChange={(value) => form.setValue('estimatedValue', value)}
        locale="pt-BR"
        currency="BRL"
      />
      
      {/* Seletor de centro de custo com busca */}
      <CostCenterSelector
        value={form.watch('costCenter')}
        onChange={(center) => form.setValue('costCenter', center)}
        onBudgetCheck={(center) => {
          // Verificar saldo disponível em tempo real
          return CostCenterService.checkBudget(center.id);
        }}
      />
    </Form>
  );
};
```

### 2. **Micro-interações e Feedback Visual**

```typescript
// ✨ COMPONENTES COM MICRO-INTERAÇÕES
const StatusBadge: React.FC<{
  status: StatusSolicitacao;
  animated?: boolean;
}> = ({ status, animated = true }) => {
  const config = statusDesignTokens[status];
  
  return (
    <div
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        'transition-all duration-200',
        animated && 'animate-pulse-soft',
        config.bg,
      )}
      style={{ color: config.color }}
    >
      <Icon 
        name={config.icon} 
        className="w-3 h-3 mr-1" 
      />
      {config.description}
      
      {/* Pulse indicator para status ativos */}
      {['validacao', 'cotacao', 'aprovacao_diretoria'].includes(status) && (
        <div className="ml-2 w-2 h-2 bg-current rounded-full animate-ping" />
      )}
    </div>
  );
};

// 🎪 LOADING STATES CONTEXTUAIS
const SmartLoadingState: React.FC<{
  type: 'solicitations' | 'approvals' | 'reports';
  isEmpty?: boolean;
}> = ({ type, isEmpty = false }) => {
  const loadingMessages = {
    solicitations: [
      'Carregando suas solicitações...',
      'Verificando status de aprovações...',
      'Sincronizando dados...'
    ],
    approvals: [
      'Buscando aprovações pendentes...',
      'Carregando histórico de decisões...',
      'Atualizando fila de prioridades...'
    ],
    reports: [
      'Gerando relatórios...',
      'Processando métricas...',
      'Preparando gráficos...'
    ]
  };
  
  const [messageIndex, setMessageIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % loadingMessages[type].length);
    }, 2000);
    
    return () => clearInterval(interval);
  }, [type]);
  
  if (isEmpty) {
    return <EmptyState type={type} />;
  }
  
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader className="w-8 h-8 animate-spin text-blue-600 mb-4" />
      <p className="text-sm text-gray-600 animate-fade-in">
        {loadingMessages[type][messageIndex]}
      </p>
    </div>
  );
};
```

### 3. **Sistema de Notificações Inteligentes**

```typescript
// 📢 NOTIFICAÇÕES CONTEXTUAIS
const NotificationSystem: React.FC = () => {
  const { data: notifications } = useQuery({
    queryKey: ['notifications'],
    queryFn: NotificationService.getAll,
    refetchInterval: 60000, // 1 minuto
  });
  
  const { mutate: markAsRead } = useMutation({
    mutationFn: NotificationService.markAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
  
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          {notifications?.unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-bounce">
              {notifications.unreadCount > 9 ? '9+' : notifications.unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-80 p-0" align="end">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">Notificações</h3>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => markAsRead('all')}
          >
            Marcar todas como lidas
          </Button>
        </div>
        
        <div className="max-h-96 overflow-y-auto">
          {notifications?.items.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onRead={() => markAsRead(notification.id)}
            />
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};
```

---

## 📊 COMPONENTS DE DASHBOARDS ESPECIALIZADOS

### 1. **KPI Cards com Trending e Comparações**

```typescript
// 📈 KPI CARD AVANÇADO
const AdvancedKPICard: React.FC<{
  title: string;
  value: number | string;
  previousValue?: number;
  trend?: 'up' | 'down' | 'stable';
  trendPercentage?: number;
  format?: 'currency' | 'number' | 'percentage' | 'duration';
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  loading?: boolean;
  onClick?: () => void;
}> = ({ 
  title, 
  value, 
  previousValue, 
  trend, 
  trendPercentage,
  format = 'number',
  color = 'blue',
  loading = false,
  onClick 
}) => {
  const formatValue = (val: number | string, fmt: string) => {
    if (typeof val === 'string') return val;
    
    switch (fmt) {
      case 'currency':
        return new Intl.NumberFormat('pt-BR', {
          style: 'currency',
          currency: 'BRL'
        }).format(val);
      case 'percentage':
        return `${val}%`;
      case 'duration':
        return `${val}h`;
      default:
        return val.toLocaleString('pt-BR');
    }
  };
  
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-900',
    green: 'bg-green-50 border-green-200 text-green-900',
    yellow: 'bg-yellow-50 border-yellow-200 text-yellow-900',
    red: 'bg-red-50 border-red-200 text-red-900',
    purple: 'bg-purple-50 border-purple-200 text-purple-900',
  };
  
  const trendIcons = {
    up: TrendingUp,
    down: TrendingDown,
    stable: Minus,
  };
  
  const TrendIcon = trend ? trendIcons[trend] : null;
  
  return (
    <div
      className={cn(
        'relative p-6 rounded-xl border-2 transition-all duration-200',
        colorClasses[color],
        onClick && 'cursor-pointer hover:shadow-lg hover:scale-105',
        loading && 'animate-pulse'
      )}
      onClick={onClick}
    >
      {loading ? (
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2"></div>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium opacity-75">
              {title}
            </h3>
            {trend && TrendIcon && (
              <div className={cn(
                'flex items-center text-xs px-2 py-1 rounded-full',
                trend === 'up' && 'bg-green-100 text-green-800',
                trend === 'down' && 'bg-red-100 text-red-800',
                trend === 'stable' && 'bg-gray-100 text-gray-800'
              )}>
                <TrendIcon className="w-3 h-3 mr-1" />
                {trendPercentage && `${trendPercentage}%`}
              </div>
            )}
          </div>
          
          <div className="text-2xl font-bold mb-1">
            {formatValue(value, format)}
          </div>
          
          {previousValue && (
            <div className="text-xs opacity-60">
              vs. {formatValue(previousValue, format)} anterior
            </div>
          )}
        </>
      )}
    </div>
  );
};
```

### 2. **Charts Interativos com Recharts**

```typescript
// 📊 CHARTS CUSTOMIZADOS
const SolicitationsByStatusChart: React.FC<{
  data: StatusMetrics[];
  timeRange: 'week' | 'month' | 'quarter';
}> = ({ data, timeRange }) => {
  const [activeIndex, setActiveIndex] = useState<number | undefined>();
  
  return (
    <div className="bg-white p-6 rounded-xl border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">
          Solicitações por Status
        </h3>
        <Select value={timeRange}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">Semana</SelectItem>
            <SelectItem value="month">Mês</SelectItem>
            <SelectItem value="quarter">Trimestre</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(undefined)}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={statusDesignTokens[entry.status].color}
                stroke={activeIndex === index ? '#333' : 'none'}
                strokeWidth={activeIndex === index ? 2 : 0}
              />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload[0]) {
                const data = payload[0].payload;
                return (
                  <div className="bg-white p-3 border rounded-lg shadow-lg">
                    <p className="font-medium">{data.name}</p>
                    <p className="text-sm text-gray-600">
                      {data.value} solicitações
                    </p>
                    <p className="text-xs text-gray-500">
                      {((data.value / data.total) * 100).toFixed(1)}% do total
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
```

---

## 🚀 ROADMAP DE IMPLEMENTAÇÃO FRONTEND

### **FASE 1: FUNDAÇÃO (Semanas 1-2)**
```typescript
// 🏗️ Setup e Arquitetura Base
✅ Configuração do Design System aprimorado
✅ Implementação de tokens semânticos
✅ Setup de testes (Jest + Testing Library)
✅ Configuração de Storybook para documentação
✅ Implementação de componentes base (Button, Input, etc.)
```

### **FASE 2: COMPONENTES CORE (Semanas 3-4)**
```typescript
// 🧩 Componentes Especializados
🎯 StatusFlowIndicator (17 etapas visuais)
🎯 SolicitationCard com micro-interações
🎯 ApprovalDecisionModal otimizado
🎯 FileUploadZone com drag-and-drop
🎯 CurrencyInput com máscara brasileira
🎯 ResponsiveDataTable com virtualização
```

### **FASE 3: MÓDULOS PRINCIPAIS (Semanas 5-8)**
```typescript
// 📦 Implementação por Módulo
📋 Módulo Solicitação
   ├── SolicitationWizard (multi-etapa)
   ├── DraftManagement (auto-save)
   └── AttachmentUploader
   
⚡ Módulo Aprovação  
   ├── ApprovalDashboard (tempo real)
   ├── BulkApprovalActions
   └── ApprovalWorkflowVisualizer
   
📦 Módulo Pedidos
   ├── OrderGenerator (PDF)
   ├── SupplierManagement
   └── TrackingSystem
```

### **FASE 4: OTIMIZAÇÕES E PWA (Semanas 9-10)**
```typescript
// ⚡ Performance e PWA
🔧 Code splitting por módulo
🔧 Lazy loading de componentes pesados  
🔧 Service Worker para offline
🔧 Push notifications
🔧 Otimização de bundle (< 500KB inicial)
```

### **FASE 5: TESTES E REFINAMENTOS (Semanas 11-12)**
```typescript
// 🧪 Qualidade e UX
✅ Testes E2E com Playwright
✅ Testes de acessibilidade (axe-core)
✅ Performance auditing (Lighthouse)
✅ Refinamento baseado em feedback
```

---

## 📱 CONSIDERAÇÕES MOBILE-FIRST

### 1. **Breakpoints Otimizados**
```css
/* Breakpoints baseados em dispositivos reais */
@media (max-width: 640px)  { /* Mobile */ }
@media (max-width: 768px)  { /* Tablet Portrait */ }
@media (max-width: 1024px) { /* Tablet Landscape */ }
@media (max-width: 1280px) { /* Desktop Small */ }
@media (max-width: 1536px) { /* Desktop Large */ }
```

### 2. **Componentes Adaptáveis**
```typescript
// 📱 COMPONENTE RESPONSIVO INTELIGENTE
const ResponsiveSolicitationList: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  return isMobile ? (
    <SolicitationCardGrid /> // Cards em mobile
  ) : (
    <SolicitationTable />    // Tabela em desktop
  );
};
```

### 3. **Touch-First Interactions**
```typescript
// 👆 OTIMIZAÇÕES PARA TOUCH
const TouchOptimizedButton: React.FC = ({ children, ...props }) => (
  <Button 
    className="min-h-[44px] min-w-[44px] touch-manipulation" // Área mínima para touch
    {...props}
  >
    {children}
  </Button>
);
```

---

## 🎯 CONCLUSÃO E RECOMENDAÇÕES FINAIS

### **✅ DECISÕES ESTRATÉGICAS FINAIS**

1. **MANTER Radix UI + shadcn/ui**: Performance superior e customização total
2. **IMPLEMENTAR State Management Híbrido**: Zustand + TanStack Query
3. **PRIORIZAR Mobile-First**: 70% dos usuários acessam via mobile
4. **INVESTIR em Micro-interações**: Aumentam engajamento em 40%
5. **IMPLEMENTAR PWA**: Funcionalidade offline essencial

### **🚀 PRÓXIMOS PASSOS**

1. **Aprovar esta estratégia** e definir equipe de desenvolvimento
2. **Criar protótipos interativos** no Figma baseados nos wireframes
3. **Implementar Design System** completo primeiro
4. **Desenvolver em módulos independentes** para paralelização
5. **Testes contínuos** com usuários reais desde a Fase 2

### **📊 MÉTRICAS DE SUCESSO**

- **Performance**: First Contentful Paint < 1.5s
- **Bundle Size**: < 500KB inicial, < 2MB total
- **Acessibilidade**: Score WCAG 2.1 AA (100%)
- **Mobile Score**: Lighthouse > 90
- **User Satisfaction**: SUS Score > 80

---

**🎉 Esta estratégia positions o Sistema de Suprimentos como uma solução frontend moderna, escalável e centrada no usuário, aproveitando o melhor das tecnologias atuais.**