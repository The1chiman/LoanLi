import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../lib/firebase'
import { ensureProfile } from '../features/account/profileService'
import EmailAction from '../features/auth/EmailAction.jsx'
import AuthPage from '../features/auth/AuthPage.jsx'
import HomePage from '../features/home/HomePage.jsx'
import { smooth } from '../lib/smooth'
import VerifyEmail from '../features/auth/VerifyEmail.jsx'
import SignedIn from './SignedIn.jsx'
import MaintenancePage from '../features/maintenance/MaintenancePage.jsx'
import { useAppConfig } from '../lib/appConfig'

export default function App() {
  const params = new URLSearchParams(window.location.search)
  if (params.has('oobCode')) {
    return <EmailAction mode={params.get('mode')} code={params.get('oobCode')} />
  }
  return <Session />
}

function Session() {
  // undefined = still checking, null = signed out, object = signed in
  const [user, setUser] = useState(undefined)

  // Firebase calls this on every login and logout. The return value unsubscribes.
  useEffect(() => onAuthStateChanged(auth, setUser), [])

  const config = useAppConfig()
  const closed = config?.maintenance === true
  const open = config !== null && !closed

  useEffect(() => {
    // A failed welcome email must not block the app.
    if (open && user?.emailVerified) ensureProfile(user).catch(console.error)
  }, [user, open])

  if (user === undefined || config === null) return <p className="p-8 text-center">Loading…</p>
  if (closed) return <MaintenancePage message={config.message} signedIn={Boolean(user)} />
  if (!user) return <SignedOut />
  if (!user.emailVerified) return <VerifyEmail user={user} />
  return <SignedIn user={user} />
}

// Home first, then the log in or sign up screen.
function SignedOut() {
  const [mode, setMode] = useState(null) // null = home page
  const show = (next) => smooth(() => setMode(next))
  return mode ? <AuthPage initialMode={mode} onHome={() => show(null)} /> : <HomePage onStart={show} />
}
