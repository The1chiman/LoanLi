import { test } from 'node:test'
import assert from 'node:assert/strict'
import { textOn } from './theme.js'

test('textOn picks readable text', () => {
  assert.equal(textOn('#9f521f'), '#ffffff')
  assert.equal(textOn('#e2c275'), '#000000')
})
