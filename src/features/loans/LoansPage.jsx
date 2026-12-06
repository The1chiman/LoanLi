import { useState } from 'react'
import AccentPicker from '../../components/AccentPicker.jsx'
import Icon from '../../components/Icon.jsx'
import UserMenu from '../../components/UserMenu.jsx'
import { sendNotice } from '../../lib/email'
import { formatCents } from '../../lib/money'
import { smooth, usePopup } from '../../lib/smooth'
import { DeleteLoanDialog, EditLoanDialog, MoveLoanDialog } from './LoanDialogs.jsx'
import LoanForm from './LoanForm.jsx'
import LoanItem from './LoanItem.jsx'
import { addLoan, deleteLoan, editLoan, setLoanPaid } from './loanService'
import { SORTS, sortLoans } from './sort'

export default function LoansPage({ user, profile, categories, loans, loadError, view, onOpen }) {
  const { sort, setSort, showPaid, setShowPaid } = view
  const [error, setError] = useState('')
  const [moving, setMoving] = usePopup()     // loan waiting for paid/unpaid confirmation
  const [editing, setEditing] = usePopup()   // loan open in the edit popup
  const [deleting, setDeleting] = usePopup() // loan waiting for delete confirmation
  const sumOf = (list) => list.reduce((sum, loan) => sum + loan.amountCents, 0)
  const total = sumOf(loans ?? [])
  const outstanding = sumOf((loans ?? []).filter((loan) => !loan.paid))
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

  function remove() {
    const loan = deleting
    setDeleting(null)
    run(deleteLoan(user.uid, loan), 'Delete failed. Please try again.')
  }

  return (
    <>
    <header className="flex items-center justify-between px-4 py-3">
      <p className="text-xl font-bold text-brand">LoanLi</p>
      <div className="flex items-center gap-2">
        <AccentPicker />
        <UserMenu user={user} profile={profile} onOpen={onOpen} />
      </div>
    </header>
    <main className="mx-auto w-full max-w-xl flex-1 space-y-4 p-4">
      <section className="space-y-1 text-center">
        <p className="text-muted">Total of all loans</p>
        <p className="text-4xl font-bold text-brand">{formatCents(total)}</p>
        <p className="text-sm text-muted">Outstanding: {formatCents(outstanding)}</p>
      </section>

      <nav className="grid grid-cols-2 gap-2">
        {[['Loan List', false], ['Paid List', true]].map(([label, value]) => (
          <button key={label} aria-pressed={showPaid === value} onClick={() => smooth(() => setShowPaid(value))}
            className="cursor-pointer rounded-lg border border-soft bg-surface py-2 font-medium aria-pressed:bg-primary aria-pressed:text-on-primary">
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
        <label className="flex items-center justify-end gap-2">
          <Icon name="sort" /> Sort by
          <select className="field !w-auto" value={sort} onChange={(e) => { const { value } = e.target; smooth(() => setSort(value)) }}>
            {Object.entries(SORTS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      )}
      <ul className="space-y-2">
        {sortLoans(visible, sort, categories ?? []).map((loan) => (
          <LoanItem key={loan.id} loan={loan} category={categories?.find((c) => c.id === loan.categoryId)}
            onMove={setMoving} onEdit={setEditing} onDelete={setDeleting} />
        ))}
      </ul>

      {editing && (
        <EditLoanDialog loan={editing} categories={categories ?? []} onSave={edit} onClose={() => setEditing(null)} />
      )}
      {moving && <MoveLoanDialog loan={moving} onConfirm={togglePaid} onClose={() => setMoving(null)} />}
      {deleting && <DeleteLoanDialog loan={deleting} onConfirm={remove} onClose={() => setDeleting(null)} />}
    </main>
    </>
  )
}
