# Guia do Sistema de Debug - Autenticação

## 📋 Visão Geral

Sistema completo de debug e monitoramento para autenticação, incluindo dashboard visual, error tracking em tempo real e ferramentas avançadas de troubleshooting.

## 🛠️ Componentes do Sistema

### 1. AuthDebugDashboard
Dashboard visual completo com métricas em tempo real.

```tsx
import { AuthDebugDashboard } from '@/lib/auth'

function DebugPage() {
  return <AuthDebugDashboard />
}
```

**Recursos:**
- Status de autenticação em tempo real
- Informações de configuração
- Métricas de cache React Query
- Estatísticas de erro
- Performance tracking
- Informações do ambiente
- Ações de debug interativas

### 2. AuthErrorNotifications
Sistema de notificações de erro em tempo real.

```tsx
import { AuthErrorNotifications } from '@/lib/auth'

function App() {
  return (
    <>
      <AuthErrorNotifications
        position="top-right"
        enableToasts={true}
        enableBadge={true}
        enableCriticalAlerts={true}
        onErrorClick={(errorId) => console.log('Error clicked:', errorId)}
      />
      {/* Seu app aqui */}
    </>
  )
}
```

**Recursos:**
- Toasts de erro em tempo real
- Badge com contadores
- Alertas críticos full-screen
- Sistema de severidade (low, medium, high, critical)
- Auto-close configurável
- Ações personalizáveis

### 3. AuthErrorTracking Hook
Hook avançado para rastreamento de erros.

```tsx
import { useAuthErrorTracking } from '@/lib/auth'

function MyComponent() {
  const {
    trackedErrors,
    unreadCount,
    stats,
    trackError,
    resolveError,
    clearAllErrors
  } = useAuthErrorTracking({
    maxErrors: 100,
    enableNotifications: true,
    enableConsoleLog: true
  })
  
  // Usar os dados...
}
```

**Recursos:**
- Tracking automático de erros
- Estatísticas avançadas
- Persistência opcional (localStorage)
- Callbacks para erros críticos
- Debounce de notificações
- Filtros e utilitários

### 4. AuthDebugTools
Classe utilitária com ferramentas avançadas.

```tsx
import { AuthDebugTools } from '@/lib/auth'

// Obter informações completas
const debugInfo = AuthDebugTools.getCompleteDebugInfo()

// Executar ação de debug
const result = await AuthDebugTools.executeDebugAction('testConnection')

// Rastrear performance
const startTime = performance.now()
// ... operação ...
AuthDebugTools.trackPerformance('login', startTime)
```

## 🚀 Configuração Rápida

### Opção 1: Layout Completo
```tsx
import { AuthDebugLayout } from '@/lib/auth/examples/DebugExample'

function App() {
  return (
    <AuthDebugLayout>
      {/* Seu app aqui */}
    </AuthDebugLayout>
  )
}
```

### Opção 2: Configuração Manual
```tsx
import { 
  AuthErrorNotifications,
  AuthErrorBadge,
  AuthConfigManager 
} from '@/lib/auth'

function App() {
  const isDebugEnabled = AuthConfigManager.isDebugEnabled()
  
  return (
    <>
      {/* Seu app */}
      
      {/* Sistema de debug apenas em desenvolvimento */}
      {isDebugEnabled && (
        <>
          <AuthErrorNotifications 
            position="top-right"
            enableCriticalAlerts={true}
          />
          
          {/* Badge de erro no header */}
          <div className="header">
            <AuthErrorBadge onClick={() => openDebugModal()} />
          </div>
        </>
      )}
    </>
  )
}
```

## 📊 Ações Disponíveis

### Ações de Cache
- `clearCache` - Limpar todo cache React Query
- `invalidateQueries` - Invalidar queries de auth
- `refetchQueries` - Refetch todas as queries

### Ações de Teste
- `testConnection` - Testar conectividade com serviços
- `validateConfig` - Validar configurações
- `benchmarkLogin` - Benchmark de performance de login

### Ações de Sistema
- `refreshSession` - Renovar sessão atual
- `exportLogs` - Exportar logs de debug
- `simulateError` - Simular erro para teste
- `clearErrorStats` - Limpar estatísticas de erro

## 🔧 Configuração Avançada

### Variáveis de Ambiente
```env
# Habilitar modo debug
VITE_DEBUG_MODE=true

# Configurações Supabase
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
```

### Configuração de Error Tracking
```tsx
const errorTracking = useAuthErrorTracking({
  maxErrors: 100,           // Máximo de erros em memória
  debounceMs: 1000,        // Debounce para notificações
  enableNotifications: true, // Notificações visuais
  enableConsoleLog: true,   // Log no console
  enableLocalStorage: false, // Persistir no storage
  criticalErrorCallback: (error) => {
    // Callback para erros críticos
    console.error('Critical error detected:', error)
    // Enviar para serviço de monitoramento
  }
})
```

## 📈 Métricas Disponíveis

### Estado da Autenticação
- Usuário atual
- Status de sessão
- Status de inicialização
- Timestamp da última atualização

### Configuração
- Modo ativo (demo/supabase)
- Status dos serviços
- Métodos de login disponíveis
- Configuração de fallback

### Cache React Query
- Total de queries
- Queries stale
- Queries com erro
- Tamanho do cache

### Erros
- Total de erros
- Erros por tipo
- Erros por severidade
- Tendência recente
- Erro mais comum

### Performance
- Tempo médio de resposta
- Tempo do último login
- Queries lentas
- Benchmark de operações

### Ambiente
- Modo da aplicação (dev/prod)
- Configuração do Supabase
- User agent
- URL atual

## 🛡️ Segurança

### Dados Sensíveis
- Tokens são truncados nos logs (apenas primeiros 10 caracteres)
- Senhas nunca são logadas
- Dados de debug só são expostos em modo desenvolvimento
- Export de logs não inclui informações sensíveis

### Permissões
- Dashboard só é acessível em modo debug
- Notificações respeitam configurações de usuário
- Actions críticas requerem confirmação

## 🧪 Testing

### Simulação de Erros
```tsx
// Simular erro específico
await AuthDebugTools.executeDebugAction('simulateError', 'AUTH_NETWORK_ERROR')

// Via error tracking
const { trackError } = useAuthErrorTracking()
trackError(mockError, 'test_operation', { source: 'test' })
```

### Benchmark
```tsx
// Benchmark automático de login
const benchmarkResult = await AuthDebugTools.executeDebugAction('benchmarkLogin')
console.log('Average login time:', benchmarkResult.averageTime)
```

## 📚 Exemplos Práticos

Consulte `/src/lib/auth/examples/DebugExample.tsx` para exemplos completos de implementação.

---

**Próximos Passos:** FASE 5 - Implementar testes unitários e E2E completos.