import { test } from 'node:test'
import assert from 'node:assert/strict'
import { toCents } from './money.js'

test('toCents', () => {
  assert.equal(toCents('12'), 1200)
  assert.equal(toCents(' 12.5 '), 1250)
  assert.equal(toCents('0.29'), 29)
  for (const bad of ['', '0', '-1', '1.234', '1,000', 'abc']) assert.equal(toCents(bad), null)
})
