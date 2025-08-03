# Documentação do Frontend

## Variáveis de Ambiente

- Para ambiente de produção, configure a URL da API backend conforme necessário.
- Para testes automatizados, defina a variável `API_URL` no ambiente do Jest.
- Para desenvolvimento local, utilize o proxy do Vite (já configurado).

## Scripts

- `npm run dev` — Inicia o servidor de desenvolvimento
- `npm run build` — Gera o build de produção
- `npm test` — Executa os testes automatizados

## CI/CD

- O workflow `.github/workflows/frontend-ci.yml` executa build, testes e pode ser adaptado para deploy automático.

## Integração Backend

- O frontend espera que o backend Flask esteja disponível em `/api` (proxy local ou produção).
- Para produção, sirva o conteúdo da pasta `dist/` pelo backend Flask ou via servidor estático.

## Deploy

- O build de produção está em `dist/`.
- Pode ser hospedado em qualquer serviço de arquivos estáticos ou integrado ao backend Flask.

---

Dúvidas? Consulte o README principal ou abra uma issue.
