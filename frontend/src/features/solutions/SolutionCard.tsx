import { Link } from 'react-router'
import { formatDate } from '../../shared/format/format'
import { casesLabel, type KnownSolution } from './groupSolutions'

export function SolutionCard({ hit }: { hit: KnownSolution }) {
  return (
    <article className="rounded-panel bg-surface p-5">
      <Link
        to={`/incidents/${hit.incidentId}`}
        className="text-lg font-bold underline-offset-2 hover:underline"
      >
        {hit.title}
      </Link>
      <p className="mt-2">{hit.solution}</p>
      <p className="mt-3 text-sm text-muted">
        {casesLabel(hit.cases)}. {hit.code}, {hit.moduleName}, {formatDate(hit.resolvedAt)}
      </p>
    </article>
  )
}
