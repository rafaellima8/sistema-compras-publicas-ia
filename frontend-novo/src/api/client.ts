// src/api/client.ts
// Cliente HTTP centralizado para integração com o backend Flask usando JWT

import { getApiBaseUrl } from './getApiBaseUrl';

const API_BASE_URL = getApiBaseUrl();

export async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const token = localStorage.getItem('jwt');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    // Tenta extrair mensagem de erro do backend
    let errorMsg = 'Erro desconhecido';
    try {
      const data = await response.json();
      errorMsg = data.message || data.error || errorMsg;
    } catch {}
    throw new Error(errorMsg);
  }

  // Retorna JSON se houver conteúdo
  if (response.status !== 204) {
    return response.json();
  }
  return null;
}
