import { useEffect, useState } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from './firebase'

export const configRef = doc(db, 'config', 'app')

// null = still loading. Live, so open tabs react as soon as the admin flips the switch.
export function useAppConfig() {
  const [config, setConfig] = useState(null)

  useEffect(() => onSnapshot(configRef,
    (snap) => setConfig(snap.data() ?? {}),
    // If it can't be read, let the app load. The security rules still enforce maintenance.
    (err) => { console.error(err); setConfig({}) }), [])

  return config
}
