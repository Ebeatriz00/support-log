import { useNavigate } from 'react-router'
import { formatDate } from '../../../shared/format/format'
import { Table } from '../../../shared/ui/Table'
import { categoryLabels } from '../labels'
import type { IncidentSummary } from '../types'
import { PriorityLabel } from './PriorityLabel'
import { StatusBadge } from './StatusBadge'

export function IncidentsTable({ incidents }: { incidents: IncidentSummary[] }) {
  const navigate = useNavigate()

  return (
    <Table
      rows={incidents}
      rowKey={(i) => i.id}
      onRowClick={(i) => navigate(`/incidents/${i.id}`)}
      empty="No hay incidencias con estos filtros"
      columns={[
        { header: 'Código', cell: (i) => <span className="font-medium">{i.code}</span> },
        {
          header: 'Incidencia',
          cell: (i) => (
            <div>
              <p>{i.title}</p>
              <p className="text-xs text-slate-500">
                {i.moduleName} · {categoryLabels[i.category]} · {i.requesterName}
              </p>
            </div>
          ),
        },
        { header: 'Prioridad', cell: (i) => <PriorityLabel priority={i.priority} /> },
        { header: 'Estado', cell: (i) => <StatusBadge status={i.status} /> },
        { header: 'Responsable', cell: (i) => i.assigneeName ?? '—' },
        { header: 'Registrada', cell: (i) => formatDate(i.createdAt) },
      ]}
    />
  )
}
