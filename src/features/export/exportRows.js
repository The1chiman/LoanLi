export const HEADERS = ['Loan name', 'Amount', 'Category', 'Start date', 'End date', 'Status', 'Last edited']

// Turns loans into plain table rows, shared by both file types.
export function exportRows(loans, categories) {
  const rows = loans.map((loan) => [
    loan.name,
    loan.amountCents / 100,
    categories.find((c) => c.id === loan.categoryId)?.name ?? 'Uncategorised',
    loan.dateStart,
    loan.dateEnd,
    loan.paid ? 'Paid' : 'Unpaid',
    loan.editedAt ? loan.editedAt.toDate().toLocaleString() : '',
  ])
  // Add up whole cents, then convert once, to avoid rounding drift.
  const total = loans.reduce((sum, loan) => sum + loan.amountCents, 0) / 100
  return [...rows, ['Total', total, '', '', '', '', '']]
}
