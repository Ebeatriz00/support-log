import { Button } from '../../../shared/ui/Button'
import { Card } from '../../../shared/ui/Card'
import { incidentsApi } from '../api'
import { useIncidentAction } from '../hooks'
import type { IncidentDetail } from '../types'
import { ResolveForm } from './ResolveForm'
import { TextActionForm } from './TextActionForm'

export function IncidentActions({ incident }: { incident: IncidentDetail }) {
  const assign = useIncidentAction(() => incidentsApi.assign(incident.id))
  const comment = useIncidentAction((text: string) => incidentsApi.comment(incident.id, text))
  const reopen = useIncidentAction((reason: string) => incidentsApi.reopen(incident.id, reason))
  const resolved = incident.status === 'Resolved'

  return (
    <div className="flex flex-col gap-6">
      {!resolved && (
        <Card className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Atender</h2>
            {incident.status === 'Open' && (
              <Button
                variant="secondary"
                loading={assign.isPending}
                onClick={() => assign.mutate(undefined)}
              >
                Tomar incidencia
              </Button>
            )}
          </div>
          <ResolveForm incidentId={incident.id} />
        </Card>
      )}
      {incident.canReopen && (
        <Card>
          <TextActionForm
            label="Motivo de reapertura"
            submitLabel="Reabrir"
            pending={reopen.isPending}
            error={reopen.error}
            onSubmit={(text, reset) => reopen.mutate(text, { onSuccess: reset })}
          />
        </Card>
      )}
      <Card>
        <TextActionForm
          label="Comentario"
          submitLabel="Comentar"
          pending={comment.isPending}
          error={comment.error}
          onSubmit={(text, reset) => comment.mutate(text, { onSuccess: reset })}
        />
      </Card>
    </div>
  )
}
