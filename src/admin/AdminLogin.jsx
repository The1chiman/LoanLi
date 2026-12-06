import { useState } from 'react'
import { browserSessionPersistence, setPersistence, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../lib/firebase'
import PasswordInput from '../features/auth/PasswordInput.jsx'

export default function AdminLogin() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const { email, password } = Object.fromEntries(new FormData(e.target))
    setBusy(true)
    setError('')
    try {
      await setPersistence(auth, browserSessionPersistence) // closing the tab logs the admin out
      await signInWithEmailAndPassword(auth, email, password)
    } catch {
      setError('Could not log in. Check the email and password.')
      setBusy(false)
    }
  }

  return (
    <main className="mx-auto mt-24 max-w-sm p-4">
      <form onSubmit={submit} className="card space-y-3">
        <h1 className="text-2xl font-bold text-brand">LoanLi Admin</h1>
        <label className="block">Email
          <input className="field" name="email" type="email" autoComplete="username" required />
        </label>
        <PasswordInput autoComplete="current-password" />
        <button className="btn w-full" disabled={busy}>Log in</button>
        <p role="alert" className="text-sm error">{error}</p>
      </form>
    </main>
  )
}
