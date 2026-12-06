import { useEffect, useState } from 'react'
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { smooth } from '../../lib/smooth'

// Live query: the list updates by itself whenever the database changes.
export function useLoans(uid) {
  const [loans, setLoans] = useState(null) // null = still loading
  const [error, setError] = useState('')

  useEffect(() => {
    const q = query(collection(db, 'users', uid, 'loans'), orderBy('createdAt', 'desc'))
    return onSnapshot(q,
      // 'estimate' shows a local time until the server's timestamp arrives.
      (snap) => smooth(() => setLoans(snap.docs.map((d) => ({ id: d.id, ...d.data({ serverTimestamps: 'estimate' }) })))),
      () => setError('Could not load loans. Check that the security rules are deployed.'))
  }, [uid])

  return { loans, error }
}
