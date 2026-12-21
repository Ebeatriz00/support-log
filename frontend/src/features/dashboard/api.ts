import { useQuery } from '@tanstack/react-query'
import { http } from '../../shared/api/http'

export type Dashboard = {
  open: number
  inProgress: number
  resolvedInPeriod: number
  averageResolutionHours: number | null
  periodDays: number
  byModule: Array<{ module: string; pending: number; resolved: number }>
  byCategory: Array<{ label: string; count: number }>
  daily: Array<{ date: string; opened: number; resolved: number }>
}

export const useDashboard = () =>
  useQuery({ queryKey: ['dashboard'], queryFn: () => http<Dashboard>('/api/dashboard') })
