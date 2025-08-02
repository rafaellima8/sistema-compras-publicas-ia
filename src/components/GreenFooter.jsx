import React from "react";

export default function GreenFooter() {
  return (
    <footer
      style={{
        width: "100vw",
        minWidth: 0,
        position: "relative",
        background: "linear-gradient(90deg, #1b5e20 60%, #388e3c 100%)",
        height: 70,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        boxShadow: "0 -4px 16px 0 rgba(27,94,32,0.18)",
        borderTopLeftRadius: 40,
        borderTopRightRadius: 0,
        overflow: "hidden",
        zIndex: 10
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginRight: 38 }}>
        <span style={{ fontWeight: 900, color: "#fff", fontSize: 26, letterSpacing: 2, textShadow: "0 2px 8px #185a1a" }}>
          CARDEAL DA SILVA
        </span>
        <img
          src="/b938fd20-d791-4e2e-ba92-38c1db1e1ad5.png"
          alt="Brasão Cardeal da Silva"
          style={{ height: 48, width: "auto", filter: "drop-shadow(0 2px 6px #185a1a)" }}
        />
      </div>
      {/* SVG curva decorativa */}
      <svg
        viewBox="0 0 1440 70"
        style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: 70, zIndex: 0 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#1b5e20"
          fillOpacity="1"
          d="M0,40 C480,80 960,0 1440,40 L1440,70 L0,70 Z"
        />
      </svg>
    </footer>
  );
}
// Componente removido conforme solicitado
