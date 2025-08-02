import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import FuncionalidadesHome from "./components/FuncionalidadesHome";
// ...existing code...
import NovaContratacao from "./pages/NovaContratacao.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AnalisePreditiva from "./pages/AnalisePreditiva.jsx";
import PlanoContratacoes from "./pages/PlanoContratacoes.jsx";
import GerarDocumentos from "./pages/GerarDocumentos.jsx";
import Relatorios from "./pages/Relatorios.jsx";
import Configuracoes from "./pages/Configuracoes.jsx";


export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [menu, setMenu] = useState("home");
  const [user, setUser] = useState("");
  const [sector, setSector] = useState("Licitações");

  function handleLogin(u, p) {
    if (u === "admin" && p === "admin") {
      setLoggedIn(true);
      setUser(u);
      setSector("Licitações");
    }
  }

  const renderPage = () => {
    if (!loggedIn) return <FuncionalidadesHome />;
    switch (menu) {
      case "nova_contratacao": return <NovaContratacao usuario={user} setor={sector} voltar={() => setMenu("home")} />;
      case "dashboard": return <Dashboard voltar={() => setMenu("home")} />;
      case "analise_preditiva": return <AnalisePreditiva voltar={() => setMenu("home")} />;
      case "plano_contratacoes": return <PlanoContratacoes voltar={() => setMenu("home")} />;
      case "gerar_documentos": return <GerarDocumentos voltar={() => setMenu("home")} />;
      case "relatorios": return <Relatorios voltar={() => setMenu("home")} />;
      case "configuracoes": return <Configuracoes voltar={() => setMenu("home")} />;
      default: return <FuncionalidadesHome />;
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        minWidth: "100vw",
        width: "100vw",
        height: "100vh",
        background: "#fafafa",
        display: "flex",
        margin: 0,
        padding: 0,
        overflow: "hidden"
      }}
    >
      <Sidebar
        loggedIn={loggedIn}
        onLogin={handleLogin}
        menu={menu}
        setMenu={setMenu}
        setUser={setUser}
        setSector={setSector}
      />
      <main
        style={{
          flex: 1,
          background: "#fff",
          minHeight: "100vh",
          minWidth: 0,
          width: "100vw",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          margin: 0,
          padding: 0,
          overflow: "auto"
        }}
      >
        {renderPage()}
        {/* Rodapé removido conforme solicitado */}
      </main>
    </div>
  );
}