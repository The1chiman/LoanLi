import { useState } from 'react'
import {
  createUserWithEmailAndPassword, sendEmailVerification,
  sendPasswordResetEmail, signInWithEmailAndPassword,
} from 'firebase/auth'
import { auth } from '../../lib/firebase'
import { isStrong } from './password'
import { createProfile, readProfileForm } from '../account/profileService'
import PasswordInput from './PasswordInput.jsx'
import Icon from '../../components/Icon.jsx'
import ProfileFields from '../account/ProfileFields.jsx'
import LegalLinks from '../../components/Legal.jsx'
import Footer from '../../components/Footer.jsx'
import Logo from '../../components/Logo.jsx'

const TITLES = { login: 'Welcome back', signup: 'Create your account', reset: 'Reset password' }
const SUBMIT = { login: 'Log in', signup: 'Create account', reset: 'Send reset link' }

export default function AuthPage({ initialMode, onHome }) {
  const [mode, setMode] = useState(initialMode)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  function go(next) {
    setMode(next)
    setMessage('')
  }

  async function submit(e) {
    e.preventDefault() // stop the browser's full-page reload
    const input = Object.fromEntries(new FormData(e.target))
    const { email, password } = input
    if (mode === 'signup' && !isStrong(password)) return setMessage('Your password must meet every rule.')
    setBusy(true)
    setMessage('')
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, password)
      } else if (mode === 'signup') {
        // Firebase Authentication salts and hashes the password. We never save it ourselves.
        const { user } = await createUserWithEmailAndPassword(auth, email, password)
        await Promise.all([sendEmailVerification(user), createProfile(user, readProfileForm(input))])
      } else {
        await sendPasswordResetEmail(auth, email)
        setMessage('If that account exists, a reset link is on its way.')
      }
    } catch (err) {
      console.error(err)
      // Vague on purpose for login, so strangers can't probe which emails exist.
      setMessage(mode === 'login' ? 'Wrong email or password, or too many attempts.'
        : `Something went wrong (${err.code}).`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-wrap">
      <aside className="relative isolate flex flex-1 basis-96 flex-col justify-between gap-10 overflow-hidden bg-primary p-8 text-on-primary md:p-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <span className="sheen absolute inset-0" />
          <span className="animate-float absolute -top-20 -right-16 size-80 rounded-full bg-white/25 blur-3xl" />
          <span className="animate-float absolute -bottom-24 -left-10 size-72 rounded-full bg-black/25 blur-3xl [animation-delay:-5s]" />
        </div>
        <button className="cursor-pointer self-start text-xl font-bold" onClick={onHome}><Logo className="brightness-0 invert" /></button>
        <div className="space-y-5">
          <p className="animate-rise text-4xl leading-[1.05] font-bold tracking-tight md:text-6xl">Know what you still owe.</p>
          <p className="max-w-md text-lg">Record each loan, mark it paid, and export your list when you need it.</p>
        </div>
        <div className="flex gap-3" aria-hidden="true">
          {['bg-white/80', 'bg-white/55', 'bg-white/30'].map((c) => <span key={c} className={`size-9 rounded-full ${c}`} />)}
        </div>
      </aside>

      <main className="flex flex-1 basis-96 items-center justify-center px-6 py-10">
        <div className="w-full max-w-md space-y-4">
          <button className="btn-soft flex items-center gap-1" onClick={onHome}><Icon name="arrow_back" /> Home</button>
          <h1 className="text-gradient animate-rise text-4xl font-bold tracking-tight">{TITLES[mode]}</h1>
          {/* key: switching modes starts with an empty form */}
          <form key={mode} onSubmit={submit} className="space-y-3">
            {mode === 'signup' && <ProfileFields />}
            <label className="block">Email
              <input className="field" name="email" type="email" autoComplete="email" required />
            </label>
            {mode !== 'reset' && (
              <PasswordInput showRules={mode === 'signup'}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} />
            )}
            {mode === 'login' && (
              <div className="text-right">
                <button type="button" className="text-link" onClick={() => go('reset')}>Reset password</button>
              </div>
            )}
            {mode === 'signup' && (
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" required className="mt-1" />
                I agree to the Terms of Service and Privacy Policy below.
              </label>
            )}
            <button className="btn w-full py-3.5" disabled={busy}>{SUBMIT[mode]}</button>
            <p role="status" className="text-sm text-muted empty:hidden">{message}</p>
          </form>
          <button className="btn-soft w-full py-3" onClick={() => go(mode === 'login' ? 'signup' : 'login')}>
            {{ login: 'Create an account', signup: 'I already have an account', reset: 'Back to log in' }[mode]}
          </button>
          {/* Sign up keeps only the two documents its checkbox refers to. */}
          {mode === 'signup' ? <LegalLinks /> : <Footer />}
        </div>
      </main>
    </div>
  )
}
