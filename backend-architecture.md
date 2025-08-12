# Arquitetura Backend - Sistema de Suprimentos

## Estrutura de Diretórios

```
/src
├── /config/              # Configurações da aplicação
│   ├── database.js       # Config PostgreSQL
│   ├── redis.js          # Config Redis/Cache
│   ├── auth.js           # Config OAuth 2.0 + JWT
│   └── external-apis.js  # Config APIs externas
├── /modules/             # Módulos principais
│   ├── /solicitation/    # Módulo Solicitação
│   ├── /approval/        # Módulo Aprovação
│   ├── /orders/          # Módulo Pedidos
│   ├── /registry/        # Módulo Cadastros
│   ├── /reports/         # Módulo Relatórios
│   └── /notifications/   # Sistema de Notificações
├── /shared/              # Componentes compartilhados
│   ├── /middleware/      # Middlewares (auth, cors, etc)
│   ├── /services/        # Serviços compartilhados
│   ├── /utils/           # Utilitários
│   └── /validators/      # Validações Joi/Zod
├── /infrastructure/      # Infraestrutura
│   ├── /database/        # Migrations, Seeds, Models
│   ├── /cache/           # Estratégias de cache
│   ├── /queue/           # Sistema de filas (Bull/BullMQ)
│   └── /storage/         # Gestão de arquivos
└── /integrations/        # Integrações externas
    ├── /receita-federal/ # Validação CNPJ
    ├── /financial-system/ # Sistema financeiro
    └── /logistics/       # Sistema logística
```

## Tecnologias Recomendadas

### Backend Stack
- **Runtime**: Node.js 20+ LTS
- **Framework**: Express.js + TypeScript
- **ORM**: Prisma (melhor TypeScript support e migrations)
- **Validação**: Zod (type-safe validation)
- **Workflow**: Temporal.io (robust workflow engine)
- **Queue**: BullMQ + Redis
- **Documentation**: Swagger/OpenAPI 3.0

### Database & Cache
- **Principal**: PostgreSQL 15+
- **Cache**: Redis 7+
- **Storage**: MinIO (S3-compatible)
- **Search**: Elasticsearch (para relatórios complexos)

## Padrões Arquiteturais

### 1. Clean Architecture por Módulo
```
/module
├── /controllers/    # HTTP handlers
├── /services/       # Business logic
├── /repositories/   # Data access
├── /models/         # Domain entities
├── /dto/            # Data transfer objects
└── /tests/          # Module tests
```

### 2. Request/Response Flow
```
Request → Middleware → Controller → Service → Repository → Database
                   ← DTO Response ← Business Logic ← Data Access ←
```

### 3. Error Handling Strategy
```typescript
class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number,
    public isOperational: boolean = true
  ) {
    super(message);
    this.name = this.constructor.name;
  }
}

// Error types
export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400);
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} not found`, 404);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Unauthorized') {
    super(message, 401);
  }
}
```