# API Design - Sistema de Suprimentos

## 1. ESTRUTURA GERAL DAS APIs

### Convenções
- **Base URL**: `https://api.suprimentos.empresa.com/v1`
- **Formato**: JSON (Content-Type: application/json)
- **Autenticação**: Bearer Token (JWT)
- **Versionamento**: URL path (/v1/, /v2/)
- **Rate Limiting**: 1000 req/min por usuário

### Headers Padrão
```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
X-Request-ID: <uuid> # Para tracking
Accept: application/json
```

### Códigos de Status HTTP
- `200` - OK (sucesso)
- `201` - Created (criação)
- `400` - Bad Request (dados inválidos)
- `401` - Unauthorized (não autenticado)
- `403` - Forbidden (não autorizado)
- `404` - Not Found (recurso não encontrado)
- `422` - Unprocessable Entity (validação de negócio)
- `429` - Too Many Requests (rate limit)
- `500` - Internal Server Error (erro interno)

### Estrutura de Resposta Padrão
```json
{
  "success": true,
  "data": {},
  "message": "Operação realizada com sucesso",
  "metadata": {
    "timestamp": "2024-08-06T10:30:00Z",
    "request_id": "uuid",
    "version": "v1"
  }
}
```

### Estrutura de Erro Padrão
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Dados inválidos fornecidos",
    "details": [
      {
        "field": "email",
        "message": "Email é obrigatório"
      }
    ]
  },
  "metadata": {
    "timestamp": "2024-08-06T10:30:00Z",
    "request_id": "uuid"
  }
}
```

## 2. ENDPOINTS POR MÓDULO

### 2.1 Autenticação (`/auth`)

```http
POST /auth/login
POST /auth/logout
POST /auth/refresh
POST /auth/forgot-password
POST /auth/reset-password
GET  /auth/me
```

#### Exemplo: Login
```http
POST /v1/auth/login
Content-Type: application/json

{
  "email": "usuario@empresa.com",
  "password": "senha123",
  "remember_me": true
}

# Response 200
{
  "success": true,
  "data": {
    "access_token": "eyJ...",
    "refresh_token": "eyJ...",
    "expires_in": 3600,
    "user": {
      "id": "uuid",
      "full_name": "João Silva",
      "email": "joao@empresa.com",
      "role": "solicitante",
      "permissions": ["solicitation:create", "solicitation:read:own"]
    }
  }
}
```

### 2.2 Solicitações (`/solicitations`)

```http
GET    /solicitations           # Listar (com filtros)
POST   /solicitations           # Criar nova
GET    /solicitations/:id       # Buscar por ID
PUT    /solicitations/:id       # Atualizar
DELETE /solicitations/:id       # Cancelar/Excluir
POST   /solicitations/:id/submit # Enviar para aprovação
GET    /solicitations/:id/history # Histórico
POST   /solicitations/:id/attachments # Upload anexos
```

#### Exemplo: Criar Solicitação
```http
POST /v1/solicitations
Content-Type: application/json
Authorization: Bearer eyJ...

{
  "title": "Compra de equipamentos de informática",
  "description": "Necessidade de computadores para equipe de desenvolvimento",
  "justification": "Equipamentos atuais com performance inadequada",
  "priority": "alta",
  "cost_center_id": "uuid",
  "requested_delivery_date": "2024-09-15",
  "items": [
    {
      "description": "Notebook Dell Inspiron 15",
      "specification": "Intel i7, 16GB RAM, SSD 512GB",
      "unit": "Un",
      "quantity": 5,
      "unit_price": 3500.00
    },
    {
      "description": "Monitor 24 polegadas",
      "specification": "Full HD, IPS",
      "unit": "Un", 
      "quantity": 5,
      "unit_price": 800.00
    }
  ],
  "tags": ["informatica", "desenvolvimento"]
}

# Response 201
{
  "success": true,
  "data": {
    "id": "uuid",
    "code": "SC-2024-0001",
    "status": "fila_solicitacao",
    "total_value": 21500.00,
    "created_at": "2024-08-06T10:30:00Z"
  }
}
```

#### Exemplo: Listar com Filtros
```http
GET /v1/solicitations?status=aprovacao_diretoria&cost_center=uuid&page=1&limit=20&sort=created_at:desc
```

### 2.3 Aprovações (`/approvals`)

```http
GET  /approvals/queue          # Fila de aprovações do usuário
POST /approvals/:id/approve    # Aprovar
POST /approvals/:id/reject     # Rejeitar  
POST /approvals/:id/delegate   # Delegar
GET  /approvals/:id/workflow   # Ver workflow
```

#### Exemplo: Aprovar Solicitação
```http
POST /v1/approvals/uuid/approve
Content-Type: application/json

{
  "comments": "Aprovado conforme orçamento disponível no centro de custo",
  "conditions": "Prazo de entrega não deve ultrapassar 30 dias"
}

