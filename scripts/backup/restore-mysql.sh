#!/bin/bash

# ===============================================
# SCRIPT DE RESTORE MySQL - Sistema de Suprimentos  
# ===============================================
# Versão: 1.0.0
# Descrição: Restauração inteligente com validações de segurança
# Suporte: Backup comprimido, verificação de integridade, rollback
# ===============================================

set -euo pipefail

# ===============================================
# CONFIGURAÇÕES PRINCIPAIS
# ===============================================

# Configurações do banco
DB_HOST="${DB_HOST:-172.10.0.6}"
DB_PORT="${DB_PORT:-3306}"
DB_USER="${DB_USER:-grupojhfpbi}"
DB_PASSWORD="${DB_PASSWORD:-PBI@spb2024}"
DB_NAME="${DB_NAME:-ERP_SPB}"

# Configurações do restore
BACKUP_FILE="${1:-}"
CONFIRM_RESTORE="${2:-false}"
FORCE_RESTORE="${3:-false}"
CREATE_SAFETY_BACKUP="${CREATE_SAFETY_BACKUP:-true}"

# ===============================================
# VARIÁVEIS INTERNAS
# ===============================================

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
LOG_FILE="/tmp/restore_${DB_NAME}_${TIMESTAMP}.log"
LOCK_FILE="/tmp/mysql_restore_${DB_NAME}.lock"
SAFETY_BACKUP_FILE=""

# ===============================================
# FUNÇÕES UTILITÁRIAS
# ===============================================

log() {
    local level=$1
    shift
    local message="$@"
    local timestamp=$(date '+%Y-%m-%d %H:%M:%S')
    
    echo "[$timestamp] [$level] $message" | tee -a "$LOG_FILE"
    
    case $level in
        ERROR)
            echo "🔴 $message" >&2
            ;;
        WARN)
            echo "🟡 $message" >&2
            ;;
        INFO)
            echo "🔵 $message"
            ;;
        SUCCESS)
            echo "✅ $message"
            ;;
        CRITICAL)
            echo "💥 $message" >&2
            ;;
    esac
}

show_usage() {
    cat << EOF
🔄 RESTORE MySQL - Sistema de Suprimentos

USO:
    $0 <backup_file> [confirm] [force]

PARÂMETROS:
    backup_file    : Caminho para o arquivo de backup (.sql ou .sql.gz)
    confirm        : 'true' para confirmar a operação (obrigatório)
    force          : 'true' para pular verificações de segurança

EXEMPLOS:
    $0 backup_20240811_120000.sql.gz true
    $0 /path/to/backup.sql true false

VARIÁVEIS DE AMBIENTE:
    DB_HOST                 : Host do banco (padrão: 172.10.0.6)
    DB_PORT                 : Porta do banco (padrão: 3306)  
    DB_USER                 : Usuário do banco
    DB_PASSWORD             : Senha do banco
    DB_NAME                 : Nome do banco (padrão: ERP_SPB)
    CREATE_SAFETY_BACKUP    : Criar backup de segurança (padrão: true)

⚠️  ATENÇÃO: Esta operação irá SOBRESCREVER todos os dados no banco!
⚠️  SEMPRE faça um backup antes de executar uma restauração!

EOF
}

cleanup() {
    local exit_code=$?
    
    log "INFO" "Executando cleanup..."
    
    # Remover lock file
    if [[ -f "$LOCK_FILE" ]]; then
        rm -f "$LOCK_FILE"
        log "INFO" "Lock file removido"
    fi
    
    # Em caso de erro, informar sobre backup de segurança
    if [[ $exit_code -ne 0 && -n "$SAFETY_BACKUP_FILE" && -f "$SAFETY_BACKUP_FILE" ]]; then
        log "CRITICAL" "Restauração falhou! Backup de segurança disponível em: $SAFETY_BACKUP_FILE"
        log "CRITICAL" "Para reverter: $0 $SAFETY_BACKUP_FILE true force"
    fi
    
    exit $exit_code
}

