/**
 * Setup de variáveis de ambiente para testes
 */

process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = process.env.DATABASE_URL || 'mysql://grupojhfpbi:PBI%40spb2024@172.10.0.6:3306/ERP_SPB_TEST';
process.env.BCRYPT_ROUNDS = '4'; // Valor baixo para testes mais rápidos
process.env.JWT_SECRET = 'test_jwt_secret_for_integration_tests';
process.env.VITE_TEST_MODE = 'true';