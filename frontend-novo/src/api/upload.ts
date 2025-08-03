// src/api/upload.ts
// Função para upload de arquivos para o backend
import { getApiBaseUrl } from './getApiBaseUrl';

export async function uploadArquivo(file: File) {
  const token = localStorage.getItem('jwt');
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${getApiBaseUrl()}/upload`, {
    method: 'POST',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: formData,
  });

  if (!response.ok) {
    let errorMsg = 'Erro no upload';
    try {
      const data = await response.json();
      errorMsg = data.message || data.error || errorMsg;
    } catch {}
    throw new Error(errorMsg);
  }

  return response.json();
}
