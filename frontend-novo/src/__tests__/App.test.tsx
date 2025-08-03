import { render, screen } from '@testing-library/react';
import App from '../App';

describe('Autenticação', () => {
  it('exibe o formulário de login quando não autenticado', () => {
    render(<App />);
    expect(screen.getByPlaceholderText(/e-mail/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/senha/i)).toBeInTheDocument();
  });
});
