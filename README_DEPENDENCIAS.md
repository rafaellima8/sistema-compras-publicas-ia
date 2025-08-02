# Instalação Automática de Dependências

## Instalação Rápida (Recomendado)

Execute o script abaixo no terminal, a partir da pasta do projeto:

```sh
./install_requirements.sh
```

O script detecta o arquivo `requirements.txt` e instala todos os pacotes essenciais automaticamente. Caso o arquivo não exista, instala manualmente os principais pacotes do projeto.

## Para Ambientes Docker

O script pode ser chamado no Dockerfile para garantir que todas as dependências estejam presentes na imagem.

Exemplo de trecho no Dockerfile:

```dockerfile
COPY install_requirements.sh ./
RUN chmod +x install_requirements.sh && ./install_requirements.sh
```

## Para Ambientes CI/CD

Adicione o comando de execução do script no pipeline (GitHub Actions, GitLab CI, etc) para garantir que o ambiente esteja sempre pronto para rodar testes, coletas e dashboards.

Exemplo (GitHub Actions):

```yaml
- name: Instalar dependências
  run: ./install_requirements.sh
```

---

Dúvidas ou problemas? Consulte o responsável técnico ou abra uma issue no repositório.
