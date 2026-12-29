import { Select } from '../../../shared/ui/Select'
import { TextField } from '../../../shared/ui/TextField'
import { useModules } from '../hooks'
import type { QueueFilters } from '../types'

type QueueFilterBarProps = { filters: QueueFilters; onChange: (filters: QueueFilters) => void }

export function QueueFilterBar({ filters, onChange }: QueueFilterBarProps) {
  const modules = useModules()

  return (
    <div className="grid grid-cols-2 gap-3">
      <TextField
        label="Buscar"
        type="search"
        maxLength={100}
        placeholder="Título o persona"
        value={filters.search}
        onChange={(event) => onChange({ ...filters, search: event.target.value })}
      />
      <Select
        label="Módulo"
        value={filters.moduleId}
        options={[
          { value: '', label: 'Todos' },
          ...(modules.data ?? []).map(({ id, name }) => ({ value: id, label: name })),
        ]}
        onChange={(event) => onChange({ ...filters, moduleId: event.target.value })}
      />
    </div>
  )
}
