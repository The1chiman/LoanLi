import { paidOf, remainingOf } from '../loans/payments.js'

export const HEADERS = ['Loan name', 'Amount', 'Paid', 'Balance', 'Category', 'Start date', 'End date', 'Status', 'Last edited']

// Turns loans into plain table rows, shared by both file types.
export function exportRows(loans, categories) {
  const rows = loans.map((loan) => [
    loan.name,
    loan.amountCents / 100,
    paidOf(loan) / 100,
    remainingOf(loan) / 100,
    categories.find((c) => c.id === loan.categoryId)?.name ?? 'Uncategorised',
    loan.dateStart,
    loan.dateEnd,
    loan.paid ? 'Paid' : 'Unpaid',
    loan.editedAt ? loan.editedAt.toDate().toLocaleString() : '',
  ])
  // Add up whole cents, then convert once, to avoid rounding drift.
  const sum = (part) => loans.reduce((total, loan) => total + part(loan), 0) / 100
  return [...rows, ['Total', sum((l) => l.amountCents), sum(paidOf), sum(remainingOf), '', '', '', '', '']]
}
