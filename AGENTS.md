# clone-tabnews-ia

Implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev) utilizando agentes de IA.

## Stack

- Next.js com App Router
- React
- JavaScript

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera o build de produção
- `npm run start`: inicia o servidor de produção
- `npm run lint`: verifica o código com ESLint
- `npm run format`: formata os arquivos com Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos

Antes de concluir uma tarefa, rode `npm run lint` e `npm run format:check`.

## Documentação

A documentação do Next.js da versão instalada fica em `node_modules/next/dist/docs/`. Consulte-a antes de usar qualquer API ou configuração do Next.js, em vez de confiar em conhecimento prévio, que pode estar desatualizado.

## Skills

`.claude/skills/` contém cópias reais de `.agents/skills/` (não symlinks, que quebram no Windows sem configuração extra). O hook de pre-commit roda `scripts/sync-skills.mjs` e mantém as cópias sincronizadas; o CI falha se estiverem diferentes.

## Setup em uma máquina nova

Requer Node.js >= 22.22.1. Depois de clonar, rode `npm install`: ele ativa o hook de pre-commit (Husky + lint-staged) e instala o MCP `chrome-devtools` usado em `.mcp.json`.
