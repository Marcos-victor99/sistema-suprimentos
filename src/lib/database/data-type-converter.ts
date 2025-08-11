// Utilitários para Conversão de Tipos de Dados
// PostgreSQL → MySQL conversions

export class DataTypeConverter {
  
  /**
   * Converte UUID do PostgreSQL para CHAR(36) do MySQL
   * PostgreSQL: UUID format (36 chars with hyphens)
   * MySQL: CHAR(36) format (mesmo formato, mas storage diferente)
   */
  static convertUUID(uuid: string | null): string | null {
    if (!uuid) return null
    
    // Validar formato UUID
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    
    if (!uuidRegex.test(uuid)) {
      throw new Error(`UUID inválido: ${uuid}`)
    }
    
    return uuid.toLowerCase()
  }

  /**
   * Converte JSONB do PostgreSQL para JSON do MySQL
   * PostgreSQL: JSONB (binary JSON, mais eficiente)
   * MySQL: JSON (text-based JSON)
   */
  static convertJSONB(jsonb: any): any {
    if (jsonb === null || jsonb === undefined) return null
    
    // Se já é um objeto, serializar para string e depois parseser de volta
    // (garante formato JSON válido)
    try {
      if (typeof jsonb === 'string') {
        // Já é string JSON, validar parse
        const parsed = JSON.parse(jsonb)
        return parsed
      } else {
        // É objeto, converter para JSON válido
        return JSON.parse(JSON.stringify(jsonb))
      }
    } catch (error) {
      console.warn(`Erro ao converter JSONB: ${jsonb}`, error)
      return null
    }
  }

  /**
   * Converte TIMESTAMP WITH TIME ZONE do PostgreSQL para DATETIME do MySQL
   * PostgreSQL: TIMESTAMPTZ (com timezone)
   * MySQL: DATETIME (sem timezone, sempre UTC)
   */
  static convertTimestamp(timestamp: string | Date | null): Date | null {
    if (!timestamp) return null
    
    try {
      const date = new Date(timestamp)
      
      // Verificar se é uma data válida
      if (isNaN(date.getTime())) {
        throw new Error(`Timestamp inválido: ${timestamp}`)
      }
      
      return date
    } catch (error) {
      console.warn(`Erro ao converter timestamp: ${timestamp}`, error)
      return null
    }
  }

  /**
   * Converte ARRAY do PostgreSQL para JSON do MySQL
   * PostgreSQL: ARRAY (tipo nativo de array)
   * MySQL: JSON (array armazenado como JSON)
   */
  static convertArray(array: any[] | string | null): any[] | null {
    if (!array) return null
    
    try {
      if (Array.isArray(array)) {
        return array
      }
      
      if (typeof array === 'string') {
        // PostgreSQL às vezes retorna arrays como string
        // Ex: "{item1,item2,item3}" ou '["item1","item2","item3"]'
        
        // Formato PostgreSQL array literal
        if (array.startsWith('{') && array.endsWith('}')) {
          const items = array.slice(1, -1).split(',')
          return items.map(item => item.trim().replace(/^"(.*)"$/, '$1'))
        }
        
        // Formato JSON array
        if (array.startsWith('[') && array.endsWith(']')) {
          return JSON.parse(array)
        }
        
        // Single value
        return [array]
      }
      
      return null
    } catch (error) {
      console.warn(`Erro ao converter array: ${array}`, error)
      return null
    }
  }

  /**
   * Converte NUMERIC/DECIMAL do PostgreSQL para DECIMAL do MySQL
   * Ambos suportam precisão alta, mas formato pode variar
   */
  static convertDecimal(decimal: string | number | null): number | null {
    if (decimal === null || decimal === undefined) return null
    
    try {
      const num = typeof decimal === 'string' ? parseFloat(decimal) : decimal
      
      if (isNaN(num)) {
        throw new Error(`Decimal inválido: ${decimal}`)
      }
      
      // Arredondar para 2 casas decimais para valores monetários
      return Math.round(num * 100) / 100
    } catch (error) {
      console.warn(`Erro ao converter decimal: ${decimal}`, error)
      return null
    }
  }

  /**
   * Converte ENUM do PostgreSQL para ENUM do MySQL
   * Ambos suportam ENUMs, mas precisa validar valores
   */
  static convertEnum<T extends string>(value: string | null, validValues: readonly T[]): T | null {
    if (!value) return null
    
    const validValue = validValues.find(v => v === value)
    if (!validValue) {
      console.warn(`Valor de enum inválido: ${value}. Valores válidos: ${validValues.join(', ')}`)
      return validValues[0] // Valor padrão
    }
    
    return validValue
  }

