// Sends a website enquiry to Formello (Riser's own form service).
// All website forms use this: the Contact page, the pricing questionnaire,
// the Request a Demo window and the newsletter sign-ups. Each submission is saved in
// the Formello dashboard under "SpacioHub website enquiries" and emailed to
// contact@spaciohub.com. The form ID is public by design (it is in every
// embed code), so it is fine to keep it in the website's code.
//
// Formello allows cross-site requests, so we can read its answer and only
// tell the visitor "thanks" when the enquiry was really saved.

const FORMELLO_FORM_ID = '77740f13-30ef-4768-970a-e9422da553a7'
const ENDPOINT = `https://www.formello.app/api/f/${FORMELLO_FORM_ID}`

// `source` says which form it came from, e.g. "Contact page".
// Empty values are left out so the notification email stays short.
export async function sendLead(source, fields) {
  const data = { source, page: typeof window !== 'undefined' ? window.location.href : '' }
  for (const [k, v] of Object.entries(fields)) {
    const val = Array.isArray(v) ? v.join(', ') : v
    if (val !== undefined && val !== null && String(val).trim() !== '') data[k] = val
  }
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`Formello answered ${res.status}`)
}

export const LEAD_FALLBACK = 'Sorry, that did not send. Please email contact@spaciohub.com or WhatsApp +971 58 588 9306.'
