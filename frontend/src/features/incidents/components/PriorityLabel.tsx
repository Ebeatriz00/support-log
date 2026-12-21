import { cn } from '../../../shared/ui/cn'
import { priorityLabels } from '../labels'
import type { IncidentPriority } from '../types'

const marks: Record<IncidentPriority, string> = { Low: '▁', Medium: '▃', High: '▅', Critical: '▇' }

export function PriorityLabel({ priority }: { priority: IncidentPriority }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-sm',
        priority === 'Critical' && 'font-semibold',
      )}
    >
      <span aria-hidden className="text-slate-400">
        {marks[priority]}
      </span>
      {priorityLabels[priority]}
    </span>
  )
}
