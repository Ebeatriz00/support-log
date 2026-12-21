import { Badge } from '../../../shared/ui/Badge'
import { statusLabels } from '../labels'
import type { IncidentStatus } from '../types'

const tones = { Open: 'info', InProgress: 'neutral', Resolved: 'success' } as const

export function StatusBadge({ status }: { status: IncidentStatus }) {
  return <Badge tone={tones[status]}>{statusLabels[status]}</Badge>
}
