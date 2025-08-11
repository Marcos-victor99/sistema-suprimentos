import { FullConfig } from '@playwright/test';
import { DatabaseHelper } from '../utils/DatabaseHelper';

async function globalSetup(config: FullConfig) {
  console.log('🚀 Iniciando setup global para testes E2E...');
  
  const dbHelper = new DatabaseHelper();
  
  try {
    // Conectar ao banco
    await dbHelper.connect();
    
    // Verificar conectividade
    const isConnected = await dbHelper.checkConnection();
    if (!isConnected) {
      throw new Error('Falha na conectividade com banco de teste');
    }
    
    console.log('✅ Banco de teste conectado');
    
    // Setup inicial do banco para E2E
    await dbHelper.setupTestScenario('full');
    
    const stats = await dbHelper.getDatabaseStats();
    console.log('📊 Estatísticas do banco de teste:', stats);
    
    // Salvar informações para os testes
    process.env.E2E_SETUP_COMPLETE = 'true';
    
    console.log('✅ Setup global concluído com sucesso');
    
  } catch (error) {
    console.error('❌ Erro no setup global:', error);
    throw error;
  } finally {
    await dbHelper.disconnect();
  }
}

export default globalSetup;