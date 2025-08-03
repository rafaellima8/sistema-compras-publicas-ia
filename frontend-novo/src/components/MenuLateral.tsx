import './MenuLateral.css';


export default function MenuLateral({ onSelect, selected }: { onSelect: (s: string) => void, selected: string }) {
  const opcoes = [
    { key: 'nova', label: 'Nova Contratação' },
    { key: 'preditiva', label: 'Análise Preditiva' },
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'relatorio', label: 'Relatórios' },
    { key: 'config', label: 'Configurações' },
  ];
  return (
    <nav className="menu-lateral">
      <h3>Menu</h3>
      <ul>
        {opcoes.map(op => (
          <li key={op.key}>
            <button
              className={selected === op.key ? 'selected' : ''}
              onClick={() => onSelect(op.key)}
            >
              {op.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
