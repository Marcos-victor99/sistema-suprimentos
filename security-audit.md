# Segurança e Auditoria - Sistema de Suprimentos

## 1. ARQUITETURA DE SEGURANÇA

### Princípios Fundamentais
- **Zero Trust**: Nunca confie, sempre verifique
- **Defense in Depth**: Múltiplas camadas de segurança
- **Least Privilege**: Menor privilégio necessário
- **Data Minimization**: Coletar apenas dados essenciais
- **Privacy by Design**: Privacidade desde o desenvolvimento

### Stack de Segurança
```
┌─────────────────────────────────────────────────────────────┐
│                        WAF/CDN                              │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │Rate Limiting│  │    HTTPS    │  │   CORS      │        │
│  │   + DDoS    │  │ Termination │  │   Policy    │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │    OAuth    │  │    RBAC     │  │ Encryption  │        │
│  │   + JWT     │  │ Permissions │  │  at Rest    │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │    Audit    │  │   Security  │  │   Threat    │        │
│  │    Logs     │  │ Monitoring  │  │ Detection   │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

## 2. AUTENTICAÇÃO E AUTORIZAÇÃO

### OAuth 2.0 + OpenID Connect Implementation
```typescript
// JWT Token Structure
interface JWTPayload {
  sub: string;        // User ID
  iss: string;        // Issuer (our system)
  aud: string;        // Audience
  exp: number;        // Expiration
  iat: number;        // Issued at
  jti: string;        // JWT ID (for blacklisting)
  
  // Custom claims
  email: string;
  role: string;
  permissions: string[];
  departmentId: string;
  costCenterIds: string[];
  sessionId: string;  // For session management
}

// Token Service
class TokenService {
  private jwtSecret: string;
  private refreshSecret: string;
  
  constructor() {
    this.jwtSecret = process.env.JWT_SECRET!;
    this.refreshSecret = process.env.REFRESH_SECRET!;
  }
  
  generateTokens(user: User): { accessToken: string; refreshToken: string } {
    const payload: JWTPayload = {
      sub: user.id,
      iss: 'suprimentos-api',
      aud: 'suprimentos-web',
      exp: Math.floor(Date.now() / 1000) + (15 * 60), // 15 minutes
      iat: Math.floor(Date.now() / 1000),
      jti: randomUUID(),
      email: user.email,
      role: user.role,
      permissions: user.permissions,
      departmentId: user.departmentId,
      costCenterIds: user.costCenterIds,
      sessionId: randomUUID()
    };
    
    const accessToken = jwt.sign(payload, this.jwtSecret, { algorithm: 'HS256' });
    
    const refreshPayload = {
      sub: user.id,
      sessionId: payload.sessionId,
      exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60) // 7 days
    };
    
    const refreshToken = jwt.sign(refreshPayload, this.refreshSecret, { algorithm: 'HS256' });
    
    return { accessToken, refreshToken };
  }
  
  async validateToken(token: string): Promise<JWTPayload> {
    try {
      const payload = jwt.verify(token, this.jwtSecret) as JWTPayload;
      
      // Verificar se token não está na blacklist
      const isBlacklisted = await this.checkBlacklist(payload.jti);
      if (isBlacklisted) {
        throw new Error('Token revogado');
      }
      
      return payload;
    } catch (error) {
      throw new UnauthorizedError('Token inválido');
    }
  }
  
  async revokeToken(jti: string): Promise<void> {
    // Adicionar à blacklist no Redis com TTL
    const ttl = 15 * 60; // 15 minutos (tempo de vida do token)
    await redisClient.setex(`blacklist:${jti}`, ttl, 'revoked');
  }
  
  private async checkBlacklist(jti: string): Promise<boolean> {
    const result = await redisClient.get(`blacklist:${jti}`);
    return result === 'revoked';
  }
}
```

### Role-Based Access Control (RBAC)
```typescript
// Permission System
enum Permission {
  // Solicitações
  SOLICITATION_CREATE = 'solicitation:create',
  SOLICITATION_READ_OWN = 'solicitation:read:own',
  SOLICITATION_READ_DEPARTMENT = 'solicitation:read:department',
  SOLICITATION_READ_ALL = 'solicitation:read:all',
  SOLICITATION_UPDATE_OWN = 'solicitation:update:own',
  SOLICITATION_DELETE_OWN = 'solicitation:delete:own',
  
