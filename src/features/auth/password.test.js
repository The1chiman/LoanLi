import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isStrong } from './password.js'

test('isStrong', () => {
  assert.ok(isStrong('Abcdef12'))
  for (const bad of ['Abc1234', 'abcdef12', 'ABCDEF12', 'Abcdefgh']) assert.equal(isStrong(bad), false, bad)
})
