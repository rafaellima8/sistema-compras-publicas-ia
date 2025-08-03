// src/api/contratacoes.ts
import { apiRequest } from './client';

export async function listarContratacoes() {
  return apiRequest('/contratacoes');
}
