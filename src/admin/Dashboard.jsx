import { useEffect, useState } from 'react'
import { signOut } from 'firebase/auth'
import { collection, doc, limit, onSnapshot, orderBy, query, serverTimestamp, writeBatch } from 'firebase/firestore'
import { auth, db } from '../lib/firebase'
import { configRef, useAppConfig } from '../lib/appConfig'
import { usePopup } from '../lib/smooth'
import Modal from '../components/Modal.jsx'

export default function Dashboard({ user }) {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-4 p-4">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-brand">LoanLi Admin</h1>
          <p className="text-sm text-muted">{user.email}</p>
        </div>
        <button className="btn-soft" onClick={() => signOut(auth)}>Log out</button>
      </header>
      <Maintenance user={user} />
      <Users />
      <ActionLog />
    </main>
  )
}

function Maintenance({ user }) {
  const config = useAppConfig()
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [confirming, setConfirming] = usePopup()
  if (!config) return <p>Loading…</p>
  const on = config.maintenance === true

  function toggle() {
    setConfirming(false)
    setError('')
    // One batch, so the switch and its record are saved together or not at all.
    const batch = writeBatch(db)
    batch.set(configRef, { maintenance: !on, message: on ? '' : message.trim(), updatedAt: serverTimestamp() })
    batch.set(doc(collection(db, 'adminLog')), {
      action: on ? 'maintenance_off' : 'maintenance_on', by: user.email, at: serverTimestamp(),
    })
    batch.commit()
      .catch(() => setError('Could not save. Check that the new security rules are deployed.'))
  }

  return (
    <section className="card space-y-3">
      <h2 className="text-lg font-bold">Maintenance mode: {on ? 'ON' : 'OFF'}</h2>
      <p className="text-muted">
        {on ? 'Users see the maintenance screen and cannot open their data.' : 'The app is open to users.'}
      </p>
      {on
        ? config.message && <p>Message shown: {config.message}</p>
        : (
          <label className="block">Message for users (optional)
            <textarea className="field" maxLength={200} value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
        )}
      <button className="btn" onClick={() => setConfirming(true)}>
        {on ? 'Turn off maintenance' : 'Turn on maintenance'}
      </button>
      <p role="alert" className="text-sm error empty:hidden">{error}</p>
      {confirming && (
        <Modal title={on ? 'Reopen the app?' : 'Close the app for maintenance?'} onClose={() => setConfirming(false)}>
          <p>{on ? 'Users will be able to log in again.' : 'Everyone using LoanLi will be switched to the maintenance screen.'}</p>
          <div className="mt-4 flex justify-end gap-4">
            <button type="button" className="btn-soft" onClick={() => setConfirming(false)}>Cancel</button>
            <button type="button" className="btn" onClick={toggle}>Confirm</button>
          </div>
        </Modal>
      )}
    </section>
  )
}

// ponytail: loads every user at once; add paging past a few hundred accounts.
function Users() {
  const [users, setUsers] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => onSnapshot(collection(db, 'directory'),
    (snap) => setUsers(snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (a.fullName || a.email).localeCompare(b.fullName || b.email))),
    () => setError('Could not load users. Check that the new security rules are deployed.')), [])

  return (
    <section className="card space-y-3">
      <h2 className="text-lg font-bold">Users{users && ` (${users.length})`}</h2>
      {error ? <p role="alert" className="error">{error}</p> : !users && <p>Loading…</p>}
      {users?.length === 0 && <p className="text-muted">No users listed yet.</p>}
      {users?.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr>{['Name', 'Birthday', 'Email'].map((h) => <th key={h} className="py-2 pr-4">{h}</th>)}</tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-soft">
                  <td className="py-2 pr-4">{u.fullName || '—'}</td>
                  <td className="py-2 pr-4 whitespace-nowrap">{u.birthday || '—'}</td>
                  <td className="py-2 break-all">{u.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

function ActionLog() {
  const [entries, setEntries] = useState(null)

  useEffect(() => onSnapshot(query(collection(db, 'adminLog'), orderBy('at', 'desc'), limit(10)),
    (snap) => setEntries(snap.docs.map((d) => ({ id: d.id, ...d.data({ serverTimestamps: 'estimate' }) }))),
    () => setEntries([])), [])

  return (
    <section className="card space-y-2">
      <h2 className="text-lg font-bold">Recent admin actions</h2>
      {entries?.length === 0 && <p className="text-muted">Nothing recorded yet.</p>}
      <ul className="space-y-1">
        {entries?.map((e) => (
          <li key={e.id} className="text-sm">
            {e.at?.toDate().toLocaleString()} · {e.action === 'maintenance_on' ? 'Maintenance turned on' : 'Maintenance turned off'} by {e.by}
          </li>
        ))}
      </ul>
    </section>
  )
}