# Response 200
{
  "success": true,
  "data": {
    "solicitation_id": "uuid",
    "new_status": "aprovacao_diretoria",
    "next_approver": {
      "id": "uuid",
      "name": "Maria Santos",
      "email": "maria@empresa.com"
    }
  }
}
```

### 2.4 Cotações (`/quotations`)

```http
GET  /quotations                    # Listar cotações
POST /quotations                    # Criar cotação
PUT  /quotations/:id                # Atualizar
POST /quotations/:id/select-winner  # Selecionar vencedora
GET  /quotations/solicitation/:id   # Por solicitação
```

### 2.5 Pedidos de Compra (`/purchase-orders`)

```http
GET  /purchase-orders           # Listar pedidos
POST /purchase-orders           # Criar pedido
GET  /purchase-orders/:id       # Buscar por ID
PUT  /purchase-orders/:id/status # Atualizar status
POST /purchase-orders/:id/send   # Enviar por email
GET  /purchase-orders/:id/pdf    # Gerar PDF
```

### 2.6 Fornecedores (`/suppliers`)

```http
GET    /suppliers               # Listar
POST   /suppliers               # Cadastrar
GET    /suppliers/:id           # Buscar
PUT    /suppliers/:id           # Atualizar
DELETE /suppliers/:id           # Inativar
POST   /suppliers/validate-cnpj # Validar CNPJ
```

### 2.7 Relatórios (`/reports`)

```http
GET /reports/dashboard          # Dados do dashboard
GET /reports/solicitations      # Relatório de solicitações
GET /reports/purchases          # Relatório de compras
GET /reports/suppliers          # Performance fornecedores
GET /reports/kpis              # KPIs consolidados
POST /reports/custom           # Relatório customizado
```

## 3. WEBHOOK ENDPOINTS

Para integração com sistemas externos:

```http
POST /webhooks/payment-confirmation    # Confirmação pagamento
POST /webhooks/delivery-notification   # Notificação entrega
POST /webhooks/supplier-status-change  # Mudança status fornecedor
```

## 4. GRAPHQL ENDPOINT (Opcional)

Para consultas complexas e relatórios:

```http
POST /graphql
```

### Exemplo Query GraphQL
```graphql
query GetSolicitationDashboard($filters: SolicitationFilters!) {
  solicitations(filters: $filters) {
    nodes {
      id
      code
      title
      status
      totalValue
      requester {
        name
        email
      }
      costCenter {
        name
        code
      }
      items {
        description
        quantity
        unitPrice
      }
      approvalHistory {
        step
        approver {
          name
        }
        action
        performedAt
      }
    }
    pageInfo {
      hasNextPage
      totalCount
    }
  }
  
  kpis {
    pendingApproval
    totalValue
    avgApprovalTime
  }
}
```

## 5. MIDDLEWARE E SEGURANÇA

### Middleware Stack
```typescript
app.use(helmet()); // Segurança HTTP headers
app.use(cors(corsOptions)); // CORS
app.use(compression()); // Compressão gzip
app.use(rateLimiter); // Rate limiting
app.use(requestLogger); // Log de requests
app.use(errorHandler); // Tratamento de erros
```

### Validação de Permissões
```typescript
// Middleware de autorização
const requirePermission = (permission: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    
    if (!user.permissions.includes(permission) && 
        !user.permissions.includes('*')) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'INSUFFICIENT_PERMISSIONS',
          message: 'Usuário não possui permissão necessária'
        }
      });
    }
    
    next();
  };
};

// Uso nos endpoints
router.post('/solicitations', 
  authenticateToken,
  requirePermission('solicitation:create'),
  validateSchema(solicitationSchema),
  solicitationController.create
);
```

### Rate Limiting
```typescript
const createRateLimit = (windowMs: number, max: number) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      success: false,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Muitas requisições. Tente novamente em alguns minutos.'
      }
    },
    standardHeaders: true,
    legacyHeaders: false
  });
};

// Aplicação diferenciada por tipo de endpoint
app.use('/v1/auth', createRateLimit(15 * 60 * 1000, 5)); // 5 tentativas por 15min
app.use('/v1/solicitations', createRateLimit(60 * 1000, 100)); // 100 req/min
app.use('/v1/reports', createRateLimit(60 * 1000, 20)); // 20 req/min para relatórios
```

## 6. DOCUMENTAÇÃO AUTOMATIZADA

### OpenAPI 3.0 Schema
```yaml
openapi: 3.0.0
info:
  title: Sistema de Suprimentos API
  version: 1.0.0
  description: API para gestão de solicitações e compras

paths:
  /solicitations:
    post:
      summary: Criar nova solicitação
      tags: [Solicitações]
      security:
        - bearerAuth: []
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/SolicitationCreate'
      responses:
        '201':
          description: Solicitação criada com sucesso
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/SolicitationResponse'

components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT

  schemas:
    SolicitationCreate:
      type: object
      required: [title, description, cost_center_id, items]
      properties:
        title:
          type: string
          minLength: 3
          maxLength: 255
        description:
          type: string
          minLength: 10
        cost_center_id:
          type: string
          format: uuid
```

Esta arquitetura fornece uma base sólida, escalável e segura para o sistema de suprimentos, com foco em performance, manutenibilidade e facilidade de integração.