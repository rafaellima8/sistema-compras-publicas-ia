// src/api/auth.ts
// Funções para autenticação JWT com o backend Flask
import { apiRequest } from './client';

export async function login(email: string, senha: string) {
  const data = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, senha }),
  });
  if (data && data.access_token) {
    localStorage.setItem('jwt', data.access_token);
  }
  return data;
}

export function logout() {
  localStorage.removeItem('jwt');
}

export function getToken() {
  return localStorage.getItem('jwt');
}

export function isAuthenticated() {
  return !!getToken();
}
