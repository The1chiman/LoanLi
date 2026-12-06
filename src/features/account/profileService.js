import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db } from '../../lib/firebase'
import { sendNotice } from '../../lib/email'

const profileRef = (uid) => doc(db, 'users', uid)
export const readProfileForm = ({ fullName, birthday, photo }) =>
  ({ fullName: fullName.trim(), birthday, photo })

export function createProfile(user, fields) {
  return setDoc(profileRef(user.uid), {
    email: user.email, createdAt: serverTimestamp(), welcomed: false, emailNotify: true, ...fields,
  })
}

// A separate copy with only what the admin panel may see. Rules can't hide single fields
// of a document, so the admin gets no access to the full profile at all.
const publishToDirectory = (user, { fullName = '', birthday = '' }) =>
  setDoc(doc(db, 'directory', user.uid), { email: user.email, fullName, birthday })
    .catch(console.error) // the admin list being out of date must not break the app

// merge: only the fields given here change. The password is never stored in Firestore.
export async function updateProfile(uid, fields) {
  await setDoc(profileRef(uid), fields, { merge: true })
  if ('fullName' in fields) await publishToDirectory(auth.currentUser, fields)
}

// Runs after a VERIFIED user signs in, and sends the welcome email once.
export async function ensureProfile(user) {
  const snap = await getDoc(profileRef(user.uid))
  if (!snap.exists()) await createProfile(user, {})
  await publishToDirectory(user, snap.data() ?? {}) // also adds accounts made before the directory
  if (snap.exists() && snap.data().welcomed !== false) return
  await updateProfile(user.uid, { welcomed: true })
  await sendNotice(user.email, 'Welcome to LoanLi', 'Your account is ready.')
}
