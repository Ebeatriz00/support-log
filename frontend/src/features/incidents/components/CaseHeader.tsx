import { Hand } from 'lucide-react'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { incidentsApi } from '../api'
import { useIncidentAction } from '../hooks'
import { categoryLabels, channelLabels } from '../labels'
import type { IncidentDetail } from '../types'
import { hoursWaiting, waitLabel } from '../waiting'
import { PriorityLabel } from './PriorityLabel'

const situation = ({ status, assigneeName, createdAt }: IncidentDetail, now: Date) => {
  if (status === 'Resolved') return `Lo resolvió ${assigneeName}`
  const waiting = `Espera hace ${waitLabel(hoursWaiting(createdAt, now))}`
  return status === 'Open' ? waiting : `${waiting}. Lo atiende ${assigneeName}`
}

export function CaseHeader({ incident, now }: { incident: IncidentDetail; now: Date }) {
  const assign = useIncidentAction(() => incidentsApi.assign(incident.id), 'El caso es tuyo')
  const { code, title, moduleName, category, channel, requester, priority, status } = incident

  return (
    <header>
      <p className="text-sm text-muted">
        {code}, {moduleName}, {categoryLabels[category].toLowerCase()}
      </p>
      <div className="mt-1 flex flex-wrap items-start justify-between gap-4">
        <h2 className="flex-1 basis-72 text-2xl leading-tight font-bold">{title}</h2>
        {status === 'Open' && (
          <Button loading={assign.isPending} onClick={() => assign.mutate(undefined)}>
            <Hand className="size-4" aria-hidden />
            Tomar caso
          </Button>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
        <PriorityLabel priority={priority} />
        <p className="font-bold">{situation(incident, now)}</p>
      </div>
      {assign.error && (
        <div className="mt-3">
          <Alert>{assign.error.message}</Alert>
        </div>
      )}
      <div className="mt-5 rounded-panel bg-canvas p-4">
        <p className="text-sm text-muted">
          <strong className="text-ink">{requester.name}</strong>, {requester.area}, por{' '}
          {channelLabels[channel].replace(/^[TCP]/, (letter) => letter.toLowerCase())}
        </p>
        <p className="mt-2 whitespace-pre-line">{incident.description}</p>
      </div>
      {status !== 'Resolved' && incident.similarSolutions.length > 0 && (
        <a
          href="#similar"
          className="mt-4 inline-block py-1 font-bold text-accent-600 underline underline-offset-2 lg:hidden"
        >
          Ver cómo se resolvió antes
        </a>
      )}
    </header>
  )
}
