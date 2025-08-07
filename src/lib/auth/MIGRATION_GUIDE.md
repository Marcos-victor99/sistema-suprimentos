# 📘 Guia de Migração - Sistema de Autenticação Unificado

## 🎯 Visão Geral

Este documento orienta sobre a migração do **AuthService legado** para o **UnifiedAuthService** e como utilizar o novo sistema unificado de autenticação.

## ⚡ Quick Start - Migração Rápida

### Antes (AuthService Legado)
```typescript
import { AuthService } from '@/shared/lib/authService'

const result = await AuthService.signIn(email, password)
const user = AuthService.getCurrentUser()
const isDemo = AuthService.isDemoMode()
```

### Depois (Sistema Unificado)
```typescript
// Opção 1: Compatibilidade retroativa (recomendado para migração gradual)
import { AuthService } from '@/lib/auth'

const result = await AuthService.signIn(email, password) // Funciona igual!
const user = AuthService.getCurrentUser()
const isDemo = AuthService.isDemoMode()

// Opção 2: Uso direto do UnifiedAuthService (recomendado para código novo)
import { UnifiedAuthService } from '@/lib/auth'

const result = await UnifiedAuthService.signIn(email, password)
const user = UnifiedAuthService.getCurrentUser()
const isDemo = UnifiedAuthService.isDemoMode()

// Opção 3: Instância singleton (mais conveniente)
import { authService } from '@/lib/auth'

const result = await authService.signIn(email, password)
```

## 📦 Estrutura do Sistema Unificado

```
src/lib/auth/
├── index.ts                     # 🎯 Ponto de entrada unificado
├── UnifiedAuthService.ts        # 🔐 Serviço principal de autenticação
├── PasswordService.ts           # 🔑 Gerenciamento de senhas com bcrypt
├── RateLimiter.ts              # 🛡️ Proteção contra brute force
├── SecureCookieManager.ts      # 🍪 Gerenciamento seguro de cookies
├── AuthConfig.ts               # ⚙️ Configurações centralizadas
├── AuthErrorHandler.ts         # 🚨 Tratamento de erros
├── components/                 # 🎨 Componentes de UI
│   ├── AuthDebugDashboard.tsx
│   └── AuthErrorNotifications.tsx
└── hooks/                      # 🎣 Hooks React personalizados
    └── useAuthErrorTracking.ts
```

## 🔄 Guia de Migração por Arquivo

### 1. Componentes de Login

#### CompradoresLoginPage.tsx
```typescript
// ❌ ANTES
import { AuthService } from '@/shared/lib/authService'

// ✅ DEPOIS
import { AuthService } from '@/lib/auth' // Compatibilidade automática
```

#### CompradoresLoginPageEnhanced.tsx
```typescript
// ✅ JÁ ATUALIZADO - Usa o sistema completo
import { UnifiedAuthService, loginSchema, authValidationUtils } from '@/lib/auth'
```

### 2. Hooks de Autenticação

#### useAuth.ts
```typescript
// ❌ ANTES
import { AuthService } from '@/shared/lib/authService'

// ✅ DEPOIS
import { UnifiedAuthService } from '@/lib/auth'
// ou para compatibilidade:
import { AuthService } from '@/lib/auth'
```

### 3. Validação de Formulários

#### Schemas Zod
```typescript
// ✅ NOVO - Importação unificada
import { 
  loginSchema, 
  signupSchema, 
  authValidationUtils,
  type LoginFormData 
} from '@/lib/auth'

// Uso em componentes React Hook Form
const { register, handleSubmit } = useForm<LoginFormData>({
  resolver: zodResolver(loginSchema)
})
```

## 🔐 Recursos de Segurança Aprimorados

### 1. Proteção contra Rate Limiting
```typescript
import { authService } from '@/lib/auth'

// O sistema automaticamente:
// - Bloqueia IPs suspeitos
// - Implementa backoff progressivo
// - Registra tentativas para auditoria
const result = await authService.signIn(email, password)

// Resultado pode conter informações de bloqueio:
if (!result.success && result.error?.message.includes('bloqueado')) {
  // Mostrar aviso de segurança ao usuário
}
```

### 2. Cookies Seguros
```typescript
import { SecureCookieManager } from '@/lib/auth'

// Automático com o UnifiedAuthService
// Substitui localStorage por cookies seguros com:
// - HttpOnly para tokens críticos
// - Secure flag em produção  
// - SameSite=Strict
// - Expiração automática
```

### 3. Proteção CSRF
```typescript
// Automático com o UnifiedAuthService
// Tokens CSRF gerados para cada sessão
// Validação automática em operações críticas
```

### 4. Senhas com Hash Bcrypt
```typescript
import { PasswordService } from '@/lib/auth'

// Senhas não são mais hardcoded!
// Sistema demo usa hashes bcrypt seguros
// Senhas temporárias exibidas apenas no console em desenvolvimento
```

## 🎨 Componentes de UI Aprimorados

### Loading Skeletons
```typescript
import { 
  LoginFormSkeleton, 
  LoadingSkeleton, 
  DashboardCardSkeleton 
} from '@/lib/auth'

// Uso em componentes
if (isLoading) {
  return <LoginFormSkeleton />
}

if (isInitializing) {
  return <LoadingSkeleton message="Carregando autenticação..." />
}
```

