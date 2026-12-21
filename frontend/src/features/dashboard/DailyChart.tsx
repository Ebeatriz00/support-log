import { ColumnChart } from '../../shared/charts/ColumnChart'
import { DataTable } from '../../shared/charts/DataTable'
import { Legend } from '../../shared/charts/Legend'
import { series } from '../../shared/charts/palette'
import { Card } from '../../shared/ui/Card'
import type { Dashboard } from './api'

const day = new Intl.DateTimeFormat('es-PE', { day: '2-digit', month: 'short', timeZone: 'UTC' })
const chartSeries = [
  { label: 'Registradas', color: series.first },
  { label: 'Resueltas', color: series.second },
]

export function DailyChart({ daily }: { daily: Dashboard['daily'] }) {
  const groups = daily.map((d) => ({
    label: day.format(new Date(d.date)),
    values: [d.opened, d.resolved],
  }))

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold">Últimos 14 días</h2>
        <Legend items={chartSeries} />
      </div>
      <ColumnChart series={chartSeries} groups={groups} />
      <DataTable
        headers={['Día', 'Registradas', 'Resueltas']}
        rows={groups.map((g) => [g.label, ...g.values])}
      />
    </Card>
  )
}
