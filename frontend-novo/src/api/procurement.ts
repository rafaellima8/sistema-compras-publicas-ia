// src/api/procurement.ts
// Funções CRUD para dados de compras públicas
import { apiRequest } from './client';

export async function listarItens() {
  return apiRequest('/itens', { method: 'GET' });
}

export async function criarItem(item: any) {
  return apiRequest('/itens', {
    method: 'POST',
    body: JSON.stringify(item),
  });
}

export async function atualizarItem(id: number, item: any) {
  return apiRequest(`/itens/${id}`, {
    method: 'PUT',
    body: JSON.stringify(item),
  });
}

export async function removerItem(id: number) {
  return apiRequest(`/itens/${id}`, { method: 'DELETE' });
}
