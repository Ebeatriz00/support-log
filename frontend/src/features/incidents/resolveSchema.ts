import { z } from 'zod'

export const resolveSchema = z.object({
  solution: z
    .string()
    .trim()
    .min(20, 'Describe la solución con al menos 20 caracteres para que otros puedan reutilizarla')
    .max(4000, 'Máximo 4000 caracteres'),
  timeSpentMinutes: z
    .number({ error: 'Requerido' })
    .int('Sin decimales')
    .min(1, 'Mínimo 1')
    .max(10_000, 'Máximo 10,000'),
})

export type ResolveValues = z.infer<typeof resolveSchema>

export const withSuggestion = (draft: string, suggestion: string) =>
  draft.trim() ? `${draft.trimEnd()}\n\n${suggestion}` : suggestion
