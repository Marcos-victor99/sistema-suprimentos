# Sistema de Notificações - Arquitetura Escalável

## 1. ARQUITETURA GERAL

### Componentes Principais
```
┌─────────────────────────────────────────────────────────────┐
│                   Notification Gateway                      │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   Queue     │  │  Template   │  │  Delivery   │        │
│  │  Manager    │  │   Engine    │  │   Router    │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │    Email    │  │    SMS/     │  │   In-App    │        │
│  │  Provider   │  │  WhatsApp   │  │Notifications│        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

### Stack Tecnológica
- **Queue**: BullMQ + Redis (alta performance)
- **Email**: Amazon SES / SendGrid
- **SMS**: Twilio / AWS SNS
- **WhatsApp**: Twilio API / WhatsApp Business API
- **Push**: Firebase Cloud Messaging (FCM)
- **Templates**: Handlebars.js
- **Storage**: PostgreSQL + Redis (cache)

## 2. ESTRUTURA DE DADOS

### Schema de Notificações
```sql
-- Tipos de notificação
CREATE TYPE notification_channel AS ENUM (
  'email', 'sms', 'whatsapp', 'push', 'in_app', 'slack'
);

CREATE TYPE notification_status AS ENUM (
  'pending', 'sent', 'delivered', 'read', 'failed', 'expired'
);

CREATE TYPE notification_priority AS ENUM (
  'low', 'normal', 'high', 'urgent'
);

-- Preferências do usuário
CREATE TABLE user_notification_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  channel notification_channel NOT NULL,
  event_type VARCHAR(50) NOT NULL, -- 'approval_required', 'status_change', etc
  is_enabled BOOLEAN DEFAULT true,
  schedule_config JSONB, -- Horários permitidos, dias da semana
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(user_id, channel, event_type)
);

-- Notificações (log de envios)
CREATE TABLE notification_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  channel notification_channel NOT NULL,
  event_type VARCHAR(50) NOT NULL,
  priority notification_priority DEFAULT 'normal',
  
  -- Conteúdo
  subject VARCHAR(255),
  content TEXT NOT NULL,
  template_used VARCHAR(100),
  template_data JSONB,
  
  -- Contexto
  entity_type VARCHAR(50), -- 'solicitation', 'purchase_order'
  entity_id UUID,
  
  -- Status e delivery
  status notification_status DEFAULT 'pending',
  provider_id VARCHAR(100), -- ID do provider externo
  provider_response JSONB,
  
  -- Timestamps
  scheduled_at TIMESTAMPTZ,
  sent_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  read_at TIMESTAMPTZ,
  failed_at TIMESTAMPTZ,
  error_message TEXT,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Índices
  CREATE INDEX idx_notification_log_user ON notification_log(user_id);
  CREATE INDEX idx_notification_log_status ON notification_log(status);
  CREATE INDEX idx_notification_log_entity ON notification_log(entity_type, entity_id);
  CREATE INDEX idx_notification_log_scheduled ON notification_log(scheduled_at) WHERE status = 'pending';
);

-- Templates de notificação
CREATE TABLE notification_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) UNIQUE NOT NULL, -- 'approval_required_email'
  channel notification_channel NOT NULL,
  event_type VARCHAR(50) NOT NULL,
  language VARCHAR(5) DEFAULT 'pt-BR',
  
  -- Template content
  subject_template VARCHAR(255),
  content_template TEXT NOT NULL,
  variables JSONB, -- Lista de variáveis disponíveis
  
  -- Configuração
  is_active BOOLEAN DEFAULT true,
  version INTEGER DEFAULT 1,
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(name, channel, event_type, language)
);
```

## 3. IMPLEMENTAÇÃO DO NOTIFICATION SERVICE

### Core Service
```typescript
interface NotificationRequest {
  userId: string;
  eventType: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  entityType?: string;
  entityId?: string;
  data: Record<string, any>;
  scheduledAt?: Date;
  channels?: string[]; // Override user preferences
}

class NotificationService {
  constructor(
    private queueManager: QueueManager,
    private templateEngine: TemplateEngine,
    private userPreferencesService: UserPreferencesService,
    private deliveryService: DeliveryService
  ) {}
  
