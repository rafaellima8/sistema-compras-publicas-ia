import React, { useEffect, useState } from "react";

export default function AnalisePreditiva() {
  const [previsao, setPrevisao] = useState(null);
  const [erro, setErro] = useState(null);
  useEffect(() => {
    fetch("http://localhost:8000/analise-preditiva")
      .then(r => r.json())
      .then(res => {
        if (res.erro) setErro(res.erro);
        else setPrevisao(res);
      })
      .catch(e => setErro("Erro ao conectar ao backend: " + e));
  }, []);

  return (
    <div style={{ padding: 32 }}>
      <h2>Análise Preditiva</h2>
      {erro && <div style={{color:'red'}}>Erro: {erro}</div>}
      {!previsao && !erro && <div>Carregando previsões...</div>}
      {previsao && (
        <>
          <div>
            <b>Previsão dos próximos 6 meses:</b>
            <ul>
              {previsao.datas.map((d, i) => (
                <li key={d}>{d}: R$ {previsao.previsoes[i].toLocaleString("pt-BR", {minimumFractionDigits:2})}</li>
              ))}
            </ul>
          </div>
          <div style={{marginTop:18}}>
            <b>Histórico de valores:</b>
            <ul>
              {previsao.historico.datas.slice(-10).map((d, i) => (
                <li key={d}>{d}: R$ {previsao.historico.valores[previsao.historico.datas.length-10+i]?.toLocaleString("pt-BR", {minimumFractionDigits:2})}</li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}