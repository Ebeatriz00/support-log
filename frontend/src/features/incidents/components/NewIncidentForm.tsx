import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { z } from 'zod'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { Select } from '../../../shared/ui/Select'
import { TextArea } from '../../../shared/ui/TextArea'
import { TextField } from '../../../shared/ui/TextField'
import { useCreateIncident, useModules } from '../hooks'
import { categoryLabels, channelLabels, priorityLabels, toOptions } from '../labels'

const schema = z.object({
  title: z.string().trim().min(1, 'Requerido').max(150),
  description: z.string().trim().min(1, 'Describe el problema').max(4000),
  moduleId: z.string().min(1, 'Selecciona un módulo'),
  category: z.enum(['Error', 'Question', 'Configuration', 'Access', 'Report']),
  priority: z.enum(['Low', 'Medium', 'High', 'Critical']),
  channel: z.enum(['Phone', 'WhatsApp', 'Email', 'Portal']),
  requesterName: z.string().trim().min(1, 'Requerido').max(100),
  requesterArea: z.string().trim().min(1, 'Requerido').max(100),
})

type IncidentValues = z.infer<typeof schema>

export function NewIncidentForm({ onCancel }: { onCancel: () => void }) {
  const modules = useModules()
  const create = useCreateIncident()
  const navigate = useNavigate()
  const { register, handleSubmit, formState } = useForm<IncidentValues>({
    resolver: zodResolver(schema),
    defaultValues: { category: 'Error', priority: 'Medium', channel: 'WhatsApp', moduleId: '' },
  })
  const errors = formState.errors

  const submit = handleSubmit((values) =>
    create.mutate(values, { onSuccess: (incident) => navigate(`/incidents/${incident.id}`) }),
  )

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <TextField label="Título" error={errors.title?.message} {...register('title')} />
      <TextArea
        label="Descripción"
        error={errors.description?.message}
        {...register('description')}
      />
      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Módulo"
          error={errors.moduleId?.message}
          options={[
            { value: '', label: 'Selecciona' },
            ...(modules.data ?? []).map((m) => ({ value: m.id, label: m.name })),
          ]}
          {...register('moduleId')}
        />
        <Select label="Categoría" options={toOptions(categoryLabels)} {...register('category')} />
        <Select label="Prioridad" options={toOptions(priorityLabels)} {...register('priority')} />
        <Select label="Canal" options={toOptions(channelLabels)} {...register('channel')} />
        <TextField
          label="Solicitante"
          error={errors.requesterName?.message}
          {...register('requesterName')}
        />
        <TextField
          label="Área"
          error={errors.requesterArea?.message}
          {...register('requesterArea')}
        />
      </div>
      {create.error && <Alert>{create.error.message}</Alert>}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" loading={create.isPending}>
          Registrar
        </Button>
      </div>
    </form>
  )
}
