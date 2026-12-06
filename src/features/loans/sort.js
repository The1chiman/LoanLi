export const SORTS = {
  newest: 'Date: newest first',
  oldest: 'Date: oldest first',
  category: 'Category',
}

// Dates are 'YYYY-MM-DD' strings, so alphabetical order is also date order.
const byDate = (a, b) =>
  a.dateStart.localeCompare(b.dateStart) || a.dateEnd.localeCompare(b.dateEnd)

// Returns a sorted COPY. React state should never be changed in place.
export function sortLoans(loans, sort, categories) {
  const categoryName = (loan) =>
    categories.find((c) => c.id === loan.categoryId)?.name ?? 'Uncategorised'
  const compare = {
    newest: (a, b) => byDate(b, a),
    oldest: byDate,
    // Within the same category, show the newest first.
    category: (a, b) => categoryName(a).localeCompare(categoryName(b)) || byDate(b, a),
  }[sort]
  return [...loans].sort(compare)
}
