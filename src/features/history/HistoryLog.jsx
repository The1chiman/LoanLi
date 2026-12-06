import { useEffect, useState } from 'react'
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import Icon from '../../components/Icon.jsx'

const ACTIONS = {
  added: { label: 'Added', icon: 'add' },
  edited: { label: 'Edited', icon: 'edit' },
  deleted: { label: 'Deleted', icon: 'delete' },
  paid: { label: 'Marked paid', icon: 'check_circle' },
  unpaid: { label: 'Marked unpaid', icon: 'undo' },
}
const PAGE = 20

export default function HistoryLog({ uid }) {
  const [logs, setLogs] = useState(null)
  const [count, setCount] = useState(PAGE)
  const [error, setError] = useState('')

  useEffect(() => {
    // Ask for one more than we show: if it arrives, there are older entries.
    const q = query(collection(db, 'users', uid, 'logs'), orderBy('at', 'desc'), limit(count + 1))
    return onSnapshot(q,
      (snap) => setLogs(snap.docs.map((d) => ({ id: d.id, ...d.data({ serverTimestamps: 'estimate' }) }))),
      () => setError('Could not load the history.'))
  }, [uid, count])

  return (
    <section className="space-y-2">
      <p role="alert" className="error empty:hidden">{error}</p>
      {logs === null && !error && <p>Loading…</p>}
      {logs?.length === 0 && <p className="text-muted">No history yet.</p>}
      {logs?.length > 0 && (
        <ul className="card max-h-80 divide-y divide-soft overflow-y-auto">
          {logs.slice(0, count).map((log) => (
            <li key={log.id} className="flex items-center gap-3 py-2 transition duration-300 starting:opacity-0">
              <Icon name={ACTIONS[log.action]?.icon ?? 'history'} />
              <p className="min-w-0 flex-1 truncate">
                <span className="font-medium">{ACTIONS[log.action]?.label ?? log.action}</span> · {log.loanName}
              </p>
              <time className="text-right text-xs text-muted" dateTime={log.at.toDate().toISOString()}>
                {log.at.toDate().toLocaleString()}
              </time>
            </li>
          ))}
        </ul>
      )}
      {logs?.length > count && (
        <button className="btn-soft" onClick={() => setCount(count + PAGE)}>Show older entries</button>
      )}
    </section>
  )
}
