import AccentPicker from '../../components/AccentPicker.jsx'
import Footer from '../../components/Footer.jsx'
import Logo from '../../components/Logo.jsx'
import { APP_VERSION } from '../../config/version'
import { formatCents } from '../../lib/money'

// [name, category, amount in cents, share already paid]
const SAMPLES = [['Pay later', 'Personal', 200000, 0.6], ['Tuition', 'Education', 150000, 0.25]]

// The preview leans toward the mouse and springs back. Touch screens skip it.
function lean(e) {
  if (e.pointerType !== 'mouse') return
  const box = e.currentTarget.getBoundingClientRect()
  const set = (name, value) => e.currentTarget.style.setProperty(name, `${value * 10}deg`)
  set('--ry', (e.clientX - box.left) / box.width - 0.5)
  set('--rx', 0.5 - (e.clientY - box.top) / box.height)
}
const level = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

// The first page a visitor sees. It stays dark whatever the app's mode is.
export default function HomePage({ onStart }) {
  return (
    <div data-theme="dark" className="relative isolate flex min-h-screen flex-col gap-8 overflow-hidden bg-background p-6 text-text">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="animate-float absolute -top-32 -left-24 size-96 rounded-full bg-primary/40 blur-3xl" />
        <span className="animate-float absolute top-1/3 -right-32 size-[28rem] rounded-full bg-primary/25 blur-3xl [animation-delay:-4s]" />
        <span className="animate-float absolute -bottom-40 left-1/4 size-80 rounded-full bg-primary/30 blur-3xl [animation-delay:-7s]" />
      </div>
      <header className="flex items-center justify-between">
        <p className="text-xl font-bold text-brand"><Logo /></p>
        <AccentPicker />
      </header>
      <main className="flex flex-1 flex-wrap items-center justify-center gap-16">
        <div className="max-w-lg flex-1 basis-80 space-y-6">
          <img src="/logo.png" alt="" className="animate-rise size-24 drop-shadow-2xl" />
          <span className="glass animate-rise block w-fit rounded-full px-3 py-1 text-sm">Version {APP_VERSION} · now with payment tracking</span>
          <h1 className="text-gradient animate-rise text-5xl leading-[1.05] font-bold tracking-tight [animation-delay:80ms] md:text-6xl">Your loans, clear at a glance.</h1>
          <p className="animate-rise text-lg text-muted [animation-delay:160ms]">See your total, organize loans by date and category, record every payment, and keep a history of every change.</p>
          <div className="animate-rise flex flex-wrap gap-3 [animation-delay:240ms]">
            <button className="btn px-8 py-3.5" onClick={() => onStart('signup')}>Get started</button>
            <button className="btn-soft px-7 py-3.5" onClick={() => onStart('login')}>Log in</button>
          </div>
        </div>
        <div className="tilt max-w-md flex-1 basis-80 space-y-3" onPointerMove={lean} onPointerLeave={level}>
          <p className="text-sm text-muted">Sample preview</p>
          <div className="sheen animate-rise rounded-[2rem] bg-primary p-6 text-center text-on-primary shadow-2xl [animation-delay:320ms]">
            <p>Total of all loans</p>
            <p className="text-4xl font-bold tracking-tight">{formatCents(350000)}</p>
          </div>
          {SAMPLES.map(([name, category, cents, share], i) => (
            <div key={name} className="card animate-rise space-y-2" style={{ animationDelay: `${400 + i * 80}ms` }}>
              <div className="flex items-center justify-between gap-3">
                <div><p className="font-medium">{name}</p><p className="text-sm text-muted">{category}</p></div>
                <p className="font-bold">{formatCents(cents)}</p>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-text/10" aria-hidden="true">
                <div className="h-full rounded-full bg-primary" style={{ width: `${share * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
