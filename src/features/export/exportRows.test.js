import { test } from 'node:test'
import assert from 'node:assert/strict'
import { exportRows } from './exportRows.js'

test('exportRows', () => {
  const loan = { name: 'A', amountCents: 10, categoryId: 'gone', dateStart: '2026-01-01', dateEnd: '2026-01-01', paid: false, editedAt: null }
  const part = { ...loan, amountCents: 20, payments: [{ amountCents: 5 }] }
  const rows = exportRows([loan, { ...loan, amountCents: 20, paid: true }, part], [])
  assert.deepEqual(rows[0], ['A', 0.1, 0, 0.1, 'Uncategorised', '2026-01-01', '2026-01-01', 'Unpaid', ''])
  assert.equal(rows[1][7], 'Paid')
  assert.deepEqual(rows[2].slice(1, 4), [0.2, 0.05, 0.15])
  assert.deepEqual(rows.at(-1).slice(1, 4), [0.5, 0.25, 0.25])
})
