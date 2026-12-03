# CLAUDE.md

PWA pessoal (sem backend) de contagem regressiva de treino e dieta até o Carnaval. Dados só no `localStorage`.

## Convenções

- **Código em inglês**: identificadores, nomes de arquivos, tipos, valores de enum, chaves de storage, nomes de testes.
- **PT-BR** apenas em comentários e textos exibidos ao usuário. Todo texto de UI fica em `src/i18n/strings.ts`.
- O vocabulário do domínio está em [GLOSSARY.md](GLOSSARY.md). Use o mapeamento abaixo ao escrever código.
- Regras de negócio ficam em `src/domain` (funções puras, testadas com Vitest). Componentes não calculam progresso por conta própria.
- Datas do domínio são strings `yyyy-MM-dd` no fuso local (`IsoDate`); nunca use `new Date('yyyy-MM-dd')` (UTC). Use `fromIsoDate`/`toIsoDate`.

## Glossário → código

| Glossário | Código |
|---|---|
| Dia D | `dDay` |
| Desafio | `Challenge` |
| Data de início | `startDate` |
| Plano semanal / vigência | `WeeklyPlan` / `effectiveFrom` |
| Dia de treino | `isTrainingDay` |
| Registro do dia | `DailyEntry` |
| Treinou / Descanso / Faltou | `WorkoutStatus`: `'done' \| 'rest' \| 'missed'` |
| Cumpriu / Parcial / Furou | `DietStatus`: `'followed' \| 'partial' \| 'broken'` |
| Pendente | status ausente (`undefined`) |
| Nota | `note` |
| Aderência | `workoutAdherence` / `dietAdherence` |
| Sequência (atual/recorde) | `Streak { current, best }` |
| Medição | `Measurement` |
| Medida corporal | `BodyMeasure`: `'waist' \| 'abdomen' \| 'hips' \| 'chest' \| 'arm' \| 'thigh'` |

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm test` — testes (roda com `TZ=America/Sao_Paulo`)
- `npm run build` — type-check + build + service worker
- `npm run lint` — oxlint
- `npm run generate-pwa-assets` — regenera ícones a partir de `public/icon.svg`
