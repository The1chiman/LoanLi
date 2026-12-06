import { useState } from 'react'
import Icon from '../../components/Icon.jsx'
import Modal from '../../components/Modal.jsx'
import { formatCents, toCents } from '../../lib/money'
import LoanForm from './LoanForm.jsx'
import { paidOf, paymentsOf, remainingOf, today } from './payments'

export function EditLoanDialog({ loan, categories, onSave, onClose }) {
  return (
    <Modal title="Edit loan" onClose={onClose}>
      <LoanForm categories={categories} loan={loan} submitLabel="Save changes" icon="check" onSave={onSave} />
    </Modal>
  )
}

export function MoveLoanDialog({ loan, onConfirm, onClose }) {
  return (
    <Modal title={loan.paid ? 'Mark as unpaid?' : 'Mark as paid?'} onClose={onClose}>
      <p>{loan.name} ({formatCents(loan.amountCents)}) will move to the {loan.paid ? 'Loan List' : 'Paid List'}.</p>
      {loan.paid
        ? <p className="mt-2 text-sm text-muted">Its recorded payments will be cleared.</p>
        : remainingOf(loan) < loan.amountCents && (
          <p className="mt-2 text-sm text-muted">The {formatCents(remainingOf(loan))} still owed will be recorded as a final payment.</p>
        )}
      <Buttons confirm={loan.paid ? 'Mark unpaid' : 'Mark paid'} onConfirm={onConfirm} onClose={onClose} />
    </Modal>
  )
}

export function PaymentsDialog({ loan, onAdd, onRemove, onClose }) {
  const [amount, setAmount] = useState('')
  const [problem, setProblem] = useState('')
  const left = remainingOf(loan)
  const payments = paymentsOf(loan).map((payment, index) => ({ payment, index })).reverse()

  function submit(e) {
    e.preventDefault()
    const cents = toCents(amount)
    if (!cents) return setProblem('Enter an amount such as 250 or 250.50.')
    if (cents > left) return setProblem(`That is more than the ${formatCents(left)} still owed.`)
    setProblem('')
    setAmount('')
    onAdd({ amountCents: cents, date: new FormData(e.target).get('date') })
  }

  return (
    <Modal title={`Payments: ${loan.name}`} onClose={onClose}>
      <p>{formatCents(paidOf(loan))} paid of {formatCents(loan.amountCents)} · <strong>{formatCents(left)} left</strong></p>
      <form onSubmit={submit} className="mt-3 grid gap-3 sm:grid-cols-2">
        <label>Amount paid
          <input className="field" inputMode="decimal" placeholder="0.00" value={amount}
            onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label>Date
          <input className="field" name="date" type="date" required defaultValue={today()} />
        </label>
        {toCents(amount) === left && (
          <p className="text-sm text-muted sm:col-span-2">This pays the loan off and moves it to the Paid List.</p>
        )}
        <p role="alert" className="text-sm error empty:hidden sm:col-span-2">{problem}</p>
        <button className="btn flex items-center justify-center gap-1 sm:col-span-2">
          <Icon name="add" /> {toCents(amount) === left ? 'Add payment and mark paid' : 'Add payment'}
        </button>
      </form>
      {payments.length > 0 && (
        <ul className="mt-3 max-h-48 divide-y divide-soft overflow-y-auto">
          {payments.map(({ payment, index }) => (
            <li key={index} className="flex items-center gap-3 py-1">
              <span className="flex-1 text-sm text-muted">{payment.date}</span>
              <span className="font-medium">{formatCents(payment.amountCents)}</span>
              <button type="button" className="icon-btn" aria-label={`Remove payment of ${formatCents(payment.amountCents)}`}
                onClick={() => onRemove(index)}><Icon name="delete" /></button>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  )
}

export function DeleteLoanDialog({ loan, onConfirm, onClose }) {
  return (
    <Modal title="Delete this loan?" onClose={onClose}>
      <p>{loan.name} ({formatCents(loan.amountCents)}) will be permanently deleted.</p>
      <Buttons confirm="Delete" onConfirm={onConfirm} onClose={onClose} />
    </Modal>
  )
}

const Buttons = ({ confirm, onConfirm, onClose }) => (
  <div className="mt-4 flex justify-end gap-4">
    <button type="button" className="btn-soft" onClick={onClose}>Cancel</button>
    <button type="button" className="btn" onClick={onConfirm}>{confirm}</button>
  </div>
)
