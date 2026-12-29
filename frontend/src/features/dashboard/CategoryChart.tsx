import { BarList } from '../../shared/charts/BarList'
import { DataTable } from '../../shared/charts/DataTable'
import { series } from '../../shared/charts/palette'
import { Card } from '../../shared/ui/Card'
import { categoryLabels } from '../incidents/labels'
import type { IncidentCategory } from '../incidents/types'
import type { Dashboard } from './api'

export function CategoryChart({ byCategory }: { byCategory: Dashboard['byCategory'] }) {
  const rows = byCategory.map((c) => ({
    label: categoryLabels[c.label as IncidentCategory],
    count: c.count,
  }))

  return (
    <Card>
      <h2 className="mb-4 text-lg font-bold">Por categoría</h2>
      <BarList
        rows={rows.map((r) => ({
          label: r.label,
          segments: [{ label: 'Casos', value: r.count, color: series.first }],
        }))}
      />
      <DataTable headers={['Categoría', 'Casos']} rows={rows.map((r) => [r.label, r.count])} />
    </Card>
  )
}
