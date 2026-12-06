import { useEffect, useState } from 'react'
import { applyActionCode, confirmPasswordReset, verifyPasswordResetCode } from 'firebase/auth'
import { auth } from '../../lib/firebase'
import { isStrong } from './password'
import PasswordInput from './PasswordInput.jsx'

// The page that Firebase's email links open, once you set the custom action URL.
export default function EmailAction({ mode, code }) {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('Checking your link…')
  const [done, setDone] = useState(false)
  const bad = 'This link is invalid or has expired. Request a new one.'

  useEffect(() => {
    if (mode === 'resetPassword') {
      verifyPasswordResetCode(auth, code).then((e) => { setEmail(e); setMessage('') }, () => setMessage(bad))
    } else if (mode === 'verifyEmail') {
      applyActionCode(auth, code).then(() => { setDone(true); setMessage('Email verified.') }, () => setMessage(bad))
    } else setMessage(bad)
  }, [mode, code])

  async function submit(e) {
    e.preventDefault()
    const password = new FormData(e.target).get('password')
    if (!isStrong(password)) return setMessage('Your password must meet every rule.')
    try {
      await confirmPasswordReset(auth, code, password)
      setDone(true)
      setMessage('Password changed. Log in with your new password.')
    } catch (err) {
      console.error(err)
      setMessage(bad)
    }
  }

  return (
    <main className="mx-auto mt-16 max-w-sm space-y-4 p-4 text-center">
      <h1 className="text-2xl font-bold text-brand">LoanLi</h1>
      {email && !done && (
        <form onSubmit={submit} className="card space-y-3 text-left">
          <p>New password for {email}</p>
          <PasswordInput label="New password" showRules autoComplete="new-password" />
          <button className="btn w-full">Change password</button>
        </form>
      )}
      <p role="status">{message}</p>
      {/* A full reload picks up the new verification or password state. */}
      <a href="/" className="btn inline-block">Open the app</a>
    </main>
  )
}
