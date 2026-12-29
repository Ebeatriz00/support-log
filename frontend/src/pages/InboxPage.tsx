import { Inbox, Plus } from 'lucide-react'
import { useDeferredValue, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { PendingQueue } from '../features/incidents/components/PendingQueue'
import { QueueFilterBar } from '../features/incidents/components/QueueFilterBar'
import { ResolvedQueue } from '../features/incidents/components/ResolvedQueue'
import type { QueueFilters } from '../features/incidents/types'
import { usePendingQueue } from '../features/incidents/usePendingQueue'
import { useMediaQuery } from '../shared/motion/useMediaQuery'
import { EmptyState } from '../shared/ui/EmptyState'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'
import { SegmentedFilter } from '../shared/ui/SegmentedFilter'

type View = 'pending' | 'resolved'

const views: Array<{ value: View; label: string }> = [
  { value: 'pending', label: 'Pendientes' },
  { value: 'resolved', label: 'Resueltos' },
]

function Pending({ filters, id }: { filters: QueueFilters; id?: string }) {
  const { blocking, incidents, hidden } = usePendingQueue(filters)

  if (blocking) return <QueryState query={blocking}>{() => null}</QueryState>
  if (incidents.length === 0 && !id)
    return (
      <EmptyState
        icon={Inbox}
        title="No hay casos pendientes"
        description="Prueba con otros filtros o registra un caso nuevo."
      />
    )
  return (
    <>
      {hidden > 0 && (
        <p role="status" className="mb-4 rounded-panel bg-brand-50 p-4">
          Hay {hidden} casos más antiguos que no se ven aquí. Filtra por módulo para encontrarlos.
        </p>
      )}
      <PendingQueue incidents={incidents} id={id} />
    </>
  )
}

export function InboxPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const wide = useMediaQuery('(min-width: 80rem)')
  const [view, setView] = useState<View>('pending')
  const [filters, setFilters] = useState<QueueFilters>({ moduleId: '', search: '' })
  const applied = useDeferredValue(filters)

  return (
    <>
      {(wide || !id) && (
        <>
          <PageHeader
            title="Bandeja"
            description={wide && view === 'pending' && 'Usa J y K para pasar de un caso a otro.'}
            actions={
              <Link
                to="/incidents/new"
                className="inline-flex min-h-10 items-center gap-2 rounded-control bg-brand-500 px-4 text-sm font-semibold text-white hover:bg-brand-600"
              >
                <Plus className="size-4" aria-hidden />
                Registrar caso
              </Link>
            }
          />
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <SegmentedFilter
              label="Vista"
              value={view}
              options={views}
              onChange={(next) => {
                setView(next)
                navigate('/incidents')
              }}
            />
            <div className="w-full sm:w-96">
              <QueueFilterBar
                filters={filters}
                onChange={(next) => {
                  setFilters(next)
                  if (id) navigate('/incidents')
                }}
              />
            </div>
          </div>
        </>
      )}
      {view === 'pending' ? (
        <Pending filters={applied} id={id} />
      ) : (
        <ResolvedQueue key={JSON.stringify(applied)} filters={applied} id={id} />
      )}
    </>
  )
}