  // Aprovações
  APPROVAL_READ = 'approval:read',
  APPROVAL_APPROVE = 'approval:approve',
  APPROVAL_REJECT = 'approval:reject',
  APPROVAL_DELEGATE = 'approval:delegate',
  
  // Pedidos
  ORDER_CREATE = 'order:create',
  ORDER_READ = 'order:read',
  ORDER_UPDATE = 'order:update',
  ORDER_CANCEL = 'order:cancel',
  
  // Fornecedores
  SUPPLIER_CREATE = 'supplier:create',
  SUPPLIER_READ = 'supplier:read',
  SUPPLIER_UPDATE = 'supplier:update',
  SUPPLIER_DELETE = 'supplier:delete',
  
  // Relatórios
  REPORT_VIEW_OWN = 'report:view:own',
  REPORT_VIEW_DEPARTMENT = 'report:view:department',
  REPORT_VIEW_ALL = 'report:view:all',
  
  // Administração
  USER_MANAGE = 'user:manage',
  ROLE_MANAGE = 'role:manage',
  SYSTEM_CONFIG = 'system:config',
  
  // Super Admin
  ALL_PERMISSIONS = '*'
}

// Role Definitions
const ROLE_PERMISSIONS = {
  solicitante: [
    Permission.SOLICITATION_CREATE,
    Permission.SOLICITATION_READ_OWN,
    Permission.SOLICITATION_UPDATE_OWN,
    Permission.SOLICITATION_DELETE_OWN,
    Permission.REPORT_VIEW_OWN
  ],
  
  aprovador: [
    Permission.SOLICITATION_READ_DEPARTMENT,
    Permission.APPROVAL_READ,
    Permission.APPROVAL_APPROVE,
    Permission.APPROVAL_REJECT,
    Permission.APPROVAL_DELEGATE,
    Permission.REPORT_VIEW_DEPARTMENT
  ],
  
  comprador: [
    Permission.SOLICITATION_READ_ALL,
    Permission.ORDER_CREATE,
    Permission.ORDER_READ,
    Permission.ORDER_UPDATE,
    Permission.ORDER_CANCEL,
    Permission.SUPPLIER_CREATE,
    Permission.SUPPLIER_READ,
    Permission.SUPPLIER_UPDATE,
    Permission.REPORT_VIEW_ALL
  ],
  
  admin: [Permission.ALL_PERMISSIONS]
};

// Authorization Middleware
const requirePermission = (permission: Permission) => {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const user = req.user;
    
    // Super admin bypass
    if (user.permissions.includes(Permission.ALL_PERMISSIONS)) {
      return next();
    }
    
    // Check specific permission
    if (!user.permissions.includes(permission)) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'INSUFFICIENT_PERMISSIONS',
          message: 'Usuário não possui permissão necessária',
          required: permission
        }
      });
    }
    
    // Additional context-based checks
    if (permission.includes(':own')) {
      req.authContext = { scope: 'own', userId: user.sub };
    } else if (permission.includes(':department')) {
      req.authContext = { scope: 'department', departmentId: user.departmentId };
    }
    
    next();
  };
};
```

## 3. VALIDAÇÃO E SANITIZAÇÃO

### Input Validation
```typescript
import { z } from 'zod';
import DOMPurify from 'isomorphic-dompurify';

// Custom Zod refinements
const cnpjRegex = /^\d{14}$/;
const emailDomainWhitelist = ['empresa.com', 'contratada.com.br'];

