import { useEffect } from 'react'

const steps: Record<string, number> = { j: 1, k: -1 }

const isTyping = (target: EventTarget | null) =>
  target instanceof Element && target.closest('input, textarea, select, dialog') !== null

export function useQueueKeys(ids: string[], selectedId: string, onSelect: (id: string) => void) {
  useEffect(() => {
    const move = (event: KeyboardEvent) => {
      const step = steps[event.key]
      if (!step || event.ctrlKey || event.metaKey || event.altKey || isTyping(event.target)) return
      const next = ids[ids.indexOf(selectedId) + step]
      if (next) onSelect(next)
    }
    document.addEventListener('keydown', move)
    return () => document.removeEventListener('keydown', move)
  }, [ids, selectedId, onSelect])
}
