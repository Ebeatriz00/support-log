import { Link } from 'react-router'
import { formatDate } from '../../shared/format/format'
import type { SolutionHit } from '../incidents/types'

export function SolutionCard({ hit }: { hit: SolutionHit }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4">
      <Link
        to={`/incidents/${hit.incidentId}`}
        className="font-medium text-brand-600 hover:underline"
      >
        {hit.code} · {hit.title}
      </Link>
      <p className="mt-1 text-xs text-slate-500">
        {hit.moduleName} · resuelta {formatDate(hit.resolvedAt)}
      </p>
      <p className="mt-2 text-sm text-slate-700">{hit.solution}</p>
    </article>
  )
}
