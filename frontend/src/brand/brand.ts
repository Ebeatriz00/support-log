import { ChartColumn, Inbox, Lightbulb, type LucideIcon } from 'lucide-react'
import type { User } from '../shared/auth/types'

type RoleProfile = {
  label: string
  summary: string
  email: string
  links: Array<{ to: string; label: string; icon: LucideIcon }>
}

const links = [
  { to: '/incidents', label: 'Bandeja', icon: Inbox },
  { to: '/solutions', label: 'Soluciones', icon: Lightbulb },
  { to: '/dashboard', label: 'Métricas', icon: ChartColumn },
]

export const brand = {
  name: 'Soporta',
  headline: 'Quién espera, cuánto y por qué',
  description:
    'Atiende primero lo urgente y resuelve con lo que el equipo ya aprendió en casos parecidos.',
}

export const roles: Record<User['role'], RoleProfile> = {
  User: {
    label: 'Agente',
    summary: 'Registra, toma y resuelve casos',
    email: 'user@demo.com',
    links,
  },
  Approver: {
    label: 'Supervisión',
    summary: 'También reabre casos resueltos',
    email: 'approver@demo.com',
    links,
  },
  Admin: {
    label: 'Administración',
    summary: 'Tiene los mismos permisos que supervisión',
    email: 'admin@demo.com',
    links,
  },
}
