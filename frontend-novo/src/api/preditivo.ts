// src/api/preditivo.ts
import { apiRequest } from './client';

export async function analisarPreditivo(objeto: string, quantidade: number) {
  return apiRequest('/preditivo', {
    method: 'POST',
    body: JSON.stringify({ objeto, quantidade }),
  });
}
