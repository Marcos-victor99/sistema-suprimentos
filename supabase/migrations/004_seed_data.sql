-- Migração 004: Seed Data - Dados iniciais para desenvolvimento e demo
-- Sistema de Compras e Suprimentos
-- Data: 2025-08-06

-- IMPORTANTE: Esta migração insere dados de demonstração
-- Para produção, execute apenas as seções marcadas como "PRODUÇÃO"

-- ===================================
-- DADOS DE PRODUÇÃO (sempre executar)
-- ===================================

-- Inserir centros de custo adicionais se não existirem
INSERT INTO centros_custo (codigo, nome, descricao, ativo) VALUES
  ('COMPRAS', 'Departamento de Compras', 'Equipe responsável pelas compras', true),
  ('MANUT', 'Manutenção', 'Departamento de manutenção', true),
  ('VENDAS', 'Vendas', 'Equipe de vendas', true),
  ('LEGAL', 'Jurídico', 'Departamento jurídico', true)
ON CONFLICT (codigo) DO NOTHING;

-- Inserir fornecedores de demonstração adicionais
INSERT INTO fornecedores (cnpj, razao_social, nome_fantasia, email, telefone, endereco, ativo) VALUES
  (
    '44.555.666/0001-77', 
    'Suprimentos Empresariais LTDA', 
    'SupriEmpresa',
    'vendas@supriempresa.com.br',
    '(11) 3333-4444',
    '{"logradouro": "Rua das Empresas, 100", "cidade": "São Paulo", "estado": "SP", "cep": "01234-567"}'::jsonb,
    true
  ),
  (
    '55.666.777/0001-88', 
    'TecnoSoluções Comercial S.A.', 
    'TecnoSol',
    'contato@tecnosol.com.br',
    '(11) 4444-5555',
    '{"logradouro": "Av. Tecnologia, 500", "cidade": "São Paulo", "estado": "SP", "cep": "04567-890"}'::jsonb,
    true
  )
ON CONFLICT (cnpj) DO NOTHING;

-- ===================================
-- DADOS DE DEMONSTRAÇÃO (desenvolvimento/demo)
-- ===================================

-- Função para inserir usuários demo (só executa se não existirem)
DO $$
DECLARE
  admin_centro_custo UUID;
  ti_centro_custo UUID;
  compras_centro_custo UUID;
BEGIN
  -- Buscar IDs dos centros de custo
  SELECT id INTO admin_centro_custo FROM centros_custo WHERE codigo = 'ADM' LIMIT 1;
  SELECT id INTO ti_centro_custo FROM centros_custo WHERE codigo = 'TI' LIMIT 1;
  SELECT id INTO compras_centro_custo FROM centros_custo WHERE codigo = 'COMPRAS' LIMIT 1;

  -- Inserir usuários demo se a tabela estiver vazia ou quase vazia
  IF (SELECT COUNT(*) FROM usuarios) < 3 THEN
    
    -- USUÁRIO ADMIN DEMO
    -- Importante: Este usuário será criado quando fizer signup com admin@empresa.com
    -- Aqui apenas garantimos que se existir, tenha os dados corretos
    
    -- USUÁRIO COMPRADOR DEMO  
    INSERT INTO usuarios (
      id, 
      email, 
      nome_completo, 
      telefone, 
      departamento, 
      centro_custo_id, 
      papel, 
      ativo
    ) VALUES (
      gen_random_uuid(), -- ID será substituído pelo trigger quando o usuário fizer signup
      'comprador@empresa.com',
      'Carlos Comprador Silva',
      '(11) 98765-4321',
      'Compras',
      compras_centro_custo,
      'comprador',
      true
    ) ON CONFLICT (email) DO UPDATE SET
      nome_completo = EXCLUDED.nome_completo,
      departamento = EXCLUDED.departamento,
      centro_custo_id = EXCLUDED.centro_custo_id,
      papel = EXCLUDED.papel;

    -- USUÁRIO APROVADOR DEMO
    INSERT INTO usuarios (
      id,
      email, 
      nome_completo, 
      telefone, 
      departamento, 
      centro_custo_id, 
      papel, 
      ativo
    ) VALUES (
      gen_random_uuid(),
      'aprovador@empresa.com',
      'Ana Aprovadora Santos',
      '(11) 91234-5678', 
      'Administração',
      admin_centro_custo,
      'aprovador',
      true
    ) ON CONFLICT (email) DO UPDATE SET
      nome_completo = EXCLUDED.nome_completo,
      departamento = EXCLUDED.departamento,
      centro_custo_id = EXCLUDED.centro_custo_id,
      papel = EXCLUDED.papel;

    -- USUÁRIO SOLICITANTE DEMO
    INSERT INTO usuarios (
      id,
      email,
      nome_completo,
      telefone,
      departamento,
      centro_custo_id,
      papel,
      ativo
    ) VALUES (
      gen_random_uuid(),
      'solicitante@empresa.com',
      'João Solicitante Costa',
      '(11) 95678-1234',
      'Tecnologia da Informação',
      ti_centro_custo,
      'solicitante',
      true
    ) ON CONFLICT (email) DO UPDATE SET
      nome_completo = EXCLUDED.nome_completo,
      departamento = EXCLUDED.departamento,
      centro_custo_id = EXCLUDED.centro_custo_id,
      papel = EXCLUDED.papel;

    RAISE NOTICE 'Usuários demo inseridos com sucesso!';
  ELSE
    RAISE NOTICE 'Usuários já existem, pulando inserção de dados demo';
  END IF;
  
