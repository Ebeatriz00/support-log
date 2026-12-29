import { zodResolver } from '@hookform/resolvers/zod'
import { useDeferredValue } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { z } from 'zod'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { Select } from '../../../shared/ui/Select'
import { TextArea } from '../../../shared/ui/TextArea'
import { TextField } from '../../../shared/ui/TextField'
import { KnownSolutions } from '../../solutions/KnownSolutions'
import { useCreateIncident, useModules } from '../hooks'
import { categoryLabels, channelLabels, priorityLabels, toOptions } from '../labels'

const schema = z.object({
  title: z.string().trim().min(1, 'Requerido').max(150, 'Máximo 150 caracteres'),
  description: z.string().trim().min(1, 'Describe el problema').max(4000, 'Máximo 4000 caracteres'),
  moduleId: z.string().min(1, 'Selecciona un módulo'),
  category: z.enum(['Error', 'Question', 'Configuration', 'Access', 'Report']),
  priority: z.enum(['Low', 'Medium', 'High', 'Critical']),
  channel: z.enum(['Phone', 'WhatsApp', 'Email', 'Portal']),
  requesterName: z.string().trim().min(1, 'Requerido').max(100, 'Máximo 100 caracteres'),
  requesterArea: z.string().trim().min(1, 'Requerido').max(100, 'Máximo 100 caracteres'),
})

type IncidentValues = z.infer<typeof schema>

export function NewIncidentForm() {
  const modules = useModules()
  const create = useCreateIncident()
  const navigate = useNavigate()
  const { register, handleSubmit, formState, control } = useForm<IncidentValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      category: 'Error',
      priority: 'Medium',
      channel: 'WhatsApp',
      moduleId: '',
      title: '',
    },
    mode: 'onTouched',
  })
  const title = useDeferredValue(useWatch({ control, name: 'title' }))
  const errors = formState.errors

  const submit = handleSubmit((values) =>
    create.mutate(values, { onSuccess: (incident) => navigate(`/incidents/${incident.id}`) }),
  )

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_22rem] lg:gap-12">
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        <TextField label="Qué pasa" error={errors.title?.message} {...register('title')} />
        <TextArea
          label="Detalle"
          error={errors.description?.message}
          {...register('description')}
        />
        <div className="grid gap-5 sm:grid-cols-2">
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
        <Button type="submit" className="min-h-12 sm:self-start" loading={create.isPending}>
          Registrar caso
        </Button>
      </form>
      <KnownSolutions text={title} />
    </div>
  )
}