### Validação em Tempo Real
```typescript
import { authValidationUtils } from '@/lib/auth'

// Indicador de força da senha
const strength = authValidationUtils.validatePasswordStrength(password)

// Verificar email disponível
const isAvailable = await authValidationUtils.checkEmailAvailability(email)

// Sugestões de melhoria
const suggestions = authValidationUtils.getPasswordSuggestions(password)
```

## 🐛 Debug e Desenvolvimento

### Debug Dashboard
```typescript
import { AuthDebugDashboard, AuthDebugTools } from '@/lib/auth'

// Em desenvolvimento, adicionar ao seu App:
{import.meta.env.DEV && <AuthDebugDashboard />}

// Debug programático
const debugInfo = AuthDebugTools.getFullDebugInfo()
console.log('Auth Debug:', debugInfo)
```

### Informações de Estado
```typescript
import { authService } from '@/lib/auth'

// Informações completas do sistema
const info = authService.getDebugInfo()
console.log({
  isAuthenticated: info.hasSession,
  currentUser: info.currentUser,
  securityStats: info.security,
  cacheInfo: info.cacheSize
})
```

## 📊 Monitoramento e Auditoria

### Logs de Segurança
```typescript
// Automático com o UnifiedAuthService
// Eventos registrados:
// - LOGIN_SUCCESS / LOGIN_FAILURE
// - RATE_LIMIT_BLOCK
// - LOGOUT_SUCCESS
// - LOGIN_ERROR

// Visualizar logs (apenas desenvolvimento):
const securityStats = authService.getSecurityStats()
console.log('Security Events:', securityStats.securityLogs)
```

### Estatísticas de Rate Limiting
```typescript
import { authRateLimiter } from '@/lib/auth'

const stats = authRateLimiter.getGlobalStats()
console.log('Rate Limit Stats:', {
  totalAttempts: stats.totalAttempts,
  blockedIPs: stats.blockedCount,
  successRate: stats.successRate
})
```

## ⚠️ Alertas e Avisos de Migração

### Detectar Uso Legado
```typescript
import { AuthService } from '@/lib/auth'

// Sistema emite avisos no console quando detecta uso legado:
if (AuthService.__deprecated) {
  console.warn('⚠️ AuthService legado detectado. Considere migrar para UnifiedAuthService.')
}
```

### Migração de Listeners
```typescript
// ❌ ANTES (callback recebe apenas user)
AuthService.addListener((user) => {
  console.log('User:', user)
})

// ✅ DEPOIS (callback recebe user e session)
UnifiedAuthService.addListener((user, session) => {
  console.log('User:', user, 'Session:', session)
})

// 🔄 COMPATIBILIDADE - O sistema antigo ainda funciona!
AuthService.addListener((user) => {
  // Funciona como antes, session é ignorada internamente
})
```

## 🎯 Melhores Práticas

### 1. Para Código Novo
```typescript
// ✅ Use sempre o sistema unificado
import { 
  UnifiedAuthService,
  loginSchema,
  authValidationUtils,
  type LoginFormData 
} from '@/lib/auth'

// ✅ Para componentes com forms
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const form = useForm<LoginFormData>({
  resolver: zodResolver(loginSchema),
  mode: 'onChange'
})
```

### 2. Para Migração Gradual
```typescript
// ✅ Use compatibilidade retroativa
import { AuthService } from '@/lib/auth' // Em vez de @/shared/lib/authService

// O código funciona igual, mas com benefícios de segurança!
```

### 3. Para Máxima Segurança
```typescript
// ✅ Use a versão Enhanced dos componentes
// CompradoresLoginPageEnhanced.tsx em vez de CompradoresLoginPage.tsx

// ✅ Habilite todas as validações
const validatedData = loginSchema.parse(formData)
const passwordStrength = authValidationUtils.validatePasswordStrength(password)

// ✅ Use loading states adequados
if (isLoading) return <LoginFormSkeleton />
```

## 📝 Lista de Verificação da Migração

- [ ] Atualizar imports de `@/shared/lib/authService` para `@/lib/auth`
- [ ] Testar login com credenciais demo
- [ ] Verificar se componentes Enhanced são preferidos
- [ ] Habilitar debug dashboard em desenvolvimento
- [ ] Confirmar que cookies seguros estão funcionando
- [ ] Validar que rate limiting está ativo
- [ ] Testar refresh de sessão
- [ ] Verificar logs de auditoria
- [ ] Configurar notificações de erro adequadas

## 🔮 Roadmap Futuro

### Próximas Implementações:
- [ ] Integração com SIEM para logs de produção
- [ ] Support para OAuth2/SSO
- [ ] Autenticação multifator (MFA)
- [ ] WebAuthn/Biometrics
- [ ] Sessões distribuídas com Redis
- [ ] Compliance LGPD/GDPR automático

## 📞 Suporte

Para dúvidas ou problemas na migração:

1. **Debug Info**: Execute `authService.getDebugInfo()` no console
2. **Logs de Segurança**: Verifique `authService.getSecurityStats()`
3. **Dashboard Debug**: Adicione `<AuthDebugDashboard />` temporariamente
4. **Console Warnings**: Monitore avisos automáticos de depreciação

---

✅ **Sistema Unificado Implementado com Sucesso!**

Agora você tem acesso a autenticação com segurança enterprise, validação em tempo real, e experiência de usuário otimizada.