import test from 'node:test'
import assert from 'node:assert/strict'
import { ticketFromDocument, submitTicket, validKey } from '../src/ticket.js'

test('ticket from a document with dot-path fields', () => {
  assert.deepEqual(
    ticketFromDocument(
      { author: { name: 'Ada' }, email: 'a@b.c', body: 'hi' },
      { name: 'author.name', email: 'email', message: 'body' },
    ),
    { name: 'Ada', email: 'a@b.c', message: 'hi' },
  )
  assert.equal(
    ticketFromDocument({ email: 'x', body: 'hi' }, { email: 'email', message: 'body' }),
    null,
  )
})

test('submitTicket posts once and never throws', async () => {
  const calls = []
  assert.equal(
    await submitTicket(
      { widgetKey: 'pub_abc12345' },
      { name: '', email: 'a@b.c', message: 'hi' },
      async (u, i) => (calls.push([u, i]), { ok: true }),
    ),
    true,
  )
  assert.equal(calls[0][0], 'https://deskcrew.io/api/widget/submit')
  assert.equal(
    await submitTicket(
      { widgetKey: 'pub_abc12345' },
      { email: 'a@b.c', message: 'hi' },
      async () => {
        throw new Error('down')
      },
    ),
    false,
  )
  assert.equal(validKey('pub_abc12345'), true)
})
