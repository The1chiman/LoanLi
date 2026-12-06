import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { paymentsOf, remainingOf, today } from './payments'

const loanRef = (uid, id) => doc(db, 'users', uid, 'loans', id)

// A batch saves the change and its history entry together: both or neither.
function saveWithLog(uid, action, loanName, change, extra = {}) {
  const batch = writeBatch(db)
  change(batch)
  batch.set(doc(collection(db, 'users', uid, 'logs')), { action, loanName, ...extra, at: serverTimestamp() })
  return batch.commit()
}

export const addLoan = (uid, data) =>
  saveWithLog(uid, 'added', data.name, (batch) =>
    batch.set(doc(collection(db, 'users', uid, 'loans')), {
      ...data,
      paid: false,
      createdAt: serverTimestamp(), // server clock, so it can't be faked
      editedAt: null,
    }))

export const editLoan = (uid, id, data) =>
  saveWithLog(uid, 'edited', data.name, (batch) =>
    batch.update(loanRef(uid, id), { ...data, editedAt: serverTimestamp() }))

// editedAt is left alone: moving between lists isn't an edit.
// Marking paid records whatever is still owed as a last payment. Marking unpaid clears the payments.
export const setLoanPaid = (uid, loan, paid) => {
  const left = remainingOf(loan)
  const payments = paid
    ? (left > 0 ? [...paymentsOf(loan), { amountCents: left, date: today() }] : paymentsOf(loan))
    : []
  return saveWithLog(uid, paid ? 'paid' : 'unpaid', loan.name, (batch) =>
    batch.update(loanRef(uid, loan.id), { paid, payments }))
}

// Paying the last of it moves the loan to the Paid List.
export const addPayment = (uid, loan, payment) => {
  const payments = [...paymentsOf(loan), payment]
  const paid = payments.reduce((sum, p) => sum + p.amountCents, 0) >= loan.amountCents
  return saveWithLog(uid, 'payment', loan.name,
    (batch) => batch.update(loanRef(uid, loan.id), { payments, paid }),
    { amountCents: payment.amountCents })
}

export const removePayment = (uid, loan, index) =>
  saveWithLog(uid, 'payment_removed', loan.name,
    (batch) => batch.update(loanRef(uid, loan.id), { payments: paymentsOf(loan).filter((_, i) => i !== index) }),
    { amountCents: paymentsOf(loan)[index].amountCents })

export const deleteLoan = (uid, loan) =>
  saveWithLog(uid, 'deleted', loan.name, (batch) => batch.delete(loanRef(uid, loan.id)))
