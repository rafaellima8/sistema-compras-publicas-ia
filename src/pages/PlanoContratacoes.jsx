// ...existing code...
import React, { useEffect, useState } from "react";
export default function PlanoContratacoes() {
  const [plano, setPlano] = useState([]);
  const [erro, setErro] = useState(null);
  useEffect(() => {
    fetch("http://localhost:8000/plano-contratacoes")
      .then(r => r.json())
      .then(res => {
        if (res.erro) setErro(res.erro);
        else setPlano(res.plano);
      })
      .catch(e => setErro("Erro ao conectar ao backend: " + e));
  }, []);

  function exportarTxt() {
    window.open("http://localhost:8000/gerar-documento", "_blank");
  }

  return (
    <div style={{ padding: 32 }}>
      <h2>Plano de Contratações</h2>
      {erro && <div style={{color:'red'}}>Erro: {erro}</div>}
      {!erro && (
        <>
          <button onClick={exportarTxt} style={{marginBottom:18}}>Exportar Plano (.txt)</button>
          <table style={{width:'100%',borderCollapse:'collapse',marginTop:10}}>
            <thead>
              <tr style={{background:'#f3f3f3'}}>
                <th>Objeto</th>
                <th>Valor estimado</th>
                <th>Quantidade</th>
                <th>Descrição</th>
                <th>Prazo Execução</th>
                <th>Criado em</th>
              </tr>
            </thead>
            <tbody>
              {plano.map((item,i) => (
                <tr key={i}>
                  <td>{item.objeto}</td>
                  <td>R$ {parseFloat(item.valor_estimado||0).toLocaleString('pt-BR',{minimumFractionDigits:2})}</td>
                  <td>{item.quantidade}</td>
                  <td>{item.descricao}</td>
                  <td>{item.prazo_execucao}</td>
                  <td>{item.criado_em}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}