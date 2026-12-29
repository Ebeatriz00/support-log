import { CircleCheck } from 'lucide-react'
import { useState } from 'react'
import { useMediaQuery } from '../../../shared/motion/useMediaQuery'
import { useNow } from '../../../shared/motion/useNow'
import { EmptyState } from '../../../shared/ui/EmptyState'
import { Pagination } from '../../../shared/ui/Pagination'
import { QueryState } from '../../../shared/ui/QueryState'
import { useResolvedIncidents } from '../hooks'
import type { QueueFilters } from '../types'
import { CasePane } from './CasePane'
import { QueueList } from './QueueList'

const MINUTE = 60_000

export function ResolvedQueue({ filters, id }: { filters: QueueFilters; id?: string }) {
  const [page, setPage] = useState(1)
  const now = useNow(MINUTE)
  const wide = useMediaQuery('(min-width: 80rem)')
  const resolved = useResolvedIncidents(filters, page)

  return (
    <QueryState query={resolved}>
      {({ items, totalPages, total }) => {
        const selectedId = id ?? (wide ? items[0]?.id : '') ?? ''
        if (items.length === 0 && !id)
          return <EmptyState icon={CircleCheck} title="No hay casos resueltos con estos filtros" />
        return (
          <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[20rem_1fr]">
            {(wide || !id) && (
              <div>
                <QueueList incidents={items} now={now} selectedId={selectedId} />
                <Pagination page={page} totalPages={totalPages} total={total} onChange={setPage} />
              </div>
            )}
            {selectedId && <CasePane key={selectedId} id={selectedId} now={now} />}
          </div>
        )
      }}
    </QueryState>
  )
}
