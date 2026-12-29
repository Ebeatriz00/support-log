import { useQuery } from '@tanstack/react-query'
import { http } from '../../shared/api/http'
import type { SolutionHit } from '../incidents/types'
import { groupSolutions } from './groupSolutions'

export const useSolutionSearch = (text: string) =>
  useQuery({
    queryKey: ['solutions', text],
    queryFn: () => http<SolutionHit[]>(`/api/solutions?q=${encodeURIComponent(text)}`),
    select: groupSolutions,
    enabled: text.trim().length >= 3,
  })
