-- Sistema de Suprimentos - Database Schema
-- PostgreSQL 15+

-- ================================
-- 1. TABELAS DE CONFIGURAÇÃO/MASTER
-- ================================

-- Usuários e Autenticação
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  employee_code VARCHAR(50) UNIQUE,
  department VARCHAR(100),
  cost_center_id UUID REFERENCES cost_centers(id),
  role user_role NOT NULL DEFAULT 'solicitante',
  is_active BOOLEAN DEFAULT true,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Índices
  CREATE INDEX idx_users_email ON users(email);
  CREATE INDEX idx_users_employee_code ON users(employee_code);
  CREATE INDEX idx_users_role ON users(role);
);

-- Enum para roles
CREATE TYPE user_role AS ENUM (
  'solicitante', 
  'aprovador', 
  'comprador', 
  'admin'
);

-- Status do fluxo de compras (17 etapas)
CREATE TYPE solicitation_status AS ENUM (
  'fila_solicitacao',
  'validacao',
  'cotacao',
  'cotacao_ganhadora',
  'homologacao_tecnica',
  'homologacao_reprovada',
  'aprovacao_solicitante',
  'aprovacao_diretoria',
  'pedido_aprovado',
  'pedido_reprovado',
  'segunda_aprovacao',
  'contrato_oc',
  'pagamento',
  'recebimento',
  'concluido',
  'arquivado_concluido',
  'arquivado_reprovado'
);

-- Centros de Custo
CREATE TABLE cost_centers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  budget_limit DECIMAL(15,2),
  parent_id UUID REFERENCES cost_centers(id),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Fornecedores
CREATE TABLE suppliers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cnpj VARCHAR(14) UNIQUE NOT NULL,
  company_name VARCHAR(255) NOT NULL,
  trade_name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(20),
  address JSONB, -- Endereço completo
  contact_person VARCHAR(255),
  bank_details JSONB, -- Dados bancários
  legal_status VARCHAR(50), -- Ativo, Suspenso, etc
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  CREATE INDEX idx_suppliers_cnpj ON suppliers(cnpj);
  CREATE INDEX idx_suppliers_rating ON suppliers(rating);
);

-- ================================
-- 2. TABELAS PRINCIPAIS DO FLUXO
-- ================================

-- Solicitações de Compra
CREATE TABLE solicitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(20) UNIQUE NOT NULL, -- SC-2024-0001
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  justification TEXT,
  priority priority_level DEFAULT 'media',
  total_value DECIMAL(15,2) NOT NULL,
  status solicitation_status DEFAULT 'fila_solicitacao',
  
  -- Relacionamentos
  requester_id UUID NOT NULL REFERENCES users(id),
  cost_center_id UUID NOT NULL REFERENCES cost_centers(id),
  current_approver_id UUID REFERENCES users(id),
  
  -- Datas importantes
  requested_delivery_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  approved_at TIMESTAMPTZ,
  rejected_at TIMESTAMPTZ,
  
  -- Metadados
  metadata JSONB, -- Informações extras
  tags TEXT[], -- Para categorização
  
  CREATE INDEX idx_solicitations_status ON solicitations(status);
  CREATE INDEX idx_solicitations_requester ON solicitations(requester_id);
  CREATE INDEX idx_solicitations_cost_center ON solicitations(cost_center_id);
  CREATE INDEX idx_solicitations_created_at ON solicitations(created_at);
);

CREATE TYPE priority_level AS ENUM ('baixa', 'media', 'alta', 'urgente');

-- Itens da Solicitação
CREATE TABLE solicitation_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  solicitation_id UUID NOT NULL REFERENCES solicitations(id) ON DELETE CASCADE,
  item_number INTEGER NOT NULL, -- Sequencial por solicitação
  description TEXT NOT NULL,
  specification TEXT,
  unit VARCHAR(10) NOT NULL, -- Un, Kg, M2, etc
  quantity DECIMAL(10,3) NOT NULL,
  unit_price DECIMAL(10,2),
  total_price DECIMAL(15,2) NOT NULL,
  category VARCHAR(100),
  
  -- Controle
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  UNIQUE(solicitation_id, item_number),
  CREATE INDEX idx_items_solicitation ON solicitation_items(solicitation_id);
);

