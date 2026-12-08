import { useEffect, useRef } from 'react'

// The browser's own <dialog> handles the dimmed backdrop, keeps keyboard focus
// inside the popup, and closes on Escape.
export default function Modal({ title, onClose, locked, children }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])

  // While `locked` (work in progress), Escape and Close are ignored.
  return (
    <dialog ref={ref} onClose={onClose}
      style={{ viewTransitionName: 'modal' }}
      onCancel={(e) => locked && e.preventDefault()}
      className="glass sheet m-auto w-[min(32rem,92vw)] rounded-3xl p-5 text-text backdrop:bg-black/30 backdrop:backdrop-blur-sm transition duration-500 ease-spring starting:open:translate-y-4 starting:open:scale-95 starting:open:opacity-0">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold">{title}</h2>
        <button type="button" className="btn-soft" disabled={locked} onClick={onClose}>Close</button>
      </div>
      {children}
    </dialog>
  )
}