END $$;

-- ===================================
-- CONFIGURAÇÕES DO SISTEMA
-- ===================================

-- Tabela de configurações do sistema
CREATE TABLE IF NOT EXISTS configuracoes_sistema (
  chave TEXT PRIMARY KEY,
  valor JSONB NOT NULL,
  descricao TEXT,
  publico BOOLEAN DEFAULT false,
  data_criacao TIMESTAMPTZ DEFAULT NOW(),
  data_atualizacao TIMESTAMPTZ DEFAULT NOW()
);

-- Inserir configurações padrão
INSERT INTO configuracoes_sistema (chave, valor, descricao, publico) VALUES
  (
    'email_templates', 
    '{
      "nova_solicitacao": {
        "assunto": "Nova Solicitação de Compra #{numero}",
        "template": "Uma nova solicitação foi criada e precisa de sua atenção."
      },
      "aprovacao_pendente": {
        "assunto": "Aprovação Pendente - Solicitação #{numero}", 
        "template": "Existe uma solicitação aguardando sua aprovação."
      }
    }'::jsonb,
    'Templates de email do sistema',
    false
  ),
  (
    'limites_aprovacao',
    '{
      "solicitante": 0,
      "aprovador": 10000,
      "comprador": 50000,
      "admin": 999999999
    }'::jsonb,
    'Limites de valor para aprovação por papel',
    false
  ),
  (
    'demo_mode',
    '{"enabled": true, "show_credentials": true}'::jsonb,
    'Configurações do modo demonstração',
    true
  ),
  (
    'sistema_info',
    '{
      "nome": "Sistema de Compras e Suprimentos",
      "versao": "1.0.0",
      "ambiente": "desenvolvimento"
    }'::jsonb,
    'Informações gerais do sistema',
    true
  )
ON CONFLICT (chave) DO UPDATE SET
  valor = EXCLUDED.valor,
  data_atualizacao = NOW();

-- RLS para configurações
ALTER TABLE configuracoes_sistema ENABLE ROW LEVEL SECURITY;

-- Usuários autenticados podem ver configurações públicas
CREATE POLICY "Ver configurações públicas" 
  ON configuracoes_sistema FOR SELECT 
  USING (publico = true AND auth.uid() IS NOT NULL);

-- Admins podem ver e editar todas as configurações
CREATE POLICY "Admins gerenciam configurações" 
  ON configuracoes_sistema FOR ALL 
  USING (is_admin())
  WITH CHECK (is_admin());

-- ===================================
-- FUNÇÕES UTILITÁRIAS PARA DEMO
-- ===================================

-- Função para verificar se está em modo demo
CREATE OR REPLACE FUNCTION is_demo_mode()
RETURNS boolean AS $$
DECLARE
  demo_config JSONB;
BEGIN
  SELECT valor INTO demo_config 
  FROM configuracoes_sistema 
  WHERE chave = 'demo_mode';
  
  RETURN COALESCE((demo_config->>'enabled')::boolean, false);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para obter credenciais demo
CREATE OR REPLACE FUNCTION get_demo_credentials()
RETURNS TABLE (
  email TEXT,
  senha TEXT,
  papel TEXT,
  nome TEXT
) AS $$
BEGIN
  -- Só retorna se estiver em modo demo
  IF is_demo_mode() THEN
    RETURN QUERY VALUES
      ('admin@empresa.com', 'admin123', 'admin', 'Administrador Demo'),
      ('comprador@empresa.com', 'comprador123', 'comprador', 'Comprador Demo'),
      ('aprovador@empresa.com', 'aprovador123', 'aprovador', 'Aprovador Demo'),
      ('solicitante@empresa.com', 'solicitante123', 'solicitante', 'Solicitante Demo');
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ===================================
-- INSTRUÇÕES FINAIS
-- ===================================

DO $$
BEGIN
  RAISE NOTICE '=================================';
  RAISE NOTICE 'MIGRAÇÃO 004 CONCLUÍDA COM SUCESSO!';
  RAISE NOTICE '=================================';
  RAISE NOTICE '';
  RAISE NOTICE 'Dados inseridos:';
  RAISE NOTICE '- % centros de custo', (SELECT COUNT(*) FROM centros_custo);
  RAISE NOTICE '- % fornecedores', (SELECT COUNT(*) FROM fornecedores);
  RAISE NOTICE '- % usuários demo', (SELECT COUNT(*) FROM usuarios);
  RAISE NOTICE '- % configurações', (SELECT COUNT(*) FROM configuracoes_sistema);
  RAISE NOTICE '';
  RAISE NOTICE 'Para login demo, use:';
  RAISE NOTICE 'Email: admin@empresa.com | Senha: admin123';
  RAISE NOTICE '';
  RAISE NOTICE 'IMPORTANTE: Altere as senhas em produção!';
  RAISE NOTICE '=================================';
END $$;