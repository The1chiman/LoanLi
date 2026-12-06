import { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../lib/firebase'
import AdminLogin from './AdminLogin.jsx'
import Dashboard from './Dashboard.jsx'

// This only decides what to show. The security rules are what actually protect the data.
export default function AdminApp() {
  const [session, setSession] = useState(null) // null = checking

  useEffect(() => onAuthStateChanged(auth, async (user) => {
    if (!user) return setSession({ user: null })
    setSession(null)
    const allowed = user.emailVerified
      && await getDoc(doc(db, 'admins', user.uid)).then((s) => s.exists(), () => false)
    setSession({ user, allowed })
  }), [])

  if (!session) return <p className="p-8 text-center">Checking access…</p>
  if (!session.user) return <AdminLogin />
  if (!session.allowed) {
    return (
      <main className="mx-auto mt-24 max-w-sm space-y-4 p-4 text-center">
        <h1 className="text-2xl font-bold">No admin access</h1>
        <p>{session.user.email} is not an admin account.</p>
        <button className="btn" onClick={() => signOut(auth)}>Log out</button>
      </main>
    )
  }
  return <Dashboard user={session.user} />
}
