/**
 * SolicitationRoutes - Rotas de solicitações de compra
 * Endpoints para CRUD de solicitações, mudanças de status e estatísticas
 */

import { Router } from 'express'
import { SolicitationController } from '../controllers'
import { 
  withAuth, 
  withRole, 
  withOwnership,
  withValidation,
  withBusinessLog,
  ValidationMiddleware,
  CommonSchemas
} from '../middleware'
import { z } from 'zod'

const router = Router()

// Schemas de validação

const ItemSolicitacaoSchema = z.object({
  descricao: z.string().min(5, 'Descrição deve ter ao menos 5 caracteres').max(500),
  quantidade: z.number().positive('Quantidade deve ser positiva'),
  unidade: z.string().min(1).max(20),
  valor_unitario_estimado: z.number().positive('Valor unitário deve ser positivo').optional(),
  especificacoes: z.string().max(1000).optional(),
  marca_sugerida: z.string().max(100).optional(),
  observacoes: z.string().max(500).optional()
})

const CreateSolicitacaoSchema = z.object({
  titulo: z.string().min(5, 'Título deve ter ao menos 5 caracteres').max(200),
  descricao: z.string().min(10, 'Descrição deve ter ao menos 10 caracteres').max(2000),
  justificativa: z.string().min(10, 'Justificativa deve ter ao menos 10 caracteres').max(1000),
  centro_custo_id: z.string().uuid('Centro de custo inválido'),
  prioridade: CommonSchemas.prioridade,
  data_necessidade: z.string().datetime('Data deve estar no formato ISO').optional(),
  itens: z.array(ItemSolicitacaoSchema).min(1, 'Deve haver ao menos um item'),
  valor_total_estimado: z.number().positive('Valor total deve ser positivo').optional(),
  observacoes: z.string().max(1000).optional()
})

const UpdateSolicitacaoSchema = z.object({
  titulo: z.string().min(5).max(200).optional(),
  descricao: z.string().min(10).max(2000).optional(),
  justificativa: z.string().min(10).max(1000).optional(),
  prioridade: CommonSchemas.prioridade.optional(),
  data_necessidade: z.string().datetime().optional(),
  observacoes: z.string().max(1000).optional(),
  itens: z.array(ItemSolicitacaoSchema).optional()
})

const ChangeStatusSchema = z.object({
  status: CommonSchemas.statusSolicitacao,
  observacoes: z.string().max(500).optional(),
  dados_aprovacao: z.object({
    aprovado: z.boolean(),
    motivo_rejeicao: z.string().max(500).optional(),
    condicoes: z.string().max(500).optional()
  }).optional()
})

const SolicitationFiltersSchema = z.object({
  status: CommonSchemas.statusSolicitacao.optional(),
  prioridade: CommonSchemas.prioridade.optional(),
  centro_custo_id: z.string().uuid().optional(),
  solicitante_id: z.string().uuid().optional(),
  data_inicio: z.string().datetime().optional(),
  data_fim: z.string().datetime().optional(),
  valor_min: z.number().positive().optional(),
  valor_max: z.number().positive().optional(),
  search: z.string().max(100).optional()
}).merge(CommonSchemas.pagination)

// Aplicar autenticação em todas as rotas
router.use(withAuth())

// Rotas principais

/**
 * @route   GET /api/v1/solicitations
 * @desc    Listar solicitações com filtros e paginação
 * @access  Private
 * @query   Filtros opcionais de status, prioridade, datas, valores, busca e paginação
 */
router.get('/',
  withValidation({ query: SolicitationFiltersSchema }),
  withBusinessLog('list', 'solicitacao'),
  SolicitationController.list
)

/**
 * @route   GET /api/v1/solicitations/stats
 * @desc    Estatísticas das solicitações
 * @access  Private
 */
router.get('/stats',
  withBusinessLog('stats', 'solicitacao'),
  SolicitationController.getStats
)

/**
 * @route   GET /api/v1/solicitations/:id
 * @desc    Obter solicitação específica
 * @access  Private (ownership validation)
 * @params  id - UUID da solicitação
 */
router.get('/:id',
  withValidation({ params: CommonSchemas.uuidParam }),
  withOwnership('solicitante_id'), // Validar propriedade para solicitantes
  withBusinessLog('view', 'solicitacao'),
  SolicitationController.getById
)

/**
 * @route   POST /api/v1/solicitations
 * @desc    Criar nova solicitação
 * @access  Private (solicitante, comprador, admin)
 * @body    Dados da solicitação com itens
 */
router.post('/',
  withRole('solicitante', 'comprador', 'admin'),
  withValidation({ body: CreateSolicitacaoSchema }),
  withBusinessLog('create', 'solicitacao'),
  SolicitationController.create
)

/**
 * @route   PUT /api/v1/solicitations/:id
 * @desc    Atualizar solicitação
 * @access  Private (ownership validation + role)
 * @params  id - UUID da solicitação
 * @body    Dados para atualização
 */
