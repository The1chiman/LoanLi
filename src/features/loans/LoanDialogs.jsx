import Modal from '../../components/Modal.jsx'
import { formatCents } from '../../lib/money'
import LoanForm from './LoanForm.jsx'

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
      <Buttons confirm={loan.paid ? 'Mark unpaid' : 'Mark paid'} onConfirm={onConfirm} onClose={onClose} />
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
