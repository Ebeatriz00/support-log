import { useDeferredValue, useState } from 'react'
import { useSolutionSearch } from '../features/solutions/api'
import { SolutionCard } from '../features/solutions/SolutionCard'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'
import { TextField } from '../shared/ui/TextField'

export function SolutionsPage() {
  const [text, setText] = useState('')
  const search = useSolutionSearch(useDeferredValue(text))

  return (
    <>
      <PageHeader
        title="Base de soluciones"
        description="Busca en incidencias resueltas antes de atender una nueva. Entiende plurales y conjugaciones."
      />
      <TextField
        label="¿Qué problema tiene el usuario?"
        placeholder="Ej.: facturas serie"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="mb-6 max-w-xl"
      />
      {search.fetchStatus !== 'idle' || search.data ? (
        <QueryState query={search}>
          {(hits) =>
            hits.length === 0 ? (
              <p className="text-sm text-slate-500">Sin resultados. Prueba con otras palabras.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {hits.map((hit) => (
                  <SolutionCard key={hit.incidentId} hit={hit} />
                ))}
              </div>
            )
          }
        </QueryState>
      ) : (
        <p className="text-sm text-slate-500">Escribe al menos 3 letras.</p>
      )}
    </>
  )
}
