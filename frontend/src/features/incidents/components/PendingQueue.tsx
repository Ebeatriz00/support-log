import { useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router'
import { useMediaQuery } from '../../../shared/motion/useMediaQuery'
import { useNow } from '../../../shared/motion/useNow'
import type { IncidentSummary } from '../types'
import { useQueueKeys } from '../useQueueKeys'
import { CasePane } from './CasePane'
import { QueueList } from './QueueList'
import { WaitMap } from './WaitMap'

const MINUTE = 60_000

type PendingQueueProps = { incidents: IncidentSummary[]; id?: string }

export function PendingQueue({ incidents, id }: PendingQueueProps) {
  const navigate = useNavigate()
  const now = useNow(MINUTE)
  const wide = useMediaQuery('(min-width: 80rem)')
  const selectedId = id ?? (wide ? incidents[0]?.id : '') ?? ''
  const ids = useMemo(() => incidents.map((incident) => incident.id), [incidents])
  const select = useCallback(
    (next: string) => navigate(`/incidents/${next}`, { preventScrollReset: true }),
    [navigate],
  )
  useQueueKeys(ids, selectedId, select)

  return (
    <>
      {(wide || !id) && (
        <div className="mb-5">
          <WaitMap points={incidents} now={now} selectedId={selectedId} onSelect={select} />
        </div>
      )}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[20rem_1fr]">
        {(wide || !id) && <QueueList incidents={incidents} now={now} selectedId={selectedId} />}
        {selectedId && <CasePane key={selectedId} id={selectedId} now={now} />}
      </div>
    </>
  )
}
