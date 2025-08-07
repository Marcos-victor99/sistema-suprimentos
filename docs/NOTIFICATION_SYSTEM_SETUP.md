# Sistema de Notificações Real-Time - Guia de Setup

## Visão Geral

O sistema de notificações implementado oferece:

- ✅ **Context Provider** para gerenciamento global de estado
- ✅ **WebSocket/SSE** para notificações em tempo real
- ✅ **Centro de Notificações** com dropdown e modal
- ✅ **Configurações personalizáveis** por usuário
- ✅ **Hook especializado** para aprovações
- ✅ **Toast notifications** integradas
- ✅ **Persistência local** de preferências
- ✅ **Sons e alertas visuais**
- ✅ **Sistema de filtros** e busca
- ✅ **Ações contextuais** (aprovar, rejeitar, etc.)

## Instalação e Configuração

### 1. Adicionar o Provider na raiz da aplicação

```tsx
// src/App.tsx ou src/main.tsx
import { NotificationProvider } from '@/shared/components/notifications'

function App() {
  return (
    <NotificationProvider 
      userId={currentUser.id}
      wsUrl={process.env.VITE_WS_URL}
    >
      {/* Resto da aplicação */}
      <Router>
        <Routes>
          {/* suas rotas */}
        </Routes>
      </Router>
    </NotificationProvider>
  )
}
```

### 2. Adicionar o Centro de Notificações no Header

```tsx
// src/components/layout/Header.tsx
import { NotificationCenter } from '@/shared/components/notifications'

function Header() {
  return (
    <header className="bg-white shadow">
      <div className="flex items-center justify-between px-6 py-4">
        <h1>Sistema de Suprimentos</h1>
        
        <div className="flex items-center gap-4">
          {/* Outros componentes do header */}
          
          {/* Centro de Notificações */}
          <NotificationCenter mode="dropdown" />
          
          {/* Menu do usuário */}
        </div>
      </div>
    </header>
  )
}
```

### 3. Usar notificações em componentes de aprovação

```tsx
// src/modules/approval/components/ApprovalQueue.tsx
import { useApprovalNotifications } from '@/shared/components/notifications'

function ApprovalQueue() {
  const {
    approvalNotifications,
    approvalUnreadCount,
    notifyNewApprovalRequest,
    markAsRead
  } = useApprovalNotifications()

  // Exemplo: notificar nova solicitação
  const handleNewSolicitation = (data) => {
    notifyNewApprovalRequest({
      solicitacaoId: data.id,
      titulo: data.titulo,
      solicitante: data.solicitante.nome,
      valor: data.valor_total,
      prioridade: data.prioridade
    })
  }

  return (
    <div>
      {/* Badge com contador */}
      {approvalUnreadCount > 0 && (
        <Badge variant="destructive">
          {approvalUnreadCount} pendentes
        </Badge>
      )}
      
      {/* Lista de aprovações */}
    </div>
  )
}
```

### 4. Configurações de notificação

```tsx
// src/pages/UserSettings.tsx
import { NotificationSettings } from '@/shared/components/notifications'

function UserSettingsPage() {
  return (
    <div>
      <h1>Configurações do Usuário</h1>
      
      {/* Outras configurações */}
      
      <NotificationSettings />
    </div>
  )
}
```

## Integração Backend

### WebSocket Server (Node.js exemplo)

