# Todos os imports e definição do app devem estar no topo
from flask import Flask, jsonify, request, send_file
from werkzeug.utils import secure_filename
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
import os
import io
import glob
import subprocess

app = Flask(__name__)
UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
ALLOWED_EXTENSIONS = {'pdf', 'png', 'jpg', 'jpeg', 'doc', 'docx'}

def allowed_file(filename):
    if '.' not in filename:
        return False
    return filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# Endpoint de análise preditiva real
@app.route('/analise-preditiva', methods=['GET'])
def analise_preditiva():
    registro_path = 'data/licitacoes_comprasnet_registradas.csv'
    if not os.path.isfile(registro_path):
        return jsonify({'erro': 'Sem dados suficientes para previsão.'}), 404
    # Lê os dados registrados
    df = pd.read_csv(registro_path)
    if 'criado_em' not in df.columns or 'valor_estimado' not in df.columns:
        return jsonify({'erro': 'Dados insuficientes.'}), 400
    # Agrupa por mês
    df['criado_em'] = pd.to_datetime(df['criado_em'], errors='coerce')
    df = df.dropna(subset=['criado_em'])
    df['mes'] = df['criado_em'].dt.to_period('M')
    serie = df.groupby('mes')['valor_estimado'].sum().sort_index()
    if len(serie) < 6:
        return jsonify({'erro': 'Poucos dados para previsão.'}), 400
    # Previsão simples com RandomForest
    X = [[i] for i in range(len(serie))]
    y = serie.values
    model = RandomForestRegressor(n_estimators=100)
    model.fit(X, y)
    # Prever próximos 6 meses
    ult = len(serie)
    previsoes = model.predict([[ult+i] for i in range(1,7)])
    datas = pd.date_range(df['criado_em'].max(), periods=7, freq='M')[1:]
    # Histórico
    historico = {'datas': [str(m) for m in serie.index.astype(str)], 'valores': list(serie.values)}
    return jsonify({
        'datas': [d.strftime('%Y-%m') for d in datas],
        'previsoes': [float(p) for p in previsoes],
        'historico': historico
    })


# Novo endpoint para registrar requisições

from flask import Flask, jsonify, request, send_file
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
import os
import io
import glob
import subprocess

app = Flask(__name__)


# Novo endpoint para registrar requisições com upload de anexos
@app.route('/nova-contratacao', methods=['POST'])
def nova_contratacao():
    if request.content_type and request.content_type.startswith('multipart/form-data'):
        dados = request.form.to_dict()
        files = request.files.getlist('anexos')
    else:
        dados = request.get_json() or {}
        files = []
    registro_path = 'data/licitacoes_comprasnet_registradas.csv'
    import csv
    file_exists = os.path.isfile(registro_path)
    anexos_salvos = []
    # Salva anexos se houver
    if files:
        for file in files:
            if file and allowed_file(file.filename):
                filename = secure_filename(file.filename)
                save_path = os.path.join(UPLOAD_FOLDER, filename)
                file.save(save_path)
                anexos_salvos.append(save_path)
    # Salva registro com caminho dos anexos
    with open(registro_path, 'a', newline='', encoding='utf-8') as f:
        writer = csv.DictWriter(f, fieldnames=[
            'objeto','valor_unitario','quantidade','valor_estimado','tipo','justificativa','responsavel','setor','criado_em','anexos'
        ])
        if not file_exists:
            writer.writeheader()
        writer.writerow({
            'objeto': dados.get('objeto',''),
            'valor_unitario': dados.get('valor_unitario',0),
            'quantidade': dados.get('quantidade',1),
            'valor_estimado': dados.get('valor_estimado',0),
            'tipo': dados.get('tipo',''),
            'justificativa': dados.get('justificativa',''),
            'responsavel': dados.get('responsavel',''),
            'setor': dados.get('setor',''),
            'criado_em': dados.get('criado_em',''),
            'anexos': ';'.join(anexos_salvos)
        })
    return jsonify({'sucesso': True, 'anexos': anexos_salvos})
# --- Rotas ---

