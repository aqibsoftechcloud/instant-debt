import { site } from '@/config/site'

export class LeadNotConfiguredError extends Error {
  constructor() {
    super('Lead endpoint not configured')
    this.name = 'LeadNotConfiguredError'
  }
}

/** POSTs the enquiry as JSON to VITE_LEAD_ENDPOINT. Never reports success unless the server answered 2xx. */
export async function submitLead(payload) {
  if (!site.leadEndpoint) throw new LeadNotConfiguredError()
  const res = await fetch(site.leadEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`Submission failed (${res.status})`)
}
