import { useEffect, useState } from 'react';
import { buscarResumo, buscarGraficos } from '../api/dashboard';

export default function Dashboard() {
  const [resumo, setResumo] = useState<any>(null);
  const [graficos, setGraficos] = useState<any>(null);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setCarregando(true);
      setErro('');
      try {
        const r = await buscarResumo();
        setResumo(r);
        const g = await buscarGraficos();
        setGraficos(g);
      } catch (err: any) {
        setErro(err.message);
      } finally {
        setCarregando(false);
      }
    }
    fetchData();
  }, []);

  if (carregando) return <p>Carregando dashboard...</p>;
  if (erro) return <p className="erro">{erro}</p>;

  return (
    <div style={{ margin: '2rem 0' }}>
      <h2>Dashboard</h2>
      {resumo && (
        <div>
          <h4>Resumo</h4>
          <pre>{JSON.stringify(resumo, null, 2)}</pre>
        </div>
      )}
      {graficos && (
        <div>
          <h4>Gráficos</h4>
          <pre>{JSON.stringify(graficos, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
