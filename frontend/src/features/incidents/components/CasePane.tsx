import { QueryState } from '../../../shared/ui/QueryState'
import { useIncident } from '../hooks'
import { CaseView } from './CaseView'

export function CasePane({ id, now }: { id: string; now: Date }) {
  const incident = useIncident(id)

  return (
    <div className="min-w-0">
      <QueryState query={incident}>{(data) => <CaseView incident={data} now={now} />}</QueryState>
    </div>
  )
}