```javascript
// backend/websocket/notificationServer.js
const WebSocket = require('ws')

class NotificationServer {
  constructor(server) {
    this.wss = new WebSocket.Server({ 
      server,
      path: '/notifications'
    })
    
    this.clients = new Map() // userId -> websocket
    
    this.wss.on('connection', (ws, req) => {
      const userId = this.extractUserId(req)
      
      if (userId) {
        this.clients.set(userId, ws)
        console.log(`Cliente conectado: ${userId}`)
        
        ws.on('close', () => {
          this.clients.delete(userId)
          console.log(`Cliente desconectado: ${userId}`)
        })
      }
    })
  }
  
  // Enviar notificação para usuário específico
  sendToUser(userId, notification) {
    const client = this.clients.get(userId)
    if (client && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({
        ...notification,
        id: generateId(),
        data_criacao: new Date().toISOString(),
        usuario_id: userId
      }))
      return true
    }
    return false
  }
  
  // Enviar para múltiplos usuários
  sendToUsers(userIds, notification) {
    const results = userIds.map(userId => 
      this.sendToUser(userId, notification)
    )
    return results
  }
  
  extractUserId(req) {
    const url = new URL(req.url, 'http://localhost')
    return url.searchParams.get('userId')
  }
}

module.exports = NotificationServer
```

### API Endpoints

```javascript
// backend/routes/notifications.js
const express = require('express')
const router = express.Router()

// Marcar notificação como lida
router.patch('/:id/read', async (req, res) => {
  try {
    const { id } = req.params
    const { user_id } = req.body
    
    await NotificationModel.update(
      { lida: true },
      { where: { id, usuario_id: user_id } }
    )
    
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Buscar notificações do usuário
router.get('/', async (req, res) => {
  try {
    const { user_id, limit = 50, offset = 0 } = req.query
    
    const notifications = await NotificationModel.findAll({
      where: { usuario_id: user_id },
      order: [['data_criacao', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    })
    
    res.json({
      data: notifications,
      pagination: {
        total: await NotificationModel.count({ where: { usuario_id: user_id } }),
        limit: parseInt(limit),
        offset: parseInt(offset)
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Salvar preferências
router.post('/preferences', async (req, res) => {
  try {
    const { user_id, preferences } = req.body
    
    await UserPreferencesModel.upsert({
      usuario_id: user_id,
      notification_preferences: preferences
    })
    
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

module.exports = router
```

### Trigger de Notificações nos Módulos

```javascript
// backend/modules/approval/services/ApprovalService.js
class ApprovalService {
  constructor(notificationServer) {
    this.notificationServer = notificationServer
  }
  
  async createApprovalRequest(solicitacao) {
    // Lógica de criação da solicitação
    const newSolicitacao = await SolicitacaoModel.create(solicitacao)
    
    // Encontrar aprovadores
    const aprovadores = await this.getApproversForSolicitacao(newSolicitacao)
    
    // Enviar notificações
    const notification = {
      tipo: 'approval_request',
      titulo: 'Nova Aprovação Solicitada',
      mensagem: `${newSolicitacao.solicitante_nome} solicitou aprovação para "${newSolicitacao.titulo}"`,
      importante: newSolicitacao.prioridade === 'urgente',
      dados: {
        solicitacao_id: newSolicitacao.id,
        valor: newSolicitacao.valor_total,
        prioridade: newSolicitacao.prioridade
      },
      acao_principal: {
        label: 'Revisar Agora',
        url: `/approval/details/${newSolicitacao.id}`
      },
      origem_modulo: 'approval'
    }
    
    aprovadores.forEach(aprovador => {
      this.notificationServer.sendToUser(aprovador.user_id, notification)
    })
    
    return newSolicitacao
  }
  
  async approveRequest(solicitacaoId, aprovadorId, comentario) {
    // Lógica de aprovação
    const result = await this.processApproval(solicitacaoId, aprovadorId, 'aprovado', comentario)
    
    // Notificar solicitante
    const solicitacao = await SolicitacaoModel.findByPk(solicitacaoId)
    
    this.notificationServer.sendToUser(solicitacao.solicitante_id, {
      tipo: 'approval_approved',
      titulo: 'Solicitação Aprovada',
      mensagem: `Sua solicitação "${solicitacao.titulo}" foi aprovada`,
      importante: false,
      dados: {
        solicitacao_id: solicitacaoId,
        aprovador: result.aprovador_nome
      },
      acao_principal: {
        label: 'Ver Detalhes',
        url: `/solicitation/details/${solicitacaoId}`
      },
      origem_modulo: 'approval'
    })
    
    return result
  }
}
```

