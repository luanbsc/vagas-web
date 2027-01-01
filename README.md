# vagas-web

Front-end de uma plataforma para montar currículos legíveis por ATS e acompanhar vagas de programação no Brasil.

> Em construção. Por enquanto a página só mostra se a API está no ar.

## Tecnologias

React, TypeScript e Vite, hospedado no Cloudflare Workers. A API fica em um projeto separado.

## Como fala com a API

O navegador chama `/api/...` no mesmo endereço do site, e a chamada é repassada para a API:

- **Em produção**, pelo Worker em `worker/index.ts`, por dentro da Cloudflare.
- **Em desenvolvimento**, pelo proxy do Vite, para `http://127.0.0.1:8787`.

## Rodar

Requer Node.js 22.18 ou mais novo.

```bash
npm install
npm run dev
```

A página abre em http://localhost:5173. Sem a API rodando na porta 8787, ela mostra "A API não respondeu".

## Comandos

| Comando | Para quê |
| --- | --- |
| `npm run dev` | Ambiente de desenvolvimento |
| `npm run build` | Verifica os tipos e gera os arquivos em `dist/` |
| `npm run lint` | Verifica o código |
| `npm run types` | Atualiza `worker/env.d.ts` depois de mudar o `wrangler.jsonc` |
| `npm run deploy` | Compila e publica na Cloudflare. O Worker `vagas-api` precisa já estar publicado |

Este repositório é público: chaves, senhas e dados pessoais não entram aqui.
