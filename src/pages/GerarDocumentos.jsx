import React from "react";
export default function GerarDocumentos() {
  function exportarDoc() {
    window.open("http://localhost:8000/gerar-documento", "_blank");
  }
  return (
    <div style={{ padding: 32 }}>
      <h2>Gerar Documentos</h2>
      <button onClick={exportarDoc} style={{marginBottom:18}}>Exportar Documento (.txt)</button>
      <p>Gere documentos reais e exportáveis a partir dos dados das contratações, conforme Lei 14.133/2021.</p>
    </div>
  );
}