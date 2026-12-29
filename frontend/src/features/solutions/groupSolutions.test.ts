import { expect, it } from 'vitest'
import type { SolutionHit } from '../incidents/types'
import { groupSolutions } from './groupSolutions'

const hit = (incidentId: string, solution: string) => ({ incidentId, solution }) as SolutionHit

it('shows each solution once, in order, with the cases it solved', () => {
  const known = groupSolutions([
    hit('1', 'Reiniciar'),
    hit('2', 'Configurar'),
    hit('3', 'Reiniciar'),
  ])

  expect(known.map(({ incidentId, cases }) => [incidentId, cases])).toEqual([
    ['1', 2],
    ['2', 1],
  ])
})
