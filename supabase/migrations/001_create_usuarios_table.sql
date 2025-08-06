-- Migração 001: Criar tabela usuarios e estrutura base
-- Sistema de Compras e Suprimentos
-- Data: 2025-08-06

-- Enum para papéis de usuário
CREATE TYPE papel_usuario AS ENUM ('admin', 'comprador', 'aprovador', 'solicitante');

-- Enum para status geral
CREATE TYPE status_enum AS ENUM (
  'fila_solicitacao', 'validacao', 'cotacao', 'cotacao_ganhadora',
  'homologacao_tecnica', 'homologacao_reprovada', 'aprovacao_solicitante',
  'aprovacao_diretoria', 'pedido_aprovado', 'pedido_reprovado',
  'segunda_aprovacao', 'contrato_oc', 'pagamento', 'recebimento',
  'concluido', 'arquivado_concluido', 'arquivado_reprovado'
);

-- Enum para prioridades
CREATE TYPE prioridade_enum AS ENUM ('baixa', 'media', 'alta', 'urgente');

-- Tabela usuarios (perfil personalizado)
CREATE TABLE usuarios (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  nome_completo TEXT NOT NULL,
  telefone TEXT,
  departamento TEXT,
  centro_custo_id UUID,
  papel papel_usuario DEFAULT 'solicitante',
  ativo BOOLEAN DEFAULT true,
  data_criacao TIMESTAMPTZ DEFAULT NOW(),
  data_atualizacao TIMESTAMPTZ DEFAULT NOW(),
  
  -- Constraints
  CONSTRAINT usuarios_email_check CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  CONSTRAINT usuarios_nome_check CHECK (length(nome_completo) >= 3)
);

-- Tabela centros de custo
CREATE TABLE centros_custo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo TEXT UNIQUE NOT NULL,
  nome TEXT NOT NULL,
  descricao TEXT,
  ativo BOOLEAN DEFAULT true,
  data_criacao TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela fornecedores
CREATE TABLE fornecedores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cnpj TEXT UNIQUE,
  razao_social TEXT NOT NULL,
  nome_fantasia TEXT,
  email TEXT,
  telefone TEXT,
  endereco JSONB,
  ativo BOOLEAN DEFAULT true,
  data_criacao TIMESTAMPTZ DEFAULT NOW(),
  
  -- Constraints
  CONSTRAINT fornecedores_cnpj_check CHECK (cnpj ~ '^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$' OR cnpj IS NULL)
);

-- Adicionar foreign key para centro_custo
ALTER TABLE usuarios 
ADD CONSTRAINT fk_usuarios_centro_custo 
FOREIGN KEY (centro_custo_id) REFERENCES centros_custo(id);

-- Triggers para updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.data_atualizacao = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_usuarios_updated_at 
  BEFORE UPDATE ON usuarios 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Comentários nas tabelas
COMMENT ON TABLE usuarios IS 'Perfis personalizados dos usuários do sistema';
COMMENT ON TABLE centros_custo IS 'Centros de custo organizacionais';
COMMENT ON TABLE fornecedores IS 'Cadastro de fornecedores';

COMMENT ON COLUMN usuarios.papel IS 'Papel do usuário no sistema (admin, comprador, aprovador, solicitante)';
COMMENT ON COLUMN usuarios.ativo IS 'Indica se o usuário está ativo no sistema';
COMMENT ON COLUMN fornecedores.endereco IS 'Endereço completo em formato JSON';

-- Inserir centros de custo padrão
INSERT INTO centros_custo (codigo, nome, descricao) VALUES
  ('ADM', 'Administração', 'Departamento administrativo'),
  ('TI', 'Tecnologia da Informação', 'Departamento de TI'),
  ('RH', 'Recursos Humanos', 'Departamento de RH'),
  ('FIN', 'Financeiro', 'Departamento financeiro'),
  ('OP', 'Operações', 'Departamento operacional');

-- Inserir fornecedores exemplo
INSERT INTO fornecedores (cnpj, razao_social, nome_fantasia, email, telefone) VALUES
  ('11.222.333/0001-44', 'Fornecedor Tech LTDA', 'TechSupply', 'contato@techsupply.com', '(11) 99999-0001'),
  ('22.333.444/0001-55', 'Suprimentos Brasil S.A.', 'SupriBrasil', 'vendas@supribrasil.com.br', '(11) 99999-0002'),
  ('33.444.555/0001-66', 'Materiais e Equipamentos ME', 'MatEquip', 'comercial@matequip.com.br', '(11) 99999-0003');