import { http } from '../../shared/api/http'
import type {
  CreateIncidentInput,
  IncidentDetail,
  IncidentFilters,
  IncidentSummary,
  Module,
  Paged,
} from './types'

const toQuery = (filters: IncidentFilters) =>
  new URLSearchParams(
    Object.entries(filters).flatMap(([key, value]) =>
      value === undefined || value === '' ? [] : [[key, String(value)]],
    ),
  ).toString()

const post = (path: string, body?: unknown) => http<void>(path, { method: 'POST', body })

export const incidentsApi = {
  list: (filters: IncidentFilters) =>
    http<Paged<IncidentSummary>>(`/api/incidents?${toQuery(filters)}`),
  get: (id: string) => http<IncidentDetail>(`/api/incidents/${id}`),
  create: (input: CreateIncidentInput) =>
    http<{ id: string; code: string }>('/api/incidents', { method: 'POST', body: input }),
  assign: (id: string) => post(`/api/incidents/${id}/assign`),
  comment: (id: string, text: string) => post(`/api/incidents/${id}/comments`, { text }),
  resolve: (id: string, solution: string, timeSpentMinutes: number) =>
    post(`/api/incidents/${id}/resolve`, { solution, timeSpentMinutes }),
  reopen: (id: string, reason: string) => post(`/api/incidents/${id}/reopen`, { reason }),
  modules: () => http<Module[]>('/api/modules'),
}
