# Workflow Engine - Sistema de Aprovações

## 1. ARQUITETURA DO WORKFLOW ENGINE

### Tecnologia Recomendada: Temporal.io

**Justificativa**:
- Workflow state persistente e confiável
- Retry automático e tolerância a falhas
- Visibilidade completa do estado do workflow
- Suporte nativo a timeouts e escalation
- Integração fácil com Node.js/TypeScript

### Alternativa Simplificada: State Machine Custom
Para projetos menores, implementação própria com:
- Database-driven state machine
- Queue system (BullMQ) para processamento assíncrono
- Event sourcing para auditoria

## 2. DEFINIÇÃO DE WORKFLOWS

### Estrutura de Workflow
```typescript
interface ApprovalWorkflow {
  id: string;
  name: string;
  version: number;
  conditions: WorkflowConditions;
  steps: ApprovalStep[];
  settings: WorkflowSettings;
}

interface WorkflowConditions {
  minValue?: number;
  maxValue?: number;
  costCenterIds?: string[];
  categories?: string[];
  requesterRoles?: string[];
  priorities?: string[];
}

interface ApprovalStep {
  stepNumber: number;
  name: string;
  type: 'user' | 'role' | 'rule';
  approvers: ApproverConfig[];
  requireAllApprovers: boolean;
  timeoutHours?: number;
  escalationAction?: EscalationAction;
}

interface ApproverConfig {
  type: 'user' | 'role' | 'manager' | 'cost_center_owner';
  value: string; // user_id, role_name, etc
  isRequired: boolean;
}
```

### Exemplos de Workflows

#### Workflow 1: Compras Até R$ 5.000
```json
{
  "id": "workflow_small_purchases",
  "name": "Compras Pequenas (até R$ 5.000)",
  "version": 1,
  "conditions": {
    "maxValue": 5000.00
  },
  "steps": [
    {
      "stepNumber": 1,
      "name": "Aprovação do Gestor Direto",
      "type": "role",
      "approvers": [
        {
          "type": "manager",
          "value": "direct_manager",
          "isRequired": true
        }
      ],
      "requireAllApprovers": true,
      "timeoutHours": 48,
      "escalationAction": "notify_skip"
    }
  ],
  "settings": {
    "autoApproveThreshold": 1000.00,
    "notificationChannels": ["email", "in_app"]
  }
}
```

#### Workflow 2: Compras R$ 5.001 - R$ 25.000
```json
{
  "id": "workflow_medium_purchases", 
  "name": "Compras Médias (R$ 5.001 - R$ 25.000)",
  "version": 1,
  "conditions": {
    "minValue": 5000.01,
    "maxValue": 25000.00
  },
  "steps": [
    {
      "stepNumber": 1,
      "name": "Aprovação do Gestor Direto",
      "type": "role",
      "approvers": [
        {
          "type": "manager",
          "value": "direct_manager", 
          "isRequired": true
        }
      ],
      "timeoutHours": 24
    },
    {
      "stepNumber": 2,
      "name": "Aprovação Financeira",
      "type": "role",
      "approvers": [
        {
          "type": "role",
          "value": "financial_manager",
          "isRequired": true
        }
      ],
      "timeoutHours": 48
    }
  ]
}
```

#### Workflow 3: Compras Acima de R$ 25.000
```json
{
  "id": "workflow_large_purchases",
  "name": "Compras Grandes (acima de R$ 25.000)",
  "version": 1,
  "conditions": {
    "minValue": 25000.01
  },
  "steps": [
    {
      "stepNumber": 1,
      "name": "Aprovação do Gestor Direto",
      "type": "role",
      "approvers": [
        {
          "type": "manager",
          "value": "direct_manager",
          "isRequired": true
        }
      ],
      "timeoutHours": 24
    },
    {
      "stepNumber": 2,
      "name": "Aprovação Financeira + Compras",
      "type": "role", 
      "approvers": [
        {
          "type": "role",
          "value": "financial_manager",
          "isRequired": true
        },
        {
          "type": "role", 
          "value": "procurement_manager",
          "isRequired": true
        }
      ],
      "requireAllApprovers": true,
      "timeoutHours": 48
    },
    {
      "stepNumber": 3,
      "name": "Aprovação da Diretoria",
      "type": "role",
      "approvers": [
        {
          "type": "role",
          "value": "director",
          "isRequired": true
        }
      ],
      "timeoutHours": 72,
      "escalationAction": "auto_approve"
    }
  ]
}
```

## 3. IMPLEMENTAÇÃO COM TEMPORAL.IO

