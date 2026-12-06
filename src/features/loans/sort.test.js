import { test } from 'node:test'
import assert from 'node:assert/strict'
import { sortLoans } from './sort.js'

test('sortLoans', () => {
  const categories = [{ id: 'p', name: 'Personal' }, { id: 'h', name: 'Home' }]
  const loan = (id, categoryId, dateStart) => ({ id, categoryId, dateStart, dateEnd: dateStart })
  const loans = [loan('a', 'p', '2026-02-01'), loan('b', 'h', '2026-01-01'), loan('c', 'p', '2026-03-01')]
  const ids = (sort) => sortLoans(loans, sort, categories).map((l) => l.id).join('')
  assert.equal(ids('newest'), 'cab')
  assert.equal(ids('oldest'), 'bac')
  assert.equal(ids('category'), 'bca')
  assert.equal(loans[0].id, 'a') // original left untouched
})
