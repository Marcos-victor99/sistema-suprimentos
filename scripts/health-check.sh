#!/bin/bash

# ============================================================================
# Sistema de Suprimentos - Health Check Script  
# Diagnóstico rápido para verificar status da aplicação
# ============================================================================

echo "🔍 Sistema de Suprimentos - Diagnóstico de Saúde"
echo "================================================"
echo

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para verificações
check_status() {
    local name=$1
    local command=$2
    local expected_code=${3:-0}
    
    echo -n "🔹 $name: "
    
    if eval "$command" &>/dev/null; then
        echo -e "${GREEN}✅ OK${NC}"
        return 0
    else
        echo -e "${RED}❌ FALHA${NC}"
        return 1
    fi
}

check_port() {
    local port=$1
    local name=$2
    
    echo -n "🌐 $name (porta $port): "
    
    if curl -s --max-time 3 "http://localhost:$port" >/dev/null; then
        echo -e "${GREEN}✅ Respondendo${NC}"
        return 0
    else
        echo -e "${RED}❌ Não responde${NC}"
        return 1
    fi
}

# 1. Verificar dependências básicas
echo "1. 📦 Dependências Básicas"
echo "-------------------------"
check_status "Node.js" "node --version"
check_status "NPM" "npm --version"
check_status "Diretório do projeto" "test -f package.json"
echo

# 2. Verificar processo do servidor
echo "2. 🖥️ Processo do Servidor"  
echo "-------------------------"
if ps aux | grep -E "vite|dev" | grep -v grep &>/dev/null; then
    echo -e "🔹 Processo Vite: ${GREEN}✅ Rodando${NC}"
    echo "   $(ps aux | grep -E 'vite.*8080' | grep -v grep | awk '{print "   PID: "$2" | Comando: "$11" "$12" "$13}')"
else
    echo -e "🔹 Processo Vite: ${RED}❌ Não encontrado${NC}"
    echo "   Execute: npm run dev"
fi
echo

# 3. Verificar portas
echo "3. 🌐 Conectividade de Rede"
echo "--------------------------"
check_port 8080 "Servidor Principal (Vite)"
check_port 8081 "Porta Alternativa"
echo

# 4. Verificar arquivos críticos
echo "4. 📁 Arquivos Críticos"
echo "----------------------"
check_status "main.tsx" "test -f src/main.tsx"
check_status "globals.css" "test -f src/globals.css"
check_status "package.json" "test -f package.json"
check_status "vite.config.ts" "test -f vite.config.ts"
check_status "tsconfig.json" "test -f tsconfig.json"
echo

# 5. Verificar estrutura de pastas
echo "5. 📂 Estrutura do Projeto"
echo "-------------------------"
check_status "src/components" "test -d src/components"
check_status "src/pages" "test -d src/pages"
check_status "src/routing" "test -d src/routing" 
check_status "src/shared" "test -d src/shared"
check_status "src/design-system" "test -d src/design-system"
echo

# 6. Verificar módulos node
echo "6. 📚 Módulos Node"
echo "-----------------"
check_status "node_modules" "test -d node_modules"
check_status "React" "test -d node_modules/react"
check_status "Vite" "test -d node_modules/vite" 
check_status "TypeScript" "test -d node_modules/typescript"
echo

# 7. Teste de conectividade HTTP
echo "7. 🌍 Teste HTTP Detalhado"
echo "-------------------------"

if curl -s --max-time 5 "http://localhost:8080" >/dev/null; then
    echo -e "🔹 Status HTTP: ${GREEN}✅ Servidor respondendo${NC}"
    
    # Verificar se retorna HTML válido
    if curl -s "http://localhost:8080" | grep -q "<!doctype html>"; then
        echo -e "🔹 Conteúdo HTML: ${GREEN}✅ HTML válido retornado${NC}"
    else
        echo -e "🔹 Conteúdo HTML: ${YELLOW}⚠️  Resposta não é HTML válido${NC}"
    fi
    
    # Verificar título da página
    TITLE=$(curl -s "http://localhost:8080" | grep -o '<title>[^<]*</title>' | sed 's/<[^>]*>//g')
    if [ -n "$TITLE" ]; then
        echo -e "🔹 Título da página: ${GREEN}✅ '$TITLE'${NC}"
    else
        echo -e "🔹 Título da página: ${YELLOW}⚠️  Não encontrado${NC}"
    fi
    
    # Verificar elemento root
    if curl -s "http://localhost:8080" | grep -q 'id="root"'; then
        echo -e "🔹 Elemento #root: ${GREEN}✅ Presente${NC}"
    else
        echo -e "🔹 Elemento #root: ${RED}❌ Não encontrado${NC}"
    fi
    
else
    echo -e "🔹 Status HTTP: ${RED}❌ Servidor não responde na porta 8080${NC}"
    echo -e "🔹 Solução: Execute ${YELLOW}npm run dev${NC}"
fi
echo

# 8. Resumo e recomendações
echo "8. 📋 Resumo e Recomendações"
echo "=============================" 

echo -e "${BLUE}URLs de Acesso:${NC}"
echo "  • Principal: http://localhost:8080/"
echo "  • Público:   http://localhost:8080/solicitar"
echo "  • Tracker:   http://localhost:8080/rastrear"
echo

echo -e "${BLUE}Comandos Úteis:${NC}"
echo "  • Iniciar: npm run dev"
echo "  • Build:   npm run build"
echo "  • Lint:    npm run lint"
echo "  • Test:    npm run typecheck"
echo

# Status final
if curl -s --max-time 3 "http://localhost:8080" >/dev/null; then
    echo -e "${GREEN}🎉 APLICAÇÃO ESTÁ FUNCIONANDO!${NC}"
    echo -e "${GREEN}   Acesse: http://localhost:8080/${NC}"
else
    echo -e "${RED}🚨 APLICAÇÃO NÃO ESTÁ RESPONDENDO${NC}"
    echo -e "${YELLOW}   Execute: npm run dev${NC}"
fi

echo
echo "================================================"
echo "Diagnóstico concluído em $(date)"