-- Workflow de Aprovação
CREATE TABLE approval_workflows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  conditions JSONB NOT NULL, -- Condições para aplicar o workflow
  steps JSONB NOT NULL, -- Array de steps com aprovadores
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Histórico de Aprovações
CREATE TABLE approval_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  solicitation_id UUID NOT NULL REFERENCES solicitations(id),
  step_number INTEGER NOT NULL,
  approver_id UUID NOT NULL REFERENCES users(id),
  action approval_action NOT NULL,
  comments TEXT,
  performed_at TIMESTAMPTZ DEFAULT NOW(),
  
  CREATE INDEX idx_approval_history_solicitation ON approval_history(solicitation_id);
  CREATE INDEX idx_approval_history_approver ON approval_history(approver_id);
);

CREATE TYPE approval_action AS ENUM (
  'aprovado',
  'rejeitado',
  'mais_informacoes',
  'delegado'
);

-- Cotações
CREATE TABLE quotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  solicitation_id UUID NOT NULL REFERENCES solicitations(id),
  supplier_id UUID NOT NULL REFERENCES suppliers(id),
  quote_number VARCHAR(50),
  total_value DECIMAL(15,2) NOT NULL,
  delivery_days INTEGER,
  payment_terms VARCHAR(255),
  validity_date DATE,
  status quotation_status DEFAULT 'pendente',
  is_winner BOOLEAN DEFAULT false,
  comments TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  CREATE INDEX idx_quotations_solicitation ON quotations(solicitation_id);
  CREATE INDEX idx_quotations_supplier ON quotations(supplier_id);
);

CREATE TYPE quotation_status AS ENUM ('pendente', 'recebida', 'analisada', 'rejeitada');

-- Itens da Cotação
CREATE TABLE quotation_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quotation_id UUID NOT NULL REFERENCES quotations(id) ON DELETE CASCADE,
  solicitation_item_id UUID NOT NULL REFERENCES solicitation_items(id),
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(15,2) NOT NULL,
  delivery_days INTEGER,
  comments TEXT
);

-- Pedidos de Compra (Ordem de Compra)
CREATE TABLE purchase_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  po_number VARCHAR(20) UNIQUE NOT NULL, -- OC-2024-0001
  solicitation_id UUID NOT NULL REFERENCES solicitations(id),
  supplier_id UUID NOT NULL REFERENCES suppliers(id),
  total_value DECIMAL(15,2) NOT NULL,
  status po_status DEFAULT 'emitida',
  
  -- Datas
  issue_date DATE DEFAULT CURRENT_DATE,
  delivery_date DATE,
  
  -- Termos
  payment_terms VARCHAR(255),
  delivery_terms TEXT,
  special_conditions TEXT,
  
  -- Controle
  created_by UUID NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  CREATE INDEX idx_po_solicitation ON purchase_orders(solicitation_id);
  CREATE INDEX idx_po_supplier ON purchase_orders(supplier_id);
);

CREATE TYPE po_status AS ENUM (
  'emitida',
  'enviada',
  'confirmada',
  'em_entrega',
  'entregue',
  'faturada',
  'cancelada'
);

-- ================================
-- 3. TABELAS DE CONTROLE E AUDITORIA
-- ================================

-- Log de Auditoria
CREATE TABLE audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  table_name VARCHAR(50) NOT NULL,
  record_id UUID NOT NULL,
  operation audit_operation NOT NULL,
  old_values JSONB,
  new_values JSONB,
  user_id UUID REFERENCES users(id),
  user_ip INET,
  user_agent TEXT,
  performed_at TIMESTAMPTZ DEFAULT NOW(),
  
  CREATE INDEX idx_audit_table_record ON audit_log(table_name, record_id);
  CREATE INDEX idx_audit_user ON audit_log(user_id);
  CREATE INDEX idx_audit_date ON audit_log(performed_at);
);

CREATE TYPE audit_operation AS ENUM ('INSERT', 'UPDATE', 'DELETE');

-- Anexos/Arquivos
CREATE TABLE attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type VARCHAR(50) NOT NULL, -- solicitation, quotation, etc
  entity_id UUID NOT NULL,
  filename VARCHAR(255) NOT NULL,
  original_filename VARCHAR(255) NOT NULL,
  file_size BIGINT NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  storage_path VARCHAR(500) NOT NULL,
  uploaded_by UUID NOT NULL REFERENCES users(id),
  uploaded_at TIMESTAMPTZ DEFAULT NOW(),
  
  CREATE INDEX idx_attachments_entity ON attachments(entity_type, entity_id);
);

-- Notificações
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  type notification_type NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  data JSONB, -- Dados extras (IDs relacionados, etc)
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  CREATE INDEX idx_notifications_user ON notifications(user_id);
  CREATE INDEX idx_notifications_unread ON notifications(user_id, is_read) WHERE NOT is_read;
);

