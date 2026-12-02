// "Create order from quote": /admin/quote stores this in sessionStorage and
// OrderForm on /admin/orders/new reads it once to prefill the new order.
export const QUOTE_TO_ORDER_KEY = 's2j-quote-to-order'

export type QuoteHandoff = {
  currency: 'KRW' | 'JPY'
  shipping_cost: string
  items: { name: string; color: string; item_ccy: 'KRW' | 'JPY'; qty: string; price: string; dom_del: string; total: string }[]
}
