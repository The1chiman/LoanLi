import { useEffect, useState } from 'react'
import { collection, onSnapshot } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { smooth } from '../../lib/smooth'
import { seedCategories } from './categoryService'

export function useCategories(uid) {
  const [categories, setCategories] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let checked = false // only look for a brand-new user once, never during a wipe
    return onSnapshot(collection(db, 'users', uid, 'categories'),
      (snap) => {
        if (!checked && !snap.metadata.fromCache) {
          checked = true
          // Fixed ids mean running this twice can't create duplicates.
          if (snap.empty) seedCategories(uid).catch(() => setError('Could not create the default categories.'))
        }
        smooth(() => setCategories(snap.docs.map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => a.name.localeCompare(b.name))))
      },
      () => setError('Could not load categories.'))
  }, [uid])

  return { categories, error }
}