  /**
   * Converte TEXT do PostgreSQL para TEXT/LONGTEXT do MySQL
   * PostgreSQL: TEXT (tamanho ilimitado)
   * MySQL: TEXT (65KB) ou LONGTEXT (4GB)
   */
  static convertText(text: string | null, maxLength?: number): string | null {
    if (!text) return null
    
    if (maxLength && text.length > maxLength) {
      console.warn(`Texto truncado de ${text.length} para ${maxLength} caracteres`)
      return text.substring(0, maxLength)
    }
    
    return text
  }

  /**
   * Converte BOOLEAN do PostgreSQL para BOOLEAN do MySQL
   * PostgreSQL: TRUE/FALSE, t/f, 1/0, yes/no
   * MySQL: 1/0, TRUE/FALSE
   */
  static convertBoolean(value: any): boolean {
    if (typeof value === 'boolean') return value
    if (typeof value === 'string') {
      const lower = value.toLowerCase()
      return ['true', 't', '1', 'yes', 'y', 'on'].includes(lower)
    }
    if (typeof value === 'number') return value !== 0
    
    return false // Valor padrão
  }

  /**
   * Converte dados de endereço (estrutura comum no sistema)
   */
  static convertEnderecoData(endereco: any): any {
    if (!endereco) return null
    
    const converted = this.convertJSONB(endereco)
    
    // Estrutura esperada do endereço
    const expectedFields = ['logradouro', 'numero', 'complemento', 'bairro', 'cidade', 'estado', 'cep']
    const result: any = {}
    
    expectedFields.forEach(field => {
      if (converted && converted[field] !== undefined) {
        result[field] = String(converted[field])
      }
    })
    
    return Object.keys(result).length > 0 ? result : null
  }

  /**
   * Converte dados bancários (estrutura comum no sistema)
   */
  static convertDadosBancarios(dados: any): any {
    if (!dados) return null
    
    const converted = this.convertJSONB(dados)
    
    // Estrutura esperada dos dados bancários
    const expectedFields = ['banco', 'agencia', 'conta', 'tipo_conta', 'titular']
    const result: any = {}
    
    expectedFields.forEach(field => {
      if (converted && converted[field] !== undefined) {
        result[field] = String(converted[field])
      }
    })
    
    return Object.keys(result).length > 0 ? result : null
  }

  /**
   * Batch converter para múltiplos registros
   */
  static batchConvert<T>(
    records: T[],
    converterFn: (record: T) => T,
    batchSize: number = 100
  ): T[] {
    const results: T[] = []
    
    for (let i = 0; i < records.length; i += batchSize) {
      const batch = records.slice(i, i + batchSize)
      const convertedBatch = batch.map(record => {
        try {
          return converterFn(record)
        } catch (error) {
          console.warn(`Erro ao converter registro ${i}:`, error)
          return record // Retornar original em caso de erro
        }
      })
      results.push(...convertedBatch)
    }
    
    return results
  }

  /**
   * Validador de dados convertidos
   */
  static validateConvertedData(original: any, converted: any): boolean {
    try {
      // Validações básicas
      if (original === null && converted === null) return true
      if (original === undefined && converted === null) return true
      
      // Para objetos, comparar chaves principais
      if (typeof original === 'object' && typeof converted === 'object') {
        if (original.id && converted.id && original.id !== converted.id) {
          return false
        }
      }
      
      return true
    } catch (error) {
      console.warn('Erro na validação:', error)
      return false
    }
  }

  /**
   * Utilitário para log de conversão detalhado
   */
  static logConversion(
    tableName: string, 
    recordId: string, 
    field: string, 
    originalValue: any, 
    convertedValue: any
  ): void {
    if (process.env.NODE_ENV === 'development') {
      console.debug(`[DataConverter] ${tableName}.${field} (${recordId}):`, {
        original: originalValue,
        converted: convertedValue,
        type: typeof convertedValue
      })
    }
  }
}

// Aliases para funções mais usadas
export const convertUUID = DataTypeConverter.convertUUID
export const convertJSONB = DataTypeConverter.convertJSONB
export const convertTimestamp = DataTypeConverter.convertTimestamp
export const convertDecimal = DataTypeConverter.convertDecimal
export const convertBoolean = DataTypeConverter.convertBoolean

// Constantes para tipos de enum do sistema
export const PAPEIS_USUARIO = ['admin', 'comprador', 'aprovador', 'solicitante'] as const
export const STATUS_FORNECEDOR = ['ativo', 'inativo', 'bloqueado'] as const
export const PRIORIDADES = ['baixa', 'media', 'alta', 'urgente'] as const
export const STATUS_SOLICITACAO = [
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
] as const

export type PapelUsuario = typeof PAPEIS_USUARIO[number]
export type StatusFornecedor = typeof STATUS_FORNECEDOR[number]
export type Prioridade = typeof PRIORIDADES[number]
export type StatusSolicitacao = typeof STATUS_SOLICITACAO[number]