  async send(request: NotificationRequest): Promise<string[]> {
    // 1. Validar usuário
    const user = await this.validateUser(request.userId);
    
    // 2. Obter preferências do usuário
    const preferences = await this.userPreferencesService.getPreferences(
      request.userId, 
      request.eventType
    );
    
    // 3. Determinar canais a serem utilizados
    const channels = request.channels || 
      preferences.filter(p => p.isEnabled).map(p => p.channel);
    
    if (channels.length === 0) {
      throw new Error('Nenhum canal de notificação habilitado para o usuário');
    }
    
    // 4. Criar jobs na fila para cada canal
    const jobIds: string[] = [];
    
    for (const channel of channels) {
      const jobId = await this.queueNotification({
        ...request,
        channel,
        user
      });
      jobIds.push(jobId);
    }
    
    return jobIds;
  }
  
  private async queueNotification(params: {
    userId: string;
    channel: string;
    eventType: string;
    priority: string;
    data: any;
    user: User;
    scheduledAt?: Date;
  }): Promise<string> {
    const queueName = `notifications_${params.channel}`;
    
    // Prioridade da fila baseada na urgência
    const priority = this.getPriorityWeight(params.priority);
    
    const job = await this.queueManager.add(queueName, {
      userId: params.userId,
      channel: params.channel,
      eventType: params.eventType,
      data: params.data,
      user: params.user
    }, {
      priority,
      delay: params.scheduledAt ? 
        params.scheduledAt.getTime() - Date.now() : 0,
      attempts: this.getRetryAttempts(params.channel),
      backoff: {
        type: 'exponential',
        delay: 30000 // 30s inicial
      }
    });
    
    return job.id;
  }
  
  private getPriorityWeight(priority: string): number {
    const weights = { urgent: 100, high: 75, normal: 50, low: 25 };
    return weights[priority] || 50;
  }
  
  private getRetryAttempts(channel: string): number {
    const attempts = { 
      email: 5, 
      sms: 3, 
      whatsapp: 3, 
      push: 2, 
      in_app: 1 
    };
    return attempts[channel] || 3;
  }
}
```

### Template Engine
```typescript
class TemplateEngine {
  constructor(private handlebars: typeof Handlebars) {
    this.registerHelpers();
  }
  
  async renderNotification(
    channel: string,
    eventType: string,
    data: any,
    language: string = 'pt-BR'
  ): Promise<{ subject?: string; content: string }> {
    // Buscar template
    const template = await this.getTemplate(channel, eventType, language);
    
    if (!template) {
      throw new Error(`Template não encontrado: ${channel}/${eventType}/${language}`);
    }
    
    // Compilar e renderizar
    try {
      const subjectTemplate = template.subjectTemplate ? 
        this.handlebars.compile(template.subjectTemplate) : null;
      const contentTemplate = this.handlebars.compile(template.contentTemplate);
      
      return {
        subject: subjectTemplate ? subjectTemplate(data) : undefined,
        content: contentTemplate(data)
      };
    } catch (error) {
      throw new Error(`Erro ao renderizar template: ${error.message}`);
    }
  }
  
  private registerHelpers(): void {
    // Helper para formatação de moeda
    this.handlebars.registerHelper('currency', (value: number) => {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(value);
    });
    
    // Helper para formatação de data
    this.handlebars.registerHelper('date', (date: string | Date, format: string = 'dd/MM/yyyy') => {
      const d = new Date(date);
      return format.replace(/dd/, d.getDate().toString().padStart(2, '0'))
                  .replace(/MM/, (d.getMonth() + 1).toString().padStart(2, '0'))
                  .replace(/yyyy/, d.getFullYear().toString());
    });
    
    // Helper para links
    this.handlebars.registerHelper('actionLink', (action: string, entityId: string) => {
      const baseUrl = process.env.APP_URL;
      const paths = {
        'approve': `/approval/${entityId}`,
        'view': `/solicitation/${entityId}`,
        'track': `/tracking/${entityId}`
      };
      return `${baseUrl}${paths[action] || '/'}`;
    });
  }
}
```

### Delivery Service (Workers)
```typescript
// Email Worker
class EmailWorker {
  constructor(private emailProvider: EmailProvider) {}
  
