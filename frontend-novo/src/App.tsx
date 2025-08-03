import './conteudo-com-menu.css';
import AnalisePreditiva from './components/AnalisePreditiva';
import RelatorioContratacoes from './components/RelatorioContratacoes';
import MenuLateral from './components/MenuLateral';

import { useState, useEffect } from 'react';
import './App.css';
import { login, logout, isAuthenticated } from './api/auth';
import { listarItens } from './api/procurement';
import CrudItens from './components/CrudItens';
import UploadArquivo from './components/UploadArquivo';
import Dashboard from './components/Dashboard';
import NovaContratacao from './components/NovaContratacao';

function App() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [itens, setItens] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [aba, setAba] = useState('nova');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    try {
      await login(email, senha);
      setEmail('');
      setSenha('');
      carregarItens();
    } catch (err: any) {
      setErro(err.message);
    }
  }

  function handleLogout() {
    logout();
    setItens([]);
  }

  async function carregarItens() {
    setCarregando(true);
    setErro('');
    try {
      const dados = await listarItens();
      setItens(dados);
    } catch (err: any) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  // Carrega itens automaticamente se autenticado
  useEffect(() => {
    if (isAuthenticated()) {
      carregarItens();
    }
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {isAuthenticated() && (
        <MenuLateral onSelect={setAba} selected={aba} />
      )}
      <div className={isAuthenticated() ? 'conteudo-com-menu' : ''} style={{ flex: 1, padding: 24 }}>
        <h1>Sistema de Compras Públicas</h1>
        {isAuthenticated() ? (
          <>
            <button onClick={handleLogout} style={{ float: 'right', marginTop: -48 }}>Sair</button>
            {aba === 'nova' && <NovaContratacao />}
            {aba === 'preditiva' && <AnalisePreditiva />}
            {aba === 'dashboard' && <Dashboard />}
            {aba === 'relatorio' && <RelatorioContratacoes />}
            {aba === 'config' && <UploadArquivo onUpload={carregarItens} />}
            {aba === 'nova' && <>
              <h2>Itens Cadastrados</h2>
              {carregando ? (
                <p>Carregando...</p>
              ) : (
                <CrudItens itens={itens} onAtualizar={carregarItens} />
              )}
            </>}
          </>
        ) : (
          <form onSubmit={handleLogin} className="login-form">
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={e => setSenha(e.target.value)}
              required
            />
            <button type="submit">Entrar</button>
            {erro && <p className="erro">{erro}</p>}
          </form>
        )}
      </div>
    </div>
  );
}

export default App;
