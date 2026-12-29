import type { SolutionHit } from '../incidents/types'

export type KnownSolution = SolutionHit & { cases: number }

export function groupSolutions(hits: SolutionHit[]): KnownSolution[] {
  const groups = new Map<string, KnownSolution>()
  for (const hit of hits) {
    const known = groups.get(hit.solution)
    if (known) known.cases += 1
    else groups.set(hit.solution, { ...hit, cases: 1 })
  }
  return [...groups.values()]
}

export const casesLabel = (cases: number) =>
  cases === 1 ? 'Funcionó en 1 caso' : `Funcionó en ${cases} casos`
