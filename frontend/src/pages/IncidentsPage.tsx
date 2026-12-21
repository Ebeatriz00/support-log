import { useDeferredValue, useState } from 'react'
import { IncidentFilterBar } from '../features/incidents/components/IncidentFilterBar'
import { IncidentsTable } from '../features/incidents/components/IncidentsTable'
import { NewIncidentForm } from '../features/incidents/components/NewIncidentForm'
import { useIncidents } from '../features/incidents/hooks'
import type { IncidentFilters } from '../features/incidents/types'
import { Button } from '../shared/ui/Button'
import { Modal } from '../shared/ui/Modal'
import { PageHeader } from '../shared/ui/PageHeader'
import { Pagination } from '../shared/ui/Pagination'
import { QueryState } from '../shared/ui/QueryState'

export function IncidentsPage() {
  const [filters, setFilters] = useState<IncidentFilters>({ page: 1 })
  const [creating, setCreating] = useState(false)
  const incidents = useIncidents(useDeferredValue(filters))

  return (
    <>
      <PageHeader
        title="Incidencias"
        actions={<Button onClick={() => setCreating(true)}>Registrar incidencia</Button>}
      />
      <IncidentFilterBar filters={filters} onChange={setFilters} />
      <QueryState query={incidents}>
        {(data) => (
          <>
            <IncidentsTable incidents={data.items} />
            <Pagination
              page={data.page}
              totalPages={data.totalPages}
              total={data.total}
              onChange={(page) => setFilters({ ...filters, page })}
            />
          </>
        )}
      </QueryState>
      <Modal open={creating} title="Registrar incidencia" onClose={() => setCreating(false)}>
        <NewIncidentForm onCancel={() => setCreating(false)} />
      </Modal>
    </>
  )
}
