import type { IncidentPriority, IncidentSummary } from './types'

export type MapPoint = Pick<IncidentSummary, 'id' | 'title' | 'priority' | 'status' | 'createdAt'>

export const byUrgency: IncidentPriority[] = ['Critical', 'High', 'Medium', 'Low']

const HOUR_MS = 3_600_000
const DAY_HOURS = 24

export const hoursWaiting = (createdAt: string, now: Date) =>
  Math.max(0, (now.getTime() - Date.parse(createdAt)) / HOUR_MS)

export const waitLabel = (hours: number) => {
  if (hours < 1) return `${Math.floor(hours * 60)} min`
  if (hours < DAY_HOURS) return `${Math.floor(hours)} h`
  const days = Math.floor(hours / DAY_HOURS)
  return `${days} ${days === 1 ? 'día' : 'días'}`
}

export const sortByUrgency = <T extends MapPoint>(incidents: T[]) =>
  incidents.toSorted(
    (a, b) =>
      byUrgency.indexOf(a.priority) - byUrgency.indexOf(b.priority) ||
      Date.parse(a.createdAt) - Date.parse(b.createdAt),
  )

const MIN_SCALE_HOURS = 30 * DAY_HOURS

export const scaleFor = (longestHours: number) => {
  const end = Math.log1p(Math.max(MIN_SCALE_HOURS, longestHours))
  return (hours: number) => Math.log1p(hours) / end
}

export const ticks: Array<{ hours: number; label: string; secondary?: boolean }> = [
  { hours: 1, label: '1 h' },
  { hours: 8, label: '8 h' },
  { hours: DAY_HOURS, label: '1 día' },
  { hours: 3 * DAY_HOURS, label: '3 días', secondary: true },
  { hours: 7 * DAY_HOURS, label: '1 sem.' },
  { hours: MIN_SCALE_HOURS, label: '1 mes' },
]
