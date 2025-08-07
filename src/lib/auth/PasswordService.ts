/**
 * PasswordService - Serviço seguro para gerenciamento de senhas
 * Implementa hash bcrypt e validações de força da senha
 */

import bcrypt from 'bcryptjs'

export class PasswordService {
  // Configurações de segurança
  private static readonly SALT_ROUNDS = 12 // Equilibrio entre segurança e performance
  private static readonly MIN_PASSWORD_LENGTH = 8
  private static readonly MAX_PASSWORD_LENGTH = 100
  
  // Padrões para validação de força da senha
  private static readonly PASSWORD_PATTERNS = {
    uppercase: /[A-Z]/,
    lowercase: /[a-z]/,
    digit: /[0-9]/,
    special: /[^A-Za-z0-9]/,
    noCommonPasswords: /^(?!.*(password|123456|admin|test|demo|qwerty|letmein)).*$/i
  }

  /**
   * Gera hash seguro da senha usando bcrypt
   */
  static async hashPassword(password: string): Promise<string> {
    if (!password || typeof password !== 'string') {
      throw new Error('Senha inválida fornecida para hash')
    }

    if (password.length < this.MIN_PASSWORD_LENGTH || password.length > this.MAX_PASSWORD_LENGTH) {
      throw new Error(`Senha deve ter entre ${this.MIN_PASSWORD_LENGTH} e ${this.MAX_PASSWORD_LENGTH} caracteres`)
    }

    try {
      return await bcrypt.hash(password, this.SALT_ROUNDS)
    } catch (error) {
      console.error('Erro ao gerar hash da senha:', error)
      throw new Error('Erro interno ao processar senha')
    }
  }

  /**
   * Verifica senha contra hash usando bcrypt
   */
  static async verifyPassword(password: string, hash: string): Promise<boolean> {
    if (!password || !hash || typeof password !== 'string' || typeof hash !== 'string') {
      return false
    }

    try {
      return await bcrypt.compare(password, hash)
    } catch (error) {
      console.error('Erro ao verificar senha:', error)
      return false
    }
  }

  /**
   * Valida força da senha
   */
  static validatePasswordStrength(password: string): {
    isValid: boolean
    score: number
    messages: string[]
  } {
    const messages: string[] = []
    let score = 0

    if (!password) {
      return { isValid: false, score: 0, messages: ['Senha é obrigatória'] }
    }

    // Verificar comprimento
    if (password.length < this.MIN_PASSWORD_LENGTH) {
      messages.push(`Senha deve ter no mínimo ${this.MIN_PASSWORD_LENGTH} caracteres`)
    } else {
      score += 20
    }

    if (password.length > this.MAX_PASSWORD_LENGTH) {
      messages.push(`Senha deve ter no máximo ${this.MAX_PASSWORD_LENGTH} caracteres`)
      return { isValid: false, score, messages }
    }

    // Verificar complexidade
    if (this.PASSWORD_PATTERNS.lowercase.test(password)) {
      score += 20
    } else {
      messages.push('Deve conter pelo menos uma letra minúscula')
    }

    if (this.PASSWORD_PATTERNS.uppercase.test(password)) {
      score += 20
    } else {
      messages.push('Deve conter pelo menos uma letra maiúscula')
    }

    if (this.PASSWORD_PATTERNS.digit.test(password)) {
      score += 20
    } else {
      messages.push('Deve conter pelo menos um número')
    }

    if (this.PASSWORD_PATTERNS.special.test(password)) {
      score += 20
    } else {
      messages.push('Deve conter pelo menos um caractere especial')
    }

    // Verificar senhas comuns
    if (!this.PASSWORD_PATTERNS.noCommonPasswords.test(password)) {
      messages.push('Não é possível usar senhas comuns como "password", "admin", "123456"')
      score -= 40
    }

    // Bonus para senhas mais longas
    if (password.length >= 12) {
      score += 10
    }
    if (password.length >= 16) {
      score += 10
    }

    const isValid = messages.length === 0 && score >= 80

    return { isValid, score: Math.max(0, Math.min(100, score)), messages }
  }

