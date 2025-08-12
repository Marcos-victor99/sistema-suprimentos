/**
 * Modal para aprovação/rejeição de solicitações
 */

import React, { useState, useMemo } from 'react'
import { cn } from '@/shared/lib/utils'
import { StatusBadge, PriorityBadge } from '@/shared/components/business/StatusBadge'
import { WorkflowTimeline } from '@/shared/components/business/WorkflowTimeline'
import { MetricCard } from '@/shared/components/business/MetricCard'
import { Button } from '@/shared/components/atoms/Button'
import { Input } from '@/shared/components/atoms/Input'
import { Textarea } from '@/shared/components/atoms/Textarea'
import { Badge } from '@/shared/components/atoms/Badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/shared/components/atoms/Card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/atoms/Tabs'
import { Label } from '@/shared/components/atoms/Label'
import { Separator } from '@/shared/components/atoms/Separator'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/shared/components/atoms/Dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/atoms/Select'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/shared/components/atoms/AlertDialog'
import { 
  CheckCircle2, 
  XCircle, 
  MessageSquare, 
  Users, 
  DollarSign,
  Calendar,
  FileText,
  Download,
  Eye,
  Clock,
  AlertTriangle,
  ArrowRight,
  Send,
  UserPlus,
  History,
  Paperclip
} from 'lucide-react'
import { useApprovalDetails, useApprovalAction } from '../hooks/useApprovalQueue'
import type { ItemAprovacao, AcaoAprovacao } from '../types'

interface ApprovalModalProps {
  isOpen: boolean
  onClose: () => void
  solicitationId: string
  onActionComplete?: (action: AcaoAprovacao, itemId: string) => void
}

interface ApprovalFormProps {
  action: AcaoAprovacao
  onSubmit: (data: ApprovalFormData) => Promise<void>
  onCancel: () => void
  isLoading?: boolean
  aprovadores?: Array<{ id: string; nome: string }>
}

interface ApprovalFormData {
  acao: AcaoAprovacao
  comentario: string
  delegado_para?: string
  prazo_resposta?: string
  notificar_solicitante?: boolean
}

interface SolicitationDetailsProps {
  item: ItemAprovacao
}

interface ApprovalHistoryProps {
  historico: any[]
  loading?: boolean
}

interface AttachmentsListProps {
  anexos: any[]
  onDownload: (anexoId: string) => void
  onView: (anexoId: string) => void
}

// Detalhes da solicitação
function SolicitationDetails({ item }: SolicitationDetailsProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          title="Valor Total"
          value={item.valor_total}
          format="currency"
          size="sm"
          variant="compact"
          icon={DollarSign}
        />
        <MetricCard
          title="Tempo Pendente"
          value={item.dias_pendente}
          format="days"
          size="sm"
          variant="compact"
          icon={Clock}
          iconColor={item.dias_pendente > 15 ? 'text-red-600' : item.dias_pendente > 7 ? 'text-amber-600' : 'text-blue-600'}
        />
        <MetricCard
          title="Itens"
          value={item.itens?.length || 0}
          size="sm"
          variant="compact"
          icon={FileText}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400" />
            <span className="font-medium">Solicitante:</span>
            <span>{item.solicitante_nome}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="font-medium">Data Criação:</span>
            <span>{new Date(item.data_criacao).toLocaleDateString('pt-BR')}</span>
          </div>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-gray-400" />
            <span className="font-medium">Centro de Custo:</span>
            <span>{item.centro_custo_nome}</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="font-medium">Status:</span>
            <StatusBadge status={item.status} size="sm" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">Prioridade:</span>
            <PriorityBadge priority={item.prioridade} size="sm" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">ID Solicitação:</span>
            <Badge variant="outline" className="font-mono text-xs">
              {item.numero_solicitacao}
            </Badge>
          </div>
        </div>
      </div>

      {item.descricao && (
        <div>
          <h4 className="font-medium text-gray-900 mb-2">Descrição</h4>
          <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-700">
            {item.descricao}
          </div>
        </div>
      )}

      {item.justificativa && (
        <div>
          <h4 className="font-medium text-gray-900 mb-2">Justificativa</h4>
          <div className="bg-blue-50 p-3 rounded-lg text-sm text-gray-700">
            {item.justificativa}
          </div>
        </div>
      )}
    </div>
  )
}