  async process(job: Job<NotificationJob>): Promise<void> {
    const { userId, channel, eventType, data, user } = job.data;
    
    try {
      // Renderizar template
      const rendered = await templateEngine.renderNotification(
        channel, eventType, data
      );
      
      // Preparar email
      const emailData = {
        to: user.email,
        subject: rendered.subject,
        html: rendered.content,
        trackingId: `${userId}_${Date.now()}`
      };
      
      // Enviar via provider
      const result = await this.emailProvider.send(emailData);
      
      // Log success
      await this.logNotification({
        userId,
        channel,
        eventType,
        status: 'sent',
        providerId: result.messageId,
        providerResponse: result,
        subject: rendered.subject,
        content: rendered.content
      });
      
    } catch (error) {
      // Log failure
      await this.logNotification({
        userId,
        channel,
        eventType,
        status: 'failed',
        errorMessage: error.message
      });
      
      throw error; // Re-throw para retry automático
    }
  }
}

// SMS Worker
class SMSWorker {
  constructor(private smsProvider: SMSProvider) {}
  
  async process(job: Job<NotificationJob>): Promise<void> {
    const { userId, channel, eventType, data, user } = job.data;
    
    // Verificar se usuário tem telefone cadastrado
    if (!user.phone) {
      await this.logNotification({
        userId,
        channel,
        eventType, 
        status: 'failed',
        errorMessage: 'Usuário não possui telefone cadastrado'
      });
      return;
    }
    
    try {
      const rendered = await templateEngine.renderNotification(
        channel, eventType, data
      );
      
      const result = await this.smsProvider.send({
        to: user.phone,
        message: rendered.content
      });
      
      await this.logNotification({
        userId,
        channel,
        eventType,
        status: 'sent',
        providerId: result.sid,
        providerResponse: result,
        content: rendered.content
      });
      
    } catch (error) {
      await this.logNotification({
        userId,
        channel,
        eventType,
        status: 'failed',
        errorMessage: error.message
      });
      throw error;
    }
  }
}
```

## 4. TEMPLATES DE NOTIFICAÇÃO

### Template: Aprovação Necessária (Email)
```handlebars
<!-- approval_required_email.hbs -->
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Aprovação Necessária - {{solicitation.code}}</title>
</head>
<body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f5f5f5;">
  <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
    
    <!-- Header -->
    <div style="text-align: center; margin-bottom: 30px;">
      <img src="{{company.logo}}" alt="{{company.name}}" style="max-height: 60px;">
      <h1 style="color: #2563eb; margin: 20px 0 0 0;">Aprovação Necessária</h1>
    </div>
    
    <!-- Solicitation Info -->
    <div style="background-color: #f8fafc; padding: 20px; border-radius: 6px; margin-bottom: 25px;">
      <h2 style="margin: 0 0 15px 0; color: #1e293b;">{{solicitation.title}}</h2>
      <p style="margin: 5px 0; color: #64748b;"><strong>Código:</strong> {{solicitation.code}}</p>
      <p style="margin: 5px 0; color: #64748b;"><strong>Solicitante:</strong> {{requester.name}}</p>
      <p style="margin: 5px 0; color: #64748b;"><strong>Valor Total:</strong> {{currency solicitation.totalValue}}</p>
      <p style="margin: 5px 0; color: #64748b;"><strong>Centro de Custo:</strong> {{costCenter.name}}</p>
    </div>
    
    <!-- Description -->
    <div style="margin-bottom: 25px;">
      <h3 style="color: #1e293b;">Descrição</h3>
      <p style="color: #475569; line-height: 1.6;">{{solicitation.description}}</p>
    </div>
    
    <!-- Items -->
    {{#if solicitation.items}}
    <div style="margin-bottom: 25px;">
      <h3 style="color: #1e293b;">Itens Solicitados</h3>
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
        <thead>
          <tr style="background-color: #e2e8f0;">
            <th style="padding: 8px; text-align: left; border: 1px solid #cbd5e1;">Item</th>
            <th style="padding: 8px; text-align: center; border: 1px solid #cbd5e1;">Qtd</th>
            <th style="padding: 8px; text-align: right; border: 1px solid #cbd5e1;">Valor Unit.</th>
            <th style="padding: 8px; text-align: right; border: 1px solid #cbd5e1;">Total</th>
          </tr>
        </thead>
        <tbody>
          {{#each solicitation.items}}
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1;">{{description}}</td>
            <td style="padding: 8px; text-align: center; border: 1px solid #cbd5e1;">{{quantity}} {{unit}}</td>
            <td style="padding: 8px; text-align: right; border: 1px solid #cbd5e1;">{{currency unitPrice}}</td>
            <td style="padding: 8px; text-align: right; border: 1px solid #cbd5e1;">{{currency totalPrice}}</td>
          </tr>
          {{/each}}
        </tbody>
      </table>
    </div>
    {{/if}}
    
    <!-- Action Buttons -->
    <div style="text-align: center; margin: 30px 0;">
      <a href="{{actionLink 'approve' solicitation.id}}" 
         style="display: inline-block; background-color: #22c55e; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 0 10px; font-weight: bold;">
        ✅ Aprovar
      </a>
      
      <a href="{{actionLink 'reject' solicitation.id}}" 
         style="display: inline-block; background-color: #ef4444; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 0 10px; font-weight: bold;">
        ❌ Rejeitar
      </a>
      
      <a href="{{actionLink 'view' solicitation.id}}" 
         style="display: inline-block; background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 0 10px; font-weight: bold;">
        👁️ Ver Detalhes
      </a>
    </div>
    
    <!-- Priority Alert -->
    {{#if (eq solicitation.priority 'urgent')}}
    <div style="background-color: #fef2f2; border: 1px solid #fecaca; padding: 15px; border-radius: 6px; margin-bottom: 20px;">
      <p style="color: #dc2626; margin: 0; font-weight: bold;">⚠️ SOLICITAÇÃO URGENTE</p>
      <p style="color: #dc2626; margin: 5px 0 0 0;">Esta solicitação requer aprovação prioritária.</p>
    </div>
    {{/if}}
    
    <!-- Footer -->
    <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px;">
      <p>Este é um email automático do Sistema de Suprimentos.</p>
      <p>Data: {{date now 'dd/MM/yyyy HH:mm'}}</p>
      <p>Para alterar suas preferências de notificação, <a href="{{actionLink 'preferences' user.id}}">clique aqui</a>.</p>
    </div>
    
  </div>
</body>
</html>
```

### Template: SMS/WhatsApp
```handlebars
{{! approval_required_sms.hbs }}
🔔 APROVAÇÃO NECESSÁRIA

{{solicitation.code}} - {{solicitation.title}}
Solicitante: {{requester.name}}
Valor: {{currency solicitation.totalValue}}

{{#if (eq solicitation.priority 'urgent')}}⚠️ URGENTE{{/if}}

Aprovar: {{actionLink 'approve' solicitation.id}}
Ver: {{actionLink 'view' solicitation.id}}

Sistema de Suprimentos
```

## 5. CONFIGURAÇÃO DE PREFERÊNCIAS

### API de Preferências
```typescript
// Endpoint para configurar preferências
POST /v1/users/me/notification-preferences
{
  "preferences": [
    {
      "eventType": "approval_required",
      "channels": {
        "email": { "enabled": true },
        "sms": { "enabled": true },
        "whatsapp": { "enabled": false },
        "in_app": { "enabled": true }
      },
      "schedule": {
        "timezone": "America/Sao_Paulo",
        "allowedHours": { "start": 8, "end": 18 },
        "allowedDays": [1, 2, 3, 4, 5] // Segunda a sexta
      }
    },
    {
      "eventType": "status_change",
      "channels": {
        "email": { "enabled": true },
        "in_app": { "enabled": true }
      }
    }
  ]
}
```

## 6. MONITORAMENTO E MÉTRICAS

### KPIs de Notificações
```sql
-- Taxa de entrega por canal
SELECT 
  channel,
  COUNT(*) as total_sent,
  COUNT(*) FILTER (WHERE status = 'delivered') as delivered,
  ROUND(COUNT(*) FILTER (WHERE status = 'delivered') * 100.0 / COUNT(*), 2) as delivery_rate
FROM notification_log 
WHERE sent_at >= NOW() - INTERVAL '7 days'
GROUP BY channel;

-- Tempo médio de leitura
SELECT 
  event_type,
  channel,
  AVG(EXTRACT(EPOCH FROM (read_at - sent_at))/3600) as avg_read_time_hours
FROM notification_log 
WHERE read_at IS NOT NULL 
  AND sent_at >= NOW() - INTERVAL '30 days'
GROUP BY event_type, channel;

-- Notificações com falha
SELECT 
  channel,
  error_message,
  COUNT(*) as failure_count
FROM notification_log 
WHERE status = 'failed' 
  AND failed_at >= NOW() - INTERVAL '24 hours'
GROUP BY channel, error_message
ORDER BY failure_count DESC;
```

Este sistema de notificações fornece alta disponibilidade, escalabilidade e flexibilidade para atender diferentes necessidades de comunicação no sistema de suprimentos.