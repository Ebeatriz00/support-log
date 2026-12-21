import { useState } from 'react'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { TextArea } from '../../../shared/ui/TextArea'

type TextActionFormProps = {
  label: string
  submitLabel: string
  pending: boolean
  error: Error | null
  onSubmit: (text: string, reset: () => void) => void
}

export function TextActionForm({
  label,
  submitLabel,
  pending,
  error,
  onSubmit,
}: TextActionFormProps) {
  const [text, setText] = useState('')

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit(text, () => setText(''))
      }}
    >
      <TextArea label={label} rows={3} value={text} onChange={(e) => setText(e.target.value)} />
      {error && <Alert>{error.message}</Alert>}
      <Button
        type="submit"
        variant="secondary"
        className="self-end"
        disabled={!text.trim()}
        loading={pending}
      >
        {submitLabel}
      </Button>
    </form>
  )
}
