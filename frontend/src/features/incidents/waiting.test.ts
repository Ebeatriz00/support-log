import { expect, it } from 'vitest'
import { hoursWaiting, scaleFor, sortByUrgency, waitLabel, type MapPoint } from './waiting'

it.each([
  [0, '0 min'],
  [0.99, '59 min'],
  [1, '1 h'],
  [23.9, '23 h'],
  [24, '1 día'],
  [49, '2 días'],
])('labels %d hours as %s', (hours, label) => {
  expect(waitLabel(hours)).toBe(label)
})

it('never counts a negative wait', () => {
  expect(hoursWaiting('2026-12-29T11:00:00Z', new Date('2026-12-29T10:00:00Z'))).toBe(0)
})

it('puts the most urgent first and then the oldest', () => {
  const point = (id: string, priority: MapPoint['priority'], createdAt: string) =>
    ({ id, priority, createdAt }) as MapPoint
  const sorted = sortByUrgency([
    point('low-old', 'Low', '2026-11-01'),
    point('critical-new', 'Critical', '2026-12-28'),
    point('critical-old', 'Critical', '2026-12-20'),
    point('high', 'High', '2026-12-01'),
  ])

  expect(sorted.map(({ id }) => id)).toEqual(['critical-old', 'critical-new', 'high', 'low-old'])
})

it('keeps every wait inside the map', () => {
  const position = scaleFor(2000)

  expect(position(0)).toBe(0)
  expect(position(2000)).toBe(1)
  expect(position(24)).toBeLessThan(position(72))
})
