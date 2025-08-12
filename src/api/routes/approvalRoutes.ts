/**
 * ApprovalRoutes - Rotas do fluxo de aprovações
 * Endpoints para aprovar/rejeitar solicitações e gerenciar fluxo de aprovação
 */

import { Router } from 'express'
import { ApprovalController } from '../controllers'
import { 
  withAuth, 
  withRole, 
  withValidation,
  withBusinessLog,
  ValidationMiddleware,
  CommonSchemas
} from '../middleware'
import { z } from 'zod'

const router = Router()

// Schemas de validação

const ApprovalDecisionSchema = z.object({
  aprovado: z.boolean(),
  motivo_rejeicao: z.string().max(500).optional(),
  condicoes: z.string().max(500).optional(),
  observacoes: z.string().max(500).optional()
})

const ApprovalFiltersSchema = z.object({
  status: z.enum(['pendente', 'aprovado', 'rejeitado']).optional(),
  tipo_aprovacao: z.enum(['solicitante', 'diretoria', 'segunda_aprovacao']).optional(),
  prioridade: CommonSchemas.prioridade.optional(),
  valor_min: z.number().positive().optional(),
  valor_max: z.number().positive().optional(),
  data_inicio: z.string().datetime().optional(),
  data_fim: z.string().datetime().optional(),
  search: z.string().max(100).optional()
}).merge(CommonSchemas.pagination)

const SetApproversSchema = z.object({
  aprovadores: z.array(z.string().uuid()).min(1, 'Deve haver ao menos um aprovador'),
  tipo_aprovacao: z.enum(['solicitante', 'diretoria', 'segunda_aprovacao']),
  observacoes: z.string().max(500).optional()
})

const BulkApprovalSchema = z.object({
  solicitation_ids: z.array(z.string().uuid()).min(1, 'Deve haver ao menos uma solicitação'),
  aprovado: z.boolean(),
  motivo_rejeicao: z.string().max(500).optional(),
  observacoes: z.string().max(500).optional()
})

// Aplicar autenticação e verificação de papel em todas as rotas
router.use(withAuth())
router.use(withRole('admin', 'aprovador', 'comprador', 'solicitante'))

// Rotas principais de aprovação

/**
 * @route   GET /api/v1/approvals/pending
 * @desc    Listar aprovações pendentes para o usuário logado
 * @access  Private (aprovador, comprador, admin)
 * @query   Filtros opcionais de status, tipo, prioridade, valores e paginação
 */
router.get('/pending',
  withRole('admin', 'aprovador', 'comprador'),
  withValidation({ query: ApprovalFiltersSchema }),
  withBusinessLog('list_pending', 'approval'),
  ApprovalController.listPending
)

/**
 * @route   GET /api/v1/approvals/history
 * @desc    Histórico de aprovações do usuário
 * @access  Private (aprovador, comprador, admin)
 * @query   Filtros opcionais e paginação
 */
router.get('/history',
  withRole('admin', 'aprovador', 'comprador'),
  withValidation({ query: ApprovalFiltersSchema }),
  withBusinessLog('list_history', 'approval'),
  ApprovalController.getHistory
)

/**
 * @route   GET /api/v1/approvals/stats
 * @desc    Estatísticas de aprovações do usuário
 * @access  Private (aprovador, comprador, admin)
 */
router.get('/stats',
  withRole('admin', 'aprovador', 'comprador'),
  withBusinessLog('stats', 'approval'),
  ApprovalController.getStats
)

/**
 * @route   GET /api/v1/approvals/:solicitationId/details
 * @desc    Detalhes da aprovação de uma solicitação específica
 * @access  Private
 * @params  solicitationId - UUID da solicitação
 */
router.get('/:solicitationId/details',
  withValidation({ 
    params: z.object({ 
      solicitationId: z.string().uuid('ID da solicitação deve ser um UUID válido') 
    })
  }),
  withBusinessLog('view_details', 'approval'),
  ApprovalController.getApprovalDetails
)

// Rotas de ação (aprovar/rejeitar)

/**
 * @route   POST /api/v1/approvals/:solicitationId/approve
 * @desc    Aprovar solicitação
 * @access  Private (aprovador, comprador, admin, solicitante própria)
 * @params  solicitationId - UUID da solicitação
 * @body    { motivo_rejeicao?: string, condicoes?: string, observacoes?: string }
 */
router.post('/:solicitationId/approve',
  withValidation({ 
    params: z.object({ 
      solicitationId: z.string().uuid('ID da solicitação deve ser um UUID válido') 
    }),
    body: ApprovalDecisionSchema.merge(z.object({ aprovado: z.literal(true) }))
  }),
  withBusinessLog('approve', 'approval'),
  ApprovalController.approve
)

/**
 * @route   POST /api/v1/approvals/:solicitationId/reject
 * @desc    Rejeitar solicitação
 * @access  Private (aprovador, comprador, admin)
 * @params  solicitationId - UUID da solicitação
 * @body    { motivo_rejeicao: string, observacoes?: string }
 */
