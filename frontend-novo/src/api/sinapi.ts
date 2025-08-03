// src/api/sinapi.ts
import { apiRequest } from './client';

export async function buscarSinapi(objeto: string) {
  return apiRequest(`/sinapi?objeto=${encodeURIComponent(objeto)}`);
}
