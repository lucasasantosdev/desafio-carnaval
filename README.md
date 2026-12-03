# Desafio Carnaval

Contagem regressiva de treino e dieta até o Carnaval. App instalável (PWA), mobile-first, que funciona offline e guarda tudo no próprio aparelho (`localStorage`) — sem backend, sem login.

## O que faz

- **Countdown** em dias até o Dia D (padrão: sábado de Carnaval, 06/02/2027).
- **Registro do dia**: treino (Treinou / Descanso / Faltou), dieta (Cumpriu / Parcial / Furou) e uma nota.
- **Calendário** do Desafio, com o Plano semanal e o status de cada dia; dias passados podem ser editados.
- **Aderência** e **Sequência** (atual e recorde) de treino e dieta.
- **Corpo**: peso e medidas corporais, com gráfico de evolução.
- **Backup**: exportar/importar JSON.

Vocabulário e regras: [GLOSSARY.md](GLOSSARY.md). Plano de implementação: [PLAN.md](PLAN.md).

## Rodando

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # testes das regras de domínio e storage
npm run build      # gera dist/ com service worker
npm run preview    # serve o build
```

## Deploy (Vercel)

Importe o repositório na Vercel. O preset **Vite** é detectado automaticamente (build `npm run build`, saída `dist`). Não há rotas no servidor: é uma SPA de página única.

## Stack

React 19 · Vite 8 · TypeScript · Tailwind CSS 4 · date-fns · Recharts · zod · Vitest · vite-plugin-pwa
