#!/bin/bash

# ===============================================
# SCRIPT DE BACKUP MySQL - Sistema de Suprimentos
# ===============================================
# Versão: 1.0.0
# Descrição: Backup completo com validação de integridade
# Suporte: Backup local, compressão, rotação automática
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

# Configurações do backup
BACKUP_DIR="${BACKUP_DIR:-./backups/mysql}"
RETENTION_DAYS="${RETENTION_DAYS:-30}"
COMPRESS_BACKUP="${COMPRESS_BACKUP:-true}"
VERIFY_BACKUP="${VERIFY_BACKUP:-true}"
WEBHOOK_URL="${WEBHOOK_URL:-}"

# Configurações avançadas
MAX_BACKUP_SIZE_GB="${MAX_BACKUP_SIZE_GB:-50}"
PARALLEL_THREADS="${PARALLEL_THREADS:-4}"
LOCK_TIMEOUT="${LOCK_TIMEOUT:-300}"

# ===============================================
# VARIÁVEIS INTERNAS
# ===============================================

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/${DB_NAME}_backup_${TIMESTAMP}.sql"
BACKUP_COMPRESSED="$BACKUP_FILE.gz"
LOG_FILE="$BACKUP_DIR/backup_${TIMESTAMP}.log"
LOCK_FILE="/tmp/mysql_backup_${DB_NAME}.lock"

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
            echo "🔴 $message"
            ;;
        WARN)
            echo "🟡 $message"
            ;;
        INFO)
            echo "🔵 $message"
            ;;
        SUCCESS)
            echo "✅ $message"
            ;;
    esac
}

cleanup() {
    local exit_code=$?
    
    log "INFO" "Executando cleanup..."
    
    # Remover lock file
    if [[ -f "$LOCK_FILE" ]]; then
        rm -f "$LOCK_FILE"
        log "INFO" "Lock file removido"
    fi
    
    # Se backup falhou, remover arquivos parciais
    if [[ $exit_code -ne 0 ]]; then
        log "WARN" "Backup falhou, removendo arquivos parciais..."
        [[ -f "$BACKUP_FILE" ]] && rm -f "$BACKUP_FILE"
        [[ -f "$BACKUP_COMPRESSED" ]] && rm -f "$BACKUP_COMPRESSED"
    fi
    
    exit $exit_code
}

check_dependencies() {
    local deps=("mysqldump" "mysql" "gzip" "sha256sum")
    
    if [[ "$COMPRESS_BACKUP" == "true" ]]; then
        deps+=("gzip")
    fi
    
    for dep in "${deps[@]}"; do
        if ! command -v "$dep" &> /dev/null; then
            log "ERROR" "Dependência não encontrada: $dep"
            return 1
        fi
    done
    
    log "SUCCESS" "Todas as dependências verificadas"
    return 0
}

