// src/api/justificativa.ts
import { apiRequest } from './client';

export async function sugerirJustificativa(objeto: string) {
  return apiRequest('/justificativa', {
    method: 'POST',
    body: JSON.stringify({ objeto }),
  });
}
