import { addDoc, collection, deleteDoc, doc, updateDoc, writeBatch } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { DEFAULT_CATEGORIES } from './categories'

const path = (uid) => ['users', uid, 'categories']

export function seedCategories(uid) {
  const batch = writeBatch(db)
  DEFAULT_CATEGORIES.forEach(({ id, ...data }) => batch.set(doc(db, ...path(uid), id), data))
  return batch.commit()
}

// With an id it updates that category, without one it adds a new category.
export const saveCategory = (uid, data, id) =>
  id ? updateDoc(doc(db, ...path(uid), id), data) : addDoc(collection(db, ...path(uid)), data)

export const deleteCategory = (uid, id) => deleteDoc(doc(db, ...path(uid), id))
