import type { Plugin } from 'sanity'

export interface DeskcrewActionOptions {
  /** Your DeskCrew public widget key, e.g. "pub_xxxxxxxx". Required. */
  widgetKey: string
  /** Schema types that get the action, e.g. ['contact', 'feedback']. */
  types: string[]
  /** Field names (dot paths allowed) holding the sender's name, email and message. Defaults: name, email, message. */
  fields?: { name?: string; email?: string; message?: string }
  /** Only change this if DeskCrew tells you to. */
  appUrl?: string
}

export declare const deskcrewTicketAction: Plugin<DeskcrewActionOptions>
export default deskcrewTicketAction
export function ticketFromDocument(
  doc: Record<string, unknown>,
  fields: { name?: string; email: string; message: string },
): { name: string; email: string; message: string } | null
export function submitTicket(
  config: { widgetKey: string; appUrl?: string },
  ticket: { name: string; email: string; message: string },
): Promise<boolean>
