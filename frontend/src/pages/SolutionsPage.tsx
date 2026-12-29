import { Lightbulb } from 'lucide-react'
import { useDeferredValue, useState } from 'react'
import { useSolutionSearch } from '../features/solutions/api'
import { SolutionCard } from '../features/solutions/SolutionCard'
import { EmptyState } from '../shared/ui/EmptyState'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'
import { TextField } from '../shared/ui/TextField'

const examples = ['facturas serie', 'kardex', 'contraseña']

export function SolutionsPage() {
  const [text, setText] = useState('')
  const search = useSolutionSearch(useDeferredValue(text))

  return (
    <>
      <PageHeader title="Soluciones" description="Lo que el equipo ya resolvió." />
      <TextField
        label="¿Qué problema tiene la persona?"
        type="search"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="max-w-2xl"
      />
      <p className="mt-3 mb-8 flex flex-wrap items-center gap-2 text-sm">
        Prueba con
        {examples.map((example) => (
          <button
            key={example}
            type="button"
            className="min-h-8 rounded-control bg-brand-50 px-3 font-bold hover:bg-surface"
            onClick={() => setText(example)}
          >
            {example}
          </button>
        ))}
      </p>
      {text.trim().length >= 3 && (
        <QueryState query={search}>
          {(hits) =>
            hits.length === 0 ? (
              <EmptyState
                icon={Lightbulb}
                title="Nadie ha resuelto algo así"
                description="Prueba con menos palabras o con otras."
              />
            ) : (
              <ul className="grid gap-4 lg:grid-cols-2">
                {hits.map((hit) => (
                  <li key={hit.incidentId}>
                    <SolutionCard hit={hit} />
                  </li>
                ))}
              </ul>
            )
          }
        </QueryState>
      )}
    </>
  )
}
