// src/api/sugestoes.ts
import { apiRequest } from './client';

export async function buscarSugestoesObjeto(q: string) {
  return apiRequest(`/sugestoes_objeto?q=${encodeURIComponent(q)}`);
}