// Lista de anexos
function AttachmentsList({ anexos, onDownload, onView }: AttachmentsListProps) {
  if (!anexos?.length) {
    return (
      <div className="text-center py-6 text-gray-500">
        <Paperclip className="w-6 h-6 mx-auto mb-2" />
        <p>Nenhum anexo encontrado</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {anexos.map((anexo) => (
        <div
          key={anexo.id}
          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-gray-400" />
            <div>
              <p className="font-medium text-sm text-gray-900">{anexo.nome}</p>
              <p className="text-xs text-gray-500">
                {anexo.tamanho} • {anexo.tipo} • {new Date(anexo.data_upload).toLocaleDateString('pt-BR')}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onView(anexo.id)}
            >
              <Eye className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDownload(anexo.id)}
            >
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}

// Histórico de aprovações
function ApprovalHistory({ historico, loading }: ApprovalHistoryProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="h-16 bg-gray-200 rounded-lg"></div>
          </div>
        ))}
      </div>
    )
  }

  if (!historico?.length) {
    return (
      <div className="text-center py-6 text-gray-500">
        <History className="w-6 h-6 mx-auto mb-2" />
        <p>Nenhum histórico de aprovação</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {historico.map((item) => (
        <div key={item.id} className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-medium text-gray-900">{item.aprovador_nome}</span>
                <StatusBadge status={item.acao} size="sm" />
                <span className="text-xs text-gray-500">
                  {new Date(item.data_acao).toLocaleDateString('pt-BR')} às{' '}
                  {new Date(item.data_acao).toLocaleTimeString('pt-BR', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              
              {item.comentario && (
                <div className="bg-gray-50 p-2 rounded text-sm text-gray-700">
                  {item.comentario}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

// Formulário de aprovação
function ApprovalForm({ action, onSubmit, onCancel, isLoading, aprovadores }: ApprovalFormProps) {
  const [formData, setFormData] = useState<ApprovalFormData>({
    acao: action,
    comentario: '',
    delegado_para: '',
    prazo_resposta: '',
    notificar_solicitante: true
  })

  const [showConfirmation, setShowConfirmation] = useState(false)

  const actionConfig = {
    aprovar: {
      title: 'Aprovar Solicitação',
      description: 'Ao aprovar, esta solicitação seguirá para a próxima etapa do workflow.',
      buttonText: 'Confirmar Aprovação',
      buttonClass: 'bg-green-600 hover:bg-green-700',
      icon: CheckCircle2,
      commentRequired: false
    },
    rejeitar: {
      title: 'Rejeitar Solicitação',
      description: 'Ao rejeitar, esta solicitação será cancelada e o solicitante será notificado.',
      buttonText: 'Confirmar Rejeição',
      buttonClass: 'bg-red-600 hover:bg-red-700',
      icon: XCircle,
      commentRequired: true
    },
    mais_informacoes: {
      title: 'Solicitar Mais Informações',
      description: 'A solicitação retornará ao solicitante para complementar informações.',
      buttonText: 'Solicitar Informações',
      buttonClass: 'bg-amber-600 hover:bg-amber-700',
      icon: MessageSquare,
      commentRequired: true
    },
    delegar: {
      title: 'Delegar Aprovação',
      description: 'Esta solicitação será redirecionada para outro aprovador.',
      buttonText: 'Confirmar Delegação',
      buttonClass: 'bg-blue-600 hover:bg-blue-700',
      icon: UserPlus,
      commentRequired: false
    }
  }

  const config = actionConfig[action]
  const Icon = config.icon

  const handleSubmit = () => {
    if (config.commentRequired && !formData.comentario.trim()) {
      return
    }

    if (action === 'delegar' && !formData.delegado_para) {
      return
    }

    setShowConfirmation(true)
  }

  const handleConfirm = async () => {
    try {
      await onSubmit(formData)
      setShowConfirmation(false)
    } catch (error) {
      setShowConfirmation(false)
    }
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          <div className={cn(
            'p-2 rounded-full',
            action === 'aprovar' && 'bg-green-100 text-green-600',
            action === 'rejeitar' && 'bg-red-100 text-red-600',
            action === 'mais_informacoes' && 'bg-amber-100 text-amber-600',
            action === 'delegar' && 'bg-blue-100 text-blue-600'
          )}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{config.title}</h3>
            <p className="text-sm text-gray-600">{config.description}</p>
          </div>
        </div>

        <div className="space-y-4">
          {action === 'delegar' && (
            <div>
              <Label htmlFor="delegado_para">Delegar para *</Label>
              <Select
                value={formData.delegado_para}
                onValueChange={(value) => setFormData(prev => ({ ...prev, delegado_para: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um aprovador" />
                </SelectTrigger>
                <SelectContent>
                  {aprovadores?.map((aprovador) => (
                    <SelectItem key={aprovador.id} value={aprovador.id}>
                      {aprovador.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {action === 'mais_informacoes' && (
            <div>
              <Label htmlFor="prazo_resposta">Prazo para Resposta</Label>
              <Input
                id="prazo_resposta"
                type="date"
                value={formData.prazo_resposta}
                onChange={(e) => setFormData(prev => ({ ...prev, prazo_resposta: e.target.value }))}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          )}

          <div>
            <Label htmlFor="comentario">
              Comentário {config.commentRequired && <span className="text-red-500">*</span>}
            </Label>
            <Textarea
              id="comentario"
              placeholder={
                action === 'aprovar' 
                  ? 'Comentário adicional (opcional)...'
                  : action === 'rejeitar'
                  ? 'Explique o motivo da rejeição...'
                  : action === 'mais_informacoes'
                  ? 'Especifique quais informações são necessárias...'
                  : 'Comentário sobre a delegação...'
              }
              value={formData.comentario}
              onChange={(e) => setFormData(prev => ({ ...prev, comentario: e.target.value }))}
              rows={4}
              className={cn(
                config.commentRequired && !formData.comentario.trim() && 'border-red-300 focus:border-red-500'
              )}
            />
            {config.commentRequired && !formData.comentario.trim() && (
              <p className="text-sm text-red-600 mt-1">
                Comentário é obrigatório para esta ação
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="notificar_solicitante"
              checked={formData.notificar_solicitante}
              onChange={(e) => setFormData(prev => ({ ...prev, notificar_solicitante: e.target.checked }))}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <Label htmlFor="notificar_solicitante" className="text-sm">
              Notificar solicitante por email
            </Label>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={
                isLoading ||
                (config.commentRequired && !formData.comentario.trim()) ||
                (action === 'delegar' && !formData.delegado_para)
              }
              className={config.buttonClass}
            >
              <Icon className="w-4 h-4 mr-2" />
              {isLoading ? 'Processando...' : config.buttonText}
            </Button>
          </div>
        </div>
      </div>

      <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Icon className="w-5 h-5" />
              Confirmar {config.title}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {config.description}
              {formData.comentario && (
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <strong>Comentário:</strong> {formData.comentario}
                </div>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirm}
              className={config.buttonClass}
              disabled={isLoading}
            >
              {isLoading ? 'Processando...' : config.buttonText}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}

// Component principal
export function ApprovalModal({ 
  isOpen, 
  onClose, 
  solicitationId, 
  onActionComplete 
}: ApprovalModalProps) {
  const [activeAction, setActiveAction] = useState<AcaoAprovacao | null>(null)

  // Hooks para dados
  const { 
    data: itemDetails, 
    isLoading: detailsLoading 
  } = useApprovalDetails(solicitationId, { enabled: isOpen })

  const approvalAction = useApprovalAction()

  // Handlers
  const handleActionClick = (action: AcaoAprovacao) => {
    setActiveAction(action)
  }

  const handleActionSubmit = async (formData: ApprovalFormData) => {
    try {
      await approvalAction.mutateAsync({
        id: solicitationId,
        ...formData
      })

      onActionComplete?.(formData.acao, solicitationId)
      onClose()
    } catch (error) {
      // Error is handled by the hook
    }
  }

  const handleActionCancel = () => {
    setActiveAction(null)
  }

  if (!isOpen) return null

  if (detailsLoading) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            </div>
          </DialogHeader>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  if (!itemDetails) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Erro ao Carregar
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p>Não foi possível carregar os detalhes da solicitação.</p>
          </div>
          <DialogFooter>
            <Button onClick={onClose}>Fechar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>{itemDetails.titulo}</span>
            <div className="flex items-center gap-2">
              <StatusBadge status={itemDetails.status} />
              <PriorityBadge priority={itemDetails.prioridade} />
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto">
          {activeAction ? (
            <ApprovalForm
              action={activeAction}
              onSubmit={handleActionSubmit}
              onCancel={handleActionCancel}
              isLoading={approvalAction.isPending}
              aprovadores={itemDetails.aprovadores_disponiveis}
            />
          ) : (
            <Tabs defaultValue="details" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="details">Detalhes</TabsTrigger>
                <TabsTrigger value="workflow">Workflow</TabsTrigger>
                <TabsTrigger value="history">Histórico</TabsTrigger>
                <TabsTrigger value="attachments">Anexos</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4">
                <SolicitationDetails item={itemDetails} />
              </TabsContent>

              <TabsContent value="workflow" className="space-y-4">
                <WorkflowTimeline
                  etapas={itemDetails.workflow_etapas || []}
                  showDetails={true}
                  showComments={true}
                />
              </TabsContent>

              <TabsContent value="history" className="space-y-4">
                <ApprovalHistory
                  historico={itemDetails.historico_aprovacoes}
                  loading={false}
                />
              </TabsContent>

              <TabsContent value="attachments" className="space-y-4">
                <AttachmentsList
                  anexos={itemDetails.anexos || []}
                  onDownload={(id) => console.log('Download:', id)}
                  onView={(id) => console.log('View:', id)}
                />
              </TabsContent>
            </Tabs>
          )}
        </div>

        {!activeAction && itemDetails.pode_aprovar && (
          <DialogFooter className="border-t pt-4">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => handleActionClick('delegar')}
                className="gap-2"
              >
                <UserPlus className="w-4 h-4" />
                Delegar
              </Button>
              <Button
                variant="outline"
                onClick={() => handleActionClick('mais_informacoes')}
                className="gap-2 text-amber-600 hover:text-amber-700"
              >
                <MessageSquare className="w-4 h-4" />
                Mais Informações
              </Button>
              <Button
                variant="outline"
                onClick={() => handleActionClick('rejeitar')}
                className="gap-2 text-red-600 hover:text-red-700"
              >
                <XCircle className="w-4 h-4" />
                Rejeitar
              </Button>
              <Button
                onClick={() => handleActionClick('aprovar')}
                className="gap-2 bg-green-600 hover:bg-green-700"
              >
                <CheckCircle2 className="w-4 h-4" />
                Aprovar
              </Button>
            </div>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default ApprovalModal