import { Link } from 'react-router'
import { useSolutionSearch } from './api'

const LIMIT = 3

export function KnownSolutions({ text }: { text: string }) {
  const search = useSolutionSearch(text)
  const hits = search.data?.slice(0, LIMIT) ?? []

  return (
    <aside aria-live="polite" className="rounded-panel bg-brand-50 p-5 lg:sticky lg:top-8">
      <h2 className="text-lg font-bold">¿Ya se resolvió antes?</h2>
      {hits.length === 0 ? (
        <p className="mt-2">
          {text.trim().length < 3
            ? 'Mientras escribes qué pasa, aquí verás casos parecidos ya resueltos.'
            : 'No encontramos casos con esas palabras.'}
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-ink/15">
          {hits.map(({ incidentId, title, solution }) => (
            <li key={incidentId} className="py-3 first:pt-0 last:pb-0">
              <Link
                to={`/incidents/${incidentId}`}
                target="_blank"
                className="font-bold underline underline-offset-2"
              >
                {title}
              </Link>
              <p className="mt-1">{solution}</p>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}