check_lock() {
    if [[ -f "$LOCK_FILE" ]]; then
        local lock_pid=$(cat "$LOCK_FILE" 2>/dev/null || echo "")
        
        if [[ -n "$lock_pid" ]] && kill -0 "$lock_pid" 2>/dev/null; then
            log "ERROR" "Backup já está em execução (PID: $lock_pid)"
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

check_disk_space() {
    local backup_dir_parent=$(dirname "$BACKUP_DIR")
    local available_gb=$(df "$backup_dir_parent" | awk 'NR==2 {print int($4/1024/1024)}')
    local required_gb=$((MAX_BACKUP_SIZE_GB + 5)) # Buffer de 5GB
    
    if [[ $available_gb -lt $required_gb ]]; then
        log "ERROR" "Espaço insuficiente. Disponível: ${available_gb}GB, Necessário: ${required_gb}GB"
        return 1
    fi
    
    log "INFO" "Espaço em disco verificado: ${available_gb}GB disponível"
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
        -e "SELECT 1" "$DB_NAME" &> /dev/null; then
        
        log "ERROR" "Falha na conexão com MySQL"
        return 1
    fi
    
    log "SUCCESS" "Conexão com MySQL estabelecida"
    return 0
}

create_backup() {
    log "INFO" "Iniciando backup do banco $DB_NAME..."
    
    local start_time=$(date +%s)
    
    # Opções do mysqldump
    local dump_options=(
        "--host=$DB_HOST"
        "--port=$DB_PORT"
        "--user=$DB_USER"
        "--password=$DB_PASSWORD"
        "--single-transaction"
        "--routines"
        "--triggers"
        "--events"
        "--add-drop-database"
        "--add-drop-table"
        "--complete-insert"
        "--disable-keys"
        "--extended-insert"
        "--quick"
        "--lock-tables=false"
        "--hex-blob"
        "--default-character-set=utf8mb4"
        "--databases"
        "$DB_NAME"
    )
    
    # Executar backup
    if ! mysqldump "${dump_options[@]}" > "$BACKUP_FILE"; then
        log "ERROR" "Falha ao criar backup"
        return 1
    fi
    
    local end_time=$(date +%s)
    local duration=$((end_time - start_time))
    local backup_size=$(du -h "$BACKUP_FILE" | cut -f1)
    
    log "SUCCESS" "Backup criado com sucesso"
    log "INFO" "Arquivo: $BACKUP_FILE"
    log "INFO" "Tamanho: $backup_size"
    log "INFO" "Tempo: ${duration}s"
    
    return 0
}

compress_backup() {
    if [[ "$COMPRESS_BACKUP" != "true" ]]; then
        log "INFO" "Compressão desabilitada"
        return 0
    fi
    
    log "INFO" "Comprimindo backup..."
    
    local start_time=$(date +%s)
    local original_size=$(du -h "$BACKUP_FILE" | cut -f1)
    
    if ! gzip "$BACKUP_FILE"; then
        log "ERROR" "Falha na compressão"
        return 1
    fi
    
    local end_time=$(date +%s)
    local duration=$((end_time - start_time))
    local compressed_size=$(du -h "$BACKUP_COMPRESSED" | cut -f1)
    
    # Calcular taxa de compressão
    local original_bytes=$(stat -f%z "$BACKUP_COMPRESSED" 2>/dev/null || stat -c%s "$BACKUP_COMPRESSED")
    local original_uncompressed=$(zcat "$BACKUP_COMPRESSED" | wc -c)
    local compression_ratio=$(echo "scale=1; $original_bytes * 100 / $original_uncompressed" | bc -l 2>/dev/null || echo "N/A")
    
    log "SUCCESS" "Backup comprimido"
    log "INFO" "Tamanho original: $original_size"
    log "INFO" "Tamanho comprimido: $compressed_size"
    log "INFO" "Taxa de compressão: ${compression_ratio}%"
    log "INFO" "Tempo de compressão: ${duration}s"
    
    return 0
}

verify_backup() {
    if [[ "$VERIFY_BACKUP" != "true" ]]; then
        log "INFO" "Verificação desabilitada"
        return 0
    fi
    
    log "INFO" "Verificando integridade do backup..."
    
    local backup_to_verify="$BACKUP_FILE"
    
    if [[ "$COMPRESS_BACKUP" == "true" ]]; then
        backup_to_verify="$BACKUP_COMPRESSED"
        
        # Verificar se arquivo comprimido está íntegro
        if ! gzip -t "$backup_to_verify"; then
            log "ERROR" "Backup comprimido está corrompido"
            return 1
        fi
        
        log "INFO" "Integridade do arquivo comprimido verificada"
    fi
    
    # Gerar hash de integridade
    local hash_file="${backup_to_verify}.sha256"
    
    if ! sha256sum "$backup_to_verify" > "$hash_file"; then
        log "ERROR" "Falha ao gerar hash de integridade"
        return 1
    fi
    
    log "SUCCESS" "Hash de integridade gerado: $(basename "$hash_file")"
    
    # Verificar se o backup contém dados válidos
    local sql_content
    if [[ "$COMPRESS_BACKUP" == "true" ]]; then
        sql_content=$(zcat "$backup_to_verify" | head -20)
    else
        sql_content=$(head -20 "$backup_to_verify")
    fi
    
    if [[ ! "$sql_content" =~ "CREATE DATABASE" ]] && [[ ! "$sql_content" =~ "mysqldump" ]]; then
        log "ERROR" "Backup não contém estrutura SQL válida"
        return 1
    fi
    
    log "SUCCESS" "Estrutura SQL verificada"
    
    # Teste de restauração em banco temporário (opcional)
    if [[ "${FULL_VERIFICATION:-false}" == "true" ]]; then
        test_restore_backup "$backup_to_verify"
    fi
    
    return 0
}

test_restore_backup() {
    local backup_file="$1"
    local test_db="${DB_NAME}_test_restore_$$"
    
    log "INFO" "Executando teste de restauração no banco temporário..."
    
    # Criar banco temporário
    if ! mysql --host="$DB_HOST" --port="$DB_PORT" --user="$DB_USER" --password="$DB_PASSWORD" \
        -e "CREATE DATABASE \`$test_db\`" 2>/dev/null; then
        log "WARN" "Falha ao criar banco temporário para teste"
        return 0 # Não falhar o backup por isso
    fi
    
    # Tentar restaurar
    local restore_success=false
    
    if [[ "$COMPRESS_BACKUP" == "true" ]]; then
        if zcat "$backup_file" | mysql --host="$DB_HOST" --port="$DB_PORT" \
            --user="$DB_USER" --password="$DB_PASSWORD" "$test_db" 2>/dev/null; then
            restore_success=true
        fi
    else
        if mysql --host="$DB_HOST" --port="$DB_PORT" \
            --user="$DB_USER" --password="$DB_PASSWORD" "$test_db" < "$backup_file" 2>/dev/null; then
            restore_success=true
        fi
    fi
    
    # Verificar se restauração contém dados
    if [[ "$restore_success" == "true" ]]; then
        local table_count=$(mysql --host="$DB_HOST" --port="$DB_PORT" \
            --user="$DB_USER" --password="$DB_PASSWORD" "$test_db" \
            -e "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='$test_db'" 2>/dev/null | tail -n1)
        
        if [[ "$table_count" -gt 0 ]]; then
            log "SUCCESS" "Teste de restauração bem-sucedido ($table_count tabelas)"
        else
            log "WARN" "Teste de restauração não encontrou tabelas"
        fi
    else
        log "WARN" "Falha no teste de restauração"
    fi
    
    # Limpar banco temporário
    mysql --host="$DB_HOST" --port="$DB_PORT" --user="$DB_USER" --password="$DB_PASSWORD" \
        -e "DROP DATABASE IF EXISTS \`$test_db\`" 2>/dev/null || true
    
    return 0
}

rotate_old_backups() {
    log "INFO" "Executando rotação de backups antigos..."
    
    if [[ ! -d "$BACKUP_DIR" ]]; then
        log "WARN" "Diretório de backup não existe: $BACKUP_DIR"
        return 0
    fi
    
    local deleted_count=0
    local total_size_freed=0
    
    # Encontrar backups antigos
    while IFS= read -r -d '' backup_file; do
        if [[ -f "$backup_file" ]]; then
            local file_size=$(stat -f%z "$backup_file" 2>/dev/null || stat -c%s "$backup_file")
            rm -f "$backup_file"
            
            # Remover hash associado se existir
            [[ -f "${backup_file}.sha256" ]] && rm -f "${backup_file}.sha256"
            
            deleted_count=$((deleted_count + 1))
            total_size_freed=$((total_size_freed + file_size))
            
            log "INFO" "Removido: $(basename "$backup_file")"
        fi
    done < <(find "$BACKUP_DIR" -name "${DB_NAME}_backup_*.sql*" -type f -mtime "+$RETENTION_DAYS" -print0 2>/dev/null || true)
    
    if [[ $deleted_count -gt 0 ]]; then
        local size_freed_mb=$((total_size_freed / 1024 / 1024))
        log "SUCCESS" "Rotação concluída: $deleted_count arquivos removidos, ${size_freed_mb}MB liberados"
    else
        log "INFO" "Nenhum backup antigo encontrado para remoção"
    fi
    
    return 0
}

send_notification() {
    local status="$1"
    local message="$2"
    
    if [[ -z "$WEBHOOK_URL" ]]; then
        return 0
    fi
    
    local color
    local emoji
    
    case $status in
        "success")
            color="#00FF00"
            emoji="✅"
            ;;
        "error")
            color="#FF0000"
            emoji="❌"
            ;;
        "warning")
            color="#FFA500"
            emoji="⚠️"
            ;;
        *)
            color="#0000FF"
            emoji="ℹ️"
            ;;
    esac
    
    local payload=$(cat <<EOF
{
    "text": "$emoji Backup MySQL - Sistema de Suprimentos",
    "attachments": [
        {
            "color": "$color",
            "fields": [
                {
                    "title": "Status",
                    "value": "$status",
                    "short": true
                },
                {
                    "title": "Banco",
                    "value": "$DB_NAME",
                    "short": true
                },
                {
                    "title": "Servidor",
                    "value": "$DB_HOST:$DB_PORT",
                    "short": true
                },
                {
                    "title": "Timestamp",
                    "value": "$(date)",
                    "short": true
                },
                {
                    "title": "Detalhes",
                    "value": "$message",
                    "short": false
                }
            ]
        }
    ]
}
EOF
    )
    
    curl -X POST \
        -H "Content-Type: application/json" \
        -d "$payload" \
        "$WEBHOOK_URL" \
        --silent \
        --max-time 30 || true
}

