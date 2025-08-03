import { useState } from 'react';
import { analisarPreditivo } from '../api/preditivo';

export default function AnalisePreditiva() {
  const [objeto, setObjeto] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  const [resultado, setResultado] = useState<any>(null);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleAnalise() {
    setCarregando(true);
    setErro('');
    setResultado(null);
    try {
      const res = await analisarPreditivo(objeto, quantidade);
      setResultado(res);
    } catch (err: any) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div>
      <h2>Análise Preditiva</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          type="text"
          placeholder="Objeto"
          value={objeto}
          onChange={e => setObjeto(e.target.value)}
        />
        <input
          type="number"
          min={1}
          value={quantidade}
          onChange={e => setQuantidade(Number(e.target.value))}
        />
        <button onClick={handleAnalise} disabled={carregando || !objeto}>Analisar</button>
      </div>
      {carregando && <p>Analisando...</p>}
      {resultado && (
        <div>
          <p><b>Valor Previsto:</b> {resultado.valor_previsto.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
          <p><b>Prazo Previsto:</b> {resultado.prazo_previsto} dias</p>
        </div>
      )}
      {erro && <p className="erro">{erro}</p>}
    </div>
  );
}