### Workflow Definition
```typescript
import { proxyActivities, sleep } from '@temporalio/workflow';

const { 
  sendNotification,
  updateSolicitationStatus,
  getApprovers,
  recordApprovalStep 
} = proxyActivities({
  startToCloseTimeout: '5 minutes',
});

export async function approvalWorkflow(
  solicitationId: string,
  workflowConfig: ApprovalWorkflow
): Promise<ApprovalResult> {
  let currentStatus = 'aprovacao_pendente';
  
  for (const step of workflowConfig.steps) {
    // Atualizar status da solicitação
    await updateSolicitationStatus(solicitationId, `step_${step.stepNumber}`);
    
    // Obter lista de aprovadores para este passo
    const approvers = await getApprovers(step);
    
    // Enviar notificações
    for (const approver of approvers) {
      await sendNotification(approver.id, {
        type: 'approval_required',
        solicitationId,
        stepNumber: step.stepNumber
      });
    }
    
    // Aguardar aprovação ou timeout
    const stepResult = await Promise.race([
      waitForApprovalDecision(solicitationId, step.stepNumber),
      sleep(step.timeoutHours ? `${step.timeoutHours} hours` : '48 hours')
    ]);
    
    if (stepResult === 'timeout') {
      if (step.escalationAction === 'auto_approve') {
        stepResult = { decision: 'approved', approver: 'system_auto' };
      } else if (step.escalationAction === 'escalate') {
        // Escalar para próximo nível
        await escalateApproval(solicitationId, step);
        continue;
      } else {
        // Rejeitar por timeout
        await recordApprovalStep(solicitationId, step.stepNumber, 'timeout');
        return { result: 'rejected', reason: 'timeout' };
      }
    }
    
    // Registrar resultado do passo
    await recordApprovalStep(solicitationId, step.stepNumber, stepResult.decision);
    
    if (stepResult.decision === 'rejected') {
      await updateSolicitationStatus(solicitationId, 'pedido_reprovado');
      return { result: 'rejected', reason: stepResult.comments };
    }
    
    if (stepResult.decision === 'more_info') {
      await updateSolicitationStatus(solicitationId, 'mais_informacoes_necessarias');
      // Pausar workflow até informações serem fornecidas
      await waitForAdditionalInfo(solicitationId);
    }
  }
  
  // Todos os passos aprovados
  await updateSolicitationStatus(solicitationId, 'pedido_aprovado');
  return { result: 'approved' };
}

async function waitForApprovalDecision(
  solicitationId: string, 
  stepNumber: number
): Promise<ApprovalDecision> {
  // Implementação usando Temporal signals
  return await condition(() => hasApprovalDecision(solicitationId, stepNumber));
}
```

### Activities (Ações Externas)
```typescript
// activities.ts
export async function sendNotification(
  userId: string, 
  notification: NotificationData
): Promise<void> {
  // Enviar email
  await emailService.send({
    to: await getUserEmail(userId),
    template: 'approval_required',
    data: notification
  });
  
  // Notificação in-app
  await notificationService.create({
    userId,
    type: notification.type,
    data: notification
  });
  
  // WhatsApp/SMS para casos urgentes
  if (notification.priority === 'urgent') {
    await smsService.send({
      to: await getUserPhone(userId),
      message: `Aprovação urgente pendente - Solicitação ${notification.solicitationId}`
    });
  }
}

export async function updateSolicitationStatus(
  solicitationId: string,
  status: string
): Promise<void> {
  await database.query(
    'UPDATE solicitations SET status = $1, updated_at = NOW() WHERE id = $2',
    [status, solicitationId]
  );
  
  // Trigger event para outras partes do sistema
  await eventBus.emit('solicitation_status_changed', {
    solicitationId,
    newStatus: status,
    timestamp: new Date()
  });
}

export async function getApprovers(step: ApprovalStep): Promise<Approver[]> {
  const approvers = [];
  
  for (const approverConfig of step.approvers) {
    switch (approverConfig.type) {
      case 'user':
        const user = await userService.findById(approverConfig.value);
        approvers.push(user);
        break;
        
      case 'role':
        const usersWithRole = await userService.findByRole(approverConfig.value);
        approvers.push(...usersWithRole);
        break;
        
      case 'manager':
        // Lógica para encontrar gestor direto
        const manager = await findDirectManager(solicitationId);
        if (manager) approvers.push(manager);
        break;
    }
  }
  
  return approvers;
}
```

## 4. STATE MACHINE ALTERNATIVA (Sem Temporal)