check_dependencies() {
    local deps=("mysql" "mysqldump")
    
    for dep in "${deps[@]}"; do
        if ! command -v "$dep" &> /dev/null; then
            log "ERROR" "Dependência não encontrada: $dep"
            return 1
        fi
    done
    
    # Verificar se arquivo de backup existe
    if [[ ! -f "$BACKUP_FILE" ]]; then
        log "ERROR" "Arquivo de backup não encontrado: $BACKUP_FILE"
        return 1
    fi
    
    # Verificar se arquivo não está vazio
    if [[ ! -s "$BACKUP_FILE" ]]; then
        log "ERROR" "Arquivo de backup está vazio: $BACKUP_FILE"
        return 1
    fi
    
    log "SUCCESS" "Dependências verificadas"
    return 0
}

check_lock() {
    if [[ -f "$LOCK_FILE" ]]; then
        local lock_pid=$(cat "$LOCK_FILE" 2>/dev/null || echo "")
        
        if [[ -n "$lock_pid" ]] && kill -0 "$lock_pid" 2>/dev/null; then
            log "ERROR" "Restore já está em execução (PID: $lock_pid)"
            return 1
        else
            log "WARN" "Lock file stale detectado, removendo..."
            rm -f "$LOCK_FILE"
        fi
    fi
    
    # Criar lock file
    echo $$ > "$LOCK_FILE"
    log "INFO" "Lock file criado (PID: $$)"
    return 0
}

test_connection() {
    log "INFO" "Testando conexão com MySQL..."
    
    if ! mysql \
        --host="$DB_HOST" \
        --port="$DB_PORT" \
        --user="$DB_USER" \
        --password="$DB_PASSWORD" \
        --connect-timeout=10 \
        -e "SELECT 1" 2>/dev/null; then
        
        log "ERROR" "Falha na conexão com MySQL"
        return 1
    fi
    
    log "SUCCESS" "Conexão com MySQL estabelecida"
    return 0
}

validate_backup_file() {
    log "INFO" "Validando arquivo de backup..."
    
    local file_size=$(du -h "$BACKUP_FILE" | cut -f1)
    local file_extension="${BACKUP_FILE##*.}"
    
    log "INFO" "Arquivo: $(basename "$BACKUP_FILE")"
    log "INFO" "Tamanho: $file_size"
    log "INFO" "Tipo: $file_extension"
    
    # Verificar integridade se houver arquivo .sha256
    local hash_file="${BACKUP_FILE}.sha256"
    if [[ -f "$hash_file" ]]; then
        log "INFO" "Verificando integridade com SHA256..."
        
        if sha256sum -c "$hash_file" &>/dev/null; then
            log "SUCCESS" "Integridade do arquivo verificada"
        else
            log "ERROR" "Falha na verificação de integridade"
            return 1
        fi
    else
        log "WARN" "Arquivo de hash não encontrado, pulando verificação de integridade"
    fi
    
    # Verificar se é arquivo comprimido
    if [[ "$file_extension" == "gz" ]]; then
        log "INFO" "Verificando arquivo comprimido..."
        
        if ! gzip -t "$BACKUP_FILE" 2>/dev/null; then
            log "ERROR" "Arquivo comprimido está corrompido"
            return 1
        fi
        
        log "SUCCESS" "Arquivo comprimido está íntegro"
    fi
    
    # Verificar conteúdo SQL
    local sql_sample
    if [[ "$file_extension" == "gz" ]]; then
        sql_sample=$(zcat "$BACKUP_FILE" | head -20)
    else
        sql_sample=$(head -20 "$BACKUP_FILE")
    fi
    
    if [[ ! "$sql_sample" =~ "mysqldump" ]] && [[ ! "$sql_sample" =~ "CREATE" ]]; then
        log "ERROR" "Arquivo não parece ser um backup MySQL válido"
        log "INFO" "Amostra do conteúdo:"
        echo "$sql_sample" | head -5
        return 1
    fi
    
    log "SUCCESS" "Arquivo de backup validado"
    return 0
}

