import { z } from 'zod'
import { BODY_MEASURES, DIET_STATUSES, WORKOUT_STATUSES, type AppData } from '../domain/types'

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
const positive = z.number().positive().finite()

export const appDataSchema = z
  .object({
    version: z.literal(1),
    challenge: z.object({ dDay: isoDate, startDate: isoDate }),
    plans: z
      .array(
        z.object({
          effectiveFrom: isoDate,
          trainingWeekdays: z.array(z.number().int().min(0).max(6)),
        }),
      )
      .min(1),
    entries: z.record(
      isoDate,
      z.object({
        workout: z.enum(WORKOUT_STATUSES).optional(),
        diet: z.enum(DIET_STATUSES).optional(),
        note: z.string().optional(),
      }),
    ),
    measurements: z.record(
      isoDate,
      z.object({
        weight: positive.optional(),
        measures: z.partialRecord(z.enum(BODY_MEASURES), positive),
      }),
    ),
    activeMeasures: z.array(z.enum(BODY_MEASURES)),
  })
  // Regra do Desafio: a Data de início vem antes do Dia D.
  .refine((d) => d.challenge.startDate < d.challenge.dDay, {
    message: 'startDate must be before dDay',
    path: ['challenge'],
  }) satisfies z.ZodType<AppData>
