import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { resolveSchema, type ResolveValues } from './resolveSchema'

export const useResolveForm = () =>
  useForm<ResolveValues>({
    resolver: zodResolver(resolveSchema),
    defaultValues: { solution: '', timeSpentMinutes: 15 },
  })
