/**
 * Configurações de notificações do usuário
 */

import React, { useState } from 'react'
import { cn } from '@/shared/lib/utils'
import { useNotifications } from '@/shared/contexts/NotificationContext'
import { useApprovalNotifications } from '@/modules/approval/hooks/useApprovalNotifications'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'
import { Label } from '@/shared/components/atoms/Label'
import { Switch } from '@/shared/components/atoms/Switch'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/atoms/Card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/atoms/Tabs'
import { Separator } from '@/shared/components/atoms/Separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/atoms/Select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/atoms/Dialog'
import { 
  Settings, 
  Bell, 
  Mail, 
  Volume2, 
  VolumeX, 
  Moon, 
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  TestTube,
  Save,
  RotateCcw
} from 'lucide-react'
import { toast } from 'sonner'

interface NotificationSettingsProps {
  className?: string
}

interface SettingsGroupProps {
  title: string
  description?: string
  children: React.ReactNode
}

// Grupo de configurações
function SettingsGroup({ title, description, children }: SettingsGroupProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        {description && (
          <p className="text-sm text-gray-600 mt-1">{description}</p>
        )}
      </div>
      <div className="space-y-3">
        {children}
      </div>
    </div>
  )
}

// Configurações gerais
function GeneralSettings() {
  const { preferences, updatePreferences } = useNotifications()
  const [localPrefs, setLocalPrefs] = useState(preferences)

  const handleSave = async () => {
    try {
      await updatePreferences(localPrefs)
      toast.success('Configurações salvas com sucesso!')
    } catch (error) {
      toast.error('Erro ao salvar configurações')
    }
  }

  const handleReset = () => {
    setLocalPrefs(preferences)
    toast.info('Configurações restauradas')
  }

  return (
    <div className="space-y-6">
      <SettingsGroup
        title="Notificações por Email"
        description="Configurar quando você receberá notificações por email"
      >
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm font-medium">Ativar notificações por email</Label>
            <p className="text-xs text-gray-500">
              Receber notificações importantes no seu email
            </p>
          </div>
          <Switch
            checked={localPrefs.email_enabled}
            onCheckedChange={(checked) => 
              setLocalPrefs(prev => ({ ...prev, email_enabled: checked }))
            }
          />
        </div>
      </SettingsGroup>

      <SettingsGroup
        title="Notificações Push"
        description="Notificações que aparecem na tela do seu navegador"
      >
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm font-medium">Ativar notificações push</Label>
            <p className="text-xs text-gray-500">
              Mostrar notificações na tela mesmo quando a aba não estiver ativa
            </p>
          </div>
          <Switch
            checked={localPrefs.push_enabled}
            onCheckedChange={(checked) => 
              setLocalPrefs(prev => ({ ...prev, push_enabled: checked }))
            }
          />
        </div>
      </SettingsGroup>

      <SettingsGroup
        title="Som e Vibração"
        description="Configurar alertas sonoros para notificações"
      >
        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm font-medium">Ativar sons de notificação</Label>
            <p className="text-xs text-gray-500">
              Tocar som quando receber notificações importantes
            </p>
          </div>
          <Switch
            checked={localPrefs.sound_enabled}
            onCheckedChange={(checked) => 
              setLocalPrefs(prev => ({ ...prev, sound_enabled: checked }))
            }
          />
        </div>
      </SettingsGroup>

      <SettingsGroup
        title="Horário Silencioso"
        description="Período em que notificações não importantes serão silenciadas"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Ativar modo silencioso</Label>
              <p className="text-xs text-gray-500">
                Silenciar notificações não urgentes durante o período definido
              </p>
            </div>
            <Switch
              checked={localPrefs.quiet_hours_enabled}
              onCheckedChange={(checked) => 
                setLocalPrefs(prev => ({ ...prev, quiet_hours_enabled: checked }))
              }
            />
          </div>

          {localPrefs.quiet_hours_enabled && (
            <div className="grid grid-cols-2 gap-3 ml-4">
              <div>
                <Label htmlFor="quiet_start" className="text-sm">Início</Label>
                <Input
                  id="quiet_start"
                  type="time"
                  value={localPrefs.quiet_hours_start}
                  onChange={(e) => 
                    setLocalPrefs(prev => ({ ...prev, quiet_hours_start: e.target.value }))
                  }
                />
              </div>
              <div>
                <Label htmlFor="quiet_end" className="text-sm">Fim</Label>
                <Input
                  id="quiet_end"
                  type="time"
                  value={localPrefs.quiet_hours_end}
                  onChange={(e) => 
                    setLocalPrefs(prev => ({ ...prev, quiet_hours_end: e.target.value }))
                  }
                />
              </div>
            </div>
          )}
        </div>
      </SettingsGroup>

      <Separator />

      <div className="flex items-center justify-end gap-3">
        <Button variant="outline" onClick={handleReset}>
          <RotateCcw className="w-4 h-4 mr-2" />
          Restaurar
        </Button>
        <Button onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Salvar Configurações
        </Button>
      </div>
    </div>
  )
}