  /**
   * Gera senha segura automaticamente
   * Útil para reset de senhas ou criação de contas
   */
  static generateSecurePassword(length: number = 16): string {
    if (length < this.MIN_PASSWORD_LENGTH || length > this.MAX_PASSWORD_LENGTH) {
      throw new Error(`Comprimento deve estar entre ${this.MIN_PASSWORD_LENGTH} e ${this.MAX_PASSWORD_LENGTH}`)
    }

    const uppercase = 'ABCDEFGHJKLMNPQRSTUVWXYZ' // Removido caracteres ambíguos
    const lowercase = 'abcdefghjkmnpqrstuvwxyz'
    const numbers = '23456789' // Removido 0 e 1
    const special = '!@#$%^&*+-=?'
    
    const allChars = uppercase + lowercase + numbers + special

    let password = ''
    
    // Garantir pelo menos um caractere de cada tipo
    password += this.getRandomChar(uppercase)
    password += this.getRandomChar(lowercase)
    password += this.getRandomChar(numbers)
    password += this.getRandomChar(special)
    
    // Preencher o restante aleatoriamente
    for (let i = 4; i < length; i++) {
      password += this.getRandomChar(allChars)
    }
    
    // Embaralhar a senha para posições aleatórias
    return this.shuffleString(password)
  }

  /**
   * Gera hash das senhas demo com timestamp para invalidação
   */
  static async generateDemoPasswordHashes(): Promise<{
    admin: string
    comprador: string
    aprovador: string
    solicitante: string
    timestamp: string
    regeneratedAt: Date
  }> {
    const timestamp = Date.now().toString()
    
    // Senhas temporárias mais seguras para demo
    const demoPasswords = {
      admin: `DemoAdmin@${timestamp.slice(-4)}`,
      comprador: `DemoCompras@${timestamp.slice(-4)}`, 
      aprovador: `DemoApproval@${timestamp.slice(-4)}`,
      solicitante: `DemoRequest@${timestamp.slice(-4)}`
    }

    const hashes = {
      admin: await this.hashPassword(demoPasswords.admin),
      comprador: await this.hashPassword(demoPasswords.comprador),
      aprovador: await this.hashPassword(demoPasswords.aprovador),
      solicitante: await this.hashPassword(demoPasswords.solicitante),
      timestamp,
      regeneratedAt: new Date()
    }

    // Log das credenciais apenas em desenvolvimento
    if (import.meta.env.DEV) {
      console.group('🔐 Credenciais Demo Atualizadas (Apenas Desenvolvimento)')
      console.log('Admin:', demoPasswords.admin)
      console.log('Comprador:', demoPasswords.comprador) 
      console.log('Aprovador:', demoPasswords.aprovador)
      console.log('Solicitante:', demoPasswords.solicitante)
      console.log('Timestamp:', timestamp)
      console.groupEnd()
    }

    return hashes
  }

  /**
   * Validar se hash é válido (formato bcrypt)
   */
  static isValidBcryptHash(hash: string): boolean {
    // Formato bcrypt: $2a$10$... (ou $2b$, $2y$)
    return /^\$2[aby]\$[0-9]{2}\$[./A-Za-z0-9]{53}$/.test(hash)
  }

  // Métodos auxiliares privados
  private static getRandomChar(charset: string): string {
    const randomIndex = Math.floor(Math.random() * charset.length)
    return charset[randomIndex]
  }

  private static shuffleString(str: string): string {
    const array = str.split('')
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[array[i], array[j]] = [array[j], array[i]]
    }
    return array.join('')
  }

  /**
   * Sanitiza input de senha (remove caracteres perigosos)
   */
  static sanitizePasswordInput(password: string): string {
    if (!password || typeof password !== 'string') {
      return ''
    }

    // Remove caracteres de controle e null bytes
    return password
      .replace(/[\x00-\x1F\x7F]/g, '') // Remove control characters
      .trim()
      .slice(0, this.MAX_PASSWORD_LENGTH) // Limita tamanho
  }
}

export default PasswordService