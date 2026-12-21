import { formatDate } from '../../../shared/format/format'
import { noteLabels } from '../labels'
import type { IncidentDetail } from '../types'

export function Timeline({ notes }: { notes: IncidentDetail['notes'] }) {
  if (notes.length === 0) return <p className="text-sm text-slate-500">Sin movimientos todavía.</p>

  return (
    <ol className="flex flex-col gap-4 border-l border-slate-200 pl-4">
      {notes.map((note, index) => (
        <li key={index} className="relative">
          <span className="absolute top-1.5 -left-[21px] size-2.5 rounded-full bg-slate-300 ring-2 ring-white" />
          <p className="text-sm">
            <span className="font-medium">{note.authorName}</span> {noteLabels[note.kind]}
            <span className="text-xs text-slate-500"> · {formatDate(note.createdAt)}</span>
          </p>
          {note.text && (
            <p className="mt-1 whitespace-pre-line text-sm text-slate-700">{note.text}</p>
          )}
        </li>
      ))}
    </ol>
  )
}
