// Enquiry-form options. `value` is the stable id sent as `service`; `crmId` is LeadSyncPro's service_id; labels are shown to visitors.
export const serviceOptions = [
  { value: 'credit-card-settlement', label: 'Credit Card Settlement', crmId: 7 },
  { value: 'personal-loan-settlement', label: 'Personal Loan Settlement', crmId: 8 },
]

// Shown on the thank-you page after a successful enquiry (details supplied by IDMS from its existing thank-you page).
export const thankYou = {
  message: 'Thank you for submitting Form, We will contact you shortly.',
  email: 'help@idmsdubai.com',
  phone: '+971 4 565 6708',
}
