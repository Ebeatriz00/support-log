import { WaitMap } from '../features/incidents/components/WaitMap'
import type { MapPoint } from '../features/incidents/waiting'

const HOUR_MS = 3_600_000

const sample: Array<[MapPoint['priority'], MapPoint['status'], number]> = [
  ['Critical', 'InProgress', 2],
  ['Critical', 'Open', 9],
  ['High', 'Open', 5],
  ['High', 'InProgress', 40],
  ['High', 'Open', 170],
  ['Medium', 'InProgress', 1],
  ['Medium', 'Open', 20],
  ['Medium', 'Open', 95],
  ['Low', 'InProgress', 60],
  ['Low', 'Open', 420],
]

const now = new Date()

const points = sample.map(([priority, status, hours], index) => ({
  id: String(index),
  title: '',
  priority,
  status,
  createdAt: new Date(now.getTime() - hours * HOUR_MS).toISOString(),
}))

export function Showcase() {
  return (
    <div inert className="max-w-xl">
      <WaitMap points={points} now={now} selectedId="4" onSelect={() => undefined} />
    </div>
  )
}