# Endpoint de indicadores para painel de economia, conformidade e alertas
@app.route('/indicadores', methods=['GET'])
def indicadores():
    registro_path = 'data/licitacoes_comprasnet_registradas.csv'
    if not os.path.isfile(registro_path):
        return jsonify({'erro': 'Sem dados suficientes.'}), 404
    df = pd.read_csv(registro_path)
    # Indicador de economia: diferença entre valor estimado e valor contratado (se houver)
    df['valor_estimado'] = pd.to_numeric(df.get('valor_estimado', 0), errors='coerce').fillna(0)
    df['valor_contratado'] = pd.to_numeric(df.get('valor_contratado', 0), errors='coerce').fillna(0)
    economia_total = float((df['valor_estimado'] - df['valor_contratado']).sum()) if 'valor_contratado' in df.columns else 0
    # Indicador de conformidade: % de processos com todos campos obrigatórios preenchidos
    obrigatorios = ['objeto','valor_unitario','quantidade','valor_estimado','tipo','justificativa','responsavel','setor','criado_em']
    conformes = df[obrigatorios].notnull().all(axis=1).sum()
    conformidade = round(100 * conformes / len(df), 2) if len(df) > 0 else 0
    # Alertas de risco: valores estimados muito altos, ausência de anexos, campos vazios
    alertas = []
    if (df['valor_estimado'] > 1000000).any():
        alertas.append('Há requisições com valor estimado acima de R$ 1.000.000,00.')
    if 'anexos' in df.columns and (df['anexos'].isnull() | (df['anexos'] == '')).any():
        alertas.append('Há requisições sem documentos anexados.')
    for campo in obrigatorios:
        if df[campo].isnull().any() or (df[campo] == '').any():
            alertas.append(f'Campo obrigatório vazio: {campo}')
    return jsonify({
        'economia_total': economia_total,
        'conformidade': conformidade,
        'alertas': alertas
    })

from flask import Flask, jsonify, request, send_file
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
import os
import io
import glob
import subprocess

app = Flask(__name__)

# --- Rotas ---

@app.route('/plano-contratacoes', methods=['GET'])
def plano_contratacoes():
    # Exemplo: plano anual automático baseado em dados reais
    # Lê o arquivo de contratações registradas (inclui novas requisições do frontend)
    registro_path = 'data/licitacoes_comprasnet_registradas.csv'
    plano = []
    if os.path.isfile(registro_path):
        import csv
        with open(registro_path, newline='', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for row in reader:
                plano.append({
                    'objeto': row.get('objeto',''),
                    'valor_estimado': row.get('valor_estimado',0),
                    'quantidade': row.get('quantidade',1),
                    'descricao': row.get('justificativa',''),
                    'prazo_execucao': '',
                    'criado_em': row.get('criado_em','')
                })
    else:
        # Fallback: lê o CSV antigo se não houver registros
        csv_path = 'data/licitacoes_comprasnet_*.csv'
        arquivos = glob.glob(csv_path)
        if not arquivos:
            return jsonify({'erro': 'Nenhum arquivo de dados encontrado.'}), 404
        arquivo = max(arquivos, key=os.path.getmtime)
        df = pd.read_csv(arquivo)
        for _, row in df.iterrows():
            plano.append({
                'objeto': row.get('objeto',''),
                'valor_estimado': row.get('valor_estimado',0),
                'quantidade': row.get('quantidade',1),
                'descricao': row.get('descricao',''),
                'prazo_execucao': row.get('prazo_execucao',''),
                'criado_em': row.get('data','')
            })
    return jsonify({'plano': plano})
app = Flask(__name__)

@app.route('/relatorio', methods=['GET'])
def relatorio():
    # Gera relatório simples em CSV para download
    registro_path = 'data/licitacoes_comprasnet_registradas.csv'
    if os.path.isfile(registro_path):
        with open(registro_path, 'rb') as f:
            return send_file(
                io.BytesIO(f.read()),
                mimetype='text/csv',
                as_attachment=True,
                download_name='relatorio_contratacoes.csv'
            )
    else:
        # Fallback: exporta o CSV antigo se não houver registros
        csv_path = 'data/licitacoes_comprasnet_*.csv'
        import glob
        arquivos = glob.glob(csv_path)
        if not arquivos:
            return jsonify({'erro': 'Nenhum arquivo de dados encontrado.'}), 404
        arquivo = max(arquivos, key=os.path.getmtime)
        df = pd.read_csv(arquivo)
        output = io.StringIO()
        df.to_csv(output, index=False)
        output.seek(0)
        return send_file(io.BytesIO(output.getvalue().encode()), mimetype='text/csv', as_attachment=True, download_name='relatorio_contratacoes.csv')

@app.route('/gerar-documento', methods=['GET'])
def gerar_documento():
    # Gera documento simples em texto para download (pode ser expandido para PDF)
    csv_path = 'data/licitacoes_comprasnet_*.csv'
    import glob
    arquivos = glob.glob(csv_path)
    if not arquivos:
        return jsonify({'erro': 'Nenhum arquivo de dados encontrado.'}), 404
    arquivo = max(arquivos, key=os.path.getmtime)
    df = pd.read_csv(arquivo)
    conteudo = 'Plano de Contratações\n\n'
    for _, row in df.iterrows():
        conteudo += f"Objeto: {row.get('objeto','')} | Valor: {row.get('valor_estimado',0)} | Quantidade: {row.get('quantidade',1)} | Data: {row.get('data','')}\n"
    return send_file(io.BytesIO(conteudo.encode()), mimetype='text/plain', as_attachment=True, download_name='plano_contratacoes.txt')

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok'}), 200

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=8000)
