import { useState, useCallback } from 'react'
import { ticketFromDocument, submitTicket } from './ticket.js'

/**
 * Builds the document action. Kept separate from the plugin definition so the pure parts
 * (which documents qualify, what gets sent) are testable without a Studio.
 */
export function createDeskcrewAction(options) {
  const opts = options || {}
  const fields = { name: 'name', email: 'email', message: 'message', ...(opts.fields || {}) }
  const types = new Set(Array.isArray(opts.types) ? opts.types : [])

  function DeskcrewTicketAction(props) {
    const [state, setState] = useState('idle')
    const doc = props.published || props.draft
    const ticket = ticketFromDocument(doc, fields)
    const send = useCallback(async () => {
      setState('sending')
      const ok = await submitTicket(opts, ticket)
      setState(ok ? 'sent' : 'failed')
      if (ok) props.onComplete()
    }, [ticket, props])

    if (!types.has(props.type) || !ticket) return null
    return {
      label:
        state === 'sent'
          ? 'Sent to DeskCrew'
          : state === 'sending'
            ? 'Sending to DeskCrew…'
            : 'Send to DeskCrew as a ticket',
      disabled: state === 'sending' || state === 'sent',
      title: `Creates a support ticket for ${ticket.email}`,
      onHandle: send,
      dialog:
        state === 'failed'
          ? {
              type: 'confirm',
              message: 'DeskCrew did not accept the ticket. Check the widget key and try again.',
              onConfirm: () => setState('idle'),
              onCancel: () => setState('idle'),
            }
          : undefined,
    }
  }
  DeskcrewTicketAction.action = 'deskcrew-ticket'
  return { action: DeskcrewTicketAction, types, fields }
}
