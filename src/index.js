import { definePlugin } from 'sanity'
import { createDeskcrewAction } from './action.js'
import { validKey } from './ticket.js'

/**
 * sanity.config.js:
 *   import { deskcrewTicketAction } from 'sanity-plugin-deskcrew'
 *   export default defineConfig({
 *     plugins: [deskcrewTicketAction({ widgetKey: 'pub_...', types: ['contact', 'feedback'] })],
 *   })
 *
 * Adds a "Send to DeskCrew as a ticket" action to documents of the listed types. The
 * document's name, email and message fields (configurable) become the ticket.
 */
export const deskcrewTicketAction = definePlugin((options) => {
  const opts = options || {}
  if (!validKey(opts.widgetKey)) {
    console.warn('[deskcrew] widgetKey (pub_...) is required; the DeskCrew action was not added')
    return { name: 'sanity-plugin-deskcrew' }
  }
  const { action, types } = createDeskcrewAction(opts)
  return {
    name: 'sanity-plugin-deskcrew',
    document: {
      actions: (prev, context) => (types.has(context.schemaType) ? [...prev, action] : prev),
    },
  }
})

export default deskcrewTicketAction
export { ticketFromDocument, submitTicket } from './ticket.js'
