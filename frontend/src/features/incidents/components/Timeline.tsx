import { formatDate } from '../../../shared/format/format'
import { noteLabels } from '../labels'
import type { IncidentDetail } from '../types'

export function Timeline({ notes }: { notes: IncidentDetail['notes'] }) {
  if (notes.length === 0) return <p className="text-sm text-muted">Sin movimientos todavía.</p>

  return (
    <ol className="ml-1.5 flex flex-col gap-5 border-l-2 border-line pl-5">
      {notes.map((note, index) => (
        <li key={index} className="relative">
          <span
            aria-hidden
            className="absolute top-1.5 -left-[1.7rem] size-3 rounded-full bg-graphite ring-4 ring-surface"
          />
          <p>
            <strong>{note.authorName}</strong> {noteLabels[note.kind]}
          </p>
          <p className="text-sm text-muted">{formatDate(note.createdAt)}</p>
          {note.text && note.kind !== 'Resolved' && (
            <p className="mt-1 whitespace-pre-line">{note.text}</p>
          )}
        </li>
      ))}
    </ol>
  )
}
