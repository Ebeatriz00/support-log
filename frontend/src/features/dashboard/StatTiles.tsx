import { formatNumber } from '../../shared/format/format'
import { Card } from '../../shared/ui/Card'
import type { Dashboard } from './api'

export function StatTiles({ dashboard }: { dashboard: Dashboard }) {
  const tiles = [
    {
      label: 'Pendientes',
      value: formatNumber(dashboard.open + dashboard.inProgress),
      hint: `${dashboard.open} sin asignar`,
    },
    {
      label: `Resueltas (${dashboard.periodDays} días)`,
      value: formatNumber(dashboard.resolvedInPeriod),
    },
    {
      label: 'Tiempo medio de resolución',
      value:
        dashboard.averageResolutionHours === null
          ? '—'
          : `${formatNumber(dashboard.averageResolutionHours)} h`,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {tiles.map((tile) => (
        <Card key={tile.label}>
          <p className="text-sm text-slate-500">{tile.label}</p>
          <p className="mt-1 text-3xl font-semibold">{tile.value}</p>
          {tile.hint && <p className="mt-1 text-xs text-slate-500">{tile.hint}</p>}
        </Card>
      ))}
    </div>
  )
}
