import { CategoryChart } from '../features/dashboard/CategoryChart'
import { DailyChart } from '../features/dashboard/DailyChart'
import { ModuleChart } from '../features/dashboard/ModuleChart'
import { StatTiles } from '../features/dashboard/StatTiles'
import { useDashboard } from '../features/dashboard/api'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

export function DashboardPage() {
  const dashboard = useDashboard()

  return (
    <>
      <PageHeader
        title="Panel de soporte"
        description="Incidencias pendientes y resueltas en los últimos 30 días."
      />
      <QueryState query={dashboard}>
        {(data) => (
          <div className="flex flex-col gap-6">
            <StatTiles dashboard={data} />
            <DailyChart daily={data.daily} />
            <div className="grid gap-6 lg:grid-cols-2">
              <ModuleChart byModule={data.byModule} />
              <CategoryChart byCategory={data.byCategory} />
            </div>
          </div>
        )}
      </QueryState>
    </>
  )
}