get_database_info() {
    log "INFO" "Coletando informações do banco atual..."
    
    # Verificar se banco existe
    local db_exists=$(mysql \
        --host="$DB_HOST" \
        --port="$DB_PORT" \
        --user="$DB_USER" \
        --password="$DB_PASSWORD" \
        -e "SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME='$DB_NAME'" 2>/dev/null | grep -c "$DB_NAME" || echo "0")
    
    if [[ "$db_exists" == "0" ]]; then
        log "WARN" "Banco de dados '$DB_NAME' não existe, será criado"
        return 0
    fi
    
    # Contar tabelas
    local table_count=$(mysql \
        --host="$DB_HOST" \
        --port="$DB_PORT" \
        --user="$DB_USER" \
        --password="$DB_PASSWORD" \
        -e "SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA='$DB_NAME'" 2>/dev/null | tail -n1)
    
    # Obter tamanho do banco
    local db_size=$(mysql \
        --host="$DB_HOST" \
        --port="$DB_PORT" \
        --user="$DB_USER" \
        --password="$DB_PASSWORD" \
        -e "SELECT ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS 'DB Size in MB' FROM information_schema.tables WHERE table_schema='$DB_NAME'" 2>/dev/null | tail -n1)
    
    log "INFO" "Banco atual: $DB_NAME"
    log "INFO" "Tabelas: $table_count"
    log "INFO" "Tamanho: ${db_size}MB"
    
    # Verificar se há dados importantes
    if [[ "$table_count" -gt 0 ]] && [[ "$FORCE_RESTORE" != "true" ]]; then
        log "WARN" "⚠️  Banco contém $table_count tabelas que serão PERDIDAS!"
        log "WARN" "⚠️  Use 'force' como terceiro parâmetro para pular esta verificação"
        
        if [[ "$CREATE_SAFETY_BACKUP" == "true" ]]; then
            log "INFO" "Backup de segurança será criado automaticamente"
        else
            return 1
        fi
    fi
    
    return 0
}

create_safety_backup() {
    if [[ "$CREATE_SAFETY_BACKUP" != "true" ]]; then
        log "INFO" "Backup de segurança desabilitado"
        return 0
    fi
    
    log "INFO" "Criando backup de segurança do banco atual..."
    
    SAFETY_BACKUP_FILE="/tmp/safety_backup_${DB_NAME}_${TIMESTAMP}.sql.gz"
    
    local backup_options=(
        "--host=$DB_HOST"
        "--port=$DB_PORT"
        "--user=$DB_USER"
        "--password=$DB_PASSWORD"
        "--single-transaction"
        "--routines"
        "--triggers"
        "--events"
        "--add-drop-database"
        "--databases"
        "$DB_NAME"
    )
    
    if ! mysqldump "${backup_options[@]}" | gzip > "$SAFETY_BACKUP_FILE"; then
        log "ERROR" "Falha ao criar backup de segurança"
        return 1
    fi
    
    local safety_size=$(du -h "$SAFETY_BACKUP_FILE" | cut -f1)
    log "SUCCESS" "Backup de segurança criado: $(basename "$SAFETY_BACKUP_FILE") ($safety_size)"
    
    return 0
}

perform_restore() {
    log "INFO" "🔄 Iniciando restauração do banco..."
    
    local start_time=$(date +%s)
    local file_extension="${BACKUP_FILE##*.}"
    
    # Preparar comando de restore
    local mysql_options=(
        "--host=$DB_HOST"
        "--port=$DB_PORT"  
        "--user=$DB_USER"
        "--password=$DB_PASSWORD"
        "--default-character-set=utf8mb4"
    )
    
    # Executar restore baseado no tipo de arquivo
    if [[ "$file_extension" == "gz" ]]; then
        log "INFO" "Restaurando backup comprimido..."
        
        if ! zcat "$BACKUP_FILE" | mysql "${mysql_options[@]}"; then
            log "ERROR" "Falha na restauração do backup comprimido"
            return 1
        fi
    else
        log "INFO" "Restaurando backup não comprimido..."
        
        if ! mysql "${mysql_options[@]}" < "$BACKUP_FILE"; then
            log "ERROR" "Falha na restauração do backup"
            return 1
        fi
    fi
    
    local end_time=$(date +%s)
    local duration=$((end_time - start_time))
    
    log "SUCCESS" "Restauração concluída em ${duration}s"
    
    return 0
}

