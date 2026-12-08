import { useState } from 'react'
import AccentPicker from '../../components/AccentPicker.jsx'
import Icon from '../../components/Icon.jsx'
import UserMenu from '../../components/UserMenu.jsx'
import { sendNotice } from '../../lib/email'
import CountUp from '../../components/CountUp.jsx'
import Logo from '../../components/Logo.jsx'
import { smooth, usePopup } from '../../lib/smooth'
import { DeleteLoanDialog, EditLoanDialog, MoveLoanDialog, PaymentsDialog } from './LoanDialogs.jsx'
import LoanForm from './LoanForm.jsx'
import LoanItem from './LoanItem.jsx'
import { addLoan, addPayment, deleteLoan, editLoan, removePayment, setLoanPaid } from './loanService'
import { paidOf, remainingOf } from './payments'
import { SORTS, sortLoans } from './sort'

export default function LoansPage({ user, profile, categories, loans, loadError, view, onOpen }) {
  const { sort, setSort, showPaid, setShowPaid } = view
  const [error, setError] = useState('')
  const [sortOpen, setSortOpen] = useState(false) // only drives the arrow; the browser owns the list
  const [moving, setMoving] = usePopup()     // loan waiting for paid/unpaid confirmation
  const [editing, setEditing] = usePopup()   // loan open in the edit popup
  const [deleting, setDeleting] = usePopup() // loan waiting for delete confirmation
  const [payingId, setPayingId] = usePopup()  // loan whose payments are open
  const paying = payingId && loans?.find((loan) => loan.id === payingId) // read live, so it updates after each payment
  const sumOf = (list, part) => list.reduce((sum, loan) => sum + part(loan), 0)
  const total = sumOf(loans ?? [], (loan) => loan.amountCents)
  const paidSoFar = sumOf(loans ?? [], paidOf)
  const outstanding = sumOf(loans ?? [], remainingOf)
  // Both views are the same data, filtered. A loan "moves" when `paid` flips.
  const visible = (loans ?? []).filter((loan) => loan.paid === showPaid)

  // Runs a save and shows `failure` if it doesn't work.
  function run(save, failure) {
    setError('')
    return save.catch(() => setError(failure))
  }

  function add(data) {
    setError('')
    addLoan(user.uid, data).then(() => {
      if (profile?.emailNotify === false) return
      // A failed email (for example, the monthly limit) doesn't undo the saved loan.
      sendNotice(user.email, 'New loan entry added',
        `A new entry was added to your account on ${new Date().toLocaleString()}.`).catch(console.error)
    }, () => setError('Save failed. Please try again.'))
  }

  function edit(data) {
    const loan = editing
    setEditing(null)
    // Saving without changing anything shouldn't mark the loan as edited.
    if (Object.keys(data).every((key) => data[key] === loan[key])) return
    run(editLoan(user.uid, loan.id, data), 'Edit failed. Please try again.')
  }

  function togglePaid() {
    const loan = moving
    setMoving(null)
    run(setLoanPaid(user.uid, loan, !loan.paid), 'Could not move the loan. Please try again.')
  }

  function pay(payment) {
    // Paying the last of it moves the loan, so the popup closes with it.
    if (payment.amountCents >= remainingOf(paying)) setPayingId(null)
    run(addPayment(user.uid, paying, payment), 'Could not save the payment. Please try again.')
  }

  function unpay(index) {
    run(removePayment(user.uid, paying, index), 'Could not remove the payment. Please try again.')
  }

  function remove() {
    const loan = deleting
    setDeleting(null)
    run(deleteLoan(user.uid, loan), 'Delete failed. Please try again.')
  }

  return (
    <>
    <header className="glass-bar sticky top-0 z-20 flex items-center justify-between px-4 py-3">
      <p className="text-xl font-bold text-brand"><Logo /></p>
      <div className="flex items-center gap-2">
        <AccentPicker />
        <UserMenu user={user} profile={profile} onOpen={onOpen} />
      </div>
    </header>
    <main className="mx-auto w-full max-w-xl flex-1 space-y-4 p-4">
      <section className="glass animate-rise space-y-1 rounded-[2rem] p-6 text-center">
        <p className="text-muted">Total of all loans</p>
        <p className="text-gradient text-4xl font-bold tracking-tight sm:text-5xl"><CountUp cents={total} /></p>
        <div className="flex flex-wrap justify-center gap-2 pt-2 text-sm font-medium">
          <span className="good rounded-full bg-green-500/10 px-3 py-1">Paid: <CountUp cents={paidSoFar} /></span>
          <span className="error rounded-full bg-red-500/10 px-3 py-1">Outstanding: <CountUp cents={outstanding} /></span>
        </div>
      </section>

      <nav className="glass grid grid-cols-2 gap-1 rounded-full p-1">
        {[['Loan List', false], ['Paid List', true]].map(([label, value]) => (
          <button key={label} aria-pressed={showPaid === value} onClick={() => smooth(() => setShowPaid(value))}
            className="cursor-pointer rounded-full py-2 font-medium transition duration-300 ease-smooth active:scale-95 aria-pressed:bg-primary aria-pressed:text-on-primary aria-pressed:shadow-md">
            {label} ({(loans ?? []).filter((loan) => loan.paid === value).length})
          </button>
        ))}
      </nav>

      {!showPaid && categories && <LoanForm categories={categories} submitLabel="Add loan" icon="add" onSave={add} />}
      <p role="alert" className="text-center error">{loadError || error}</p>

      {loans === null && <p className="text-center">Loading…</p>}
      {loans && visible.length === 0 && (
        <p className="text-center text-muted">{showPaid ? 'Nothing marked as paid yet.' : 'No unpaid loans.'}</p>
      )}
      {visible.length > 0 && (
        // The label never changes. An invisible select sits on top, so a click opens the native list.
        <label className="glass relative ml-auto flex w-fit cursor-pointer items-center gap-2 rounded-full px-4 py-2">
          <Icon name="sort" /> Sort by
          <span className={`flex transition-transform duration-200 ${sortOpen ? 'rotate-180' : ''}`}><Icon name="expand_more" /></span>
          <select aria-label="Sort by" className="absolute inset-0 size-full cursor-pointer opacity-0" value={sort}
            onClick={() => setSortOpen(!sortOpen)} onBlur={() => setSortOpen(false)}
            onKeyDown={(e) => e.key === 'Escape' && setSortOpen(false)}
            onChange={(e) => { const { value } = e.target; setSortOpen(false); smooth(() => setSort(value)) }}>
            {Object.entries(SORTS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      )}
      <ul className="space-y-2">
        {sortLoans(visible, sort, categories ?? []).map((loan) => (
          <LoanItem key={loan.id} loan={loan} category={categories?.find((c) => c.id === loan.categoryId)}
            onMove={setMoving} onPay={(l) => setPayingId(l.id)} onEdit={setEditing} onDelete={setDeleting} />
        ))}
      </ul>

      {editing && (
        <EditLoanDialog loan={editing} categories={categories ?? []} onSave={edit} onClose={() => setEditing(null)} />
      )}
      {paying && <PaymentsDialog loan={paying} onAdd={pay} onRemove={unpay} onClose={() => setPayingId(null)} />}
      {moving && <MoveLoanDialog loan={moving} onConfirm={togglePaid} onClose={() => setMoving(null)} />}
      {deleting && <DeleteLoanDialog loan={deleting} onConfirm={remove} onClose={() => setDeleting(null)} />}
    </main>
    </>
  )
}
