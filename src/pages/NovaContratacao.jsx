import React, { useState, useEffect } from "react";
import Papa from "papaparse";

export default function NovaContratacao({ usuario, setor, voltar }) {
  const [csvData, setCsvData] = useState([]);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selected, setSelected] = useState("");
  const [qtd, setQtd] = useState(1);
  const [estimativa, setEstimativa] = useState(null);
  const [detalhe, setDetalhe] = useState(null);

  // Lê o CSV na pasta public quando carrega a página
  useEffect(() => {
    Papa.parse("/sinapi_ba.csv", {
      header: true,
      download: true,
      complete: (results) => setCsvData(results.data),
    });
  }, []);

  // Autocomplete dinâmico
  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }
    setSuggestions(
      csvData
        .filter(item =>
          item.Descricao && item.Descricao.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, 5)
    );
  }, [query, csvData]);

  function handleSelect(obj) {
    setSelected(obj);
    setQuery(obj.Descricao);
    setSuggestions([]);
    setEstimativa(null);
  }

  function calcularEstimativa() {
    if (selected && selected.Valor) {
      const valor = parseFloat(selected.Valor.replace(",", "."));
      const total = valor * qtd;
      setEstimativa(total);
      // Justificativa automática
      let justificativa = selected.Justificativa || "O valor estimado foi calculado com base em dados reais do SINAPI/BA, conforme exigido pela Lei 14.133/2021.";
      // Tipo sugerido
      let tipo = "Menor Preço";
      if (selected.Descricao && /obra|constru|engenharia/i.test(selected.Descricao)) {
        tipo = "Obra/Serviço de Engenharia";
        justificativa += " (Referência SINAPI/BA)";
      }
      setDetalhe({
        valorUnit: valor,
        qtd,
        total,
        justificativa,
        tipo
      });
    }
  }

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Nova Contratação</h2>
        <button onClick={voltar} style={{ background: '#e3e3e3', border: 'none', borderRadius: 4, padding: '6px 18px', fontWeight: 600, cursor: 'pointer' }}>Voltar para Início</button>
      </div>
      <div style={{ maxWidth: 500 }}>
        <div style={{ fontSize: 14, color: '#444', marginBottom: 8 }}>
          <b>Responsável:</b> {usuario} &nbsp; | &nbsp; <b>Setor:</b> {setor}
        </div>
        <label>Objeto a ser licitado:</label>
        <input
          type="text"
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            setSelected("");
            setEstimativa(null);
          }}
          style={{ width: "100%", padding: 8, margin: "8px 0" }}
        />
        {suggestions.length > 0 && (
          <ul style={{ border: "1px solid #ddd", padding: 0, margin: 0, listStyle: "none", background: "#fff" }}>
            {suggestions.map(item => (
              <li key={item.Codigo}
                  style={{ padding: 6, cursor: "pointer" }}
                  onClick={() => handleSelect(item)}
              >
                {item.Descricao}
              </li>
            ))}
          </ul>
        )}
        <label>Quantidade:</label>
        <input
          type="number"
          value={qtd}
          min={1}
          style={{ width: "100%", padding: 8, margin: "8px 0" }}
          onChange={e => {
            setQtd(e.target.value);
            setEstimativa(null);
          }}
        />
        <button onClick={calcularEstimativa} disabled={!selected || !qtd}>Calcular estimativa</button>
        {detalhe && (
          <div style={{ marginTop: 12, padding: 12, background: "#e7fbe7", borderRadius: 6 }}>
            <b>Estimativa total:</b> R$ {detalhe.total.toLocaleString("pt-BR", {minimumFractionDigits: 2})}<br />
            <b>Objeto:</b> {selected.Descricao}<br />
            <b>Valor unitário:</b> R$ {detalhe.valorUnit.toLocaleString("pt-BR", {minimumFractionDigits: 2})}<br />
            <b>Quantidade:</b> {detalhe.qtd}<br />
            <b>Tipo sugerido:</b> {detalhe.tipo}<br />
            <b>Justificativa:</b> {detalhe.justificativa}<br />
            <b>Responsável:</b> {usuario} &nbsp; | &nbsp; <b>Setor:</b> {setor}<br />
            <form
              onSubmit={async e => {
                e.preventDefault();
                const formData = new FormData();
                formData.append('objeto', selected.Descricao);
                formData.append('valor_unitario', detalhe.valorUnit);
                formData.append('quantidade', detalhe.qtd);
                formData.append('valor_estimado', detalhe.total);
                formData.append('tipo', detalhe.tipo);
                formData.append('justificativa', detalhe.justificativa);
                formData.append('responsavel', usuario);
                formData.append('setor', setor);
                formData.append('criado_em', new Date().toISOString());
                if (e.target.anexos.files.length > 0) {
                  for (let i = 0; i < e.target.anexos.files.length; i++) {
                    formData.append('anexos', e.target.anexos.files[i]);
                  }
                }
                fetch('http://localhost:8000/nova-contratacao', {
                  method: 'POST',
                  body: formData
                })
                  .then(r => r.json())
                  .then(res => {
                    alert(res.sucesso ? 'Requisição registrada com sucesso!' : 'Erro ao registrar requisição.');
                  })
                  .catch(() => alert('Erro ao conectar ao backend.'));
              }}
              encType="multipart/form-data"
            >
              <div style={{margin:'10px 0'}}>
                <label>Anexar documentos digitais (PDF, JPG, PNG, DOC):</label>
                <input type="file" name="anexos" multiple accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" />
              </div>
              <button
                type="submit"
                style={{marginTop:10, background:'#1d365c', color:'#fff', border:'none', borderRadius:4, padding:'8px 18px', fontWeight:600, cursor:'pointer'}}
              >Registrar requisição</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}