import { CategoryChart } from '../features/dashboard/CategoryChart'
import { DailyChart } from '../features/dashboard/DailyChart'
import { ModuleChart } from '../features/dashboard/ModuleChart'
import { Headline } from '../features/dashboard/Headline'
import { useDashboard } from '../features/dashboard/api'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

export function DashboardPage() {
  const dashboard = useDashboard()

  return (
    <>
      <PageHeader title="Métricas" />
      <QueryState query={dashboard}>
        {(data) => (
          <div className="flex flex-col gap-8">
            <Headline dashboard={data} />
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
