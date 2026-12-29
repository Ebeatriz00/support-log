export type IncidentStatus = 'Open' | 'InProgress' | 'Resolved'
export type IncidentPriority = 'Low' | 'Medium' | 'High' | 'Critical'
export type IncidentChannel = 'Phone' | 'WhatsApp' | 'Email' | 'Portal'
export type IncidentCategory = 'Error' | 'Question' | 'Configuration' | 'Access' | 'Report'
export type NoteKind = 'Comment' | 'Assigned' | 'Resolved' | 'Reopened'

export type Module = { id: string; name: string }

export type IncidentSummary = {
  id: string
  code: string
  title: string
  moduleName: string
  category: IncidentCategory
  priority: IncidentPriority
  status: IncidentStatus
  requesterName: string
  assigneeName: string | null
  createdAt: string
}

export type SolutionHit = {
  incidentId: string
  code: string
  title: string
  moduleName: string
  solution: string
  resolvedAt: string
}

export type IncidentDetail = Omit<IncidentSummary, 'requesterName'> & {
  description: string
  channel: IncidentChannel
  requester: { name: string; area: string }
  solution: string | null
  timeSpentMinutes: number | null
  resolvedAt: string | null
  notes: Array<{ kind: NoteKind; authorName: string; text: string | null; createdAt: string }>
  similarSolutions: SolutionHit[]
  canReopen: boolean
}

export type Paged<T> = {
  items: T[]
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export type QueueFilters = { moduleId: string; search: string }

export type IncidentFilters = QueueFilters & {
  status: IncidentStatus
  page: number
  pageSize: number
}

export type CreateIncidentInput = {
  title: string
  description: string
  moduleId: string
  category: IncidentCategory
  priority: IncidentPriority
  channel: IncidentChannel
  requesterName: string
  requesterArea: string
}
