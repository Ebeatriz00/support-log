import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { ResolveForm } from './ResolveForm'

afterEach(() => vi.unstubAllGlobals())

const renderForm = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <ResolveForm incidentId="42" />
    </QueryClientProvider>,
  )

it('asks for a reusable solution before calling the api', async () => {
  const fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)
  renderForm()

  await userEvent.type(screen.getByLabelText('Solución aplicada'), 'Listo')
  await userEvent.click(screen.getByRole('button', { name: 'Marcar como resuelta' }))

  expect(await screen.findByText(/al menos 20 caracteres/)).toBeInTheDocument()
  expect(fetchMock).not.toHaveBeenCalled()
})

it('sends solution and minutes', async () => {
  const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }))
  vi.stubGlobal('fetch', fetchMock)
  renderForm()

  await userEvent.type(
    screen.getByLabelText('Solución aplicada'),
    'Se configuró la serie del punto de venta.',
  )
  await userEvent.click(screen.getByRole('button', { name: 'Marcar como resuelta' }))

  await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledOnce())
  const [url, init] = fetchMock.mock.calls[0]
  expect(url).toContain('/api/incidents/42/resolve')
  expect(JSON.parse(init.body)).toEqual({
    solution: 'Se configuró la serie del punto de venta.',
    timeSpentMinutes: 15,
  })
})
