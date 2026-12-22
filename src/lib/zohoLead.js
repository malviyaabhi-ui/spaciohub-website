// Sends a lead to SpacioHub's Zoho CRM Web-to-Lead form.
// Used by the Contact page and the pricing questionnaire, so every
// website enquiry lands in the same place (Zoho CRM → Leads).
//
// Zoho's form endpoint does not allow cross-site reads, so the request is
// sent with mode 'no-cors': the browser can tell us if the network failed,
// but not Zoho's answer. Callers should show a fallback (email us) on error.

const ZOHO_ENDPOINT = 'https://crm.zoho.com/crm/WebToLeadForm'
const ZOHO_OWNER    = 'f50286470ec29985ecf20548fce7796304c10dc30b2fb8d7e31dc8272a48931e9dc92aa6a167a2430dbd788c52659e90'
const ZOHO_FORM_ID  = 'af29bad243ed773e55de31855ccd9b688e5d89e5bcc7a8aec633359f355c049f'

export async function sendZohoLead({ name, email, phone = '', company = '', description = '', leadSource = '', plan = '' }) {
  const data = new FormData()
  data.append('xnQsjsdp', ZOHO_FORM_ID)
  data.append('xmIwtLD', ZOHO_OWNER)
  data.append('actionType', 'TGVhZHM=')
  data.append('Last Name', name)
  data.append('Email', email)
  data.append('Phone', phone)
  data.append('Company', company)
  data.append('Description', description)
  data.append('Lead Source', leadSource)
  data.append('LEADCF1', plan) // custom field: Plan Interest
  data.append('aG9uZXlwb3Q', '') // honeypot anti-spam
  await fetch(ZOHO_ENDPOINT, { method: 'POST', body: data, mode: 'no-cors' })
}
