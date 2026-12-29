import { Fragment } from 'react'
import { cn } from '../../../shared/ui/cn'
import { priorityLabels, statusLabels } from '../labels'
import { byUrgency, hoursWaiting, scaleFor, ticks, waitLabel, type MapPoint } from '../waiting'

type WaitMapProps = {
  points: MapPoint[]
  now: Date
  selectedId: string
  onSelect: (id: string) => void
}

const percent = (position: number) => `${position * 100}%`

export function WaitMap({ points, now, selectedId, onSelect }: WaitMapProps) {
  const waits = points.map(({ createdAt }) => hoursWaiting(createdAt, now))
  const position = scaleFor(Math.max(0, ...waits))

  return (
    <div
      role="group"
      aria-label="Casos pendientes según prioridad y tiempo de espera"
      className="rounded-panel bg-nav p-4 text-white sm:px-6 sm:py-5"
    >
      <div className="grid grid-cols-[3.5rem_1fr] items-center gap-x-4 sm:grid-cols-[5rem_1fr]">
        {byUrgency.map((priority) => (
          <Fragment key={priority}>
            <span className="text-sm">{priorityLabels[priority]}</span>
            <div className="relative h-10 border-l border-white/25">
              <span className="absolute inset-x-0 top-1/2 h-px bg-white/25" />
              {points
                .filter((point) => point.priority === priority)
                .map((point) => {
                  const hours = hoursWaiting(point.createdAt, now)
                  const selected = point.id === selectedId
                  return (
                    <button
                      key={point.id}
                      type="button"
                      aria-pressed={selected}
                      aria-label={`${point.title}, ${statusLabels[point.status].toLowerCase()}, espera ${waitLabel(hours)}`}
                      title={`${point.title} (${waitLabel(hours)})`}
                      onClick={() => onSelect(point.id)}
                      className={cn(
                        'absolute top-1/2 grid size-7 -translate-1/2 place-items-center rounded-full outline-white transition-[left]',
                        selected && 'z-10 ring-2 ring-white',
                      )}
                      style={{ left: percent(position(hours)) }}
                    >
                      <span
                        className={cn(
                          'size-4.5 rounded-full border-2',
                          point.status === 'Open'
                            ? 'border-nav bg-signal'
                            : 'border-white bg-graphite',
                        )}
                      />
                    </button>
                  )
                })}
            </div>
          </Fragment>
        ))}
        <span />
        <div aria-hidden className="relative h-6 text-xs">
          {ticks.map(({ hours, label, secondary }) => (
            <span
              key={label}
              className={cn(
                'absolute bottom-0 -translate-x-1/2 whitespace-nowrap',
                secondary && 'hidden sm:inline',
              )}
              style={{ left: percent(position(hours)) }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-3.5 rounded-full bg-signal" />
          Sin tomar
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-3.5 rounded-full border-2 border-white bg-graphite" />
          En atención
        </li>
        <li className="sm:ml-auto">Tiempo de espera</li>
      </ul>
    </div>
  )
}