generate_report() {
    local backup_file="$1"
    local status="$2"
    
    local report_file="$BACKUP_DIR/backup_report_${TIMESTAMP}.json"
    
    local file_size="0"
    local file_hash="null"
    
    if [[ -f "$backup_file" ]]; then
        file_size=$(stat -f%z "$backup_file" 2>/dev/null || stat -c%s "$backup_file")
        
        if [[ -f "${backup_file}.sha256" ]]; then
            file_hash=$(cut -d' ' -f1 "${backup_file}.sha256" 2>/dev/null || echo "null")
        fi
    fi
    
    cat > "$report_file" <<EOF
{
    "backup_info": {
        "timestamp": "$TIMESTAMP",
        "database": "$DB_NAME",
        "host": "$DB_HOST:$DB_PORT",
        "status": "$status",
        "backup_file": "$(basename "$backup_file")",
        "file_size_bytes": $file_size,
        "compressed": $([[ "$COMPRESS_BACKUP" == "true" ]] && echo "true" || echo "false"),
        "verified": $([[ "$VERIFY_BACKUP" == "true" ]] && echo "true" || echo "false"),
        "sha256": "$file_hash",
        "retention_days": $RETENTION_DAYS,
        "log_file": "$(basename "$LOG_FILE")"
    },
    "system_info": {
        "hostname": "$(hostname)",
        "user": "$(whoami)",
        "script_version": "1.0.0",
        "start_time": "$(date -Iseconds)",
        "disk_usage": "$(df -h "$BACKUP_DIR" 2>/dev/null | awk 'NR==2 {print $5}' || echo 'N/A')"
    }
}
EOF
    
    log "INFO" "Relatório gerado: $(basename "$report_file")"
}

