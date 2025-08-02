import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";

// Dashboard com dados reais das contratações registradas
export default function Dashboard() {
  const chartRef = useRef(null);
  const [indicadores, setIndicadores] = useState(null);
  const [alertas, setAlertas] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/plano-contratacoes")
      .then(r => r.json())
      .then(res => {
        if (!res.plano) return;
        const categorias = {};
        res.plano.forEach(item => {
          const cat = (item.objeto || "Outro").split(" ")[0];
          const val = parseFloat(item.valor_estimado || 0);
          categorias[cat] = (categorias[cat] || 0) + (isNaN(val) ? 0 : val);
        });
        const ctx = chartRef.current.getContext("2d");
        new Chart(ctx, {
          type: "bar",
          data: {
            labels: Object.keys(categorias),
            datasets: [{
              label: "Valor total por categoria",
              data: Object.values(categorias),
              backgroundColor: "#3d5fc5"
            }]
          }
        });
      });
    // Indicadores
    fetch("http://localhost:8000/indicadores")
      .then(r => r.json())
      .then(res => {
        setIndicadores(res);
        setAlertas(res.alertas || []);
      });
  }, []);

  return (
    <div style={{ padding: 32 }}>
      <h2>Dashboard</h2>
      <div style={{display:'flex', gap:32, marginBottom:32}}>
        <div style={{background:'#e7fbe7', borderRadius:8, padding:20, minWidth:180}}>
          <div style={{fontSize:13, color:'#1d365c'}}>Economia Total</div>
          <div style={{fontSize:28, fontWeight:700, color:'#1d365c'}}>
            {indicadores ? `R$ ${Number(indicadores.economia_total).toLocaleString('pt-BR', {minimumFractionDigits:2})}` : '...'}
          </div>
        </div>
        <div style={{background:'#e7fbe7', borderRadius:8, padding:20, minWidth:180}}>
          <div style={{fontSize:13, color:'#1d365c'}}>Conformidade</div>
          <div style={{fontSize:28, fontWeight:700, color:'#1d365c'}}>
            {indicadores ? `${indicadores.conformidade}%` : '...'}
          </div>
        </div>
        <div style={{background:'#fffbe7', borderRadius:8, padding:20, minWidth:220}}>
          <div style={{fontSize:13, color:'#b36a00'}}>Alertas de Risco</div>
          <ul style={{margin:0, paddingLeft:18, color:'#b36a00', fontWeight:600, fontSize:15}}>
            {alertas.length === 0 && <li>Nenhum alerta</li>}
            {alertas.map((a,i) => <li key={i}>{a}</li>)}
          </ul>
        </div>
      </div>
      <canvas ref={chartRef} width={700} height={300}></canvas>
      <div style={{marginTop:24, color:'#1d365c', fontWeight:600}}>
        Os dados refletem as contratações reais registradas no sistema.
      </div>
    </div>
  );
}