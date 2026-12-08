import { signOut } from 'firebase/auth'
import { auth } from '../../lib/firebase'
import Icon from '../../components/Icon.jsx'
import Logo from '../../components/Logo.jsx'

export default function MaintenancePage({ message, signedIn }) {
  return (
    <main className="mx-auto mt-24 max-w-sm space-y-4 p-4 text-center">
      <p className="text-xl font-bold text-brand"><Logo /></p>
      <Icon name="build" />
      <h1 className="text-2xl font-bold">Under maintenance</h1>
      <p>{message || 'LoanLi is temporarily unavailable. Please try again later.'}</p>
      {signedIn && <button className="btn-soft" onClick={() => signOut(auth)}>Log out</button>}
    </main>
  )
}
