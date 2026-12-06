import { useState } from 'react'
import { sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '../../lib/firebase'
import { readProfileForm, updateProfile } from './profileService'
import ProfileFields from './ProfileFields.jsx'

export default function AccountProfile({ user, profile }) {
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  async function save(e) {
    e.preventDefault()
    const fields = readProfileForm(Object.fromEntries(new FormData(e.target)))
    if (!fields.fullName) return setMessage('Enter your name.')
    setMessage('Saving…')
    try {
      await updateProfile(user.uid, fields)
      setMessage('Profile saved.')
    } catch (err) {
      console.error(err)
      setMessage('Could not save. Check that the new security rules are deployed.')
    }
  }

  // Changing the password goes through the email inbox, which proves who is asking.
  async function resetPassword() {
    setSending(true)
    try {
      await sendPasswordResetEmail(auth, user.email)
      setMessage(`Reset link sent to ${user.email}. Open it to choose a new password, then log in again.`)
    } catch {
      setMessage('Could not send the link. Wait a minute and try again.')
      setSending(false)
    }
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">Signed in as {user.email}</p>
      <form onSubmit={save} className="space-y-3">
        <ProfileFields profile={profile} />
        <button className="btn">Save profile</button>
      </form>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={profile.emailNotify !== false}
          onChange={(e) => updateProfile(user.uid, { emailNotify: e.target.checked })
            .catch(() => setMessage('Could not save that setting.'))} />
        Email me when I add a loan
      </label>
      <button type="button" className="text-link block" disabled={sending} onClick={resetPassword}>
        Reset password
      </button>
      <p role="status" className="text-sm">{message}</p>
    </div>
  )
}
