import { NewIncidentForm } from '../features/incidents/components/NewIncidentForm'
import { PageHeader } from '../shared/ui/PageHeader'

export function NewIncidentPage() {
  return (
    <>
      <PageHeader title="Registrar un caso" />
      <NewIncidentForm />
    </>
  )
}
