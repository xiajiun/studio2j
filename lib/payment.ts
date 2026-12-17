// Shared payment details for invoices (customer page, admin page, print route).

// Jo's Wise "pay me" link — used for the `wise` method and as the Wise
// alternative on Malaysia / Japan bank-transfer invoices.
export const WISE_LINK = 'https://wise.com/pay/me/keweih6'

// `paypal`: customer pays through Studio2J's PayPal.me page. Shown on its own,
// with no bank-transfer or Wise block next to it.
export const PAYPAL_LINK = 'https://paypal.me/studio2j25'

// `wise_bank`: customer pays with Wise straight into Jin's KRW account.
// Rows follow the order of Wise's KRW recipient form, then the SWIFT details.
export const WISE_BANK = {
  label: 'Wise — Korean bank (KRW)',
  intro: 'In Wise, send KRW to a bank account in South Korea and enter these details:',
  rows: [
    ['Account holder', 'LAU XIA JIUN'],
    ['Date of birth', 'December 21, 1995'],
    ['Bank', 'KEB Hana Bank (하나은행)'],
    ['Account no.', '357-910501-78607'],
    ['Phone', '+82 10-2983-8831'],
    ['Email', 'studio2j25@gmail.com'],
    ['SWIFT', 'KOEXKRSE'],
    ['Branch', 'Dangsan Banking Center'],
    ['Bank address', '35 Eulji-ro, Jung-gu, Seoul 04523, South Korea'],
  ] as [string, string][],
}

// Which Wise option sits next to a bank-transfer block on the invoice.
// Korea (Jin) → Wise into Jin's Hana account; Malaysia / Japan (Jo) → Jo's link.
export function wiseCompanion(method: string): 'wise' | 'wise_bank' | null {
  if (method === 'wise' || method === 'wise_bank' || method === 'paypal') return null
  return method === 'korea' ? 'wise_bank' : 'wise'
}
