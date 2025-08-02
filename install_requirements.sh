#!/bin/zsh
# Script para instalar todas as dependências essenciais do projeto Cardeal da Silva
REQ_FILE="$(dirname "$0")/requirements.txt"
if [ -f "$REQ_FILE" ]; then
    echo "Instalando dependências do requirements.txt..."
    /usr/local/bin/python3 -m pip install -r "$REQ_FILE"
else
    echo "Arquivo requirements.txt não encontrado em $REQ_FILE. Instalando pacotes essenciais manualmente..."
    /usr/local/bin/python3 -m pip install streamlit pandas scikit-learn joblib openpyxl watchdog flask sqlalchemy pytest coverage requests
fi
echo "Dependências instaladas com sucesso!"
