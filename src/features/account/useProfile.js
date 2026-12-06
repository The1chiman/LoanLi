import { useEffect, useState } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '../../lib/firebase'

export function useProfile(uid) {
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => onSnapshot(doc(db, 'users', uid),
    (snap) => setProfile(snap.data({ serverTimestamps: 'estimate' }) ?? {}),
    () => setError('Could not load your profile.')), [uid])

  return { profile, error }
}
