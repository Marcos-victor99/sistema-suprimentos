// Tipos gerados do Supabase para máxima type safety
// Este arquivo deve ser atualizado sempre que o schema do banco mudar

import type {
  Usuario,
  CentroCusto,
  Fornecedor,
  Solicitacao,
  ItemSolicitacao,
  Anexo,
  Aprovacao,
  StatusSolicitacao,
  PrioridadeSolicitacao,
  TipoCompra,
  Role
} from '@/shared/types'

export interface Database {
  public: {
    Tables: {
      usuarios: {
        Row: Usuario
        Insert: Omit<Usuario, 'id' | 'data_criacao' | 'data_atualizacao'>
        Update: Partial<Omit<Usuario, 'id' | 'data_criacao'>>
        Relationships: [
          {
            foreignKeyName: 'fk_usuarios_centro_custo'
            columns: ['centro_custo_id']
            isOneToOne: false
            referencedRelation: 'centros_custo'
            referencedColumns: ['id']
          }
        ]
      }
      centros_custo: {
        Row: CentroCusto
        Insert: Omit<CentroCusto, 'id' | 'data_criacao' | 'data_atualizacao'>
        Update: Partial<Omit<CentroCusto, 'id' | 'data_criacao'>>
        Relationships: [
          {
            foreignKeyName: 'fk_centros_custo_responsavel'
            columns: ['responsavel_id']
            isOneToOne: false
            referencedRelation: 'usuarios'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'fk_centros_custo_pai'
            columns: ['centro_pai_id']
            isOneToOne: false
            referencedRelation: 'centros_custo'
            referencedColumns: ['id']
          }
        ]
      }
      fornecedores: {
        Row: Fornecedor
        Insert: Omit<Fornecedor, 'id' | 'data_criacao' | 'data_atualizacao'>
        Update: Partial<Omit<Fornecedor, 'id' | 'data_criacao'>>
        Relationships: []
      }
      solicitacoes: {
        Row: Solicitacao
        Insert: Omit<Solicitacao, 'id' | 'numero_solicitacao' | 'data_criacao' | 'data_atualizacao'>
        Update: Partial<Omit<Solicitacao, 'id' | 'numero_solicitacao' | 'data_criacao'>>
        Relationships: [
          {
            foreignKeyName: 'fk_solicitacoes_solicitante'
            columns: ['solicitante_id']
            isOneToOne: false
            referencedRelation: 'usuarios'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'fk_solicitacoes_centro_custo'
            columns: ['centro_custo_id']
            isOneToOne: false
            referencedRelation: 'centros_custo'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'fk_solicitacoes_aprovador'
            columns: ['aprovador_atual_id']
            isOneToOne: false
            referencedRelation: 'usuarios'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'fk_solicitacoes_fornecedor'
            columns: ['fornecedor_selecionado_id']
            isOneToOne: false
            referencedRelation: 'fornecedores'
            referencedColumns: ['id']
          }
        ]
      }
      itens_solicitacao: {
        Row: ItemSolicitacao
        Insert: Omit<ItemSolicitacao, 'id' | 'sequencial' | 'data_criacao' | 'data_atualizacao'>
        Update: Partial<Omit<ItemSolicitacao, 'id' | 'sequencial' | 'data_criacao'>>
        Relationships: [
          {
            foreignKeyName: 'fk_itens_solicitacao'
            columns: ['solicitacao_id']
            isOneToOne: false
            referencedRelation: 'solicitacoes'
            referencedColumns: ['id']
          }
        ]
      }
      anexos: {
        Row: Anexo
        Insert: Omit<Anexo, 'id' | 'data_criacao' | 'data_atualizacao'>
        Update: Partial<Omit<Anexo, 'id' | 'data_criacao'>>
        Relationships: []
      }
      aprovacoes: {
        Row: Aprovacao
        Insert: Omit<Aprovacao, 'id' | 'data_criacao' | 'data_atualizacao'>
        Update: Partial<Omit<Aprovacao, 'id' | 'data_criacao'>>
        Relationships: [
          {
            foreignKeyName: 'fk_aprovacoes_solicitacao'
            columns: ['solicitacao_id']
            isOneToOne: false
            referencedRelation: 'solicitacoes'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'fk_aprovacoes_aprovador'
            columns: ['aprovador_id']
            isOneToOne: false
            referencedRelation: 'usuarios'
            referencedColumns: ['id']
          }
        ]
      }
      cotacoes: {
        Row: {
          id: string
          numero_cotacao: string
          solicitacao_id: string
          fornecedor_id: string
          data_solicitacao: string
          data_limite_resposta: string
          data_resposta?: string
          valor_total?: number
          valor_frete?: number
          valor_impostos?: number
          valor_desconto?: number
          valor_final?: number
          status_cotacao: 'enviada' | 'respondida' | 'selecionada' | 'rejeitada' | 'cancelada'
          prazo_entrega_dias?: number
          forma_pagamento?: string
          validade_dias: number
          observacoes_fornecedor?: string
          observacoes_internas?: string
          pontuacao_preco?: number
          pontuacao_prazo?: number
          pontuacao_qualidade?: number
          pontuacao_total?: number
          respondida_por?: string
          email_contato?: string
          telefone_contato?: string
          data_criacao: string
          data_atualizacao: string
          criado_por?: string
          atualizado_por?: string
        }
        Insert: {
          solicitacao_id: string
          fornecedor_id: string
          data_limite_resposta: string
          // ... outros campos opcionais
        }
        Update: {
          // ... campos que podem ser atualizados
        }
        Relationships: [
          {
            foreignKeyName: 'fk_cotacoes_solicitacao'
            columns: ['solicitacao_id']
            isOneToOne: false
            referencedRelation: 'solicitacoes'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'fk_cotacoes_fornecedor'
            columns: ['fornecedor_id']
            isOneToOne: false
            referencedRelation: 'fornecedores'
            referencedColumns: ['id']
          }
        ]
      }
      pedidos_compra: {
        Row: {
          id: string
          numero_pedido: string
          solicitacao_id: string
          cotacao_selecionada_id?: string
          fornecedor_id: string
          data_pedido: string
          data_entrega_prevista: string
          data_entrega_real?: string
          valor_itens: number
          valor_frete?: number
          valor_impostos?: number
          valor_desconto?: number
          valor_total?: number
          status_pedido: 'emitido' | 'enviado' | 'confirmado' | 'em_producao' | 'em_transito' | 'entregue' | 'recebido' | 'cancelado'
          forma_pagamento: string
          prazo_pagamento_dias: number
          condicoes_entrega?: string
          local_entrega: string
          contato_fornecedor?: string
          email_fornecedor?: string
          telefone_fornecedor?: string
          nota_fiscal?: string
          data_nota_fiscal?: string
          valor_nota_fiscal?: number
          chave_acesso_nfe?: string
          recebido_por?: string
          data_recebimento?: string
          observacoes_recebimento?: string
          avaliacao_fornecedor?: number
          data_pagamento?: string
          valor_pago?: number
          forma_pagamento_real?: string
          comprovante_pagamento?: string
          observacoes?: string
          observacoes_internas?: string
          ativo: boolean
          data_criacao: string
          data_atualizacao: string
          criado_por?: string
          atualizado_por?: string
        }
        Insert: {
          solicitacao_id: string
          fornecedor_id: string
          data_entrega_prevista: string
          valor_itens: number
          forma_pagamento: string
          local_entrega: string
          // ... outros campos opcionais
        }
        Update: {
          // ... campos que podem ser atualizados
        }
        Relationships: [
          {
            foreignKeyName: 'fk_pedidos_solicitacao'
            columns: ['solicitacao_id']
            isOneToOne: false
            referencedRelation: 'solicitacoes'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'fk_pedidos_fornecedor'
            columns: ['fornecedor_id']
            isOneToOne: false
            referencedRelation: 'fornecedores'
            referencedColumns: ['id']
          }
        ]
      }
      historico_status: {
        Row: {
          id: string
          solicitacao_id: string
          status_anterior?: StatusSolicitacao
          status_novo: StatusSolicitacao
          motivo?: string
          observacoes?: string
          acao_realizada: string
          usuario_id: string
          usuario_nome: string
          usuario_papel: string
          ip_address?: string
          user_agent?: string
          metadata?: Record<string, any>
          data_acao: string
        }
        Insert: {
          solicitacao_id: string
          status_novo: StatusSolicitacao
          acao_realizada: string
          usuario_id: string
          usuario_nome: string
          usuario_papel: string
          // ... outros campos opcionais
        }
        Update: {
          // Normalmente histórico não é atualizado
        }
        Relationships: [
          {
            foreignKeyName: 'fk_historico_solicitacao'
            columns: ['solicitacao_id']
            isOneToOne: false
            referencedRelation: 'solicitacoes'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'fk_historico_usuario'
            columns: ['usuario_id']
            isOneToOne: false
            referencedRelation: 'usuarios'
            referencedColumns: ['id']
          }
        ]
      }
      regras_aprovacao: {
        Row: {
          id: string
          nome: string
          descricao?: string
          centro_custo_id?: string
          categoria?: string
          tipo_compra?: string
          valor_minimo?: number
          valor_maximo?: number
          nivel_aprovacao: number
          aprovador_id: string
          aprovador_substituto_id?: string
          prazo_horas: number
          escalacao_ativa: boolean
          escalacao_prazo_horas?: number
          escalacao_para?: string
          prioridade: number
          ativo: boolean
          data_criacao: string
          data_atualizacao: string
          criado_por?: string
          atualizado_por?: string
        }
        Insert: {
          nome: string
          nivel_aprovacao: number
          aprovador_id: string
          // ... outros campos opcionais
        }
        Update: {
          // ... campos que podem ser atualizados
        }
        Relationships: [
          {
            foreignKeyName: 'fk_regras_centro_custo'
            columns: ['centro_custo_id']
            isOneToOne: false
            referencedRelation: 'centros_custo'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'fk_regras_aprovador'
            columns: ['aprovador_id']
            isOneToOne: false
            referencedRelation: 'usuarios'
            referencedColumns: ['id']
          }
        ]
      }
    }
    Views: {
      vw_solicitacoes_completa: {
        Row: {
          id: string
          numero_solicitacao: string
          titulo: string
          descricao: string
          status: StatusSolicitacao
          prioridade: PrioridadeSolicitacao
          tipo_compra: TipoCompra
          categoria?: string
          data_criacao: string
          data_necessidade: string
          valor_estimado?: number
          valor_aprovado?: number
          valor_final?: number
          solicitante_nome: string
          solicitante_email: string
          solicitante_departamento?: string
          centro_custo_codigo: string
          centro_custo_nome: string
          aprovador_nome?: string
          aprovador_email?: string
          fornecedor_nome?: string
          fornecedor_cnpj?: string
          dias_desde_criacao: number
          dias_ate_necessidade: number
          total_itens: number
          total_anexos: number
          total_cotacoes: number
        }
        Relationships: []
      }
      vw_dashboard_kpis: {
        Row: {
          fila_solicitacao: number
          validacao: number
          cotacao: number
          aprovacao_diretoria: number
          pedido_aprovado: number
          concluido: number
          urgente: number
          alta: number
          media: number
          baixa: number
          valor_total_pendente: number
          valor_medio_pendente: number
          tempo_medio_fila: number
          tempo_medio_cotacao: number
          total_solicitacoes: number
        }
        Relationships: []
      }
      vw_aprovacoes_pendentes: {
        Row: {
          id: string
          solicitacao_id: string
          numero_solicitacao: string
          titulo: string
          valor_estimado?: number
          prioridade: PrioridadeSolicitacao
          nivel_aprovacao: number
          aprovador_id: string
          aprovador_nome: string
          aprovador_email: string
          data_limite_aprovacao?: string
          prazo_horas: number
          horas_restantes: number
          urgencia_status: 'VENCIDO' | 'URGENTE' | 'ATENÇÃO' | 'NO_PRAZO'
          data_criacao: string
          notificado_em?: string
          numero_lembretes: number
        }
        Relationships: []
      }
    }
    Functions: {
      get_solicitacoes_by_status: {
        Args: {
          status_filter: StatusSolicitacao
        }
        Returns: Array<{
          id: string
          numero_solicitacao: string
          titulo: string
          solicitante_nome: string
          centro_custo_nome: string
          valor_estimado?: number
          data_criacao: string
          dias_pendente: number
        }>
      }
      get_dashboard_metrics: {
        Args: Record<PropertyKey, never>
        Returns: Array<{
          total_solicitacoes: number
          pendentes_aprovacao: number
          em_cotacao: number
          concluidas_mes: number
          valor_total_pendente: number
          tempo_medio_aprovacao: number
        }>
      }
    }
    Enums: {
      status_solicitacao: StatusSolicitacao
      prioridade_solicitacao: PrioridadeSolicitacao
      role: Role
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Tipos auxiliares para uso na aplicação
export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type TablesInsert<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type TablesUpdate<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']
export type Enums<T extends keyof Database['public']['Enums']> = Database['public']['Enums'][T]
export type Views<T extends keyof Database['public']['Views']> = Database['public']['Views'][T]['Row']
export type Functions<T extends keyof Database['public']['Functions']> = Database['public']['Functions'][T]

// Tipos específicos mais usados
export type UsuarioRow = Tables<'usuarios'>
export type SolicitacaoRow = Tables<'solicitacoes'>
export type SolicitacaoInsert = TablesInsert<'solicitacoes'>
export type SolicitacaoUpdate = TablesUpdate<'solicitacoes'>
export type SolicitacaoCompleta = Views<'vw_solicitacoes_completa'>
export type DashboardKPIs = Views<'vw_dashboard_kpis'>
export type AprovacaoPendente = Views<'vw_aprovacoes_pendentes'>