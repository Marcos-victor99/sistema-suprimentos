import { FullConfig } from '@playwright/test';
import { DatabaseHelper } from '../utils/DatabaseHelper';

async function globalTeardown(config: FullConfig) {
  console.log('🧹 Iniciando teardown global para testes E2E...');
  
  const dbHelper = new DatabaseHelper();
  
  try {
    await dbHelper.connect();
    
    // Limpar dados de teste
    await dbHelper.cleanup();
    
    console.log('✅ Dados de teste limpos');
    
    // Remover variáveis de ambiente
    delete process.env.E2E_SETUP_COMPLETE;
    
    console.log('✅ Teardown global concluído');
    
  } catch (error) {
    console.error('❌ Erro no teardown global:', error);
    // Não falhar por erro no cleanup
  } finally {
    await dbHelper.disconnect();
  }
}

export default globalTeardown;