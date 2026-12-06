import { useState } from 'react'
import { byCategory, percent, pieSlices } from './analytics'
import { Bars, Pie } from './Charts.jsx'
import { formatCents } from '../../lib/money'
import { smooth } from '../../lib/smooth'
import Icon from '../../components/Icon.jsx'


export default function AnalyticsPage({ loans, categories, onBack }) {
  const [paid, setPaid] = useState(false)
  const [chart, setChart] = useState('bar')
  const rows = byCategory(loans.filter((loan) => loan.paid === paid), categories)

  return (
    <main className="mx-auto w-full max-w-xl space-y-4 p-4">
      <button className="btn-soft flex items-center gap-1" onClick={onBack}>
        <Icon name="arrow_back" /> Back to loans
      </button>
      <h1 className="text-2xl font-bold text-brand">Analytics</h1>
      <Toggle value={paid} onChange={setPaid} options={[[false, 'Loan List'], [true, 'Paid List']]} />
      <Toggle value={chart} onChange={setChart} options={[['bar', 'Bar graph'], ['pie', 'Pie chart']]} />

      {rows.length === 0 ? (
        <p className="card text-center text-muted">No loans in this list yet.</p>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat label="Largest category" row={rows[0]} />
            {rows.length > 1
              ? <Stat label="Smallest category" row={rows.at(-1)} />
              : <p className="card text-sm text-muted">Add a second category to compare.</p>}
          </div>
          <section className="card" aria-label="Amount by category">
            <h2 className="mb-3 font-bold">Amount by category</h2>
            {chart === 'bar' ? <Bars rows={rows} /> : <Pie rows={pieSlices(rows)} />}
          </section>
        </>
      )}
    </main>
  )
}

function Toggle({ value, onChange, options }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map(([option, label]) => (
        <button key={label} aria-pressed={value === option} onClick={() => smooth(() => onChange(option))}
          className="cursor-pointer rounded-lg border border-soft bg-surface py-2 font-medium aria-pressed:bg-primary aria-pressed:text-on-primary">
          {label}
        </button>
      ))}
    </div>
  )
}

const Stat = ({ label, row }) => (
  <div className="card">
    <p className="text-sm text-muted">{label}</p>
    <p className="truncate font-bold">{row.name}</p>
    <p>{formatCents(row.cents)} · {percent(row.share)}</p>
  </div>
)
