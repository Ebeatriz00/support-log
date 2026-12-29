import { Inbox, Plus } from 'lucide-react'
import { usePendingQueue } from '../features/incidents/usePendingQueue'
import type { Command } from '../shared/command/filterCommands'
import { priorityLabels } from '../features/incidents/labels'

const everything = { moduleId: '', search: '' }

export const useCommands = (): Command[] => {
  const { incidents } = usePendingQueue(everything)

  return [
    {
      id: 'new',
      label: 'Registrar un caso',
      hint: 'Acción',
      icon: Plus,
      to: '/incidents/new',
    },
    ...incidents.map(({ id, code, title, priority }) => ({
      id,
      label: `${title}, ${code}`,
      hint: `Prioridad ${priorityLabels[priority].toLowerCase()}`,
      icon: Inbox,
      to: `/incidents/${id}`,
    })),
  ]
}
