import React from 'react';
import { useState } from 'react';
import AutocompleteObjeto from './AutocompleteObjeto';
import { buscarSinapi } from '../api/sinapi';
import { sugerirJustificativa } from '../api/justificativa';
import { gerarDocumento } from '../api/documento';

export default function NovaContratacao() {
  const [objeto, setObjeto] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  const [valorEstimado, setValorEstimado] = useState<number | null>(null);
  const [justificativa, setJustificativa] = useState('');
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);


  async function handleQuantidadeChange(e: React.ChangeEvent<HTMLInputElement>) {
    const qtd = Number(e.target.value);
    setQuantidade(qtd);
    if (objeto.length > 2) {
      setCarregando(true);
      try {
        const sinapi = await buscarSinapi(objeto);
        if (sinapi && sinapi.length > 0) {
          setValorEstimado(Number(sinapi[0].valor_referencia) * qtd);
        }
      } catch (err: any) {
        setErro(err.message);
      } finally {
        setCarregando(false);
      }
    }
  }

  async function handleGerarDocumento() {
    setCarregando(true);
    setErro('');
    try {
      const blob = await gerarDocumento({ objeto, quantidade, valorEstimado, justificativa });
      const url = URL.createObjectURL(blob);
      setPdfUrl(url);
    } catch (err: any) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div>
      <h2>Nova Contratação</h2>
      <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 400 }}>
        <AutocompleteObjeto value={objeto} onChange={async (val) => {
          setObjeto(val);
          setValorEstimado(null);
          setJustificativa('');
          setPdfUrl(null);
          if (val.length > 2) {
            setCarregando(true);
            try {
              const sinapi = await buscarSinapi(val);
              if (sinapi && sinapi.length > 0) {
                setValorEstimado(Number(sinapi[0].valor_referencia) * quantidade);
              }
              const just = await sugerirJustificativa(val);
              setJustificativa(just.justificativa);
            } catch (err: any) {
              setErro(err.message);
            } finally {
              setCarregando(false);
            }
          }
        }} />
        <input
          type="number"
          placeholder="Quantidade"
          value={quantidade}
          min={1}
          onChange={handleQuantidadeChange}
          required
        />
        <input
          type="text"
          placeholder="Valor estimado"
          value={valorEstimado !== null ? valorEstimado.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : ''}
          readOnly
        />
        <textarea
          placeholder="Justificativa sugerida"
          value={justificativa}
          readOnly
        />
        <button type="button" onClick={handleGerarDocumento} disabled={carregando || !objeto || !quantidade}>
          Gerar Documento (PDF)
        </button>
        {pdfUrl && (
          <a href={pdfUrl} download="documento.pdf">Baixar PDF</a>
        )}
        {erro && <p className="erro">{erro}</p>}
      </form>
    </div>
  );
}
