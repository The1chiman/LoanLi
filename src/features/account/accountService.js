import { deleteUser, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth'
import { collection, doc, getDocsFromServer, writeBatch } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { seedCategories } from '../categories/categoryService'
import { sendNotice } from '../../lib/email'

// Ask for the password again, so someone at an unlocked computer can't wipe everything.
const confirmPassword = (user, password) =>
  reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password))

// Firestore doesn't delete subcollections for you, and one batch holds at most 500 writes.
// If this stops halfway, running it again finishes the job.
async function wipe(uid) {
  for (const name of ['loans', 'categories', 'logs']) {
    const { docs } = await getDocsFromServer(collection(db, 'users', uid, name))
    for (let i = 0; i < docs.length; i += 500) {
      const batch = writeBatch(db)
      docs.slice(i, i + 500).forEach((d) => batch.delete(d.ref))
      await batch.commit()
    }
  }
}

export async function clearData(user, password) {
  await confirmPassword(user, password)
  await wipe(user.uid)
  await seedCategories(user.uid) // the app needs categories to add loans
}

export async function deleteAccount(user, password) {
  // First, because Firebase refuses to delete an account after an old login.
  await confirmPassword(user, password)
  const { email } = user
  await wipe(user.uid)
  const batch = writeBatch(db)
  batch.delete(doc(db, 'users', user.uid))
  batch.delete(doc(db, 'directory', user.uid))
  await batch.commit()
  await deleteUser(user) // last: once the account is gone, the rules block everything
  sendNotice(email, 'Account deleted', 'Your LoanLi account and its data were deleted.')
    .catch(console.error) // a failed email changes nothing
}