CREATE TYPE notification_type AS ENUM (
  'nova_solicitacao',
  'aprovacao_pendente',
  'solicitacao_aprovada',
  'solicitacao_rejeitada',
  'cotacao_recebida',
  'pedido_emitido',
  'entrega_confirmada',
  'sistema'
);

-- ================================
-- 4. VIEWS PARA PERFORMANCE
-- ================================

-- View: Solicitações com dados agregados
CREATE VIEW v_solicitations_summary AS
SELECT 
  s.id,
  s.code,
  s.title,
  s.status,
  s.priority,
  s.total_value,
  s.created_at,
  s.requested_delivery_date,
  
  -- Solicitante
  u_req.full_name as requester_name,
  u_req.email as requester_email,
  
  -- Centro de Custo
  cc.code as cost_center_code,
  cc.name as cost_center_name,
  
  -- Aprovador Atual
  u_app.full_name as current_approver_name,
  
  -- Estatísticas
  (SELECT COUNT(*) FROM solicitation_items si WHERE si.solicitation_id = s.id) as items_count,
  (SELECT COUNT(*) FROM quotations q WHERE q.solicitation_id = s.id) as quotations_count,
  
  -- Tempo no status atual
  EXTRACT(EPOCH FROM (NOW() - s.updated_at))/3600 as hours_in_current_status

FROM solicitations s
JOIN users u_req ON s.requester_id = u_req.id
JOIN cost_centers cc ON s.cost_center_id = cc.id
LEFT JOIN users u_app ON s.current_approver_id = u_app.id;

-- View: Dashboard KPIs
CREATE VIEW v_dashboard_kpis AS
SELECT 
  -- Contadores por status
  COUNT(*) FILTER (WHERE status = 'fila_solicitacao') as pending_validation,
  COUNT(*) FILTER (WHERE status = 'aprovacao_diretoria') as pending_approval,
  COUNT(*) FILTER (WHERE status = 'cotacao') as pending_quotation,
  COUNT(*) FILTER (WHERE status = 'concluido') as completed,
  
  -- Valores
  COALESCE(SUM(total_value) FILTER (WHERE status IN ('fila_solicitacao', 'validacao', 'cotacao')), 0) as pipeline_value,
  COALESCE(SUM(total_value) FILTER (WHERE status = 'concluido' AND created_at >= CURRENT_DATE - INTERVAL '30 days'), 0) as completed_value_30d,
  
  -- Tempos médios (em horas)
  AVG(EXTRACT(EPOCH FROM (approved_at - created_at))/3600) FILTER (WHERE approved_at IS NOT NULL) as avg_approval_time_hours,
  
  -- Período de referência
  CURRENT_DATE as calculation_date

FROM solicitations
WHERE created_at >= CURRENT_DATE - INTERVAL '90 days';

-- ================================
-- 5. TRIGGERS E FUNÇÕES
-- ================================

-- Trigger para auditoria automática
CREATE OR REPLACE FUNCTION audit_trigger_function()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO audit_log (table_name, record_id, operation, new_values, user_id)
    VALUES (TG_TABLE_NAME, NEW.id, 'INSERT', row_to_json(NEW), current_setting('app.user_id', true)::UUID);
    RETURN NEW;
  ELSIF TG_OP = 'UPDATE' THEN
    INSERT INTO audit_log (table_name, record_id, operation, old_values, new_values, user_id)
    VALUES (TG_TABLE_NAME, NEW.id, 'UPDATE', row_to_json(OLD), row_to_json(NEW), current_setting('app.user_id', true)::UUID);
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    INSERT INTO audit_log (table_name, record_id, operation, old_values, user_id)
    VALUES (TG_TABLE_NAME, OLD.id, 'DELETE', row_to_json(OLD), current_setting('app.user_id', true)::UUID);
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Aplicar trigger nas tabelas importantes
CREATE TRIGGER audit_solicitations_trigger
  AFTER INSERT OR UPDATE OR DELETE ON solicitations
  FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

CREATE TRIGGER audit_purchase_orders_trigger
  AFTER INSERT OR UPDATE OR DELETE ON purchase_orders
  FOR EACH ROW EXECUTE FUNCTION audit_trigger_function();

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Aplicar em tabelas com updated_at
CREATE TRIGGER update_solicitations_timestamp
  BEFORE UPDATE ON solicitations
  FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_users_timestamp
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_timestamp();