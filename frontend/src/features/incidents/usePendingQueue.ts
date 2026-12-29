import { useActiveIncidents, useOpenIncidents } from './hooks'
import type { QueueFilters } from './types'
import { sortByUrgency } from './waiting'

export function usePendingQueue(filters: QueueFilters) {
  const open = useOpenIncidents(filters)
  const active = useActiveIncidents(filters)

  const incidents = [open, active].flatMap((query) => query.data?.items ?? [])
  const total = (open.data?.total ?? 0) + (active.data?.total ?? 0)

  return {
    blocking: [open, active].find((query) => query.data === undefined),
    incidents: sortByUrgency(incidents),
    hidden: total - incidents.length,
  }
}
