import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { cn } from '../../../shared/ui/cn'
import type { IncidentSummary } from '../types'
import { hoursWaiting, waitLabel } from '../waiting'
import { PriorityLabel } from './PriorityLabel'

type QueueListProps = { incidents: IncidentSummary[]; now: Date; selectedId: string }

const state = ({ status, assigneeName }: IncidentSummary) =>
  status === 'Open' ? 'Sin tomar' : (assigneeName ?? '')

export function QueueList({ incidents, now, selectedId }: QueueListProps) {
  const selected = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    selected.current?.scrollIntoView({ block: 'nearest' })
  }, [selectedId])

  return (
    <ul className="divide-y divide-line overflow-y-auto rounded-panel bg-surface xl:max-h-[calc(100dvh-12rem)]">
      {incidents.map((incident) => {
        const current = incident.id === selectedId
        return (
          <li key={incident.id}>
            <Link
              ref={current ? selected : undefined}
              to={`/incidents/${incident.id}`}
              preventScrollReset
              aria-current={current ? 'true' : undefined}
              className={cn(
                'block border-l-4 px-4 py-3 -outline-offset-2',
                current ? 'border-signal bg-accent-50' : 'border-transparent hover:bg-canvas',
              )}
            >
              <span className="flex items-start justify-between gap-3">
                <span className="leading-snug font-bold">{incident.title}</span>
                {incident.status !== 'Resolved' && (
                  <span className="shrink-0 font-bold">
                    {waitLabel(hoursWaiting(incident.createdAt, now))}
                  </span>
                )}
              </span>
              <span className="mt-1 block text-sm text-muted">
                {incident.requesterName}, {incident.moduleName}
              </span>
              <span className="mt-2 flex items-center justify-between gap-3 text-sm">
                <PriorityLabel priority={incident.priority} />
                <span className={cn(incident.status === 'Open' && 'font-bold text-brand-500')}>
                  {state(incident)}
                </span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
