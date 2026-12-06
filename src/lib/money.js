// Money is stored as whole cents, because 0.1 + 0.2 !== 0.3 in JavaScript.
export function toCents(text) {
  const match = /^(\d{1,9})(?:\.(\d{1,2}))?$/.exec(text.trim())
  if (!match) return null
  const cents = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'))
  return cents > 0 ? cents : null
}

// Change the locale and currency here if you don't want Singapore dollars.
const formatter = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' })
export const formatCents = (cents) => formatter.format(cents / 100)
