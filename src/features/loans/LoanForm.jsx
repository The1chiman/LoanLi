import { useState } from 'react'
import Icon from '../../components/Icon.jsx'
import { formatCents, toCents } from '../../lib/money'
import { paymentsTotal } from './payments'

// One form for both jobs: pass `loan` to edit it, leave it out to add a new one.
export default function LoanForm({ categories, loan, submitLabel, icon, onSave }) {
  const [isRange, setIsRange] = useState(Boolean(loan) && loan.dateEnd !== loan.dateStart)
  const [start, setStart] = useState(loan?.dateStart ?? '')
  const [problem, setProblem] = useState('')

  function submit(e) {
    e.preventDefault()
    const form = e.target
    const input = Object.fromEntries(new FormData(form))
    const name = input.name.trim()
    const amountCents = toCents(input.amount)
    if (!name || !amountCents) return setProblem('Enter a name and an amount such as 250 or 250.50.')
    if (loan && amountCents < paymentsTotal(loan)) {
      return setProblem(`Payments already total ${formatCents(paymentsTotal(loan))}. The amount can't be lower.`)
    }
    setProblem('')
    onSave({
      name,
      amountCents,
      dateStart: input.dateStart,
      dateEnd: isRange ? input.dateEnd : input.dateStart,
      categoryId: input.categoryId,
    })
    // Clear the add form. The edit form closes instead.
    if (!loan) {
      form.reset()
      setStart('')
    }
  }

  return (
    <form onSubmit={submit} className="card grid gap-3 sm:grid-cols-2">
      <label>Loan name
        <input className="field" name="name" maxLength={80} required defaultValue={loan?.name} />
      </label>
      <label>Amount
        <input className="field" name="amount" inputMode="decimal" placeholder="0.00" required
          defaultValue={loan && (loan.amountCents / 100).toFixed(2)} />
      </label>
      <label>Category
        <select className="field" name="categoryId" defaultValue={loan?.categoryId}>
          {/* Keeps a loan whose category was deleted from being silently reassigned. */}
          {loan && !categories.some((c) => c.id === loan.categoryId) && (
            <option value={loan.categoryId}>Uncategorised</option>
          )}
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={isRange} onChange={(e) => setIsRange(e.target.checked)} />
        Use a date range
      </label>
      <label>{isRange ? 'Start date' : 'Date'}
        <input className="field" name="dateStart" type="date" required defaultValue={loan?.dateStart}
          onChange={(e) => setStart(e.target.value)} />
      </label>
      {isRange && (
        <label>End date
          <input className="field" name="dateEnd" type="date" min={start} required
            defaultValue={loan?.dateEnd} />
        </label>
      )}
      <p role="alert" className="text-sm error empty:hidden sm:col-span-2">{problem}</p>
      <button className="btn flex items-center justify-center gap-1 sm:col-span-2">
        <Icon name={icon} /> {submitLabel}
      </button>
      {loan && (
        <p className="text-sm text-muted sm:col-span-2">
          {loan.editedAt ? `Last edited ${loan.editedAt.toDate().toLocaleString()}` : 'Not edited yet'}
        </p>
      )}
    </form>
  )
}
