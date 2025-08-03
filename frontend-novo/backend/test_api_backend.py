import os
import io
import tempfile
import pytest
import pandas as pd
from flask import Flask
from api_backend import app

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_get_sinapi(client, monkeypatch):
    # Cria arquivo CSV temporário
    df = pd.DataFrame({'descricao': ['Obra de escola', 'Compra de material'], 'valor': [100000, 5000]})
    tmp = tempfile.NamedTemporaryFile(delete=False, suffix='.csv')
    df.to_csv(tmp.name, index=False)
    monkeypatch.setattr('api_backend.SINAPI_PATH', tmp.name)
    resp = client.get('/api/sinapi?objeto=obra')
    assert resp.status_code == 200
    data = resp.get_json()
    assert any('Obra' in d['descricao'] for d in data)
    os.unlink(tmp.name)

def test_listar_contratacoes(client):
    resp = client.get('/api/contratacoes')
    assert resp.status_code == 200
    data = resp.get_json()
    assert isinstance(data, list)
    assert any('objeto' in d for d in data)

def test_sugerir_justificativa(client):
    resp = client.post('/api/justificativa', json={'objeto': 'Obra de escola'})
    assert resp.status_code == 200
    data = resp.get_json()
    assert 'infraestrutura escolar' in data['justificativa']
    resp2 = client.post('/api/justificativa', json={'objeto': 'Compra'})
    assert resp2.status_code == 200
    data2 = resp2.get_json()
    assert 'demandas do setor' in data2['justificativa']

def test_sugestoes_objeto(client, monkeypatch):
    df = pd.DataFrame({'descricao': ['Obra de escola', 'Compra de material']})
    tmp = tempfile.NamedTemporaryFile(delete=False, suffix='.csv')
    df.to_csv(tmp.name, index=False)
    monkeypatch.setattr('api_backend.SINAPI_PATH', tmp.name)
    resp = client.get('/api/sugestoes_objeto?q=obra')
    assert resp.status_code == 200
    data = resp.get_json()
    assert 'Obra de escola' in data
    os.unlink(tmp.name)

def test_gerar_documento(client, monkeypatch):
    # Cria PDF fake temporário
    tmp = tempfile.NamedTemporaryFile(delete=False, suffix='.pdf')
    tmp.write(b'%PDF-1.4 fake pdf')
    tmp.close()
    monkeypatch.setattr('api_backend.os.path.join', lambda *a: tmp.name)
    resp = client.post('/api/documento')
    assert resp.status_code == 200
    assert resp.mimetype == 'application/pdf'
    os.unlink(tmp.name)

def test_analise_preditiva(client):
    resp = client.post('/api/preditivo', json={'objeto': 'Obra', 'quantidade': 2})
    assert resp.status_code == 200
    data = resp.get_json()
    assert data['valor_previsto'] == 240000
    assert data['prazo_previsto'] == 180
    resp2 = client.post('/api/preditivo', json={'objeto': 'Compra', 'quantidade': 3})
    data2 = resp2.get_json()
    assert data2['valor_previsto'] == 24000
    assert data2['prazo_previsto'] == 30