const solicitationSchema = z.object({
  title: z.string()
    .min(3, 'Título deve ter ao menos 3 caracteres')
    .max(255, 'Título muito longo')
    .refine(val => !val.match(/<script|javascript:|on\w+=/i), 'Conteúdo suspeito detectado'),
    
  description: z.string()
    .min(10, 'Descrição deve ser detalhada')
    .max(2000, 'Descrição muito longa')
    .transform(val => DOMPurify.sanitize(val)),
    
  totalValue: z.number()
    .positive('Valor deve ser positivo')
    .max(1000000, 'Valor excede limite máximo')
    .refine(val => Number.isFinite(val), 'Valor inválido'),
    
  costCenterId: z.string().uuid('ID do centro de custo inválido'),
  
  items: z.array(z.object({
    description: z.string().min(3).transform(val => DOMPurify.sanitize(val)),
    quantity: z.number().positive().max(10000),
    unitPrice: z.number().positive().max(100000)
  })).min(1, 'Deve ter ao menos um item').max(50, 'Muitos itens')
});

// Validation Middleware
const validateSchema = (schema: z.ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Dados inválidos fornecidos',
            details: error.errors.map(e => ({
              field: e.path.join('.'),
              message: e.message
            }))
          }
        });
      }
      next(error);
    }
  };
};

// SQL Injection Prevention
class SecureRepository {
  async findSolicitations(filters: any, userId: string): Promise<Solicitation[]> {
    // Usar sempre prepared statements
    const query = `
      SELECT s.* FROM solicitations s
      WHERE s.requester_id = $1
        AND ($2::text IS NULL OR s.status = $2)
        AND ($3::date IS NULL OR s.created_at >= $3)
      ORDER BY s.created_at DESC
      LIMIT $4 OFFSET $5
    `;
    
    const params = [
      userId,
      filters.status || null,
      filters.dateFrom || null,
      Math.min(filters.limit || 20, 100), // Limitar resultados
      Math.max(filters.offset || 0, 0)
    ];
    
    return await this.database.query(query, params);
  }
}
```

## 4. SISTEMA DE AUDITORIA

### Audit Log Implementation
```typescript
// Audit Types
enum AuditEventType {
  LOGIN = 'login',
  LOGOUT = 'logout',
  SOLICITATION_CREATED = 'solicitation_created',
  SOLICITATION_UPDATED = 'solicitation_updated', 
  SOLICITATION_DELETED = 'solicitation_deleted',
  APPROVAL_GRANTED = 'approval_granted',
  APPROVAL_DENIED = 'approval_denied',
  ORDER_CREATED = 'order_created',
  SUPPLIER_CREATED = 'supplier_created',
  USER_CREATED = 'user_created',
  PERMISSION_CHANGED = 'permission_changed',
  DATA_EXPORTED = 'data_exported',
  SECURITY_VIOLATION = 'security_violation'
}

interface AuditEvent {
  eventType: AuditEventType;
  userId?: string;
  entityType?: string;
  entityId?: string;
  oldValues?: any;
  newValues?: any;
  ipAddress?: string;
  userAgent?: string;
  metadata?: any;
}

class AuditService {
  async logEvent(event: AuditEvent): Promise<void> {
    try {
      await this.database.query(`
        INSERT INTO audit_log (
          event_type, user_id, entity_type, entity_id,
          old_values, new_values, ip_address, user_agent,
          metadata, performed_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW())
      `, [
        event.eventType,
        event.userId,
        event.entityType,
        event.entityId,
        JSON.stringify(event.oldValues),
        JSON.stringify(event.newValues),
        event.ipAddress,
        event.userAgent,
        JSON.stringify(event.metadata)
      ]);
      
      // Para eventos críticos, enviar para sistema externo
      if (this.isCriticalEvent(event.eventType)) {
        await this.sendToSIEM(event);
      }
      
    } catch (error) {
      console.error('Erro ao registrar audit log:', error);
      // Nunca falhar a operação principal por erro de auditoria
    }
  }
  
  private isCriticalEvent(eventType: AuditEventType): boolean {
    const critical = [
      AuditEventType.SECURITY_VIOLATION,
      AuditEventType.PERMISSION_CHANGED,
      AuditEventType.USER_CREATED,
      AuditEventType.DATA_EXPORTED
    ];
    return critical.includes(eventType);
  }
  