### Engine Simplificado
```typescript
class WorkflowEngine {
  constructor(
    private database: DatabaseService,
    private notificationService: NotificationService,
    private queueService: QueueService
  ) {}
  
  async startWorkflow(
    solicitationId: string,
    workflowId: string
  ): Promise<void> {
    const workflow = await this.database.getWorkflow(workflowId);
    const execution = await this.database.createWorkflowExecution({
      solicitationId,
      workflowId,
      currentStep: 1,
      status: 'running',
      startedAt: new Date()
    });
    
    // Iniciar primeiro passo
    await this.processStep(execution.id, workflow.steps[0]);
  }
  
  async processStep(
    executionId: string,
    step: ApprovalStep
  ): Promise<void> {
    const execution = await this.database.getWorkflowExecution(executionId);
    
    // Obter aprovadores
    const approvers = await this.getStepApprovers(execution.solicitationId, step);
    
    // Criar registros de aprovação pendente
    for (const approver of approvers) {
      await this.database.createPendingApproval({
        executionId,
        stepNumber: step.stepNumber,
        approverId: approver.id,
        status: 'pending',
        createdAt: new Date()
      });
      
      // Enviar notificação
      await this.notificationService.send(approver.id, {
        type: 'approval_required',
        solicitationId: execution.solicitationId,
        stepNumber: step.stepNumber
      });
    }
    
    // Agendar timeout se configurado
    if (step.timeoutHours) {
      await this.queueService.schedule(
        'workflow-timeout',
        { executionId, stepNumber: step.stepNumber },
        step.timeoutHours * 60 * 60 * 1000 // ms
      );
    }
  }
  
  async processApprovalDecision(
    executionId: string,
    stepNumber: number,
    approverId: string,
    decision: 'approved' | 'rejected' | 'more_info',
    comments?: string
  ): Promise<void> {
    // Registrar decisão
    await this.database.updatePendingApproval(executionId, stepNumber, approverId, {
      status: decision,
      comments,
      decidedAt: new Date()
    });
    
    const execution = await this.database.getWorkflowExecution(executionId);
    const workflow = await this.database.getWorkflow(execution.workflowId);
    const step = workflow.steps.find(s => s.stepNumber === stepNumber);
    
    // Verificar se o passo foi concluído
    const stepComplete = await this.isStepComplete(executionId, step);
    
    if (stepComplete) {
      const stepResult = await this.getStepResult(executionId, stepNumber);
      
      if (stepResult === 'rejected') {
        await this.completeWorkflow(executionId, 'rejected');
      } else if (stepResult === 'approved') {
        const nextStep = workflow.steps.find(s => s.stepNumber === stepNumber + 1);
        
        if (nextStep) {
          // Processar próximo passo
          await this.database.updateWorkflowExecution(executionId, {
            currentStep: nextStep.stepNumber
          });
          await this.processStep(executionId, nextStep);
        } else {
          // Workflow completo
          await this.completeWorkflow(executionId, 'approved');
        }
      }
    }
  }
}
```

## 5. SISTEMA DE ESCALATION

### Configuração de Escalation
```typescript
interface EscalationConfig {
  type: 'auto_approve' | 'escalate' | 'notify_skip';
  escalateToRole?: string;
  escalateToUser?: string;
  maxEscalationLevels?: number;
  notifyOriginalApprover?: boolean;
}

// Implementação de escalation
async function handleEscalation(
  executionId: string,
  step: ApprovalStep
): Promise<void> {
  const config = step.escalationAction;
  
  switch (config.type) {
    case 'auto_approve':
      await recordSystemApproval(executionId, step.stepNumber);
      break;
      
    case 'escalate':
      const escalationApprover = await getEscalationApprover(config);
      await createEscalationApproval(executionId, step.stepNumber, escalationApprover);
      break;
      
    case 'notify_skip':
      await notifyTimeoutAndSkip(executionId, step.stepNumber);
      break;
  }
}
```

## 6. MÉTRICAS E MONITORAMENTO

### KPIs do Workflow
```sql
-- Tempo médio por etapa
SELECT 
  step_number,
  AVG(EXTRACT(EPOCH FROM (decided_at - created_at))/3600) as avg_hours
FROM approval_history 
WHERE performed_at >= NOW() - INTERVAL '30 days'
GROUP BY step_number;

-- Taxa de aprovação por aprovador
SELECT 
  u.full_name,
  COUNT(*) FILTER (WHERE ah.action = 'aprovado') as approved_count,
  COUNT(*) as total_count,
  ROUND(
    COUNT(*) FILTER (WHERE ah.action = 'aprovado') * 100.0 / COUNT(*), 
    2
  ) as approval_rate
FROM approval_history ah
JOIN users u ON ah.approver_id = u.id
GROUP BY u.id, u.full_name
ORDER BY approval_rate DESC;

-- Solicitações em timeout
SELECT 
  s.id,
  s.code,
  s.status,
  s.updated_at,
  EXTRACT(EPOCH FROM (NOW() - s.updated_at))/3600 as hours_in_status
FROM solicitations s
WHERE s.status LIKE '%aprovacao%' 
  AND s.updated_at < NOW() - INTERVAL '48 hours';
```

Esta arquitetura de workflow fornece flexibilidade, escalabilidade e observabilidade necessárias para um sistema robusto de aprovações.