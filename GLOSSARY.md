# Desafio Carnaval

Acompanhamento pessoal de treino e dieta durante a preparação para o Carnaval, com contagem regressiva até a data alvo.

## Desafio

**Dia D**:
A data alvo da contagem regressiva, escolhida pelo usuário (por padrão, o sábado de Carnaval); a contagem é em dias de calendário.
_Avoid_: Data final, deadline, Carnaval (como sinônimo da data)

**Desafio**:
O período que vai da **Data de início** até a véspera do **Dia D**, no qual o progresso é acompanhado.
_Avoid_: Projeto, programa, ciclo

**Data de início**:
O primeiro dia do **Desafio**, escolhido pelo usuário.
_Avoid_: Começo, data de cadastro

**Plano semanal**:
A definição de quais dias da semana são **Dias de treino** e quais são de descanso, válida a partir de uma data de vigência; um novo **Plano semanal** substitui o anterior só dali em diante.
_Avoid_: Rotina, agenda, cronograma

**Dia de treino**:
Um dia que o **Plano semanal** vigente marca como de treino.
_Avoid_: Dia planejado

## Acompanhamento diário

**Registro do dia**:
O que o usuário marcou sobre um dia do **Desafio**: um **Status de treino**, um **Status de dieta** e uma **Nota** opcional.
_Avoid_: Marcação, check-in, log

**Status de treino**:
O resultado de um dia em relação ao treino: **Treinou**, **Descanso** ou **Faltou**; sem marcação, é **Pendente**.
_Avoid_: Check de treino, treino feito

**Status de dieta**:
O resultado de um dia em relação à dieta: **Cumpriu**, **Parcial** ou **Furou**; sem marcação, é **Pendente**.
_Avoid_: Check de dieta

**Pendente**:
Estado de um dia ainda não marcado. Hoje **Pendente** nunca pesa contra; um dia passado **Pendente** conta como não cumprido na **Aderência** e quebra a **Sequência**.
_Avoid_: Vazio, não feito

## Progresso

**Aderência de treino**:
Proporção de **Dias de treino** já decorridos (da **Data de início** até ontem) com **Status de treino** Treinou.
_Avoid_: Taxa de sucesso, frequência

**Aderência de dieta**:
Proporção dos dias já decorridos do **Desafio** em que a dieta foi cumprida, contando Parcial como meio dia.
_Avoid_: Taxa de sucesso

**Sequência**:
Quantidade de dias consecutivos de sucesso, contada separadamente para treino e para dieta, com valor atual e recorde. No treino, só Treinou soma, e um dia de descanso do **Plano semanal**, marcado ou **Pendente**, não soma nem quebra; na dieta, só Cumpriu soma. Um dia passado **Pendente** quebra a **Sequência**; o dia de hoje, não.
_Avoid_: Streak, combo

**Nota**:
Texto livre opcional anexado a um **Registro do dia**.
_Avoid_: Observação, comentário

## Corpo

**Medição**:
O peso e/ou as **Medidas corporais** registrados em uma data; há no máximo uma **Medição** por data.
_Avoid_: Pesagem, avaliação

**Medida corporal**:
Uma circunferência de uma parte do corpo (cintura, abdômen, quadril, peito, braço ou coxa) que o usuário escolheu acompanhar.
_Avoid_: Métrica, circunferência
