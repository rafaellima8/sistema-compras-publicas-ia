# frontend-novo: Procurement Automation SPA

This project is a Vite + React + TypeScript single-page application (SPA) for procurement automation, designed to integrate seamlessly with the Flask backend.

## Features
- JWT authentication and secure session management
- CRUD operations for procurement data
- Interactive dashboards and data visualization
- File uploads and downloads
- Robust RESTful API integration with the backend
- Production-ready configuration (Docker, CI/CD, environment variables)
- Automated tests (unit, integration, e2e)
- OpenAPI/Swagger documentation integration

## Getting Started

1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Run the development server:**
   ```sh
   npm run dev
   ```
3. **Build for production:**
   ```sh
   npm run build
   ```

## Project Structure
- `src/` — Main application source code
- `public/` — Static assets
- `.github/` — Copilot and workflow instructions

## Integration
- Connects to the Flask backend via RESTful APIs (see backend documentation for endpoints and JWT usage).

## Contributing
- Follow best practices for React, TypeScript, and Vite.
- Ensure all new features include tests and documentation.

---

Para desenvolvimento local, utilize o proxy do Vite para redirecionar /api para o backend Flask.
Exemplo de configuração (vite.config.ts):

```ts
server: {
  proxy: {
    '/api': 'http://localhost:5000',
  },
},
```

Para produção, configure o backend para servir os arquivos estáticos do build (dist/).

For more details, see the backend README and the `.github/copilot-instructions.md` file.
