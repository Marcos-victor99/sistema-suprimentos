# Migração Supabase → MySQL

Este documento descreve o processo completo de migração do Supabase (PostgreSQL) para MySQL no Sistema de Suprimentos.

## 📋 Visão Geral

A migração é executada em **5 fases** principais:

1. **FASE 1**: Setup MySQL + Prisma ✅ **(COMPLETA)**
2. **FASE 2**: Sistema de Autenticação ✅ **(COMPLETA)**  
3. **FASE 3**: Scripts de Migração de Dados 🔄 **(EM PROGRESSO)**
4. **FASE 4**: Refatoração de Services e Queries
5. **FASE 5**: Deploy e Go-Live

## 🗂️ Arquivos de Migração

### Scripts Principais
- `migration-manager.ts` - **Gerenciador principal** (orquestra todo o processo)
- `migration-supabase-to-mysql.ts` - **Migração de dados** (PostgreSQL → MySQL)
- `validate-migration.ts` - **Validação de integridade** dos dados migrados
- `data-type-converter.ts` - **Utilitários de conversão** (UUID, JSONB, etc.)

### Scripts de Setup
- `seed-demo-users.ts` - **Usuários demo** para teste
- `test-mysql-auth.ts` - **Teste do sistema de autenticação**
- `MySQLAuthService.ts` - **Serviço de auth JWT + bcrypt**
- `MySQLAuthProvider.tsx` - **Provider React MySQL**
- `AuthProviderAdapter.tsx` - **Adaptador para migração gradual**

## 📦 Scripts NPM Disponíveis

```bash
# 🎯 MIGRAÇÃO COMPLETA (recomendado)
npm run migrate:full

# 🔧 SCRIPTS INDIVIDUAIS
npm run db:generate      # Gerar cliente Prisma
npm run db:migrate       # Executar migrações do banco
npm run db:push         # Push schema para banco
npm run db:studio       # Interface gráfica Prisma Studio
npm run db:seed         # Popular usuários demo
npm run migrate:data    # Migrar dados Supabase → MySQL
npm run migrate:validate # Validar integridade da migração
npm run auth:test       # Testar sistema de autenticação
```

## 🚀 Executando a Migração

### Opção 1: Migração Completa (Recomendada)

```bash
# Migração completa com todas as validações
npm run migrate:full

# Migração rápida (pular demos e validações)
npm run migrate:full -- --skip-demo --skip-validation

# Forçar migração (sobrescrever dados existentes)
npm run migrate:full -- --force

# Ver todas as opções
npm run migrate:full -- --help
```

### Opção 2: Execução Manual Passo a Passo

```bash
# 1. Gerar cliente Prisma
npm run db:generate

# 2. Executar migrações do banco
npm run db:migrate

# 3. Migrar dados do Supabase
npm run migrate:data

# 4. Popular usuários demo
npm run db:seed

# 5. Testar autenticação
npm run auth:test

# 6. Validar integridade
npm run migrate:validate
```

## ⚙️ Configuração

### 1. Variáveis de Ambiente (.env)

```env
# MySQL Database
DATABASE_URL="mysql://grupojhfpbi:PBI%40spb2024@172.10.0.6:3306/ERP_SPB"

# JWT Configuration  
JWT_SECRET=sua_chave_secreta_jwt_muito_segura_aqui_2024
JWT_EXPIRES_IN=24h
JWT_REFRESH_EXPIRES_IN=7d

# Feature Flags
VITE_USE_MYSQL_AUTH=true
VITE_AUTH_MIGRATION_MODE=false
```

### 2. Schema Prisma

O schema MySQL está localizado em `src/lib/database/schema.prisma` e inclui:

- **11 tabelas principais**: usuarios, centros_custo, solicitacoes, etc.
- **Relacionamentos** completos com chaves estrangeiras
- **Índices** otimizados para performance
- **Campos JSON** para metadados flexíveis

## 🔄 Sistema de Feature Flags

O sistema permite migração gradual sem quebrar o funcionamento atual:

### No Browser (Desenvolvimento)
```javascript
// Habilitar MySQL Auth
AuthFeatureFlags.enableMySQL()

// Habilitar modo migração (ambos providers)
AuthFeatureFlags.enableMigrationMode() 

// Voltar para Supabase
AuthFeatureFlags.enableSupabase()

// Ver configuração atual
AuthFeatureFlags.getCurrentConfig()
```

