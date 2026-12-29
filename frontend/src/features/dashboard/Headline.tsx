import { formatNumber } from '../../shared/format/format'
import type { Dashboard } from './api'

export function Headline({ dashboard }: { dashboard: Dashboard }) {
  const { open, inProgress, resolvedInPeriod, averageResolutionHours, periodDays } = dashboard

  return (
    <div>
      <p className="max-w-4xl text-3xl leading-tight font-bold sm:text-5xl">
        {resolvedInPeriod} casos resueltos en {periodDays} días
      </p>
      <p className="mt-3 text-lg text-muted">
        {averageResolutionHours !== null &&
          `Se resuelven en ${formatNumber(Math.round(averageResolutionHours))} horas en promedio. `}
        Quedan {open + inProgress} pendientes, {open} sin tomar.
      </p>
    </div>
  )
}
