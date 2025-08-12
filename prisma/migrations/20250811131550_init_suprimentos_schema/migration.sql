-- CreateTable
CREATE TABLE `centros_custo` (
    `id` VARCHAR(191) NOT NULL,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `descricao` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `data_criacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `data_atualizacao` DATETIME(3) NOT NULL,

    UNIQUE INDEX `centros_custo_codigo_key`(`codigo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usuarios` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `nome_completo` VARCHAR(191) NOT NULL,
    `telefone` VARCHAR(191) NULL,
    `departamento` VARCHAR(191) NULL,
    `papel` ENUM('admin', 'comprador', 'aprovador', 'solicitante') NOT NULL DEFAULT 'solicitante',
    `centro_custo_id` VARCHAR(191) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `data_criacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `data_atualizacao` DATETIME(3) NOT NULL,

    UNIQUE INDEX `usuarios_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fornecedores` (
    `id` VARCHAR(191) NOT NULL,
    `nome_empresa` VARCHAR(191) NOT NULL,
    `cnpj` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NULL,
    `telefone` VARCHAR(191) NULL,
    `endereco` VARCHAR(191) NULL,
    `cidade` VARCHAR(191) NULL,
    `estado` VARCHAR(191) NULL,
    `cep` VARCHAR(191) NULL,
    `contato_nome` VARCHAR(191) NULL,
    `contato_cargo` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `data_criacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `data_atualizacao` DATETIME(3) NOT NULL,

    UNIQUE INDEX `fornecedores_cnpj_key`(`cnpj`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `solicitacoes` (
    `id` VARCHAR(191) NOT NULL,
    `titulo` VARCHAR(191) NOT NULL,
    `descricao` TEXT NOT NULL,
    `valor_estimado` DECIMAL(15, 2) NULL,
    `prioridade` VARCHAR(191) NOT NULL DEFAULT 'media',
    `status` ENUM('fila_solicitacao', 'validacao', 'cotacao', 'cotacao_ganhadora', 'homologacao_tecnica', 'homologacao_reprovada', 'aprovacao_solicitante', 'aprovacao_diretoria', 'pedido_aprovado', 'pedido_reprovado', 'segunda_aprovacao', 'contrato_oc', 'pagamento', 'recebimento', 'concluido', 'arquivado_concluido', 'arquivado_reprovado') NOT NULL DEFAULT 'fila_solicitacao',
    `justificativa` TEXT NULL,
    `observacoes` TEXT NULL,
    `data_necessidade` DATETIME(3) NULL,
    `solicitante_id` VARCHAR(191) NOT NULL,
    `centro_custo_id` VARCHAR(191) NOT NULL,
    `data_criacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `data_atualizacao` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `itens_solicitacao` (
    `id` VARCHAR(191) NOT NULL,
    `solicitacao_id` VARCHAR(191) NOT NULL,
    `descricao_item` VARCHAR(191) NOT NULL,
    `quantidade` INTEGER NOT NULL,
    `unidade_medida` VARCHAR(191) NOT NULL,
    `valor_unitario` DECIMAL(10, 2) NULL,
    `especificacoes` TEXT NULL,
    `marca_preferencial` VARCHAR(191) NULL,
    `data_criacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `anexos_solicitacao` (
    `id` VARCHAR(191) NOT NULL,
    `solicitacao_id` VARCHAR(191) NOT NULL,
    `nome_arquivo` VARCHAR(191) NOT NULL,
    `nome_original` VARCHAR(191) NOT NULL,
    `tipo_arquivo` VARCHAR(191) NOT NULL,
    `tamanho_arquivo` INTEGER NOT NULL,
    `caminho_arquivo` VARCHAR(191) NOT NULL,
    `data_upload` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `aprovacoes` (
    `id` VARCHAR(191) NOT NULL,
    `solicitacao_id` VARCHAR(191) NOT NULL,
    `aprovador_id` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `comentarios` TEXT NULL,
    `data_aprovacao` DATETIME(3) NULL,
    `data_criacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cotacoes` (
    `id` VARCHAR(191) NOT NULL,
    `solicitacao_id` VARCHAR(191) NOT NULL,
    `fornecedor_id` VARCHAR(191) NOT NULL,
    `valor_total` DECIMAL(15, 2) NOT NULL,
    `prazo_entrega` INTEGER NOT NULL,
    `condicoes_pagamento` VARCHAR(191) NULL,
    `validade_proposta` DATETIME(3) NULL,
    `observacoes` TEXT NULL,
    `is_vencedora` BOOLEAN NOT NULL DEFAULT false,
    `data_criacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pedidos_compra` (
    `id` VARCHAR(191) NOT NULL,
    `numero_pedido` VARCHAR(191) NOT NULL,
    `solicitacao_id` VARCHAR(191) NOT NULL,
    `fornecedor_id` VARCHAR(191) NOT NULL,
    `comprador_id` VARCHAR(191) NOT NULL,
    `valor_total` DECIMAL(15, 2) NOT NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'emitido',
    `data_emissao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `data_entrega_prevista` DATETIME(3) NULL,
    `observacoes` TEXT NULL,
    `data_criacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `data_atualizacao` DATETIME(3) NOT NULL,

    UNIQUE INDEX `pedidos_compra_numero_pedido_key`(`numero_pedido`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `auth_logs` (
    `id` VARCHAR(191) NOT NULL,
    `usuario_id` VARCHAR(191) NULL,
    `evento` VARCHAR(191) NOT NULL,
    `ip_address` VARCHAR(191) NULL,
    `user_agent` TEXT NULL,
    `detalhes` TEXT NULL,
    `data_evento` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `usuarios` ADD CONSTRAINT `usuarios_centro_custo_id_fkey` FOREIGN KEY (`centro_custo_id`) REFERENCES `centros_custo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `solicitacoes` ADD CONSTRAINT `solicitacoes_solicitante_id_fkey` FOREIGN KEY (`solicitante_id`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `solicitacoes` ADD CONSTRAINT `solicitacoes_centro_custo_id_fkey` FOREIGN KEY (`centro_custo_id`) REFERENCES `centros_custo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `itens_solicitacao` ADD CONSTRAINT `itens_solicitacao_solicitacao_id_fkey` FOREIGN KEY (`solicitacao_id`) REFERENCES `solicitacoes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `anexos_solicitacao` ADD CONSTRAINT `anexos_solicitacao_solicitacao_id_fkey` FOREIGN KEY (`solicitacao_id`) REFERENCES `solicitacoes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `aprovacoes` ADD CONSTRAINT `aprovacoes_solicitacao_id_fkey` FOREIGN KEY (`solicitacao_id`) REFERENCES `solicitacoes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `aprovacoes` ADD CONSTRAINT `aprovacoes_aprovador_id_fkey` FOREIGN KEY (`aprovador_id`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `cotacoes` ADD CONSTRAINT `cotacoes_solicitacao_id_fkey` FOREIGN KEY (`solicitacao_id`) REFERENCES `solicitacoes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `cotacoes` ADD CONSTRAINT `cotacoes_fornecedor_id_fkey` FOREIGN KEY (`fornecedor_id`) REFERENCES `fornecedores`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pedidos_compra` ADD CONSTRAINT `pedidos_compra_solicitacao_id_fkey` FOREIGN KEY (`solicitacao_id`) REFERENCES `solicitacoes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pedidos_compra` ADD CONSTRAINT `pedidos_compra_fornecedor_id_fkey` FOREIGN KEY (`fornecedor_id`) REFERENCES `fornecedores`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pedidos_compra` ADD CONSTRAINT `pedidos_compra_comprador_id_fkey` FOREIGN KEY (`comprador_id`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `auth_logs` ADD CONSTRAINT `auth_logs_usuario_id_fkey` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
