import { useState } from 'react'
import { flushSync } from 'react-dom'

// The browser's View Transitions API: it pictures the screen before and after
// `update`, then animates between the two. Without support, the change is instant.
export function smooth(update) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (still || !document.startViewTransition) return update()
  // flushSync makes React redraw now, so the "after" picture is correct.
  const transition = document.startViewTransition(() => flushSync(update))
  transition.ready.catch(() => {}) // a newer change can skip an animation; that's fine
}

// For popups: opening uses the CSS animation, closing (back to null) fades out.
export function usePopup() {
  const [value, setValue] = useState(null)
  return [value, (next) => (next === null ? smooth(() => setValue(null)) : setValue(next))]
}
