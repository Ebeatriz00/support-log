import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { incidentsApi } from './api'
import type { IncidentFilters } from './types'

const keys = {
  all: ['incidents'] as const,
  list: (filters: IncidentFilters) => [...keys.all, 'list', filters] as const,
  detail: (id: string) => [...keys.all, 'detail', id] as const,
}

export const useIncidents = (filters: IncidentFilters) =>
  useQuery({
    queryKey: keys.list(filters),
    queryFn: () => incidentsApi.list(filters),
    placeholderData: keepPreviousData,
  })

export const useIncident = (id: string) =>
  useQuery({ queryKey: keys.detail(id), queryFn: () => incidentsApi.get(id) })

export const useModules = () =>
  useQuery({ queryKey: ['modules'], queryFn: incidentsApi.modules, staleTime: Infinity })

export const useCreateIncident = () => useMutation({ mutationFn: incidentsApi.create })

export const useIncidentAction = <TInput>(action: (input: TInput) => Promise<void>) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: action,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: keys.all })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}