# ===============================================
# FUNÇÃO PRINCIPAL
# ===============================================

main() {
    local final_status="success"
    local final_message="Backup concluído com sucesso"
    local backup_file_final="$BACKUP_FILE"
    
    log "INFO" "=== INICIANDO BACKUP MySQL ==="
    log "INFO" "Banco: $DB_NAME"
    log "INFO" "Host: $DB_HOST:$DB_PORT"
    log "INFO" "Timestamp: $TIMESTAMP"
    
    # Criar diretório de backup se não existir
    mkdir -p "$BACKUP_DIR"
    
    # Verificações pré-backup
    if ! check_dependencies; then
        final_status="error"
        final_message="Dependências não atendidas"
        exit 1
    fi
    
    if ! check_lock; then
        final_status="error"
        final_message="Backup já em execução"
        exit 1
    fi
    
    if ! check_disk_space; then
        final_status="error"
        final_message="Espaço em disco insuficiente"
        exit 1
    fi
    
    if ! test_connection; then
        final_status="error"
        final_message="Falha na conexão com banco"
        exit 1
    fi
    
    # Executar backup
    if ! create_backup; then
        final_status="error"
        final_message="Falha na criação do backup"
        exit 1
    fi
    
    # Comprimir se habilitado
    if ! compress_backup; then
        final_status="error"
        final_message="Falha na compressão"
        exit 1
    fi
    
    # Atualizar caminho do arquivo final
    if [[ "$COMPRESS_BACKUP" == "true" ]]; then
        backup_file_final="$BACKUP_COMPRESSED"
    fi
    
    # Verificar integridade
    if ! verify_backup; then
        final_status="warning"
        final_message="Backup criado mas falha na verificação"
    fi
    
    # Rotação de backups antigos
    rotate_old_backups
    
    # Estatísticas finais
    local final_size=$(du -h "$backup_file_final" | cut -f1)
    log "SUCCESS" "=== BACKUP CONCLUÍDO ==="
    log "INFO" "Arquivo final: $(basename "$backup_file_final")"
    log "INFO" "Tamanho final: $final_size"
    
    final_message="Backup criado: $(basename "$backup_file_final") ($final_size)"
    
    return 0
}

# ===============================================
# SETUP E EXECUÇÃO
# ===============================================

# Trap para cleanup
trap cleanup EXIT INT TERM

# Executar função principal
if main "$@"; then
    send_notification "success" "$final_message"
    generate_report "$backup_file_final" "success"
    log "SUCCESS" "Script concluído com sucesso"
    exit 0
else
    send_notification "error" "$final_message"
    generate_report "$backup_file_final" "error"
    log "ERROR" "Script falhou"
    exit 1
fi