### Por Variáveis de Ambiente
```env
# Forçar MySQL
VITE_USE_MYSQL_AUTH=true

# Modo migração (A/B testing)
VITE_AUTH_MIGRATION_MODE=true
```

## 👥 Usuários Demo Criados

Após a migração, os seguintes usuários estarão disponíveis:

| Papel | Email | Senha | Nome |
|-------|-------|-------|------|
| **Admin** | admin@empresa.com | admin123 | Administrador Sistema |
| **Comprador** | comprador@empresa.com | comprador123 | Carlos Comprador Silva |
| **Aprovador** | aprovador@empresa.com | aprovador123 | Ana Aprovadora Santos |
| **Solicitante** | solicitante@empresa.com | solicitante123 | João Solicitante Costa |

## 📊 Dados Migrados

### Tabelas e Relacionamentos

```
📁 ESTRUTURA DE DADOS
├── 👥 usuarios (com centro_custo)
├── 🏢 centros_custo (com orçamento)  
├── 🏭 fornecedores (com endereço JSON)
├── 📝 solicitacoes (com status workflow)
│   └── 📦 itens_solicitacao
├── 💰 cotacoes
│   └── 📋 itens_cotacao  
├── 🛒 pedidos
│   └── 📄 itens_pedido
├── 📎 anexos (arquivos de solicitações)
└── 📜 logs_auditoria (histórico de ações)
```

### Conversões de Tipos de Dados

| PostgreSQL | MySQL | Conversão |
|------------|-------|-----------|
| `UUID` | `CHAR(36)` | Manter formato string |
| `JSONB` | `JSON` | Parse → serialize |
| `TIMESTAMPTZ` | `DATETIME` | UTC conversion |
| `DECIMAL` | `DECIMAL` | Precisão mantida |
| `TEXT[]` | `JSON` | Array → JSON array |
| `BOOLEAN` | `BOOLEAN` | Mapeamento direto |

## 🔍 Validação de Integridade

O script de validação verifica:

### ✅ Contagem de Registros
- Comparação entre Supabase e MySQL
- Detecção de dados perdidos

### ✅ Integridade Referencial  
- Usuários com centro de custo válido
- Solicitações com solicitante existente
- Itens vinculados a solicitações válidas

### ✅ Tipos de Dados
- UUIDs com 36 caracteres
- Campos JSON válidos
- Valores numéricos não-negativos

## 🐛 Troubleshooting

### Problema: Erro de Conexão MySQL
```bash
# Testar conexão manual
mysql -h 172.10.0.6 -u grupojhfpbi -p ERP_SPB

# Verificar status do Prisma
npx prisma db pull --schema=./src/lib/database/schema.prisma
```

### Problema: Dados Perdidos na Migração
```bash
# Executar validação detalhada
npm run migrate:validate

# Re-executar migração específica
npm run migrate:data
```

### Problema: Autenticação Não Funcionando
```bash
# Testar sistema MySQL Auth
npm run auth:test

# Verificar usuários demo
npm run db:seed

# Debug no browser
AuthFeatureFlags.getCurrentConfig()
```

### Problema: Erro no Prisma Client
```bash
# Regenerar cliente
npm run db:generate

# Reset completo (cuidado!)
npx prisma migrate reset --schema=./src/lib/database/schema.prisma
npm run migrate:full -- --force
```

## 📈 Próximos Passos (Fase 4)

Após completar a **Fase 3** (scripts de migração), seguiremos para:

### 1. Refatoração de Services
- Substituir `supabase.from()` por `prisma.table`
- Migrar `DashboardService`, `RegistryService`, `OrdersService`
- Implementar cache Redis opcional

### 2. Sistema de Upload Local
- Substituir Supabase Storage por Multer + disk storage
- Configurar CDN ou S3 para produção
- Migrar arquivos existentes

### 3. Testes de Regressão
- Validar todas as funcionalidades críticas
- Performance testing
- Load testing com dados reais

### 4. Deploy Staging
- Ambiente de teste com dados reais
- Validação com usuários finais
- Testes de stress

## 📞 Suporte

Para problemas na migração:

1. **Verificar logs** detalhados do script
2. **Executar validações** individuais 
3. **Consultar troubleshooting** acima
4. **Backup dos dados** antes de modificações

---

**Status**: ✅ **Fases 1-2 Completas** | 🔄 **Fase 3 em Progresso** | ⏳ **Fases 4-5 Pendentes**