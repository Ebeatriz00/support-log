import { useQuery } from '@tanstack/react-query'
import { http } from '../../shared/api/http'
import type { SolutionHit } from '../incidents/types'

export const useSolutionSearch = (text: string) =>
  useQuery({
    queryKey: ['solutions', text],
    queryFn: () => http<SolutionHit[]>(`/api/solutions?q=${encodeURIComponent(text)}`),
    enabled: text.trim().length >= 3,
  })
