// src/api/documento.ts
export async function gerarDocumento(dados: any) {
  // Retorna blob para download
  const token = localStorage.getItem('jwt');
  const response = await fetch('/api/documento', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(dados),
  });
  if (!response.ok) {
    let errorMsg = 'Erro ao gerar documento';
    try {
      const data = await response.json();
      errorMsg = data.message || data.error || errorMsg;
    } catch {}
    throw new Error(errorMsg);
  }
  return response.blob();
}