  private async sendToSIEM(event: AuditEvent): Promise<void> {
    // Integração com sistema SIEM externo
    const siemPayload = {
      timestamp: new Date().toISOString(),
      source: 'suprimentos-api',
      severity: this.getSeverity(event.eventType),
      event
    };
    
    await fetch(process.env.SIEM_ENDPOINT!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.SIEM_TOKEN}`
      },
      body: JSON.stringify(siemPayload)
    });
  }
}

// Audit Middleware
const auditMiddleware = (eventType: AuditEventType) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const originalSend = res.json;
    
    res.json = function(body: any) {
      // Log após resposta bem-sucedida
      if (res.statusCode >= 200 && res.statusCode < 300) {
        setImmediate(() => {
          auditService.logEvent({
            eventType,
            userId: req.user?.sub,
            entityType: req.params.entityType,
            entityId: req.params.id,
            newValues: req.method !== 'GET' ? req.body : undefined,
            ipAddress: req.ip,
            userAgent: req.get('User-Agent'),
            metadata: {
              method: req.method,
              url: req.originalUrl,
              statusCode: res.statusCode
            }
          });
        });
      }
      
      return originalSend.call(this, body);
    };
    
    next();
  };
};
```

### Database Triggers para Auditoria Automática
```sql
-- Função trigger para auditoria automática
CREATE OR REPLACE FUNCTION audit_trigger_function()
RETURNS TRIGGER AS $$
DECLARE
  user_id_var UUID;
  ip_address_var TEXT;
BEGIN
  -- Obter user_id do contexto da sessão
  BEGIN
    user_id_var := current_setting('app.user_id')::UUID;
  EXCEPTION WHEN OTHERS THEN
    user_id_var := NULL;
  END;
  
  -- Obter IP address do contexto
  BEGIN
    ip_address_var := current_setting('app.ip_address');
  EXCEPTION WHEN OTHERS THEN
    ip_address_var := NULL;
  END;
  
  IF TG_OP = 'INSERT' THEN
    INSERT INTO audit_log (
      event_type, table_name, entity_id, user_id, ip_address,
      operation, new_values, performed_at
    ) VALUES (
      TG_TABLE_NAME || '_created',
      TG_TABLE_NAME,
      NEW.id,
      user_id_var,
      ip_address_var,
      'INSERT',
      row_to_json(NEW),
      NOW()
    );
    RETURN NEW;
    
  ELSIF TG_OP = 'UPDATE' THEN
    -- Log apenas se houve mudança significativa
    IF OLD IS DISTINCT FROM NEW THEN
      INSERT INTO audit_log (
        event_type, table_name, entity_id, user_id, ip_address,
        operation, old_values, new_values, performed_at
      ) VALUES (
        TG_TABLE_NAME || '_updated',
        TG_TABLE_NAME,
        NEW.id,
        user_id_var,
        ip_address_var,
        'UPDATE',
        row_to_json(OLD),
        row_to_json(NEW),
        NOW()
      );
    END IF;
    RETURN NEW;
    
  ELSIF TG_OP = 'DELETE' THEN
    INSERT INTO audit_log (
      event_type, table_name, entity_id, user_id, ip_address,
      operation, old_values, performed_at
    ) VALUES (
      TG_TABLE_NAME || '_deleted',
      TG_TABLE_NAME,
      OLD.id,
      user_id_var,
      ip_address_var,
      'DELETE',
      row_to_json(OLD),
      NOW()
    );
    RETURN OLD;
  END IF;
  
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Aplicar triggers em tabelas críticas
CREATE TRIGGER audit_solicitations_trigger
  AFTER INSERT OR UPDATE OR DELETE ON solicitations
  FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

CREATE TRIGGER audit_users_trigger
  AFTER INSERT OR UPDATE OR DELETE ON users
  FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

CREATE TRIGGER audit_suppliers_trigger
  AFTER INSERT OR UPDATE OR DELETE ON suppliers
  FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();
```

## 5. PROTEÇÃO CONTRA AMEAÇAS

### Security Headers Middleware
```typescript
import helmet from 'helmet';

const securityMiddleware = [
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "fonts.googleapis.com"],
        fontSrc: ["'self'", "fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "*.amazonaws.com"],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'", process.env.API_URL],
        frameAncestors: ["'none'"],
        formAction: ["'self'"],
        baseUri: ["'self'"],
        objectSrc: ["'none'"]
      }
    },
    hsts: {
      maxAge: 31536000, // 1 year
      includeSubDomains: true,
      preload: true
    }
  }),
  
  // Custom security headers
  (req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-API-Version', 'v1');
    res.setHeader('X-Request-ID', req.id);
    res.setHeader('Cache-Control', 'no-store');
    next();
  }
];
```

### Rate Limiting & DDoS Protection
```typescript
import { RateLimiterRedis } from 'rate-limiter-flexible';

const rateLimiters = {
  auth: new RateLimiterRedis({
    storeClient: redisClient,
    keyPrefix: 'rl:auth',
    points: 5, // 5 tentativas
    duration: 900, // 15 minutos
    blockDuration: 900, // Bloquear por 15 minutos
  }),
  
  api: new RateLimiterRedis({
    storeClient: redisClient,
    keyPrefix: 'rl:api',
    points: 100, // 100 requests
    duration: 60, // por minuto
    blockDuration: 60,
  }),
  
  upload: new RateLimiterRedis({
    storeClient: redisClient,
    keyPrefix: 'rl:upload',
    points: 5, // 5 uploads
    duration: 300, // 5 minutos
    blockDuration: 600, // Bloquear por 10 minutos
  })
};

const rateLimitMiddleware = (limiterName: keyof typeof rateLimiters) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const limiter = rateLimiters[limiterName];
    const key = req.ip + (req.user?.sub || '');
    
    try {
      await limiter.consume(key);
      next();
    } catch (rateLimiterRes) {
      const secs = Math.round(rateLimiterRes.msBeforeNext / 1000) || 1;
      
      res.set('Retry-After', String(secs));
      res.status(429).json({
        success: false,
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message: `Muitas requisições. Tente novamente em ${secs} segundos.`,
          retryAfter: secs
        }
      });
    }
  };
};
```

### File Upload Security
```typescript
import multer from 'multer';
import path from 'path';
import crypto from 'crypto';
import { fileTypeFromBuffer } from 'file-type';

const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'image/jpeg',
  'image/png'
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const secureUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 5 // Máximo 5 arquivos por upload
  },
  fileFilter: async (req, file, cb) => {
    // Verificar extensão
    const ext = path.extname(file.originalname).toLowerCase();
    const allowedExts = ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.jpg', '.jpeg', '.png'];
    
    if (!allowedExts.includes(ext)) {
      return cb(new Error('Tipo de arquivo não permitido'));
    }
    
    cb(null, true);
  }
});

// Middleware adicional para verificação de conteúdo
const validateFileContent = async (req: Request, res: Response, next: NextFunction) => {
  if (!req.files || !Array.isArray(req.files)) {
    return next();
  }
  
  for (const file of req.files) {
    // Verificar MIME type real do arquivo
    const fileType = await fileTypeFromBuffer(file.buffer);
    
    if (!fileType || !ALLOWED_MIME_TYPES.includes(fileType.mime)) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_FILE_TYPE',
          message: 'Tipo de arquivo não permitido ou arquivo corrompido'
        }
      });
    }
    
    // Scan antivírus (integração com ClamAV)
    const isSafe = await scanFileForVirus(file.buffer);
    if (!isSafe) {
      await auditService.logEvent({
        eventType: AuditEventType.SECURITY_VIOLATION,
        userId: req.user?.sub,
        metadata: {
          reason: 'Malware detected in upload',
          filename: file.originalname,
          ip: req.ip
        }
      });
      
      return res.status(400).json({
        success: false,
        error: {
          code: 'SECURITY_THREAT_DETECTED',
          message: 'Arquivo contém ameaça de segurança'
        }
      });
    }
    
    // Gerar nome seguro para arquivo
    const hash = crypto.createHash('sha256').update(file.buffer).digest('hex');
    const ext = path.extname(file.originalname);
    file.filename = `${Date.now()}_${hash.substring(0, 16)}${ext}`;
  }
  
  next();
};
```

## 6. MONITORAMENTO DE SEGURANÇA

### Security Metrics
```sql
-- Dashboard de Segurança
CREATE VIEW v_security_dashboard AS
SELECT 
  -- Login attempts
  COUNT(*) FILTER (WHERE event_type = 'login') as total_logins,
  COUNT(*) FILTER (WHERE event_type = 'login' AND performed_at >= NOW() - INTERVAL '24 hours') as logins_24h,
  
  -- Failed logins
  COUNT(*) FILTER (WHERE event_type = 'security_violation' AND metadata->>'reason' = 'failed_login') as failed_logins,
  COUNT(*) FILTER (WHERE event_type = 'security_violation' AND metadata->>'reason' = 'failed_login' AND performed_at >= NOW() - INTERVAL '1 hour') as failed_logins_1h,
  
  -- Suspicious activities
  COUNT(*) FILTER (WHERE event_type = 'security_violation') as security_violations,
  COUNT(*) FILTER (WHERE event_type = 'security_violation' AND performed_at >= NOW() - INTERVAL '24 hours') as violations_24h,
  
  -- Data exports
  COUNT(*) FILTER (WHERE event_type = 'data_exported') as data_exports,
  COUNT(*) FILTER (WHERE event_type = 'data_exported' AND performed_at >= NOW() - INTERVAL '24 hours') as exports_24h

FROM audit_log 
WHERE performed_at >= NOW() - INTERVAL '7 days';

-- Usuários suspeitos
CREATE VIEW v_suspicious_users AS
SELECT 
  u.id,
  u.email,
  u.full_name,
  COUNT(*) as violation_count,
  MAX(al.performed_at) as last_violation,
  array_agg(DISTINCT al.metadata->>'reason') as violation_types
FROM users u
JOIN audit_log al ON u.id::text = al.user_id::text
WHERE al.event_type = 'security_violation'
  AND al.performed_at >= NOW() - INTERVAL '30 days'
GROUP BY u.id, u.email, u.full_name
HAVING COUNT(*) >= 3
ORDER BY violation_count DESC, last_violation DESC;
```

### Alertas Automatizados
```typescript
class SecurityMonitor {
  async checkSecurityThresholds(): Promise<void> {
    const alerts = [];
    
    // Verificar múltiplas tentativas de login falho
    const failedLogins = await this.getFailedLoginsByIP();
    for (const [ip, count] of Object.entries(failedLogins)) {
      if (count >= 10) {
        alerts.push({
          type: 'BRUTE_FORCE_ATTACK',
          severity: 'HIGH',
          message: `Múltiplas tentativas de login falharam do IP ${ip}`,
          count
        });
      }
    }
    
    // Verificar uploads suspeitos
    const suspiciousUploads = await this.getSuspiciousUploads();
    if (suspiciousUploads.length > 0) {
      alerts.push({
        type: 'SUSPICIOUS_UPLOADS',
        severity: 'MEDIUM',
        message: 'Uploads suspeitos detectados',
        uploads: suspiciousUploads
      });
    }
    
    // Verificar acessos fora do horário
    const offHoursAccess = await this.getOffHoursAccess();
    if (offHoursAccess.length > 0) {
      alerts.push({
        type: 'OFF_HOURS_ACCESS',
        severity: 'LOW',
        message: 'Acessos fora do horário comercial',
        accesses: offHoursAccess
      });
    }
    
    // Enviar alertas
    for (const alert of alerts) {
      await this.sendSecurityAlert(alert);
    }
  }
  
  private async sendSecurityAlert(alert: any): Promise<void> {
    // Notificar equipe de segurança
    await notificationService.send({
      userId: 'security-team',
      eventType: 'security_alert',
      priority: alert.severity === 'HIGH' ? 'urgent' : 'high',
      data: alert
    });
    
    // Log no SIEM
    await this.logToSIEM(alert);
  }
}
```

Este framework de segurança e auditoria fornece proteção abrangente contra ameaças comuns e compliance com regulamentações de privacidade e segurança de dados.