import { useEffect, useRef, useState } from 'react'
import { formatCents } from '../lib/money'

// Eases a money amount toward its new value so a change is seen, not just read.
// Each run starts from what is on screen now, so a new value mid-animation just redirects it.
export default function CountUp({ cents }) {
  const [shown, setShown] = useState(cents)
  const now = useRef(cents)
  useEffect(() => {
    const from = now.current
    if (from === cents || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      now.current = cents
      return setShown(cents)
    }
    const t0 = performance.now()
    let frame
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 800)
      now.current = Math.round(from + (cents - from) * (1 - (1 - p) ** 4)) // ease-out
      setShown(now.current)
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [cents])
  return formatCents(shown)
}
