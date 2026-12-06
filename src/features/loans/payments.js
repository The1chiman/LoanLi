// A loan keeps its payments as a list on the same document: [{ amountCents, date }].
// Older loans have no list, so a missing one counts as empty.
export const today = () => new Date().toLocaleDateString('en-CA') // YYYY-MM-DD, local time

export const paymentsOf = (loan) => loan.payments ?? []
export const paymentsTotal = (loan) => paymentsOf(loan).reduce((sum, p) => sum + p.amountCents, 0)

// A loan marked paid counts as fully paid, including old ones that never had payments.
export const paidOf = (loan) => (loan.paid ? loan.amountCents : Math.min(loan.amountCents, paymentsTotal(loan)))
export const remainingOf = (loan) => loan.amountCents - paidOf(loan)

// Whole days from `from` to the loan's end date. Negative means overdue.
export const daysLeft = (loan, from = today()) => Math.round((Date.parse(loan.dateEnd) - Date.parse(from)) / 86400000)

export function dueText(days) {
  if (days === 0) return 'Due today'
  const n = Math.abs(days)
  return `${days < 0 ? 'Overdue by' : 'Due in'} ${n} day${n === 1 ? '' : 's'}`
}
