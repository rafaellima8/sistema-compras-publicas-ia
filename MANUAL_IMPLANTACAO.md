# Manual de Implantação – Sistema de Compras Públicas com IA

## 1. Requisitos do Servidor
- Ubuntu 22.04+ ou Windows Server
- Python 3.10+
- Node.js 18+
- npm 9+
- (Opcional) Docker e docker-compose
- Acesso à internet para baixar dependências

## 2. Instalação do Backend (API)
1. Acesse a pasta do backend:
   ```sh
   cd PROJETOCOMPRAS/coletores/coletores
   ```
2. Crie e ative o ambiente virtual (recomendado):
   ```sh
   python3 -m venv .venv
   source .venv/bin/activate
   ```
3. Instale as dependências:
   ```sh
   pip install flask pandas numpy scikit-learn
   ```
4. Execute o backend:
   ```sh
   python api_backend.py
   ```
   O backend ficará disponível em http://localhost:8000

## 3. Instalação do Frontend (Interface)
1. Acesse a pasta do frontend:
   ```sh
   cd PROJETOCARDEALDASILVA
   ```
2. Instale as dependências:
   ```sh
   npm install
   ```
3. Execute o frontend:
   ```sh
   npm run dev
   ```
   O sistema ficará disponível em http://localhost:5173

## 4. Inserção de Dados
- Coloque o arquivo `sinapi_ba.csv` e outros CSVs reais na pasta `public/` do frontend.
- Os coletores automáticos do backend alimentam os dados de licitações em `data/`.
- Os documentos digitais anexados às requisições são armazenados automaticamente na pasta `uploads/` do backend.

## 5. Acesso ao Sistema
- Acesse http://localhost:5173
- Login: **admin**
- Senha: **admin**
- Setor: **Licitações**

## 6. Funcionalidades Principais
- Nova Contratação: autocomplete, cálculo, justificativa e tipo sugerido com dados reais. Permite anexar documentos digitais (PDF, imagens, DOC) às requisições.
- Dashboard: gráficos reais por categoria e painel de indicadores de economia, conformidade e alertas de risco.
- Análise Preditiva: previsões reais, sem placeholders.
- Plano de Contratações, Relatórios, Documentos: exportação real via botões nas abas.

## 7. Checklist de Apresentação ao Cliente
- [x] Login obrigatório e seguro
- [x] Menu lateral único, visual institucional
- [x] Todas as abas funcionais, sem dados simulados
- [x] Dados reais em todas as telas (CSV/API)
- [x] Exportação de relatórios e documentos reais
- [x] Permite anexar documentos digitais às requisições
- [x] Painel de indicadores de economia, conformidade e alertas de risco
- [x] Layout responsivo, faixa verde e brasão no rodapé
- [x] Pronto para uso e expansão

## 8. Expansão e Suporte
- Para adicionar novos objetos/categorias, basta atualizar os CSVs ou integrar novas APIs.
- O código é modular e facilmente expansível.
- Suporte técnico: [Seu contato aqui]

---

**Sistema pronto para produção e uso imediato na Prefeitura Municipal de Cardeal da Silva.**
