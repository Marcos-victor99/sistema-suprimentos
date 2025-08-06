-- Migração 003: Row Level Security (RLS) Policies
-- Sistema de Compras e Suprimentos
-- Data: 2025-08-06

-- Habilitar RLS em todas as tabelas
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE centros_custo ENABLE ROW LEVEL SECURITY;
ALTER TABLE fornecedores ENABLE ROW LEVEL SECURITY;

-- ===================================
-- POLÍTICAS PARA TABELA USUARIOS
-- ===================================

-- Usuários podem ver seus próprios dados
CREATE POLICY "Usuários podem ver próprio perfil" 
  ON usuarios FOR SELECT 
  USING (auth.uid() = id);

-- Usuários podem atualizar seus próprios dados (exceto papel e ativo)
CREATE POLICY "Usuários podem editar próprio perfil" 
  ON usuarios FOR UPDATE 
  USING (auth.uid() = id)
  WITH CHECK (
    auth.uid() = id 
    AND papel = (SELECT papel FROM usuarios WHERE id = auth.uid())  -- Não pode mudar próprio papel
    AND ativo = (SELECT ativo FROM usuarios WHERE id = auth.uid())  -- Não pode mudar próprio status
  );

-- Admins podem ver todos os usuários
CREATE POLICY "Admins podem ver todos usuários" 
  ON usuarios FOR SELECT 
  USING (is_admin());

-- Admins podem criar usuários
CREATE POLICY "Admins podem criar usuários" 
  ON usuarios FOR INSERT 
  WITH CHECK (is_admin());

-- Admins podem atualizar qualquer usuário
CREATE POLICY "Admins podem editar usuários" 
  ON usuarios FOR UPDATE 
  USING (is_admin())
  WITH CHECK (is_admin());

-- Admins podem deletar usuários (soft delete via ativo=false)
CREATE POLICY "Admins podem desativar usuários" 
  ON usuarios FOR DELETE 
  USING (is_admin());

-- Compradores e Aprovadores podem ver usuários do mesmo departamento
CREATE POLICY "Ver usuários do mesmo departamento" 
  ON usuarios FOR SELECT 
  USING (
    (get_user_role() IN ('comprador', 'aprovador')) 
    AND departamento = (SELECT departamento FROM usuarios WHERE id = auth.uid())
  );

-- ===================================
-- POLÍTICAS PARA CENTROS DE CUSTO
-- ===================================

-- Todos os usuários autenticados podem ver centros de custo ativos
CREATE POLICY "Ver centros de custo ativos" 
  ON centros_custo FOR SELECT 
  USING (auth.uid() IS NOT NULL AND ativo = true);

-- Admins podem gerenciar centros de custo
CREATE POLICY "Admins gerenciam centros custo" 
  ON centros_custo FOR ALL 
  USING (is_admin())
  WITH CHECK (is_admin());

-- Compradores podem ver todos os centros (para relatórios)
CREATE POLICY "Compradores veem centros custo" 
  ON centros_custo FOR SELECT 
  USING (get_user_role() = 'comprador');

-- ===================================
-- POLÍTICAS PARA FORNECEDORES
-- ===================================

-- Usuários autenticados podem ver fornecedores ativos
CREATE POLICY "Ver fornecedores ativos" 
  ON fornecedores FOR SELECT 
  USING (auth.uid() IS NOT NULL AND ativo = true);

-- Compradores podem gerenciar fornecedores
CREATE POLICY "Compradores gerenciam fornecedores" 
  ON fornecedores FOR ALL 
  USING (get_user_role() IN ('comprador', 'admin'))
  WITH CHECK (get_user_role() IN ('comprador', 'admin'));

-- ===================================
-- POLÍTICAS DE SEGURANÇA ADICIONAIS
-- ===================================

-- Função para verificar se usuário pode acessar dados sensíveis
CREATE OR REPLACE FUNCTION can_access_sensitive_data()
RETURNS boolean AS $$
BEGIN
  RETURN get_user_role() IN ('admin', 'comprador');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para verificar se usuário está no mesmo centro de custo
CREATE OR REPLACE FUNCTION same_cost_center(target_user_id UUID)
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM usuarios u1, usuarios u2
    WHERE u1.id = auth.uid()
    AND u2.id = target_user_id
    AND u1.centro_custo_id = u2.centro_custo_id
    AND u1.centro_custo_id IS NOT NULL
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===================================
-- TRIGGERS DE AUDITORIA
-- ===================================

-- Tabela de auditoria (opcional para logs)
CREATE TABLE IF NOT EXISTS auditoria (
  id BIGSERIAL PRIMARY KEY,
  tabela TEXT NOT NULL,
  operacao TEXT NOT NULL,
  usuario_id UUID REFERENCES usuarios(id),
  dados_antigos JSONB,
  dados_novos JSONB,
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Função de auditoria
CREATE OR REPLACE FUNCTION audit_trigger()
RETURNS trigger AS $$
BEGIN
  INSERT INTO auditoria (tabela, operacao, usuario_id, dados_antigos, dados_novos)
  VALUES (
    TG_TABLE_NAME,
    TG_OP,
    auth.uid(),
    CASE WHEN TG_OP = 'DELETE' THEN to_jsonb(OLD) ELSE NULL END,
    CASE WHEN TG_OP IN ('INSERT', 'UPDATE') THEN to_jsonb(NEW) ELSE NULL END
  );
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Aplicar trigger de auditoria nas tabelas sensíveis
CREATE TRIGGER usuarios_audit_trigger
  AFTER INSERT OR UPDATE OR DELETE ON usuarios
  FOR EACH ROW EXECUTE FUNCTION audit_trigger();

-- ===================================
-- GRANTS E PERMISSÕES
-- ===================================

-- Permitir que usuários autenticados acessem as funções de utilidade
GRANT EXECUTE ON FUNCTION is_admin(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION is_active_user(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION get_user_role(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION get_current_user_data() TO authenticated;
GRANT EXECUTE ON FUNCTION can_access_sensitive_data() TO authenticated;
GRANT EXECUTE ON FUNCTION same_cost_center(UUID) TO authenticated;

-- Comentários de documentação
COMMENT ON POLICY "Usuários podem ver próprio perfil" ON usuarios IS 
'Permite que usuários vejam apenas seus próprios dados de perfil';

COMMENT ON POLICY "Admins podem ver todos usuários" ON usuarios IS 
'Administradores têm acesso total aos dados de usuários';

COMMENT ON FUNCTION can_access_sensitive_data() IS 
'Verifica se o usuário atual tem permissão para acessar dados sensíveis';

COMMENT ON FUNCTION same_cost_center(UUID) IS 
'Verifica se o usuário está no mesmo centro de custo que outro usuário';

COMMENT ON TABLE auditoria IS 
'Tabela de auditoria para rastrear mudanças nas tabelas sensíveis';