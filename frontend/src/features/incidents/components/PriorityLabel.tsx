import { cn } from '../../../shared/ui/cn'
import { priorityLabels } from '../labels'
import type { IncidentPriority } from '../types'

const levels: Record<IncidentPriority, number> = { Low: 1, Medium: 2, High: 3, Critical: 4 }
const heights = ['h-1.5', 'h-2.5', 'h-3.5', 'h-4.5']

export function PriorityLabel({ priority }: { priority: IncidentPriority }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span aria-hidden className="flex items-end gap-0.5">
        {heights.map((height, index) => (
          <span
            key={height}
            className={cn(
              'w-1 rounded-sm',
              height,
              index < levels[priority] ? 'bg-signal' : 'bg-line',
            )}
          />
        ))}
      </span>
      {priorityLabels[priority]}
    </span>
  )
}
