import { BarList } from '../../shared/charts/BarList'
import { DataTable } from '../../shared/charts/DataTable'
import { Legend } from '../../shared/charts/Legend'
import { series } from '../../shared/charts/palette'
import { Card } from '../../shared/ui/Card'
import type { Dashboard } from './api'

export function ModuleChart({ byModule }: { byModule: Dashboard['byModule'] }) {
  return (
    <Card>
      <div className="mb-4 flex flex-wrap gap-2 items-center justify-between">
        <h2 className="text-lg font-bold">Carga por módulo</h2>
        <Legend
          items={[
            { label: 'Pendientes', color: series.first },
            { label: 'Resueltos', color: series.second },
          ]}
        />
      </div>
      <BarList
        rows={byModule.map((m) => ({
          label: m.module,
          segments: [
            { label: 'Pendientes', value: m.pending, color: series.first },
            { label: 'Resueltos', value: m.resolved, color: series.second },
          ],
        }))}
      />
      <DataTable
        headers={['Módulo', 'Pendientes', 'Resueltos']}
        rows={byModule.map((m) => [m.module, m.pending, m.resolved])}
      />
    </Card>
  )
}
