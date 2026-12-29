import { formatDate } from '../../../shared/format/format'
import type { IncidentDetail } from '../types'

export function SolvedNotice({ incident }: { incident: IncidentDetail }) {
  const { solution, resolvedAt, timeSpentMinutes } = incident

  return (
    <div className="rounded-panel border-l-4 border-emerald-700 bg-emerald-50 p-4">
      <h3 className="font-bold">Solución</h3>
      <p className="mt-1 whitespace-pre-line">{solution}</p>
      <p className="mt-3 text-sm text-muted">
        {resolvedAt && formatDate(resolvedAt)}, {timeSpentMinutes} min de trabajo
      </p>
    </div>
  )
}