router.post('/:solicitationId/reject',
  withRole('admin', 'aprovador', 'comprador'), // Solicitante não pode rejeitar
  withValidation({ 
    params: z.object({ 
      solicitationId: z.string().uuid('ID da solicitação deve ser um UUID válido') 
    }),
    body: ApprovalDecisionSchema.merge(z.object({ 
      aprovado: z.literal(false),
      motivo_rejeicao: z.string().min(5, 'Motivo da rejeição é obrigatório e deve ter ao menos 5 caracteres')
    }))
  }),
  withBusinessLog('reject', 'approval'),
  ApprovalController.reject
)

// Rotas avançadas de aprovação

/**
 * @route   GET /api/v1/approvals/pending/urgent
 * @desc    Listar aprovações urgentes (alta prioridade + próximo do prazo)
 * @access  Private (aprovador, comprador, admin)
 */
router.get('/pending/urgent',
  withRole('admin', 'aprovador', 'comprador'),
  (req, res, next) => {
    // Adicionar filtros para urgência
    req.query.prioridade = 'alta'
    // TODO: Adicionar filtro de data próxima ao prazo
    next()
  },
  withValidation({ query: ApprovalFiltersSchema }),
  withBusinessLog('list_urgent', 'approval'),
  ApprovalController.listPending
)

/**
 * @route   GET /api/v1/approvals/pending/high-value
 * @desc    Listar aprovações de alto valor (> R$ 50.000)
 * @access  Private (admin, aprovador)
 */
router.get('/pending/high-value',
  withRole('admin', 'aprovador'),
  (req, res, next) => {
    req.query.valor_min = '50000'
    next()
  },
  withValidation({ query: ApprovalFiltersSchema }),
  withBusinessLog('list_high_value', 'approval'),
  ApprovalController.listPending
)

/**
 * @route   GET /api/v1/approvals/pending/by-type/:type
 * @desc    Listar aprovações por tipo específico
 * @access  Private (aprovador, comprador, admin)
 * @params  type - Tipo de aprovação (solicitante, diretoria, segunda_aprovacao)
 */
router.get('/pending/by-type/:type',
  withRole('admin', 'aprovador', 'comprador'),
  withValidation({ 
    params: z.object({
      type: z.enum(['solicitante', 'diretoria', 'segunda_aprovacao'])
    }),
    query: ApprovalFiltersSchema
  }),
  (req, res, next) => {
    req.query.tipo_aprovacao = req.params.type
    next()
  },
  withBusinessLog('list_by_type', 'approval'),
  ApprovalController.listPending
)

// Rotas de gestão de aprovadores (admin only)

/**
 * @route   POST /api/v1/approvals/:solicitationId/set-approvers
 * @desc    Definir aprovadores específicos para uma solicitação
 * @access  Private (admin only)
 * @params  solicitationId - UUID da solicitação
 * @body    { aprovadores: string[], tipo_aprovacao: string, observacoes?: string }
 */
router.post('/:solicitationId/set-approvers',
  withRole('admin'),
  withValidation({ 
    params: z.object({ 
      solicitationId: z.string().uuid('ID da solicitação deve ser um UUID válido') 
    }),
    body: SetApproversSchema
  }),
  withBusinessLog('set_approvers', 'approval'),
  async (req, res, next) => {
    try {
      // TODO: Implementar lógica para definir aprovadores específicos
      // Por enquanto, retornar not implemented
      res.status(501).json({
        success: false,
        error: 'Funcionalidade ainda não implementada',
        code: 'NOT_IMPLEMENTED'
      })
    } catch (error) {
      next(error)
    }
  }
)

/**
 * @route   GET /api/v1/approvals/workflow-rules
 * @desc    Obter regras de fluxo de aprovação configuradas
 * @access  Private (admin, aprovador)
 */
router.get('/workflow-rules',
  withRole('admin', 'aprovador'),
  withBusinessLog('list_workflow_rules', 'approval'),
  async (req, res, next) => {
    try {
      // TODO: Implementar busca de regras de workflow
      // Por enquanto, retornar regras padrão
      const rules = [
        {
          valor_minimo: 0,
          valor_maximo: 10000,
          approval_levels: [
            { level: 1, required_role: ['solicitante'], min_approvers: 1 },
            { level: 2, required_role: ['comprador'], min_approvers: 1 }
          ]
        },
        {
          valor_minimo: 10001,
          valor_maximo: 50000,
          approval_levels: [
            { level: 1, required_role: ['solicitante'], min_approvers: 1 },
            { level: 2, required_role: ['aprovador'], min_approvers: 1 }
          ]
        },
        {
          valor_minimo: 50001,
          valor_maximo: Number.MAX_SAFE_INTEGER,
          approval_levels: [
            { level: 1, required_role: ['solicitante'], min_approvers: 1 },
            { level: 2, required_role: ['aprovador'], min_approvers: 1 },
            { level: 3, required_role: ['admin'], min_approvers: 1 }
          ]
        }
      ]

      res.json({
        success: true,
        data: { rules }
      })
    } catch (error) {
      next(error)
    }
  }
)

