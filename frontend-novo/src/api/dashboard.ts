// src/api/dashboard.ts
// Funções para buscar dados de dashboards
import { apiRequest } from './client';

export async function buscarResumo() {
  return apiRequest('/dashboard/resumo', { method: 'GET' });
}

export async function buscarGraficos() {
  return apiRequest('/dashboard/graficos', { method: 'GET' });
}
