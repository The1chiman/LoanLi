// Totals per category, biggest first. `slot` is the category's fixed chart color,
// so a category keeps its color in both lists.
export function byCategory(loans, categories) {
  const rows = new Map()
  for (const loan of loans) {
    const index = categories.findIndex((c) => c.id === loan.categoryId)
    const id = index < 0 ? 'none' : loan.categoryId
    const row = rows.get(id) ?? {
      id, name: categories[index]?.name ?? 'Uncategorised', slot: index, cents: 0, count: 0,
    }
    row.cents += loan.amountCents
    row.count += 1
    rows.set(id, row)
  }
  const total = loans.reduce((sum, loan) => sum + loan.amountCents, 0)
  return [...rows.values()]
    .map((row) => ({ ...row, share: row.cents / total }))
    .sort((a, b) => b.cents - a.cents || a.name.localeCompare(b.name))
}

// A pie only has 8 safe colors. Everything else is combined into "Other".
export function pieSlices(rows) {
  const own = (row) => row.slot >= 0 && row.slot < 8
  const rest = rows.filter((row) => !own(row))
  if (rest.length === 0) return rows
  const other = {
    id: 'other', slot: -1, name: rest.length === 1 ? rest[0].name : 'Other',
    cents: rest.reduce((s, r) => s + r.cents, 0),
    share: rest.reduce((s, r) => s + r.share, 0),
  }
  return [...rows.filter(own), other]
}

export const percent = (share) => `${(share * 100).toFixed(share < 0.1 ? 1 : 0)}%`
