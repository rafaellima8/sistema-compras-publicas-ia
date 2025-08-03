import { render, screen, waitFor, fireEvent } from '@testing-library/react';

// Mock global fetch para simular backend
beforeAll(() => {
  global.fetch = jest.fn((input: any) => {
    const url = typeof input === 'string' ? input : input.url;
    if (url.includes('/api/sugestoes_objeto')) {
      return Promise.resolve({
        ok: true,
        json: async () => ['Obra de escola', 'Compra de material'],
      } as Response);
    }
    if (url.includes('/api/sinapi')) {
      return Promise.resolve({
        ok: true,
        json: async () => [{ descricao: 'Obra de escola', valor_referencia: 100000 }],
      } as Response);
    }
    if (url.includes('/api/justificativa')) {
      return Promise.resolve({
        ok: true,
        json: async () => ({ justificativa: 'Justifica-se a contratação pela necessidade de infraestrutura escolar.' }),
      } as Response);
    }
    if (url.includes('/api/documento')) {
      return Promise.resolve({
        ok: true,
        blob: async () => new Blob(['PDF mock'], { type: 'application/pdf' }),
      } as Response);
    }
    if (url.includes('/api/preditivo')) {
      return Promise.resolve({
        ok: true,
        json: async () => ({ valor_previsto: 120000, prazo_previsto: 180 }),
      } as Response);
    }
    return Promise.resolve({ ok: false, status: 404, json: async () => ({ error: 'Not found' }) } as Response);
  });
  // Mock URL.createObjectURL para ambiente de teste
  global.URL.createObjectURL = jest.fn(() => 'blob:mock-pdf-url');
});
import App from '../App';

// Teste de integração: fluxo de contratação e análise preditiva

describe('Integração frontend-backend', () => {
  it('deve autenticar, cadastrar contratação e exibir análise preditiva', async () => {
    // Simula autenticação
    localStorage.setItem('jwt', 'mocktoken');
    render(<App />);

    // Deve exibir menu lateral (botão) e título da tela principal
    expect(screen.getByText(/sistema de compras públicas/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /nova contratação/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /nova contratação/i, level: 2 })).toBeInTheDocument();

    // Preenche objeto e quantidade
    const autocomplete = screen.getByPlaceholderText('Objeto da contratação');
    fireEvent.change(autocomplete, { target: { value: 'Obra' } });

    // Aguarda sugestão e valor estimado
    await waitFor(() => {
      expect((screen.getByPlaceholderText(/valor estimado/i) as HTMLInputElement).value).not.toBe('');
      expect((screen.getByPlaceholderText(/justificativa sugerida/i) as HTMLInputElement).value).not.toBe('');
    });

    // Gera documento
    const gerarBtn = screen.getByRole('button', { name: /gerar documento/i });
    gerarBtn.click();
    await waitFor(() => {
      expect(screen.getByText(/baixar pdf/i)).toBeInTheDocument();
    });

    // Navega para análise preditiva
    const preditivaBtn = screen.getByRole('button', { name: /análise preditiva/i });
    preditivaBtn.click();
    // Preenche o formulário de análise preditiva
    // Aguarda a tela de análise preditiva renderizar
    await waitFor(() => {
      expect(screen.getByText(/análise preditiva/i)).toBeInTheDocument();
    });
    const objetoInput = screen.getByPlaceholderText('Objeto');
    fireEvent.change(objetoInput, { target: { value: 'Obra' } });
    const analisarBtn = screen.getByRole('button', { name: /analisar/i });
    expect(analisarBtn).not.toBeDisabled();
    fireEvent.click(analisarBtn);
    await waitFor(() => {
      expect(screen.getByText(/valor previsto/i)).toBeInTheDocument();
      expect(screen.getByText(/prazo previsto/i)).toBeInTheDocument();
    });
  });
});
