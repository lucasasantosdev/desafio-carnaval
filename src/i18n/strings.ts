import type { BodyMeasure, DietStatus, WorkoutStatus } from '../domain/types'
import type { BodyMetric } from '../domain/measurements'

// Todos os textos exibidos ao usuário ficam aqui, em PT-BR.

export const workoutLabels: Record<WorkoutStatus, string> = {
  done: 'Treinou',
  rest: 'Descanso',
  missed: 'Faltou',
}

export const dietLabels: Record<DietStatus, string> = {
  followed: 'Cumpriu',
  partial: 'Parcial',
  broken: 'Furou',
}

export const measureLabels: Record<BodyMeasure, string> = {
  waist: 'Cintura',
  abdomen: 'Abdômen',
  hips: 'Quadril',
  chest: 'Peito',
  arm: 'Braço',
  thigh: 'Coxa',
}

export const metricLabel = (metric: BodyMetric): string =>
  metric === 'weight' ? 'Peso' : measureLabels[metric]

export const metricUnit = (metric: BodyMetric): string => (metric === 'weight' ? 'kg' : 'cm')

/** Iniciais dos dias da semana, começando no domingo. */
export const weekdayInitials = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
export const weekdayShort = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

export const t = {
  appName: 'Desafio Carnaval',
  pending: 'Pendente',
  workout: 'Treino',
  diet: 'Dieta',
  note: 'Nota',
  notePlaceholder: 'Como foi o dia? (opcional)',
  trainingDay: 'Dia de treino',
  restDay: 'Dia de descanso',
  today: 'Hoje',
  save: 'Salvar',
  cancel: 'Cancelar',
  close: 'Fechar',
  back: 'Voltar',
  next: 'Próximo',
  skip: 'Pular',
  finish: 'Bora pro bloco!',

  tabs: { home: 'Início', calendar: 'Calendário', body: 'Corpo', settings: 'Ajustes' },

  home: {
    left: 'Faltam',
    days: (n: number) => (n === 1 ? 'dia' : 'dias'),
    untilCarnival: 'pro Carnaval',
    todayPoster: 'O dia de hoje',
    pendingHint: 'Hoje ainda está pendente — marca aí!',
    notStarted: (date: string) => `Seu Desafio começa em ${date}.`,
    adherence: 'Aderência',
    streak: 'Sequência',
    best: 'recorde',
    noData: '—',
    newRecord: 'Novo recorde!',
  },

  calendar: {
    title: 'Calendário',
    legend: 'Toque num dia para registrar',
    outside: 'Fora do Desafio',
    future: 'Ainda não chegou',
  },

  body: {
    title: 'Corpo',
    newMeasurement: 'Nova medição',
    date: 'Data',
    weight: 'Peso (kg)',
    replaceHint: 'Já existe uma medição nessa data — salvar vai substituí-la.',
    saved: 'Medição salva!',
    evolution: 'Evolução',
    delta: 'desde a primeira medição',
    notEnough: 'Registre pelo menos duas medições para ver a evolução.',
    history: 'Histórico',
    empty: 'Nenhuma medição ainda.',
    delete: 'Excluir',
    confirmDelete: (date: string) => `Excluir a medição de ${date}?`,
  },

  settings: {
    title: 'Ajustes',
    challenge: 'Desafio',
    dDay: 'Dia D',
    startDate: 'Data de início',
    invalidDates: 'A data de início precisa ser antes do Dia D.',
    saveDates: 'Salvar datas',
    datesSaved: 'Datas atualizadas!',
    plan: 'Plano semanal',
    planHint: 'Mudanças valem a partir de hoje; o histórico é preservado.',
    savePlan: 'Salvar plano',
    planSaved: 'Plano atualizado!',
    measures: 'Medidas acompanhadas',
    measuresHint: 'Desativar só esconde — o histórico continua guardado.',
    backup: 'Backup',
    backupHint: 'Seus dados ficam só neste aparelho. Exporte de vez em quando.',
    export: 'Exportar JSON',
    import: 'Importar JSON',
    confirmImport: 'Importar vai substituir TODOS os dados atuais. Continuar?',
    importError: 'Arquivo inválido — nada foi alterado.',
    imported: 'Backup importado!',
    danger: 'Novo Desafio',
    dangerHint: 'Apaga tudo e começa do zero. Exporte antes se quiser guardar.',
    newChallenge: 'Começar novo Desafio',
    confirmReset: 'Isso apaga TODOS os dados. Exportar um backup antes?',
    confirmResetFinal: 'Tem certeza? Essa ação não pode ser desfeita.',
  },

  onboarding: {
    kicker: 'Concentração do bloco',
    steps: [
      { title: 'Qual é o seu Dia D?', text: 'A data que a contagem regressiva vai mirar. Sugestão: o sábado de Carnaval.' },
      { title: 'Quando começa o Desafio?', text: 'Pode ser hoje ou uma data passada — os dias anteriores ficam pendentes para você preencher.' },
      { title: 'Seu plano semanal', text: 'Marque os dias de treino. Os outros são de descanso.' },
      { title: 'O que vamos medir?', text: 'Escolha as medidas corporais que quer acompanhar, além do peso.' },
      { title: 'Medição inicial', text: 'Registre o ponto de partida. Dá para pular e fazer depois.' },
    ],
    pickOneDay: 'Escolha pelo menos um dia de treino.',
  },

  carnival: {
    title: 'É Carnaval!',
    subtitle: 'O Desafio acabou. Hora de curtir o bloco.',
    summary: 'Resumo do Desafio',
    days: (n: number) => `${n} dias de Desafio`,
    newChallenge: 'Planejar o próximo',
  },
}
