import { useState } from 'react'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { TextArea } from '../../../shared/ui/TextArea'
import { useIncidentAction } from '../hooks'

type TextActionFormProps = {
  label: string
  submitLabel: string
  success: string
  action: (text: string) => Promise<void>
}

export function TextActionForm({ label, submitLabel, success, action }: TextActionFormProps) {
  const [text, setText] = useState('')
  const send = useIncidentAction(action, success)

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        send.mutate(text.trim(), { onSuccess: () => setText('') })
      }}
    >
      <TextArea
        label={label}
        rows={2}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      {send.error && <Alert>{send.error.message}</Alert>}
      <Button
        type="submit"
        variant="secondary"
        className="self-end"
        disabled={!text.trim()}
        loading={send.isPending}
      >
        {submitLabel}
      </Button>
    </form>
  )
}
