// src/api/getApiBaseUrl.ts
export function getApiBaseUrl() {
  // Ambiente de teste (Jest)
  if (typeof process !== 'undefined' && process.env && (process.env.JEST_WORKER_ID || process.env.NODE_ENV === 'test')) {
    return process.env.API_URL || 'http://localhost:5000/api';
  }
  // Ambiente Vite (produção/desenvolvimento) - NÃO use import.meta.env aqui para evitar erro em Jest
  return '/api'; // Use proxy do Vite ou ajuste conforme necessário
}
