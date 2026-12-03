# Plano — Desafio Carnaval

## Context
Projeto vazio (só `GLOSSARY.md`). Na sessão de grilling definimos um app pessoal, sem backend, para acompanhar treino e dieta até o Carnaval: countdown em dias até o **Dia D**, calendário com **Registros do dia**, **Aderência**/**Sequência**, **Medições** corporais e backup em JSON. Todas as decisões estão no resumo da conversa e no [GLOSSARY.md](GLOSSARY.md).

**Idioma do código:** tudo em inglês (identificadores, nomes de arquivos, tipos, valores de enum, chaves de storage, nomes de testes). Só os **comentários** e os **textos exibidos ao usuário** ficam em PT-BR.

Mapeamento dos termos do glossário para o código (será registrado num `CLAUDE.md` para manter a consistência):

| Glossário | Código |
|---|---|
| Dia D | `dDay` |
| Desafio | `Challenge` |
| Data de início | `startDate` |
| Plano semanal / vigência | `WeeklyPlan` / `effectiveFrom` |
| Dia de treino | `trainingDay` (`isTrainingDay`) |
| Registro do dia | `DailyEntry` |
| Status de treino: Treinou / Descanso / Faltou | `WorkoutStatus`: `'done' \| 'rest' \| 'missed'` |
| Status de dieta: Cumpriu / Parcial / Furou | `DietStatus`: `'followed' \| 'partial' \| 'broken'` |
| Pendente | `undefined` (ausência de status), helper `isPending` |
| Nota | `note` |
| Aderência | `adherence` |
| Sequência (atual/recorde) | `Streak { current, best }` |
| Medição | `Measurement` |
| Medida corporal | `BodyMeasure`: `'waist' \| 'abdomen' \| 'hips' \| 'chest' \| 'arm' \| 'thigh'` |

Duas decisões finais:
- Um dia passado **Pendente** conta contra a Aderência (entra no denominador). O dia de hoje nunca pesa.
- O Desafio vai de `dataInicio` até a **véspera** do Dia D. O Dia D não aceita registro.

## Direção visual (frontend-design)
**"Cartaz de bloco na madrugada"**: estética de lambe-lambe/cartaz de bloco de rua colado num muro à noite.
- Fundo azul-noite `#140C2E` com grão (SVG noise) e serpentinas em SVG atravessando a tela em diagonal.
- Cards como cartazes de papel `#F6EBD9`, levemente rotacionados (±1–2°), com bordas recortadas e sombra dura deslocada (sem blur).
- Acentos: amarelo-abadá `#FFD23F` (treino), rosa-frevo `#FF3E8A` (dieta), verde-confete `#19C39C` (sucesso), lilás `#9B5DE5` usado com moderação.
- Tipografia: **Bagel Fat One** (display; o número do countdown fica gigante e domina a tela inicial) + **Bricolage Grotesque** (corpo). As duas vêm via `@fontsource`, empacotadas, para funcionar offline.
- Movimento: entrada escalonada dos cartazes ao trocar de aba; "carimbo" (scale+rotate) ao marcar um status; confete (canvas leve, sem lib) só ao bater recorde de Sequência ou na tela "É Carnaval!". Tudo respeita `prefers-reduced-motion`.
- Destaque pulsante no card de hoje enquanto ele estiver Pendente.

## Stack
Vite + React + TypeScript, Tailwind v4 (`@tailwindcss/vite`, tokens em CSS variables), date-fns, Recharts, Vitest, vite-plugin-pwa, zod (validar o import e o localStorage). Navegação por abas em estado local, sem router. Deploy na Vercel (SPA estático).

## Estrutura
```
src/
  domain/            # puro, sem React — 100% testado
    dates.ts         # IsoDate 'yyyy-MM-dd' local, today(), challengeDays(), daysUntilDDay()
    weeklyPlan.ts    # activePlan(plans, date), isTrainingDay()
    progress.ts      # workoutAdherence(), dietAdherence(), workoutStreak(), dietStreak()
    measurements.ts  # série por medida, variação desde a primeira Measurement
    types.ts         # tipos do domínio
  storage/
    schema.ts        # zod schema AppData v1 (+ campo version p/ migrações)
    repository.ts    # load/save localStorage, exportJson(), importJson()
  state/AppStore.tsx # Context + useReducer, persiste a cada ação
  i18n/strings.ts    # todos os textos de UI em PT-BR, centralizados
  screens/ Onboarding, Home, Calendar, Body, Settings, CarnivalDay
  components/ Poster, Countdown, StatusPicker, DailyEntrySheet, TabBar, Streamers, Confetti, MeasureChart
  styles/index.css   # tokens, grão, fontes
```

## Modelo de dados (localStorage, chave `carnival-challenge:v1`)
```ts
AppData = {
  version: 1,
  challenge: { dDay: IsoDate, startDate: IsoDate },
  plans: { effectiveFrom: IsoDate, trainingWeekdays: number[] /* 0 = domingo */ }[],
  entries: Record<IsoDate, { workout?: WorkoutStatus; diet?: DietStatus; note?: string }>,
  measurements: Record<IsoDate, { weight?: number; measures: Partial<Record<BodyMeasure, number>> }>,
  activeMeasures: BodyMeasure[]
}
```
Sem `AppData` salvo → Onboarding.

## Regras do domínio (`src/domain`)
- **Dias do Desafio**: `[startDate, dDay - 1]`. **Dias decorridos** vão até ontem (hoje só entra quando já foi marcado como sucesso; nunca pesa contra). Registros fora do intervalo ficam guardados, mas são ignorados.
- **Countdown**: `differenceInCalendarDays(dDay, today)`. Se for ≤ 0, mostra a tela `CarnivalDay` com o resumo final e o botão "Novo Desafio".
- **activePlan(d)**: o último plano com `effectiveFrom ≤ d`; se não houver, o primeiro. Mudar o plano em Ajustes cria uma entrada com `effectiveFrom = today` (ou substitui a de hoje, se já existir).
- **workoutAdherence**: Dias de treino decorridos com `done` ÷ Dias de treino decorridos (dias Pendentes passados contam no denominador).
- **dietAdherence**: (`followed` + 0,5·`partial`) ÷ dias decorridos.
- **workoutStreak**, lida da data mais recente para a mais antiga a partir de hoje:
  - `done` soma 1.
  - Dia de descanso do plano, marcado ou Pendente, é neutro (não soma nem quebra).
  - `rest` em Dia de treino, `missed` e Dia de treino passado Pendente quebram.
  - Hoje Pendente é neutro.
- **dietStreak**: só `followed` soma; `partial`, `broken` e dia passado Pendente quebram; hoje Pendente é neutro.
- **Recorde**: a maior sequência entre todos os dias do Desafio, com a mesma regra.
- **Edição**: só datas ≤ hoje e dentro do Desafio.
- **Validações**: `startDate < dDay`. Importar valida com zod e substitui tudo após confirmação. "Novo Desafio" apaga tudo após confirmação e sugere exportar antes.

## Telas
Abaixo, os nomes das telas na UI estão em PT-BR; os componentes correspondentes são `Onboarding`, `Home`, `Calendar`, `Body`, `Settings` e `CarnivalDay`.

- **Onboarding** (stepper de 5 cartazes): Dia D (padrão 2027-02-06) → Data de início (padrão hoje; pode ser no passado) → Plano semanal (chips dos dias da semana) → Medidas ativas → Medição inicial (pode pular). Só salva no fim.
- **Início**: o número gigante "FALTAM 65 DIAS"; o cartaz de hoje com `StatusPicker` para treino e dieta, mais um campo de nota; cartazes de Aderência (%) e Sequência (atual/recorde) para treino e dieta.
- **Calendário**: grade mensal limitada aos meses do Desafio, com navegação ‹ ›. Cada dia tem duas meias-bolinhas (treino em amarelo, dieta em rosa, com cor/opacidade por status), mostra se é dia de treino do plano e destaca hoje. Dias futuros ficam desativados. Tocar em um dia abre o `RegistroSheet` (bottom sheet).
- **Corpo**: formulário da Medição (data padrão = hoje; salvar na mesma data substitui) com peso + medidas ativas; seletor de medida + `GraficoMedida` (Recharts, linha) + variação desde a primeira Medição; lista do histórico com opção de excluir.
- **Ajustes**: editar Dia D e Data de início (com validação), Plano semanal (vale a partir de hoje), Medidas ativas, Exportar JSON (download), Importar JSON (input file + confirmação), Novo Desafio.
- **TabBar** inferior fixa com 4 abas, respeitando a safe-area do iOS.

## PWA
`vite-plugin-pwa` com `registerType: 'autoUpdate'`, manifest pt-BR (`display: standalone`, theme `#140C2E`) e ícones gerados a partir de `public/icon.svg` via `@vite-pwa/assets-generator`.