// Rotas de aprovação em lote (admin only)

/**
 * @route   POST /api/v1/approvals/bulk/approve
 * @desc    Aprovar múltiplas solicitações
 * @access  Private (admin only)
 * @body    { solicitation_ids: string[], observacoes?: string }
 */
router.post('/bulk/approve',
  withRole('admin'),
  withValidation({ 
    body: BulkApprovalSchema.merge(z.object({ aprovado: z.literal(true) }))
  }),
  withBusinessLog('bulk_approve', 'approval'),
  async (req, res, next) => {
    try {
      const { solicitation_ids, observacoes } = req.body
      const results = []

      // Processar cada aprovação individualmente
      for (const solicitationId of solicitation_ids) {
        try {
          req.params.solicitationId = solicitationId
          req.body = { aprovado: true, observacoes }
          
          // Reutilizar lógica do controller individual
          await ApprovalController.approve(req, res, (error) => {
            if (error) throw error
          })
          
          results.push({ solicitationId, success: true })
        } catch (error) {
          results.push({ solicitationId, success: false, error: error.message })
        }
      }

      res.json({
        success: true,
        message: 'Aprovação em lote executada',
        data: { results }
      })
    } catch (error) {
      next(error)
    }
  }
)

/**
 * @route   POST /api/v1/approvals/bulk/reject
 * @desc    Rejeitar múltiplas solicitações
 * @access  Private (admin only)
 * @body    { solicitation_ids: string[], motivo_rejeicao: string, observacoes?: string }
 */
router.post('/bulk/reject',
  withRole('admin'),
  withValidation({ 
    body: BulkApprovalSchema.merge(z.object({ 
      aprovado: z.literal(false),
      motivo_rejeicao: z.string().min(5, 'Motivo da rejeição é obrigatório')
    }))
  }),
  withBusinessLog('bulk_reject', 'approval'),
  async (req, res, next) => {
    try {
      const { solicitation_ids, motivo_rejeicao, observacoes } = req.body
      const results = []

      // Processar cada rejeição individualmente
      for (const solicitationId of solicitation_ids) {
        try {
          req.params.solicitationId = solicitationId
          req.body = { aprovado: false, motivo_rejeicao, observacoes }
          
          // Reutilizar lógica do controller individual
          await ApprovalController.reject(req, res, (error) => {
            if (error) throw error
          })
          
          results.push({ solicitationId, success: true })
        } catch (error) {
          results.push({ solicitationId, success: false, error: error.message })
        }
      }

      res.json({
        success: true,
        message: 'Rejeição em lote executada',
        data: { results }
      })
    } catch (error) {
      next(error)
    }
  }
)

// Rotas de métricas e analytics

/**
 * @route   GET /api/v1/approvals/metrics/performance
 * @desc    Métricas de performance de aprovação
 * @access  Private (admin, aprovador)
 */
router.get('/metrics/performance',
  withRole('admin', 'aprovador'),
  withBusinessLog('metrics_performance', 'approval'),
  async (req, res, next) => {
    try {
      // TODO: Implementar métricas de performance
      // Tempo médio de aprovação, taxa de aprovação/rejeição, etc.
      res.json({
        success: true,
        data: {
          average_approval_time: '2.5 hours',
          approval_rate: '85%',
          rejection_rate: '15%',
          pending_count: 12,
          overdue_count: 3
        }
      })
    } catch (error) {
      next(error)
    }
  }
)

/**
 * @route   GET /api/v1/approvals/metrics/bottlenecks
 * @desc    Identificar gargalos no fluxo de aprovação
 * @access  Private (admin only)
 */
router.get('/metrics/bottlenecks',
  withRole('admin'),
  withBusinessLog('metrics_bottlenecks', 'approval'),
  async (req, res, next) => {
    try {
      // TODO: Implementar análise de gargalos
      res.json({
        success: true,
        data: {
          bottlenecks: [
            {
              stage: 'aprovacao_diretoria',
              average_time: '5.2 days',
              pending_count: 8,
              risk_level: 'high'
            },
            {
              stage: 'segunda_aprovacao',
              average_time: '3.1 days',
              pending_count: 2,
              risk_level: 'medium'
            }
          ]
        }
      })
    } catch (error) {
      next(error)
    }
  }
)

// Middleware de tratamento de erros específico para aprovações
router.use((error: any, req: any, res: any, next: any) => {
  // Log específico para erros de aprovação
  console.error(`[ApprovalRoutes] Erro em ${req.method} ${req.path}:`, {
    error: error.message,
    userId: req.user?.id,
    solicitationId: req.params.solicitationId
  })
  
  // Passar para o middleware de erro global
  next(error)
})

export default router