verify_restore() {
    log "INFO" "Verificando restauração..."
    
    # Verificar se banco foi criado/restaurado
    local db_exists=$(mysql \
        --host="$DB_HOST" \
        --port="$DB_PORT" \
        --user="$DB_USER" \
        --password="$DB_PASSWORD" \
        -e "SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME='$DB_NAME'" 2>/dev/null | grep -c "$DB_NAME" || echo "0")
    
    if [[ "$db_exists" == "0" ]]; then
        log "ERROR" "Banco de dados não foi criado/restaurado"
        return 1
    fi
    
    # Contar tabelas restauradas
    local table_count=$(mysql \
        --host="$DB_HOST" \
        --port="$DB_PORT" \
        --user="$DB_USER" \
        --password="$DB_PASSWORD" \
        -e "SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA='$DB_NAME'" 2>/dev/null | tail -n1)
    
    if [[ "$table_count" -eq 0 ]]; then
        log "ERROR" "Nenhuma tabela encontrada após restauração"
        return 1
    fi
    
    log "SUCCESS" "Verificação concluída: $table_count tabelas restauradas"
    
    # Verificar algumas tabelas críticas se conhecidas
    local critical_tables=("usuarios" "solicitacoes" "centros_custo")
    local found_tables=0
    
    for table in "${critical_tables[@]}"; do
        local table_exists=$(mysql \
            --host="$DB_HOST" \
            --port="$DB_PORT" \
            --user="$DB_USER" \
            --password="$DB_PASSWORD" \
            -e "SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA='$DB_NAME' AND TABLE_NAME='$table'" 2>/dev/null | tail -n1)
        
        if [[ "$table_exists" == "1" ]]; then
            found_tables=$((found_tables + 1))
            log "INFO" "✓ Tabela crítica encontrada: $table"
        fi
    done
    
    if [[ $found_tables -gt 0 ]]; then
        log "SUCCESS" "Tabelas críticas verificadas: $found_tables/${#critical_tables[@]}"
    fi
    
    return 0
}

generate_restore_report() {
    local status="$1"
    local report_file="/tmp/restore_report_${DB_NAME}_${TIMESTAMP}.json"
    
    local backup_size="0"
    local backup_hash="null"
    
    if [[ -f "$BACKUP_FILE" ]]; then
        backup_size=$(stat -f%z "$BACKUP_FILE" 2>/dev/null || stat -c%s "$BACKUP_FILE")
        
        local hash_file="${BACKUP_FILE}.sha256"
        if [[ -f "$hash_file" ]]; then
            backup_hash=$(cut -d' ' -f1 "$hash_file" 2>/dev/null || echo "null")
        fi
    fi
    
    local table_count="0"
    if [[ "$status" == "success" ]]; then
        table_count=$(mysql \
            --host="$DB_HOST" \
            --port="$DB_PORT" \
            --user="$DB_USER" \
            --password="$DB_PASSWORD" \
            -e "SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA='$DB_NAME'" 2>/dev/null | tail -n1 || echo "0")
    fi
    
    cat > "$report_file" <<EOF
{
    "restore_info": {
        "timestamp": "$TIMESTAMP",
        "database": "$DB_NAME",
        "host": "$DB_HOST:$DB_PORT",
        "status": "$status",
        "backup_file": "$(basename "$BACKUP_FILE")",
        "backup_size_bytes": $backup_size,
        "backup_hash": "$backup_hash",
        "tables_restored": $table_count,
        "safety_backup": "$([[ -n "$SAFETY_BACKUP_FILE" ]] && basename "$SAFETY_BACKUP_FILE" || echo "none")",
        "log_file": "$(basename "$LOG_FILE")"
    },
    "system_info": {
        "hostname": "$(hostname)",
        "user": "$(whoami)", 
        "script_version": "1.0.0",
        "restore_time": "$(date -Iseconds)"
    }
}
EOF
    
    log "INFO" "Relatório de restauração gerado: $(basename "$report_file")"
}

