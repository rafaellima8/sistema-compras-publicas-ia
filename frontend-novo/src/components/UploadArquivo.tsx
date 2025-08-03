import { useState } from 'react';
import { uploadArquivo } from '../api/upload';

interface Props {
  onUpload: () => void;
}

export default function UploadArquivo({ onUpload }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setErro('');
    setSucesso('');
    setCarregando(true);
    try {
      await uploadArquivo(file);
      setSucesso('Upload realizado com sucesso!');
      setFile(null);
      onUpload();
    } catch (err: any) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ margin: '1rem 0' }}>
      <input
        type="file"
        onChange={e => setFile(e.target.files?.[0] || null)}
        required
      />
      <button type="submit" disabled={carregando || !file}>
        Enviar Arquivo
      </button>
      {erro && <p className="erro">{erro}</p>}
      {sucesso && <p style={{ color: 'green' }}>{sucesso}</p>}
    </form>
  );
}
