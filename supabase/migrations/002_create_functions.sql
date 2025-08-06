-- Migração 002: Functions e triggers para automação
-- Sistema de Compras e Suprimentos
-- Data: 2025-08-06

-- Função para criar perfil de usuário automaticamente
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.usuarios (
    id, 
    email, 
    nome_completo,
    departamento,
    papel
  )
  VALUES (
    new.id,
    new.email,
    COALESCE(
      new.raw_user_meta_data->>'nome_completo',
      new.raw_user_meta_data->>'full_name',
      split_part(new.email, '@', 1)
    ),
    COALESCE(new.raw_user_meta_data->>'departamento', 'Não informado'),
    CASE 
      WHEN new.email LIKE '%admin%' THEN 'admin'::papel_usuario
      ELSE 'solicitante'::papel_usuario
    END
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para criação automática de perfil
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Função para atualizar email no perfil quando mudado na auth
CREATE OR REPLACE FUNCTION handle_user_email_update()
RETURNS trigger AS $$
BEGIN
  -- Só atualiza se o email mudou
  IF old.email IS DISTINCT FROM new.email THEN
    UPDATE public.usuarios 
    SET email = new.email, data_atualizacao = NOW()
    WHERE id = new.id;
  END IF;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para sincronização de email
DROP TRIGGER IF EXISTS on_auth_user_updated ON auth.users;
CREATE TRIGGER on_auth_user_updated
  AFTER UPDATE ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_user_email_update();

-- Função para verificar se usuário é admin
CREATE OR REPLACE FUNCTION is_admin(user_id UUID DEFAULT auth.uid())
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM usuarios 
    WHERE id = user_id 
    AND papel = 'admin' 
    AND ativo = true
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para verificar se usuário está ativo
CREATE OR REPLACE FUNCTION is_active_user(user_id UUID DEFAULT auth.uid())
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM usuarios 
    WHERE id = user_id 
    AND ativo = true
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para obter papel do usuário
CREATE OR REPLACE FUNCTION get_user_role(user_id UUID DEFAULT auth.uid())
RETURNS papel_usuario AS $$
DECLARE
  user_papel papel_usuario;
BEGIN
  SELECT papel INTO user_papel
  FROM usuarios 
  WHERE id = user_id AND ativo = true;
  
  RETURN COALESCE(user_papel, 'solicitante'::papel_usuario);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para obter dados completos do usuário
CREATE OR REPLACE FUNCTION get_current_user_data()
RETURNS TABLE (
  id UUID,
  email TEXT,
  nome_completo TEXT,
  telefone TEXT,
  departamento TEXT,
  centro_custo_id UUID,
  centro_custo_nome TEXT,
  papel papel_usuario,
  ativo BOOLEAN,
  data_criacao TIMESTAMPTZ
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    u.id,
    u.email,
    u.nome_completo,
    u.telefone,
    u.departamento,
    u.centro_custo_id,
    cc.nome as centro_custo_nome,
    u.papel,
    u.ativo,
    u.data_criacao
  FROM usuarios u
  LEFT JOIN centros_custo cc ON u.centro_custo_id = cc.id
  WHERE u.id = auth.uid()
  AND u.ativo = true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para validar CNPJ (simplificada)
CREATE OR REPLACE FUNCTION validate_cnpj(cnpj_input TEXT)
RETURNS boolean AS $$
BEGIN
  -- Remove caracteres não numéricos
  cnpj_input := regexp_replace(cnpj_input, '[^0-9]', '', 'g');
  
  -- Verifica se tem 14 dígitos
  IF length(cnpj_input) != 14 THEN
    RETURN false;
  END IF;
  
  -- Verifica se não são todos iguais
  IF cnpj_input ~ '^(.)\1*$' THEN
    RETURN false;
  END IF;
  
  RETURN true;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Função para formatar CNPJ
CREATE OR REPLACE FUNCTION format_cnpj(cnpj_input TEXT)
RETURNS TEXT AS $$
DECLARE
  numbers_only TEXT;
BEGIN
  -- Remove tudo que não é número
  numbers_only := regexp_replace(cnpj_input, '[^0-9]', '', 'g');
  
  -- Se não tem 14 dígitos, retorna o input original
  IF length(numbers_only) != 14 THEN
    RETURN cnpj_input;
  END IF;
  
  -- Formata: XX.XXX.XXX/XXXX-XX
  RETURN substring(numbers_only from 1 for 2) || '.' ||
         substring(numbers_only from 3 for 3) || '.' ||
         substring(numbers_only from 6 for 3) || '/' ||
         substring(numbers_only from 9 for 4) || '-' ||
         substring(numbers_only from 13 for 2);
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Comentários nas funções
COMMENT ON FUNCTION handle_new_user() IS 'Trigger function: cria automaticamente perfil do usuário na tabela usuarios';
COMMENT ON FUNCTION handle_user_email_update() IS 'Trigger function: sincroniza email entre auth.users e usuarios';
COMMENT ON FUNCTION is_admin(UUID) IS 'Verifica se o usuário tem papel de admin';
COMMENT ON FUNCTION is_active_user(UUID) IS 'Verifica se o usuário está ativo no sistema';
COMMENT ON FUNCTION get_user_role(UUID) IS 'Retorna o papel do usuário atual';
COMMENT ON FUNCTION get_current_user_data() IS 'Retorna dados completos do usuário logado';
COMMENT ON FUNCTION validate_cnpj(TEXT) IS 'Valida CNPJ (verificação básica)';
COMMENT ON FUNCTION format_cnpj(TEXT) IS 'Formata CNPJ no padrão XX.XXX.XXX/XXXX-XX';