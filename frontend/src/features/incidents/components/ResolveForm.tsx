import type { UseFormReturn } from 'react-hook-form'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { TextArea } from '../../../shared/ui/TextArea'
import { TextField } from '../../../shared/ui/TextField'
import { incidentsApi } from '../api'
import { useIncidentAction } from '../hooks'
import type { ResolveValues } from '../resolveSchema'

type ResolveFormProps = { incidentId: string; form: UseFormReturn<ResolveValues> }

export function ResolveForm({ incidentId, form }: ResolveFormProps) {
  const resolve = useIncidentAction(
    (values: ResolveValues) =>
      incidentsApi.resolve(incidentId, values.solution, values.timeSpentMinutes),
    'Caso resuelto',
  )
  const { register, handleSubmit, formState } = form

  return (
    <form
      onSubmit={handleSubmit((values) => resolve.mutate(values))}
      noValidate
      className="flex flex-col gap-4"
    >
      <TextArea
        label="Solución aplicada"
        rows={5}
        error={formState.errors.solution?.message}
        {...register('solution')}
      />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <TextField
          label="Tiempo invertido (min)"
          type="number"
          className="w-44"
          error={formState.errors.timeSpentMinutes?.message}
          {...register('timeSpentMinutes', { valueAsNumber: true })}
        />
        <Button type="submit" loading={resolve.isPending}>
          Marcar como resuelto
        </Button>
      </div>
      {resolve.error && <Alert>{resolve.error.message}</Alert>}
    </form>
  )
}