// Configurações de aprovação
function ApprovalSettings() {
  const { preferences, updatePreferences } = useNotifications()
  const [localPrefs, setLocalPrefs] = useState(preferences)

  const handleSave = async () => {
    try {
      await updatePreferences(localPrefs)
      toast.success('Configurações de aprovação salvas!')
    } catch (error) {
      toast.error('Erro ao salvar configurações')
    }
  }

  const approvalTypes = [
    {
      key: 'approval_requests' as const,
      title: 'Novas solicitações de aprovação',
      description: 'Quando uma nova solicitação precisar da sua aprovação',
      icon: Bell,
      color: 'text-blue-600'
    },
    {
      key: 'approval_responses' as const,
      title: 'Respostas de aprovação',
      description: 'Quando suas solicitações forem aprovadas ou rejeitadas',
      icon: CheckCircle2,
      color: 'text-green-600'
    },
    {
      key: 'deadline_alerts' as const,
      title: 'Alertas de prazo',
      description: 'Lembretes quando prazos estiverem próximos do vencimento',
      icon: Clock,
      color: 'text-amber-600'
    },
    {
      key: 'system_alerts' as const,
      title: 'Alertas do sistema',
      description: 'Notificações importantes sobre o funcionamento do sistema',
      icon: AlertTriangle,
      color: 'text-red-600'
    }
  ]

  return (
    <div className="space-y-6">
      <SettingsGroup
        title="Tipos de Notificação"
        description="Escolha quais tipos de notificação de aprovação você deseja receber"
      >
        {approvalTypes.map((type) => {
          const Icon = type.icon
          return (
            <div key={type.key} className="flex items-start gap-3">
              <div className={cn('p-2 rounded-lg bg-gray-50 mt-1', type.color)}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">{type.title}</Label>
                    <p className="text-xs text-gray-500 mt-1">{type.description}</p>
                  </div>
                  <Switch
                    checked={localPrefs[type.key]}
                    onCheckedChange={(checked) =>
                      setLocalPrefs(prev => ({ ...prev, [type.key]: checked }))
                    }
                  />
                </div>
              </div>
            </div>
          )
        })}
      </SettingsGroup>

      <Separator />

      <div className="flex items-center justify-end">
        <Button onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Salvar Configurações
        </Button>
      </div>
    </div>
  )
}

// Configurações de teste
function TestSettings() {
  const { simulateApprovalNotifications } = useApprovalNotifications()

  const testNotifications = [
    {
      title: 'Nova Solicitação de Aprovação',
      description: 'Simula uma nova solicitação que precisa da sua aprovação',
      action: () => simulateApprovalNotifications(),
      icon: Bell,
      color: 'text-blue-600'
    },
    {
      title: 'Solicitação Aprovada',
      description: 'Simula uma confirmação de aprovação',
      action: () => toast.success('✅ Sua solicitação foi aprovada!', {
        description: 'Compra de equipamentos de TI aprovada por João Manager'
      }),
      icon: CheckCircle2,
      color: 'text-green-600'
    },
    {
      title: 'Solicitação Rejeitada',
      description: 'Simula uma rejeição de solicitação',
      action: () => toast.error('❌ Sua solicitação foi rejeitada', {
        description: 'Material de escritório - orçamento excedido'
      }),
      icon: XCircle,
      color: 'text-red-600'
    },
    {
      title: 'Prazo Próximo do Vencimento',
      description: 'Simula alerta de prazo se aproximando',
      action: () => toast.warning('⏰ Prazo vencendo em 1 dia', {
        description: 'Renovação de licenças de software precisa de aprovação'
      }),
      icon: Clock,
      color: 'text-amber-600'
    }
  ]

  return (
    <div className="space-y-6">
      <SettingsGroup
        title="Testar Notificações"
        description="Teste diferentes tipos de notificação para verificar suas configurações"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testNotifications.map((test, index) => {
            const Icon = test.icon
            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={cn('p-2 rounded-lg bg-gray-50', test.color)}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm text-gray-900">
                        {test.title}
                      </h4>
                      <p className="text-xs text-gray-600 mt-1 mb-3">
                        {test.description}
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={test.action}
                        className="w-full"
                      >
                        <TestTube className="w-3 h-3 mr-2" />
                        Testar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </SettingsGroup>

      <SettingsGroup
        title="Informações do Sistema"
        description="Estado atual das notificações"
      >
        <div className="bg-gray-50 p-4 rounded-lg space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Status da Conexão:</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-green-600">Conectado</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Permissão do Navegador:</span>
            <span className="text-gray-900">
              {Notification.permission === 'granted' ? 'Concedida' : 
               Notification.permission === 'denied' ? 'Negada' : 'Pendente'}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Versão da API:</span>
            <span className="text-gray-900">v1.0.0</span>
          </div>
        </div>
      </SettingsGroup>
    </div>
  )
}

// Componente principal
export function NotificationSettings({ className }: NotificationSettingsProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className={cn('gap-2', className)}>
          <Settings className="w-4 h-4" />
          Configurações de Notificação
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Configurações de Notificação
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto">
          <Tabs defaultValue="general" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="general" className="gap-2">
                <Settings className="w-4 h-4" />
                Geral
              </TabsTrigger>
              <TabsTrigger value="approval" className="gap-2">
                <Bell className="w-4 h-4" />
                Aprovações
              </TabsTrigger>
              <TabsTrigger value="test" className="gap-2">
                <TestTube className="w-4 h-4" />
                Testes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-4">
              <GeneralSettings />
            </TabsContent>

            <TabsContent value="approval" className="space-y-4">
              <ApprovalSettings />
            </TabsContent>

            <TabsContent value="test" className="space-y-4">
              <TestSettings />
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default NotificationSettings