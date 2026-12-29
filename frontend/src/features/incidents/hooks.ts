import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query'
import { incidentsApi } from './api'
import type { IncidentFilters, IncidentStatus, QueueFilters } from './types'

const keys = {
  all: ['incidents'] as const,
  list: (filters: IncidentFilters) => [...keys.all, 'list', filters] as const,
  detail: (id: string) => [...keys.all, 'detail', id] as const,
}

const refresh = (queryClient: QueryClient) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.all }),
    queryClient.invalidateQueries({ queryKey: ['dashboard'] }),
    queryClient.invalidateQueries({ queryKey: ['solutions'] }),
  ])

const PENDING_LIMIT = 100
const RESOLVED_PAGE = 20

const useIncidents = (filters: IncidentFilters) =>
  useQuery({
    queryKey: keys.list(filters),
    queryFn: () => incidentsApi.list(filters),
    placeholderData: keepPreviousData,
  })

const pendingFilters = (filters: QueueFilters, status: IncidentStatus): IncidentFilters => ({
  ...filters,
  status,
  page: 1,
  pageSize: PENDING_LIMIT,
})

export const useOpenIncidents = (filters: QueueFilters) =>
  useIncidents(pendingFilters(filters, 'Open'))

export const useActiveIncidents = (filters: QueueFilters) =>
  useIncidents(pendingFilters(filters, 'InProgress'))

export const useResolvedIncidents = (filters: QueueFilters, page: number) =>
  useIncidents({ ...filters, status: 'Resolved', page, pageSize: RESOLVED_PAGE })

export const useIncident = (id: string) =>
  useQuery({
    queryKey: keys.detail(id),
    queryFn: () => incidentsApi.get(id),
  })

export const useModules = () =>
  useQuery({ queryKey: ['modules'], queryFn: incidentsApi.modules, staleTime: Infinity })

export const useCreateIncident = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: incidentsApi.create,
    meta: { success: 'Caso registrado' },
    onSuccess: () => refresh(queryClient),
  })
}

export const useIncidentAction = <TInput>(
  action: (input: TInput) => Promise<void>,
  success: string,
) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: action,
    meta: { success },
    onSuccess: () => refresh(queryClient),
  })
}
