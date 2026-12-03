# Desafio Carnaval

Contagem regressiva de treino e dieta até o Carnaval. App instalável (PWA), mobile-first, que funciona offline e guarda tudo no próprio aparelho (`localStorage`) — sem backend, sem login.

## O que faz

Cada aba do app, com uma tela de exemplo (dados fictícios):

<table>
  <tr>
    <td width="220"><img src="docs/screenshots/onboarding.webp" alt="Onboarding: escolha do Dia D" width="200"></td>
    <td>
      <h3>Primeiro acesso</h3>
      Um passo a passo curto configura o Desafio: o <b>Dia D</b> (padrão: sábado de Carnaval, 06/02/2027), a <b>Data de início</b>, o <b>Plano semanal</b>, as medidas que você quer acompanhar e uma medição inicial (opcional).
    </td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/home.webp" alt="Início: contagem regressiva, registro do dia, aderência e sequência" width="200"></td>
    <td>
      <h3>Início</h3>
      <ul>
        <li><b>Contagem regressiva</b> em dias até o Dia D.</li>
        <li><b>Registro do dia</b>: treino (Treinou / Descanso / Faltou), dieta (Cumpriu / Parcial / Furou) e uma nota.</li>
        <li><b>Aderência</b> e <b>Sequência</b> (atual e recorde) de treino e dieta, com confete ao bater um recorde.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/calendar.webp" alt="Calendário do Desafio com o status de cada dia" width="200"></td>
    <td>
      <h3>Calendário</h3>
      O Desafio mês a mês: os dias de treino do Plano semanal e o status de treino e dieta de cada dia. Toque num dia passado para editar o registro.
    </td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/body.webp" alt="Corpo: nova medição, gráfico de evolução e histórico" width="200"></td>
    <td>
      <h3>Corpo</h3>
      Registre peso e medidas corporais (cintura, abdômen, quadril…), acompanhe a evolução no gráfico e consulte o histórico de medições.
    </td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/settings.webp" alt="Ajustes: datas, plano semanal, medidas e backup" width="200"></td>
    <td>
      <h3>Ajustes</h3>
      <ul>
        <li>Alterar as datas do Desafio e o Plano semanal (mudanças valem a partir de hoje; o histórico é preservado).</li>
        <li>Escolher as medidas acompanhadas.</li>
        <li><b>Backup</b>: exportar e importar os dados em JSON.</li>
        <li>Começar um novo Desafio do zero.</li>
      </ul>
    </td>
  </tr>
</table>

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
