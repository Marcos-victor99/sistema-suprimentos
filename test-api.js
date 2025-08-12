#!/usr/bin/env node

import express from 'express';

const app = express();
const PORT = 3001;

app.use(express.json());

// Health check básico
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API funcionando',
    timestamp: new Date().toISOString()
  });
});

// Rota de teste
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Sistema de Suprimentos API - Teste',
    version: '1.0.0'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor de teste rodando em http://0.0.0.0:${PORT}`);
  console.log(`🏥 Health check: http://0.0.0.0:${PORT}/health`);
});