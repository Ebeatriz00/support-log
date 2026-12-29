import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '../../../shared/ui/cn'
import { incidentsApi } from '../api'
import { withSuggestion } from '../resolveSchema'
import type { IncidentDetail } from '../types'
import { useResolveForm } from '../useResolveForm'
import { CaseHeader } from './CaseHeader'
import { ResolveForm } from './ResolveForm'
import { SimilarSolutions } from './SimilarSolutions'
import { SolvedNotice } from './SolvedNotice'
import { TextActionForm } from './TextActionForm'
import { Timeline } from './Timeline'

export function CaseView({ incident, now }: { incident: IncidentDetail; now: Date }) {
  const form = useResolveForm()
  const resolved = incident.status === 'Resolved'

  const applySolution = (solution: string) => {
    form.setValue('solution', withSuggestion(form.getValues('solution'), solution), {
      shouldDirty: true,
      shouldValidate: true,
    })
    form.setFocus('solution')
  }

  return (
    <>
      <Link
        to="/incidents"
        className="mb-3 inline-flex min-h-10 items-center gap-2 font-bold text-accent-600 xl:hidden"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Volver a la bandeja
      </Link>
      <div
        className={cn(
          'grid grid-cols-1 items-start gap-5',
          !resolved && 'lg:grid-cols-[1fr_18rem] 2xl:grid-cols-[1fr_22rem]',
        )}
      >
        <article className="flex flex-col gap-6 rounded-panel bg-surface p-5 sm:p-6">
          <CaseHeader incident={incident} now={now} />
          {resolved ? (
            <SolvedNotice incident={incident} />
          ) : (
            <ResolveForm incidentId={incident.id} form={form} />
          )}
          <section className="border-t border-line pt-6">
            <h3 className="mb-4 text-lg font-bold">Historial</h3>
            <Timeline notes={incident.notes} />
          </section>
          <TextActionForm
            label="Agregar un comentario"
            submitLabel="Comentar"
            success="Comentario agregado"
            action={(text) => incidentsApi.comment(incident.id, text)}
          />
          {incident.canReopen && (
            <TextActionForm
              label="Motivo para reabrir"
              submitLabel="Reabrir caso"
              success="Caso reabierto"
              action={(reason) => incidentsApi.reopen(incident.id, reason)}
            />
          )}
        </article>
        {!resolved && <SimilarSolutions hits={incident.similarSolutions} onUse={applySolution} />}
      </div>
    </>
  )
}
