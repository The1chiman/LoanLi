import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore'
import { db } from '../../lib/firebase'

const loanRef = (uid, id) => doc(db, 'users', uid, 'loans', id)

// A batch saves the change and its history entry together: both or neither.
function saveWithLog(uid, action, loanName, change) {
  const batch = writeBatch(db)
  change(batch)
  batch.set(doc(collection(db, 'users', uid, 'logs')), { action, loanName, at: serverTimestamp() })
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
export const setLoanPaid = (uid, loan, paid) =>
  saveWithLog(uid, paid ? 'paid' : 'unpaid', loan.name, (batch) =>
    batch.update(loanRef(uid, loan.id), { paid }))

export const deleteLoan = (uid, loan) =>
  saveWithLog(uid, 'deleted', loan.name, (batch) => batch.delete(loanRef(uid, loan.id)))
