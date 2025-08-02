import React, { useState } from 'react';
import axios from 'axios';
import './styles.css';

function App() {
  const [file, setFile] = useState(null);
  const [fileId, setFileId] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [visualizations, setVisualizations] = useState(null);
  const [correlationResult, setCorrelationResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Por favor, selecione um arquivo");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post('http://localhost:8000/upload/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setFileId(response.data.file_id);
      alert("Arquivo carregado com sucesso!");
    } catch (err) {
      setError(err.response?.data?.detail || "Erro ao carregar o arquivo");
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!fileId) {
      setError("Por favor, carregue um arquivo primeiro");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`http://localhost:8000/analyze/${fileId}`);
      setAnalysisResult(response.data.result);
    } catch (err) {
      setError(err.response?.data?.detail || "Erro ao analisar os dados");
    } finally {
      setLoading(false);
    }
  };

  const handleVisualize = async () => {
    if (!fileId) {
      setError("Por favor, carregue um arquivo primeiro");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`http://localhost:8000/visualize/${fileId}`);
      setVisualizations(response.data.visualizations);
    } catch (err) {
      setError(err.response?.data?.detail || "Erro ao visualizar os dados");
    } finally {
      setLoading(false);
    }
  };

  const handleCorrelation = async () => {
    if (!fileId) {
      setError("Por favor, carregue um arquivo primeiro");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`http://localhost:8000/correlation/${fileId}`);
      setCorrelationResult(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Erro ao calcular a correlação");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>Análise de Dados</h1>

      <div className="file-upload">
        <input type="file" onChange={handleFileChange} />
        <button onClick={handleUpload} disabled={loading}>
          {loading ? 'Carregando...' : 'Carregar Arquivo'}
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="actions">
        <button onClick={handleAnalyze} disabled={!fileId || loading}>
          {loading ? 'Analisando...' : 'Analisar Dados'}
        </button>
        <button onClick={handleVisualize} disabled={!fileId || loading}>
          {loading ? 'Visualizando...' : 'Visualizar Dados'}
        </button>
        <button onClick={handleCorrelation} disabled={!fileId || loading}>
          {loading ? 'Calculando...' : 'Calcular Correlação'}
        </button>
      </div>

      {analysisResult && (
        <div className="result-section">
          <h2>Resultados da Análise</h2>
          <pre>{JSON.stringify(analysisResult, null, 2)}</pre>
        </div>
      )}

      {visualizations && (
        <div className="result-section">
          <h2>Visualizações</h2>
          {Object.entries(visualizations).map(([key, value]) => (
            <div key={key}>
              <h3>{key}</h3>
              <div dangerouslySetInnerHTML={{ __html: value }} />
            </div>
          ))}
        </div>
      )}

      {correlationResult && (
        <div className="result-section">
          <h2>Matriz de Correlação</h2>
          <pre>{JSON.stringify(correlationResult.correlation_matrix, null, 2)}</pre>
          <div dangerouslySetInnerHTML={{ __html: correlationResult.heatmap }} />
        </div>
      )}
    </div>
  );
}

export default App;