## Tipos de Notificação Suportados

| Tipo | Descrição | Uso |
|------|-----------|-----|
| `approval_request` | Nova solicitação de aprovação | Quando alguém cria uma solicitação que precisa de aprovação |
| `approval_approved` | Solicitação aprovada | Quando uma solicitação é aprovada |
| `approval_rejected` | Solicitação rejeitada | Quando uma solicitação é rejeitada |
| `approval_delegated` | Aprovação delegada | Quando uma aprovação é delegada para outro usuário |
| `deadline_approaching` | Prazo se aproximando | Lembretes de prazos próximos |
| `workflow_completed` | Workflow concluído | Quando um workflow de aprovação é finalizado |
| `system_alert` | Alerta do sistema | Notificações importantes do sistema |
| `info` | Informativa | Notificações gerais |

## Configurações Avançadas

### Personalização de Sons

```typescript
// Adicionar arquivos de som em public/sounds/
const soundConfig = {
  approval_request: '/sounds/approval-request.mp3',
  approval_approved: '/sounds/success.mp3',
  approval_rejected: '/sounds/error.mp3',
  deadline_approaching: '/sounds/urgent.mp3'
}
```

### Throttling e Rate Limiting

```typescript
// Implementar throttling para evitar spam
const useThrottledNotifications = () => {
  const [lastNotification, setLastNotification] = useState<number>(0)
  const THROTTLE_TIME = 3000 // 3 segundos
  
  const throttledNotify = useCallback((notification) => {
    const now = Date.now()
    if (now - lastNotification > THROTTLE_TIME) {
      setLastNotification(now)
      return createNotification(notification)
    }
  }, [lastNotification])
  
  return { throttledNotify }
}
```

### Persistência Offline

```typescript
// Implementar cache local para notifications offline
const useOfflineNotifications = () => {
  const [offlineQueue, setOfflineQueue] = useState<Notification[]>([])
  
  useEffect(() => {
    if (isConnected && offlineQueue.length > 0) {
      // Sincronizar notificações offline
      offlineQueue.forEach(notification => {
        sendNotificationToServer(notification)
      })
      setOfflineQueue([])
    }
  }, [isConnected, offlineQueue])
}
```

## Monitoramento e Debugging

### Console de Debug

```typescript
// Ativar logs detalhados em desenvolvimento
if (process.env.NODE_ENV === 'development') {
  window.notificationDebug = {
    showLogs: true,
    logLevel: 'verbose',
    testNotifications: () => {
      // Função para testar notificações
    }
  }
}
```

### Métricas

- **Taxa de entrega**: Percentual de notificações entregues com sucesso
- **Tempo de resposta**: Latência das notificações WebSocket
- **Engajamento**: Percentual de notificações clicadas/interagidas
- **Configurações**: Estatísticas das preferências dos usuários

## Troubleshooting

### Problemas Comuns

1. **WebSocket não conecta**
   - Verificar URL do WebSocket
   - Verificar permissões CORS
   - Verificar proxy/firewall

2. **Notificações não aparecem**
   - Verificar permissões do navegador
   - Verificar preferências do usuário
   - Verificar console para erros

3. **Sons não tocam**
   - Verificar política de autoplay do navegador
   - Verificar se arquivos de som existem
   - Verificar permissões de áudio

4. **Performance lenta**
   - Implementar paginação
   - Limitar número de notificações em memória
   - Implementar debounce/throttle

## Próximas Melhorias

- [ ] Notificações push nativas (Service Workers)
- [ ] Templates de notificação personalizáveis
- [ ] Integração com calendário para lembretes
- [ ] Analytics avançadas de engajamento
- [ ] Suporte a rich media (imagens, vídeos)
- [ ] Notificações por SMS/WhatsApp
- [ ] Clustering para múltiplos servidores
- [ ] Cache distribuído (Redis)