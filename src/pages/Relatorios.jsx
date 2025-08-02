import React from "react";
export default function Relatorios() {
  function exportarCSV() {
    window.open("http://localhost:8000/relatorio", "_blank");
  }
  return (
    <div style={{ padding: 32 }}>
      <h2>Relatórios</h2>
      <button onClick={exportarCSV} style={{marginBottom:18}}>Exportar Relatório (.csv)</button>
      <p>Relatórios completos e exportáveis com base nos dados reais das contratações.</p>
    </div>
  );
}