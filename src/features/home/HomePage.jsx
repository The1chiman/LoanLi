import AccentPicker from '../../components/AccentPicker.jsx'
import Footer from '../../components/Footer.jsx'
import { formatCents } from '../../lib/money'

const SAMPLES = [['Pay later', 'Personal', 200000], ['Tuition', 'Education', 150000]]

// Design C: the first page a visitor sees. It stays dark whatever the app's mode is.
export default function HomePage({ onStart }) {
  return (
    <div data-theme="dark" className="flex min-h-screen flex-col gap-8 bg-background p-6 text-text">
      <header className="flex items-center justify-between">
        <p className="text-xl font-bold text-brand">LoanLi</p>
        <AccentPicker />
      </header>
      <main className="flex flex-1 flex-wrap items-center justify-center gap-16">
        <div className="max-w-lg flex-1 basis-80 space-y-6">
          <h1 className="text-5xl leading-tight font-bold">Your loans, clear at a glance.</h1>
          <p className="text-lg text-muted">See your total, organize loans by date and category, and keep a history of every change.</p>
          <div className="flex flex-wrap gap-3">
            <button className="btn px-7 py-3" onClick={() => onStart('signup')}>Get started</button>
            <button className="btn-soft px-6 py-3" onClick={() => onStart('login')}>Log in</button>
          </div>
        </div>
        <div className="max-w-md flex-1 basis-80 space-y-3">
          <p className="text-sm text-muted">Sample preview</p>
          <div className="rounded-2xl bg-primary p-6 text-center text-on-primary">
            <p>Total of all loans</p>
            <p className="text-4xl font-bold">{formatCents(350000)}</p>
          </div>
          {SAMPLES.map(([name, category, cents]) => (
            <div key={name} className="card flex items-center justify-between gap-3">
              <div><p className="font-medium">{name}</p><p className="text-sm text-muted">{category}</p></div>
              <p className="font-bold">{formatCents(cents)}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
