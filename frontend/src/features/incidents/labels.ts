import type {
  IncidentCategory,
  IncidentChannel,
  IncidentPriority,
  IncidentStatus,
  NoteKind,
} from './types'

export const statusLabels: Record<IncidentStatus, string> = {
  Open: 'Abierta',
  InProgress: 'En atención',
  Resolved: 'Resuelta',
}

export const priorityLabels: Record<IncidentPriority, string> = {
  Low: 'Baja',
  Medium: 'Media',
  High: 'Alta',
  Critical: 'Crítica',
}

export const channelLabels: Record<IncidentChannel, string> = {
  Phone: 'Teléfono',
  WhatsApp: 'WhatsApp',
  Email: 'Correo',
  Portal: 'Portal',
}

export const categoryLabels: Record<IncidentCategory, string> = {
  Error: 'Error',
  Question: 'Consulta',
  Configuration: 'Configuración',
  Access: 'Accesos',
  Report: 'Reporte',
}

export const noteLabels: Record<NoteKind, string> = {
  Comment: 'comentó',
  Assigned: 'tomó la incidencia',
  Resolved: 'la resolvió',
  Reopened: 'la reabrió',
}

export const toOptions = <T extends string>(labels: Record<T, string>) =>
  (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }))