# ===============================================
# FUNÇÃO PRINCIPAL
# ===============================================

main() {
    # Verificar parâmetros
    if [[ -z "$BACKUP_FILE" ]] || [[ "$CONFIRM_RESTORE" != "true" ]]; then
        show_usage
        exit 1
    fi
    
    log "INFO" "=== INICIANDO RESTORE MySQL ==="
    log "INFO" "Backup: $(basename "$BACKUP_FILE")"
    log "INFO" "Banco: $DB_NAME"
    log "INFO" "Host: $DB_HOST:$DB_PORT"
    log "INFO" "Timestamp: $TIMESTAMP"
    
    # Confirmação final
    if [[ "$FORCE_RESTORE" != "true" ]]; then
        echo ""
        echo "💥 ATENÇÃO: Esta operação irá SOBRESCREVER todos os dados em '$DB_NAME'"
        echo "💥 Host: $DB_HOST:$DB_PORT"
        echo "💥 Backup: $(basename "$BACKUP_FILE")"
        echo ""
        echo "⚠️  Esta ação é IRREVERSÍVEL!"
        echo "⚠️  Você tem certeza que deseja continuar?"
        echo ""
        echo "Digite 'CONFIRMO' para prosseguir (maiúsculo):"
        
        read -r user_confirmation
        
        if [[ "$user_confirmation" != "CONFIRMO" ]]; then
            log "INFO" "Operação cancelada pelo usuário"
            exit 0
        fi
        
        log "INFO" "Confirmação recebida, prosseguindo..."
    else
        log "WARN" "Modo FORCE ativo - pulando confirmações"
    fi
    
    # Verificações pré-restore
    if ! check_dependencies; then
        log "ERROR" "Dependências não atendidas"
        exit 1
    fi
    
    if ! check_lock; then
        log "ERROR" "Restore já em execução"
        exit 1  
    fi
    
    if ! test_connection; then
        log "ERROR" "Falha na conexão com banco"
        exit 1
    fi
    
    if ! validate_backup_file; then
        log "ERROR" "Arquivo de backup inválido"
        exit 1
    fi
    
    if ! get_database_info; then
        log "ERROR" "Falha ao analisar banco atual"
        exit 1
    fi
    
    # Criar backup de segurança se habilitado
    if ! create_safety_backup; then
        log "ERROR" "Falha ao criar backup de segurança"
        exit 1
    fi
    
    # Executar restore
    if ! perform_restore; then
        log "ERROR" "Falha na restauração"
        exit 1
    fi
    
    # Verificar resultado
    if ! verify_restore; then
        log "ERROR" "Falha na verificação pós-restore"
        exit 1
    fi
    
    # Cleanup do backup de segurança temporário (manter por ora)
    if [[ -n "$SAFETY_BACKUP_FILE" && -f "$SAFETY_BACKUP_FILE" ]]; then
        log "INFO" "Backup de segurança mantido em: $SAFETY_BACKUP_FILE"
        log "INFO" "Remova manualmente após confirmar que tudo está funcionando"
    fi
    
    log "SUCCESS" "=== RESTORE CONCLUÍDO COM SUCESSO ==="
    
    generate_restore_report "success"
    
    return 0
}

# ===============================================
# SETUP E EXECUÇÃO
# ===============================================

# Trap para cleanup
trap cleanup EXIT INT TERM

# Executar função principal
if main "$@"; then
    log "SUCCESS" "Script concluído com sucesso"
    exit 0
else
    log "ERROR" "Script falhou"
    exit 1
fi