## Passos de execução
1. Scaffold: `npm create vite@latest . -- --template react-ts`, instalar dependências, configurar Tailwind, Vitest e PWA.
2. `src/domain` + testes Vitest (TDD nas regras acima: vigência do plano, aderências, sequências, limites do Desafio, countdown).
3. `storage` (schema zod, repositório, export/import) + testes de round-trip/validação.
4. `AppStore` + telas + componentes com a direção visual.
5. PWA + ícones.
6. Atualizar o `GLOSSARY.md`: o **Desafio** termina na véspera do **Dia D**; um dia passado **Pendente** conta contra a **Aderência**; um dia de descanso do plano que ficou Pendente é neutro na **Sequência**.
7. `CLAUDE.md` com a convenção de idioma (código em inglês; comentários e UI em PT-BR) e a tabela de mapeamento glossário → código. Salvar essa convenção também como memória de feedback.
8. `README.md` curto (rodar, testar, deploy na Vercel).

## Verificação
- `npm run test` — testes de domínio e storage passando.
- `npm run build` sem erros de tipo; `npm run preview` e checar:
  - fazer o Onboarding completo;
  - marcar hoje e ver Aderência/Sequência atualizarem;
  - marcar ontem no Calendário;
  - confirmar que dias futuros estão bloqueados;
  - registrar uma Medição e ver o gráfico;
  - mudar o plano e confirmar que o histórico se mantém;
  - exportar → Novo Desafio → importar e conferir que os dados voltam;
  - simular um Dia D ≤ hoje em Ajustes e ver a tela "É Carnaval!".
- Lighthouse/DevTools: manifest válido, service worker ativo, app abre offline.

## Status da execução (03/12/2026)

Todos os passos foram executados.

- `npm test`: 43 testes passando (domínio + storage).
- `npm run build` e `npm run lint`: sem erros nem avisos.
- Verificação visual com Playwright em viewport mobile (390×844) do onboarding, Início, Calendário (+ bottom sheet), Corpo, Ajustes e da tela "É Carnaval!": nenhum erro no console.

Ajustes feitos durante a execução, em relação ao plano:

- `Body` carregado com `React.lazy` (Recharts fica num chunk separado).
- `DailyEntrySheet` renderizado via portal, para ficar acima da TabBar.
- Fonte Bagel Fat One importada só com os subsets `latin`/`latin-ext`.
- Helpers não-componentes separados em `confettiEvent.ts`, `statusColors.ts` e `measurementDraft.ts` (fast refresh).

Ainda não testado manualmente: exportar/importar pelo navegador (a lógica está coberta por testes), instalação do PWA num celular real e o deploy na Vercel.
