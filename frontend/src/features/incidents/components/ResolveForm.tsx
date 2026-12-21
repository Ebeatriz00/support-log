import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { TextArea } from '../../../shared/ui/TextArea'
import { TextField } from '../../../shared/ui/TextField'
import { incidentsApi } from '../api'
import { useIncidentAction } from '../hooks'

const schema = z.object({
  solution: z
    .string()
    .trim()
    .min(20, 'Describe la solución con al menos 20 caracteres para que otros puedan reutilizarla'),
  timeSpentMinutes: z.number({ error: 'Requerido' }).int().min(1, 'Mínimo 1').max(10000),
})

type ResolveValues = z.infer<typeof schema>

export function ResolveForm({ incidentId }: { incidentId: string }) {
  const resolve = useIncidentAction((values: ResolveValues) =>
    incidentsApi.resolve(incidentId, values.solution, values.timeSpentMinutes),
  )
  const { register, handleSubmit, formState } = useForm<ResolveValues>({
    resolver: zodResolver(schema),
    defaultValues: { solution: '', timeSpentMinutes: 15 },
  })

  return (
    <form
      onSubmit={handleSubmit((values) => resolve.mutate(values))}
      noValidate
      className="flex flex-col gap-3"
    >
      <TextArea
        label="Solución aplicada"
        error={formState.errors.solution?.message}
        {...register('solution')}
      />
      <TextField
        label="Tiempo invertido (min)"
        type="number"
        className="max-w-40"
        error={formState.errors.timeSpentMinutes?.message}
        {...register('timeSpentMinutes', { valueAsNumber: true })}
      />
      {resolve.error && <Alert>{resolve.error.message}</Alert>}
      <Button type="submit" className="self-end" loading={resolve.isPending}>
        Marcar como resuelta
      </Button>
    </form>
  )
}
