# Exemplo de backend Flask para automação preditiva e integração de dados reais
from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

# Caminho para dados SINAPI
SINAPI_PATH = os.path.join(os.path.dirname(__file__), '../data/sinapi_ba.csv')

@app.route('/api/sinapi', methods=['GET'])
def get_sinapi():
    """Retorna valores de referência do SINAPI para obras/construção civil."""
    objeto = request.args.get('objeto')
    if not os.path.exists(SINAPI_PATH):
        return jsonify({'error': 'Arquivo SINAPI não encontrado'}), 404
    df = pd.read_csv(SINAPI_PATH)
    if objeto:
        df = df[df['descricao'].str.contains(objeto, case=False, na=False)]
    return df.to_dict(orient='records')

@app.route('/api/contratacoes', methods=['GET'])
def listar_contratacoes():
    """Exemplo: retorna contratações feitas (mock)."""
    return jsonify([
        {'id': 1, 'objeto': 'Obra de escola', 'valor': 100000, 'data': '2025-01-10'},
        {'id': 2, 'objeto': 'Compra de material', 'valor': 5000, 'data': '2025-02-15'}
    ])

@app.route('/api/justificativa', methods=['POST'])
def sugerir_justificativa():
    """Sugere justificativa automática baseada em dados históricos e objeto."""
    dados = request.json
    objeto = dados.get('objeto', '')
    # Exemplo simples, substituir por IA/modelo real
    if 'obra' in objeto.lower():
        return jsonify({'justificativa': 'Justifica-se a contratação pela necessidade de infraestrutura escolar.'})
    return jsonify({'justificativa': 'Justifica-se a contratação para atendimento das demandas do setor.'})
    
@app.route('/api/sugestoes_objeto', methods=['GET'])
def sugestoes_objeto():
    """Sugere objetos dinamicamente a partir do SINAPI e histórico."""
    termo = request.args.get('q', '')
    sugestoes = set()
    # SINAPI
    if os.path.exists(SINAPI_PATH):
        df = pd.read_csv(SINAPI_PATH)
        sugestoes.update(df[df['descricao'].str.contains(termo, case=False, na=False)]['descricao'].tolist())
    # Histórico (mock)
    historico = ['Obra de escola', 'Compra de material', 'Reforma de hospital']
    sugestoes.update([h for h in historico if termo.lower() in h.lower()])
    return jsonify(sorted(sugestoes))

@app.route('/api/documento', methods=['POST'])
def gerar_documento():
    """Gera documento PDF automático (mock)."""
    # Aqui você geraria o PDF real
    return send_file(os.path.join(os.path.dirname(__file__), '../data/exemplo.pdf'), as_attachment=True)

@app.route('/api/preditivo', methods=['POST'])
def analise_preditiva():
    """Retorna previsão de valor e prazo usando modelo de IA (mock)."""
    dados = request.json
    objeto = dados.get('objeto', '')
    quantidade = dados.get('quantidade', 1)
    # Exemplo: previsão simples baseada em palavras-chave
    if 'obra' in objeto.lower():
        valor = 120000 * quantidade
        prazo = 180
    else:
        valor = 8000 * quantidade
        prazo = 30
    return jsonify({'valor_previsto': valor, 'prazo_previsto': prazo})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5050)
