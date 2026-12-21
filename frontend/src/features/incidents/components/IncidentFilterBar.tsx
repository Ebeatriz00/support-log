import { Select } from '../../../shared/ui/Select'
import { TextField } from '../../../shared/ui/TextField'
import { useModules } from '../hooks'
import { priorityLabels, statusLabels, toOptions } from '../labels'
import type { IncidentFilters } from '../types'

const all = { value: '', label: 'Todos' }

type IncidentFilterBarProps = {
  filters: IncidentFilters
  onChange: (filters: IncidentFilters) => void
}

export function IncidentFilterBar({ filters, onChange }: IncidentFilterBarProps) {
  const modules = useModules()
  const update = (patch: Partial<IncidentFilters>) => onChange({ ...filters, ...patch, page: 1 })
  const optional = <T,>(value: string) => (value === '' ? undefined : (value as T))

  return (
    <div className="mb-4 grid gap-3 sm:grid-cols-4">
      <TextField
        label="Buscar"
        placeholder="Título o solicitante"
        value={filters.search ?? ''}
        onChange={(e) => update({ search: e.target.value })}
      />
      <Select
        label="Estado"
        value={filters.status ?? ''}
        options={[all, ...toOptions(statusLabels)]}
        onChange={(e) => update({ status: optional(e.target.value) })}
      />
      <Select
        label="Prioridad"
        value={filters.priority ?? ''}
        options={[all, ...toOptions(priorityLabels)]}
        onChange={(e) => update({ priority: optional(e.target.value) })}
      />
      <Select
        label="Módulo"
        value={filters.moduleId ?? ''}
        options={[all, ...(modules.data ?? []).map((m) => ({ value: m.id, label: m.name }))]}
        onChange={(e) => update({ moduleId: optional(e.target.value) })}
      />
    </div>
  )
}
