import { useState } from 'react'
import { sendEmailVerification, signOut } from 'firebase/auth'
import { auth } from '../../lib/firebase'

export default function VerifyEmail({ user }) {
  const [message, setMessage] = useState('')

  async function check() {
    await user.reload()          // fetch the latest verification status
    await user.getIdToken(true)  // new token, so the security rules see it too
    if (user.emailVerified) window.location.reload()
    else setMessage('Not verified yet. Open the link in your email first.')
  }

  async function resend() {
    try {
      await sendEmailVerification(user)
      setMessage('Verification email sent.')
    } catch {
      setMessage('Could not send. Wait a minute and try again.')
    }
  }

  return (
    <main className="mx-auto mt-16 max-w-sm space-y-4 p-4 text-center">
      <h1 className="text-2xl font-bold">Verify your email</h1>
      <p>We sent a link to {user.email}. Check your spam folder too.</p>
      <button className="btn w-full" onClick={check}>I've verified</button>
      <button className="btn-soft" onClick={resend}>Resend email</button>{' · '}
      <button className="btn-soft" onClick={() => signOut(auth)}>Log out</button>
      <p role="status" className="text-muted">{message}</p>
    </main>
  )
}
