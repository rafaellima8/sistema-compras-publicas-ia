import React from 'react';
import { useState } from 'react';
import { buscarSugestoesObjeto } from '../api/sugestoes';

export default function AutocompleteObjeto({ value, onChange }: { value: string, onChange: (v: string) => void }) {
  const [sugestoes, setSugestoes] = useState<string[]>([]);
  const [show, setShow] = useState(false);

  async function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    onChange(val);
    if (val.length > 2) {
      const lista = await buscarSugestoesObjeto(val);
      setSugestoes(lista);
      setShow(true);
    } else {
      setSugestoes([]);
      setShow(false);
    }
  }

  function handleSelect(s: string) {
    onChange(s);
    setShow(false);
  }

  return (
    <div style={{ position: 'relative' }}>
      <input
        type="text"
        placeholder="Objeto da contratação"
        value={value}
        onChange={handleInput}
        autoComplete="off"
        required
      />
      {show && sugestoes.length > 0 && (
        <ul style={{ position: 'absolute', zIndex: 10, background: '#fff', border: '1px solid #ccc', width: '100%', maxHeight: 120, overflowY: 'auto', margin: 0, padding: 0, listStyle: 'none' }}>
          {sugestoes.map(s => (
            <li key={s} style={{ padding: 6, cursor: 'pointer' }} onClick={() => handleSelect(s)}>{s}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
