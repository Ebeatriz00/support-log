import { CornerDownLeft } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '../../../shared/ui/Button'
import { casesLabel, groupSolutions } from '../../solutions/groupSolutions'
import type { SolutionHit } from '../types'

type SimilarSolutionsProps = { hits: SolutionHit[]; onUse: (solution: string) => void }

export function SimilarSolutions({ hits, onUse }: SimilarSolutionsProps) {
  return (
    <aside id="similar" className="scroll-mt-4 rounded-panel bg-brand-50 p-5">
      <h3 className="text-lg font-bold">Así se resolvió antes</h3>
      {hits.length === 0 ? (
        <p className="mt-2 text-sm">
          No hay casos parecidos. Lo que escribas servirá para el próximo.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-ink/15">
          {groupSolutions(hits).map(({ incidentId, cases, title, solution }) => (
            <li key={incidentId} className="py-4 first:pt-0 last:pb-0">
              <Link
                to={`/incidents/${incidentId}`}
                className="font-bold underline-offset-2 hover:underline"
              >
                {title}
              </Link>
              <p className="mt-1">{solution}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm">{casesLabel(cases)}</span>
                <Button variant="secondary" onClick={() => onUse(solution)}>
                  <CornerDownLeft className="size-4" aria-hidden />
                  Usar esta solución
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}
