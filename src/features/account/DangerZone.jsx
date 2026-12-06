import { useState } from 'react'
import { clearData, deleteAccount } from './accountService'
import Modal from '../../components/Modal.jsx'
import { usePopup } from '../../lib/smooth'
import PasswordInput from '../auth/PasswordInput.jsx'

const ACTIONS = {
  clear: {
    button: 'Clear all data',
    warning: 'All loans, history and custom categories will be permanently deleted. Your account stays, with the default categories.',
    run: clearData,
  },
  delete: {
    button: 'Delete account',
    warning: 'Your account and all of its data will be permanently deleted.',
    run: deleteAccount,
  },
}

export default function DangerZone({ user }) {
  const [action, setAction] = usePopup()     // which popup is open
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const [done, setDone] = useState('')

  function open(key) {
    setProblem('')
    setDone('')
    setAction(key)
  }

  async function submit(e) {
    e.preventDefault()
    const password = new FormData(e.target).get('password')
    setBusy(true)
    setProblem('')
    try {
      await ACTIONS[action].run(user, password)
      setAction(null)
      setDone('All data cleared.') // after account deletion this screen is already gone
    } catch (err) {
      console.error(err)
      setProblem(['auth/invalid-credential', 'auth/wrong-password'].includes(err.code)
        ? 'Wrong password. Nothing was deleted.'
        : 'Could not finish. Some data may already be deleted. Check your connection and try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="space-y-3 border-t border-soft pt-3">
      <h3 className="font-bold">Delete data</h3>
      <div className="flex flex-wrap gap-3">
        {Object.entries(ACTIONS).map(([key, { button }]) => (
          <button key={key} className="btn-danger" onClick={() => open(key)}>{button}</button>
        ))}
      </div>
      <p role="status">{done}</p>

      {action && (
        <Modal title={`${ACTIONS[action].button}?`} locked={busy} onClose={() => setAction(null)}>
          <form onSubmit={submit} className="space-y-3">
            <p>{ACTIONS[action].warning} This can't be undone.</p>
            <PasswordInput label="Enter your password to confirm" autoComplete="current-password" />
            <p role="alert" className="error text-sm empty:hidden">{problem}</p>
            <div className="flex justify-end gap-4">
              <button type="button" className="btn-soft" disabled={busy} onClick={() => setAction(null)}>Cancel</button>
              <button className="btn-danger" disabled={busy}>
                {busy ? 'Deleting…' : ACTIONS[action].button}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </section>
  )
}
