import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dueText, daysLeft, paidOf, remainingOf } from './payments.js'

const loan = { amountCents: 1000, paid: false, dateEnd: '2026-12-10' }

test('payments', () => {
  assert.equal(remainingOf(loan), 1000) // no list yet
  const part = { ...loan, payments: [{ amountCents: 250 }, { amountCents: 100 }] }
  assert.equal(paidOf(part), 350)
  assert.equal(remainingOf(part), 650)
  assert.equal(remainingOf({ ...loan, paid: true }), 0) // old loan marked paid
  assert.equal(paidOf({ ...loan, payments: [{ amountCents: 5000 }] }), 1000) // never above the amount
})

test('due dates', () => {
  assert.equal(daysLeft(loan, '2026-12-06'), 4)
  assert.equal(dueText(4), 'Due in 4 days')
  assert.equal(dueText(1), 'Due in 1 day')
  assert.equal(dueText(0), 'Due today')
  assert.equal(dueText(-3), 'Overdue by 3 days')
})
