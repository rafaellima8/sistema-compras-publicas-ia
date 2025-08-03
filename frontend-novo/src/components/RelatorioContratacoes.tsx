import { useEffect, useState } from 'react';
import { listarContratacoes } from '../api/contratacoes';

export default function RelatorioContratacoes() {
  const [contratacoes, setContratacoes] = useState<any[]>([]);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    setCarregando(true);
    listarContratacoes()
      .then(setContratacoes)
      .catch(e => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <div>
      <h2>Relatório de Contratações</h2>
      {carregando ? <p>Carregando...</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Objeto</th>
              <th>Valor</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            {contratacoes.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.objeto}</td>
                <td>{c.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                <td>{c.data}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {erro && <p className="erro">{erro}</p>}
    </div>
  );
}
