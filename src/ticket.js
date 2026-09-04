// Pure helpers: build the ticket from a document, and post it. No Studio imports.
const KEY_RE = /^pub_[A-Za-z0-9]{8,64}$/

function pick(doc, path) {
  if (!path) return ''
  return String(path)
    .split('.')
    .reduce((v, k) => (v && v[k] !== undefined ? v[k] : undefined), doc)
}

export function validKey(key) {
  return KEY_RE.test(String(key || '').trim())
}

/** @returns {{ name: string, email: string, message: string } | null} */
export function ticketFromDocument(doc, fields) {
  if (!doc || !fields) return null
  const email = String(pick(doc, fields.email) ?? '').trim()
  const message = String(pick(doc, fields.message) ?? '').trim()
  if (!email.includes('@') || !message) return null
  const name = String(pick(doc, fields.name) ?? '').trim()
  return { name, email, message: message.slice(0, 20000) }
}

/** Best-effort POST; resolves false on any failure, never throws. */
export async function submitTicket(config, ticket, fetchImpl) {
  const f = fetchImpl || globalThis.fetch
  if (!f || !validKey(config.widgetKey) || !ticket) return false
  const base = String(config.appUrl || 'https://deskcrew.io').replace(/\/+$/, '')
  try {
    const res = await f(`${base}/api/widget/submit`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ key: config.widgetKey.trim(), ...ticket }),
    })
    return Boolean(res && res.ok)
  } catch {
    return false
  }
}