router.put('/:id',
  withValidation({ 
    params: CommonSchemas.uuidParam,
    body: UpdateSolicitacaoSchema
  }),
  withOwnership('solicitante_id'), // Apenas dono ou admin/comprador podem editar
  withBusinessLog('update', 'solicitacao'),
  SolicitationController.update
)

/**
 * @route   PATCH /api/v1/solicitations/:id/status
 * @desc    Alterar status da solicitação
 * @access  Private (role-based permissions)
 * @params  id - UUID da solicitação
 * @body    { status: string, observacoes?: string, dados_aprovacao?: object }
 */
router.patch('/:id/status',
  withValidation({ 
    params: CommonSchemas.uuidParam,
    body: ChangeStatusSchema
  }),
  withBusinessLog('change_status', 'solicitacao'),
  SolicitationController.changeStatus
)

/**
 * @route   DELETE /api/v1/solicitations/:id
 * @desc    Excluir solicitação (soft delete)
 * @access  Private (ownership validation + editable status)
 * @params  id - UUID da solicitação
 */
router.delete('/:id',
  withValidation({ params: CommonSchemas.uuidParam }),
  withOwnership('solicitante_id'),
  withBusinessLog('delete', 'solicitacao'),
  SolicitationController.delete
)

// Rotas específicas por status (para compradores/aprovadores)

/**
 * @route   GET /api/v1/solicitations/pending/validation
 * @desc    Listar solicitações pendentes de validação
 * @access  Private (comprador, admin)
 */
router.get('/pending/validation',
  withRole('comprador', 'admin'),
  (req, res, next) => {
    req.query.status = 'fila_solicitacao'
    next()
  },
  withValidation({ query: SolicitationFiltersSchema }),
  withBusinessLog('list_pending_validation', 'solicitacao'),
  SolicitationController.list
)

/**
 * @route   GET /api/v1/solicitations/pending/quotation
 * @desc    Listar solicitações pendentes de cotação
 * @access  Private (comprador, admin)
 */
router.get('/pending/quotation',
  withRole('comprador', 'admin'),
  (req, res, next) => {
    req.query.status = 'validacao'
    next()
  },
  withValidation({ query: SolicitationFiltersSchema }),
  withBusinessLog('list_pending_quotation', 'solicitacao'),
  SolicitationController.list
)

/**
 * @route   GET /api/v1/solicitations/approved
 * @desc    Listar solicitações aprovadas
 * @access  Private (comprador, admin)
 */
router.get('/approved',
  withRole('comprador', 'admin'),
  (req, res, next) => {
    req.query.status = 'pedido_aprovado'
    next()
  },
  withValidation({ query: SolicitationFiltersSchema }),
  withBusinessLog('list_approved', 'solicitacao'),
  SolicitationController.list
)

/**
 * @route   GET /api/v1/solicitations/my
 * @desc    Listar apenas solicitações do usuário logado
 * @access  Private
 */
router.get('/my',
  (req, res, next) => {
    // Forçar filtro pelo ID do usuário logado
    req.query.solicitante_id = req.user?.id
    next()
  },
  withValidation({ query: SolicitationFiltersSchema }),
  withBusinessLog('list_my', 'solicitacao'),
  SolicitationController.list
)

// Rotas de ações em lote (para admins)

/**
 * @route   PATCH /api/v1/solicitations/bulk/status
 * @desc    Alterar status de múltiplas solicitações
 * @access  Private (admin only)
 * @body    { solicitation_ids: string[], status: string, observacoes?: string }
 */
router.patch('/bulk/status',
  withRole('admin'),
  withValidation({ 
    body: z.object({
      solicitation_ids: z.array(z.string().uuid()).min(1, 'Deve haver ao menos uma solicitação'),
      status: CommonSchemas.statusSolicitacao,
      observacoes: z.string().max(500).optional()
    })
  }),
  withBusinessLog('bulk_status_change', 'solicitacao'),
  async (req, res, next) => {
    try {
      const { solicitation_ids, status, observacoes } = req.body
      const results = []

      // Processar cada solicitação individualmente
      for (const id of solicitation_ids) {
        try {
          req.params.id = id
          req.body = { status, observacoes }
          
          // Reutilizar lógica do controller individual
          await SolicitationController.changeStatus(req, res, (error) => {
            if (error) throw error
          })
          
          results.push({ id, success: true })
        } catch (error) {
          results.push({ id, success: false, error: error.message })
        }
      }

      res.json({
        success: true,
        message: 'Operação em lote executada',
        data: { results }
      })
    } catch (error) {
      next(error)
    }
  }
)

// Middleware de tratamento de erros específico para solicitações
router.use((error: any, req: any, res: any, next: any) => {
  // Log específico para erros de solicitação
  console.error(`[SolicitationRoutes] Erro em ${req.method} ${req.path}:`, {
    error: error.message,
    userId: req.user?.id,
    solicitationId: req.params.id
  })
  
  // Passar para o middleware de erro global
  next(error)
})

export default router