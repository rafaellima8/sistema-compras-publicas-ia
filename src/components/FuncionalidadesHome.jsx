import React from "react";

export default function FuncionalidadesHome() {
  return (
    <div style={{ padding: "40px 38px 0 38px", flex: 1 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 38, color: "#3d5fc5" }}>🏛️</span>
        <div>
          <h1 style={{ fontWeight: 800, fontSize: 32, margin: 0, color: "#1d365c" }}>
            Sistema de Análise Preditiva de Compras
          </h1>
          <div style={{ fontSize: 21, color: "#273a59", marginTop: 2 }}>
            Prefeitura de Cardeal da Silva – BA
          </div>
          <div style={{ fontSize: 16, color: "#444", marginTop: 3 }}>
            Inteligência Artificial aplicada à gestão de compras públicas
          </div>
        </div>
      </div>
      <div style={{
        margin: "32px 0 18px 0",
        background: "#fffbe7",
        border: "1px solid #f5e6a9",
        color: "#6c4a00",
        borderRadius: 7,
        padding: "16px 30px",
        fontSize: 18,
        fontWeight: 500,
        display: "flex",
        alignItems: "center",
        gap: 12
      }}>
        <span style={{ fontSize: 26 }}>🔒</span>
        <span>
          <b>Acesso Restrito</b><br />
          Este sistema é destinado exclusivamente aos servidores autorizados da Prefeitura de Silva.<br />
          Para acessar, utilize suas credenciais no painel lateral.
        </span>
      </div>
      <section>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <span style={{ fontSize: 32, color: "#d32121" }}>❯</span>
          <span style={{ fontWeight: 800, fontSize: 28, color: "#222" }}>
            Funcionalidades do Sistema
          </span>
        </div>
        <ol style={{ marginTop: 22, fontSize: 18, color: '#1d365c', paddingLeft: 24 }}>
          <li><b>Nova Contratação:</b> Autocomplete dinâmico, cálculo automático, uso de dados reais (sinapi_ba.csv para obras).</li>
          <li><b>Dashboard:</b> Visualizações reais de valores, tendências, economia e conformidade.</li>
          <li><b>Análise preditiva:</b> Modelos estatísticos/IA (RandomForest/Prophet), previsões reais, sem placeholders.</li>
          <li><b>Plano de contratações:</b> Geração automática baseada em análise preditiva e dados reais.</li>
          <li><b>Gerar documentos:</b> Geração/exportação de documentos conforme Lei 14.133/2021.</li>
          <li><b>Relatórios:</b> Relatórios reais, exportáveis, com dados coletados e analisados.</li>
          <li><b>Configurações:</b> Ajustes do sistema, integração de dados, expansão para novas categorias.</li>
        </ol>
      </section>
    </div>
  );
}