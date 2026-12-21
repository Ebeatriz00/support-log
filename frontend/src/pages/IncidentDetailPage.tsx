import { Link, useParams } from 'react-router'
import { IncidentActions } from '../features/incidents/components/IncidentActions'
import { PriorityLabel } from '../features/incidents/components/PriorityLabel'
import { StatusBadge } from '../features/incidents/components/StatusBadge'
import { Timeline } from '../features/incidents/components/Timeline'
import { useIncident } from '../features/incidents/hooks'
import { categoryLabels, channelLabels } from '../features/incidents/labels'
import { SolutionCard } from '../features/solutions/SolutionCard'
import { formatDate } from '../shared/format/format'
import { Card } from '../shared/ui/Card'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'
import { Stat } from '../shared/ui/Stat'

export function IncidentDetailPage() {
  const { id = '' } = useParams()
  const incident = useIncident(id)

  return (
    <QueryState query={incident}>
      {(data) => (
        <>
          <Link to="/incidents" className="text-sm text-brand-600 hover:underline">
            ← Incidencias
          </Link>
          <PageHeader
            title={`${data.code} · ${data.title}`}
            description={`${data.requester.name} · ${data.requester.area}`}
          />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="flex flex-col gap-6 lg:col-span-2">
              <Card>
                <p className="whitespace-pre-line text-sm">{data.description}</p>
                {data.solution && (
                  <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
                    <p className="font-medium">Solución</p>
                    <p className="mt-1 whitespace-pre-line">{data.solution}</p>
                  </div>
                )}
              </Card>
              <IncidentActions incident={data} />
              <Card>
                <h2 className="mb-4 font-semibold">Historial</h2>
                <Timeline notes={data.notes} />
              </Card>
            </div>
            <div className="flex flex-col gap-6">
              <Card>
                <dl>
                  <Stat label="Estado" value={<StatusBadge status={data.status} />} />
                  <Stat label="Prioridad" value={<PriorityLabel priority={data.priority} />} />
                  <Stat label="Módulo" value={data.moduleName} />
                  <Stat label="Categoría" value={categoryLabels[data.category]} />
                  <Stat label="Canal" value={channelLabels[data.channel]} />
                  <Stat label="Responsable" value={data.assigneeName ?? '—'} />
                  <Stat label="Registrada" value={formatDate(data.createdAt)} />
                  {data.resolvedAt && <Stat label="Resuelta" value={formatDate(data.resolvedAt)} />}
                  {data.timeSpentMinutes && (
                    <Stat label="Tiempo invertido" value={`${data.timeSpentMinutes} min`} />
                  )}
                </dl>
              </Card>
              {data.status !== 'Resolved' && data.similarSolutions.length > 0 && (
                <div className="flex flex-col gap-3">
                  <h2 className="font-semibold">Soluciones similares</h2>
                  {data.similarSolutions.map((hit) => (
                    <SolutionCard key={hit.incidentId} hit={hit} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </QueryState>
  )
}
