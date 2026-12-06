import { test } from 'node:test'
import assert from 'node:assert/strict'
import { byCategory, pieSlices } from './analytics.js'

test('byCategory and pieSlices', () => {
  const categories = [{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }]
  const loan = (categoryId, amountCents) => ({ categoryId, amountCents })
  const rows = byCategory([loan('a', 100), loan('b', 500), loan('a', 100), loan('gone', 300)], categories)
  assert.deepEqual(rows.map((r) => [r.name, r.cents, r.count]), [['B', 500, 1], ['Uncategorised', 300, 1], ['A', 200, 2]])
  assert.equal(rows[0].share, 0.5)
  const slices = pieSlices(rows)
  assert.equal(slices.at(-1).cents, 300)
  assert.equal(slices.length, 3)
  assert.deepEqual(byCategory([], categories), [])
})
