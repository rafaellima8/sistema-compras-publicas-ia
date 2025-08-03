import { useState } from 'react';
import { criarItem, atualizarItem, removerItem } from '../api/procurement';

interface Item {
  id?: number;
  nome: string;
}

interface Props {
  onAtualizar: () => void;
  itens: Item[];
}

export default function CrudItens({ itens, onAtualizar }: Props) {
  const [nome, setNome] = useState('');
  const [editando, setEditando] = useState<Item | null>(null);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleCriar(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    setCarregando(true);
    try {
      await criarItem({ nome });
      setNome('');
      onAtualizar();
    } catch (err: any) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  async function handleAtualizar(e: React.FormEvent) {
    e.preventDefault();
    if (!editando) return;
    setErro('');
    setCarregando(true);
    try {
      await atualizarItem(editando.id!, { nome });
      setEditando(null);
      setNome('');
      onAtualizar();
    } catch (err: any) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  async function handleRemover(id?: number) {
    if (!id) return;
    setErro('');
    setCarregando(true);
    try {
      await removerItem(id);
      onAtualizar();
    } catch (err: any) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  function iniciarEdicao(item: Item) {
    setEditando(item);
    setNome(item.nome);
  }

  function cancelarEdicao() {
    setEditando(null);
    setNome('');
  }

  return (
    <div>
      <h3>{editando ? 'Editar Item' : 'Novo Item'}</h3>
      <form onSubmit={editando ? handleAtualizar : handleCriar} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          placeholder="Nome do item"
          value={nome}
          onChange={e => setNome(e.target.value)}
          required
        />
        <button type="submit" disabled={carregando}>
          {editando ? 'Salvar' : 'Adicionar'}
        </button>
        {editando && <button type="button" onClick={cancelarEdicao}>Cancelar</button>}
      </form>
      {erro && <p className="erro">{erro}</p>}
      <ul>
        {itens.map(item => (
          <li key={item.id}>
            {item.nome}
            <button onClick={() => iniciarEdicao(item)}>Editar</button>
            <button onClick={() => handleRemover(item.id)}>Remover</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
