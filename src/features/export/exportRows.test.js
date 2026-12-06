import { test } from 'node:test'
import assert from 'node:assert/strict'
import { exportRows } from './exportRows.js'

test('exportRows', () => {
  const loan = { name: 'A', amountCents: 10, categoryId: 'gone', dateStart: '2026-01-01', dateEnd: '2026-01-01', paid: false, editedAt: null }
  const rows = exportRows([loan, { ...loan, amountCents: 20, paid: true }], [])
  assert.deepEqual(rows[0], ['A', 0.1, 'Uncategorised', '2026-01-01', '2026-01-01', 'Unpaid', ''])
  assert.equal(rows[1][5], 'Paid')
  assert.equal(rows.at(-1)[1], 0.3)
})
