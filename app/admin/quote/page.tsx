'use client'

export const runtime = 'edge'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { serviceFee, formatMoney, type FeeCurrency } from '@/lib/fee'
import { QUOTE_TO_ORDER_KEY, type QuoteHandoff } from '@/lib/quote'

// Quick quote: price up what a customer asks for without creating an order.
// Nothing goes to the database; the draft stays in this browser only.

type QItem = { name: string; color: string; ccy: '' | FeeCurrency; qty: string; price: string; dom_del: string; total: string }
type Draft = { currency: FeeCurrency; items: QItem[]; shipping: string; fee: string }

const DRAFT_KEY = 's2j-quote-draft'
const emptyItem = (): QItem => ({ name: '', color: '', ccy: '', qty: '1', price: '', dom_del: '', total: '' })
const EMPTY: Draft = { currency: 'KRW', items: [emptyItem()], shipping: '', fee: '' }

const num = (s: string) => parseFloat(s.replace(/,/g, '')) || 0
const autoTotal = (i: QItem) => num(i.price) * (parseInt(i.qty) || 0) + num(i.dom_del)
const itemTotal = (i: QItem) => (i.total.trim() ? num(i.total) : autoTotal(i))
const clean = (s: string) => (s.trim() ? String(num(s)) : '')

const inter = 'var(--font-inter), sans-serif'
const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 12px', borderRadius: '10px',
  border: '0.5px solid rgba(122,92,69,0.2)', background: 'white',
  color: 'var(--dark-brown)', fontFamily: inter, fontSize: '13px', fontWeight: 300, outline: 'none',
}
const sectionLabel: React.CSSProperties = {
  fontFamily: inter, fontSize: '10px', fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase',
  color: 'var(--tan)', marginBottom: '12px', paddingBottom: '8px', borderBottom: '0.5px solid rgba(122,92,69,0.1)',
}
const pill = (on: boolean): React.CSSProperties => ({
  fontFamily: inter, fontSize: '12px', fontWeight: on ? 500 : 300, padding: '7px 16px', borderRadius: '99px', cursor: 'pointer',
  background: on ? 'var(--dark-brown)' : 'transparent', color: on ? 'var(--cream)' : 'var(--brown)',
  border: `0.5px solid ${on ? 'var(--dark-brown)' : 'rgba(122,92,69,0.2)'}`,
})

export default function QuotePage() {
  const router = useRouter()
  const [draft, setDraft] = useState<Draft>(EMPTY)
  const [loaded, setLoaded] = useState(false)
  const [today, setToday] = useState('')
  const [rate, setRate] = useState('9.5') // 1 JPY = ? KRW
  const [copied, setCopied] = useState(false)

  // Restore the draft and set the date after mount (no SSR mismatch)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (raw) {
        const d = JSON.parse(raw) as Draft
        if (d && Array.isArray(d.items) && d.items.length) setDraft({ ...EMPTY, ...d })
      }
    } catch {}
    setLoaded(true)
    setToday(new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }))
    fetch('https://api.frankfurter.dev/v1/latest?base=JPY&symbols=KRW')
      .then(r => r.json())
      .then(d => { if (d.rates?.KRW) setRate(String(Math.round(d.rates.KRW * 100) / 100)) })
      .catch(() => {})
  }, [])
  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(draft)) } catch {}
  }, [draft, loaded])

  const ccy = draft.currency
  const fx = num(rate) || 1
  const convert = (amount: number, from: FeeCurrency) =>
    from === ccy ? amount : from === 'JPY' ? Math.round(amount * fx) : Math.round(amount / fx)

  const filled = draft.items.filter(i => i.name.trim() || itemTotal(i) > 0)
  const rows = filled.map(i => {
    const from = i.ccy || ccy
    const orig = itemTotal(i)
    return { ...i, from, orig, total: convert(orig, from) }
  })
  const goods = rows.reduce((s, r) => s + r.total, 0)
  const autoFee = serviceFee(goods, ccy)
  const fee = draft.fee.trim() ? num(draft.fee) : autoFee.fee
  const ship = num(draft.shipping)
  const grand = goods + fee + ship
  const mixed = rows.some(r => r.from !== ccy)

  const set = (patch: Partial<Draft>) => setDraft(d => ({ ...d, ...patch }))
  const setItem = (idx: number, patch: Partial<QItem>) =>
    setDraft(d => ({ ...d, items: d.items.map((it, i) => (i === idx ? { ...it, ...patch } : it)) }))

  function copyText() {
    const m = (n: number, c: FeeCurrency = ccy) => formatMoney(n, c)
    const lines = [
      `Studio2J quote${today ? ` · ${today}` : ''}`,
      '',
      ...rows.map((r, i) => {
        const name = `${i + 1}. ${r.name || 'Item'}${r.color ? ` (${r.color})` : ''} x${parseInt(r.qty) || 1}`
        return r.from === ccy ? `${name}: ${m(r.total)}` : `${name}: ${m(r.orig, r.from)} (about ${m(r.total)})`
      }),
      '',
      `Items: ${m(goods)}`,
      `Handling fee: ${m(fee)}`,
      `International shipping: ${ship ? m(ship) : 'to be confirmed'}`,
      `Estimated total: ${m(grand)}`,
      '',
      'This is a quote, not an invoice. Final amounts are confirmed on your invoice.',
    ]
    navigator.clipboard?.writeText(lines.join('\n')).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {})
  }

  function createOrder() {
    const handoff: QuoteHandoff = {
      currency: ccy,
      shipping_cost: clean(draft.shipping),
      items: filled.map(i => ({
        name: i.name, color: i.color, item_ccy: i.ccy || ccy, qty: String(parseInt(i.qty) || 1),
        price: clean(i.price), dom_del: clean(i.dom_del),
        total: i.total.trim() ? clean(i.total) : autoTotal(i) ? String(autoTotal(i)) : '',
      })),
    }
    try { sessionStorage.setItem(QUOTE_TO_ORDER_KEY, JSON.stringify(handoff)) } catch {}
    router.push('/admin/orders/new')
  }

  function clearAll() {
    if (filled.length && !confirm('Clear this quote?')) return
    setDraft({ ...EMPTY, currency: ccy, items: [emptyItem()] })
  }

  const money = (n: number) => n.toLocaleString('en-US')

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 300, fontSize: '36px', color: 'var(--dark-brown)', letterSpacing: '-0.03em', marginBottom: '8px' }}>
        Quote
      </h1>
      <p style={{ fontFamily: inter, fontSize: '13px', fontWeight: 300, color: 'var(--tan)', marginBottom: '32px' }}>
        Price up a request without creating an order · nothing is saved, the draft stays in this browser
      </p>

      <div className="q-layout" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 1fr)', gap: '32px', alignItems: 'start' }}>
        {/* Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div>
            <div style={sectionLabel}>Quote currency</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {(['KRW', 'JPY'] as FeeCurrency[]).map(c => (
                <button key={c} type="button" onClick={() => set({ currency: c })} style={pill(ccy === c)}>
                  {c === 'KRW' ? 'KRW ₩ · Jin' : 'JPY ¥ · Jo'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={sectionLabel}>Items</div>
            <div className="q-head" style={{ display: 'grid', gridTemplateColumns: 'var(--q-cols)', gap: '6px', padding: '0 10px 6px' }}>
              {['Item name', 'Colour/size', 'Ccy', 'Qty', 'Unit price', 'Dom.del', 'Total', ''].map(h => (
                <div key={h} style={{ fontFamily: inter, fontSize: '10px', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--tan)' }}>{h}</div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {draft.items.map((it, idx) => {
                const auto = autoTotal(it)
                return (
                  <div key={idx} className="q-item" style={{ display: 'grid', gridTemplateColumns: 'var(--q-cols)', gap: '6px', alignItems: 'center', background: 'var(--beige)', padding: '10px', borderRadius: '10px' }}>
                    <input className="q-name" style={inputStyle} placeholder="Item name" value={it.name} onChange={e => setItem(idx, { name: e.target.value })} />
                    <input style={inputStyle} placeholder="Colour/size" value={it.color} onChange={e => setItem(idx, { color: e.target.value })} />
                    <select style={inputStyle} value={it.ccy || ccy} onChange={e => setItem(idx, { ccy: e.target.value === ccy ? '' : (e.target.value as FeeCurrency) })}>
                      <option value="KRW">KRW</option>
                      <option value="JPY">JPY</option>
                    </select>
                    <input style={{ ...inputStyle, textAlign: 'center' }} type="number" min="1" placeholder="Qty" value={it.qty} onChange={e => setItem(idx, { qty: e.target.value })} />
                    <input style={inputStyle} inputMode="decimal" placeholder="Unit price" value={it.price} onChange={e => setItem(idx, { price: e.target.value })} />
                    <input style={inputStyle} inputMode="decimal" placeholder="Dom.del" value={it.dom_del} onChange={e => setItem(idx, { dom_del: e.target.value })} />
                    <input style={{ ...inputStyle, fontWeight: it.total ? 500 : 300 }} inputMode="decimal" placeholder={auto ? money(auto) : 'Total'} value={it.total} onChange={e => setItem(idx, { total: e.target.value })} />
                    <button type="button" aria-label="Remove item" disabled={draft.items.length === 1}
                      onClick={() => set({ items: draft.items.filter((_, i) => i !== idx) })}
                      style={{ fontFamily: inter, fontSize: '18px', color: 'var(--tan)', background: 'none', border: 'none', cursor: draft.items.length === 1 ? 'default' : 'pointer', opacity: draft.items.length === 1 ? 0.3 : 1, padding: 0 }}>×</button>
                  </div>
                )
              })}
            </div>
            <button type="button" onClick={() => set({ items: [...draft.items, emptyItem()] })} style={{ marginTop: '8px', fontFamily: inter, fontSize: '12px', color: 'var(--brown)', background: 'none', border: '0.5px solid rgba(122,92,69,0.2)', borderRadius: '99px', padding: '7px 16px', cursor: 'pointer' }}>
              + Add item
            </button>
            {mixed && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', padding: '8px 12px', background: 'rgba(31,58,95,0.05)', borderRadius: '8px', border: '0.5px solid rgba(31,58,95,0.1)', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: inter, fontSize: '12px', color: 'var(--dark-blue)' }}>1 JPY =</span>
                <input style={{ ...inputStyle, width: '80px', padding: '6px 10px', fontSize: '12px' }} inputMode="decimal" value={rate} onChange={e => setRate(e.target.value)} />
                <span style={{ fontFamily: inter, fontSize: '12px', color: 'var(--dark-blue)' }}>KRW</span>
                <span style={{ fontFamily: inter, fontSize: '11px', fontWeight: 300, color: 'var(--tan)' }}>· auto-fetched, editable</span>
              </div>
            )}
            <p style={{ fontFamily: inter, fontSize: '11px', fontWeight: 300, color: 'var(--tan)', marginTop: '8px' }}>
              Total = unit price × qty + Dom.del (domestic delivery), or type your own
            </p>
          </div>

          <div>
            <div style={sectionLabel}>Fees</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <label style={{ fontFamily: inter, fontSize: '11px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--tan)' }}>
                Handling fee
                <input style={{ ...inputStyle, marginTop: '6px', textTransform: 'none', letterSpacing: 'normal' }} inputMode="decimal"
                  placeholder={`${money(autoFee.fee)} (auto)`} value={draft.fee} onChange={e => set({ fee: e.target.value })} />
                <span style={{ display: 'block', marginTop: '4px', fontWeight: 300, letterSpacing: 'normal', textTransform: 'none' }}>
                  {draft.fee.trim() ? 'Manual. Clear it to use the fee rule' : autoFee.minApplied ? `Minimum ${formatMoney(autoFee.fee, ccy)}` : '15% of items, rounded up'}
                </span>
              </label>
              <label style={{ fontFamily: inter, fontSize: '11px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--tan)' }}>
                International shipping
                <input style={{ ...inputStyle, marginTop: '6px', textTransform: 'none', letterSpacing: 'normal' }} inputMode="decimal"
                  placeholder="0" value={draft.shipping} onChange={e => set({ shipping: e.target.value })} />
              </label>
            </div>
          </div>
        </div>

        {/* Preview: same look as the invoice, ready to screenshot */}
        <div style={{ position: 'sticky', top: '24px' }}>
          <div id="quote-card" style={{ background: 'white', boxShadow: '0 4px 40px rgba(31,58,95,0.08)', borderRadius: '4px', overflow: 'hidden', color: '#2a1f18' }}>
            <div style={{ background: '#1F3A5F', padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: '24px', fontWeight: 500, color: 'white', letterSpacing: '-0.02em', marginBottom: '2px' }}>Studio<em style={{ fontStyle: 'italic', color: '#C8A98D' }}>2J</em></div>
                <div style={{ fontFamily: inter, fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(245,239,230,0.5)' }}>Quote</div>
              </div>
              <div style={{ fontFamily: inter, fontSize: '12px', fontWeight: 300, color: 'rgba(245,239,230,0.6)' }}>{today}</div>
            </div>
            <div style={{ padding: '24px 28px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 40px 96px', gap: '8px', padding: '6px 0', borderBottom: '1.5px solid #1F3A5F' }}>
                {['Item', 'Qty', `Total (${ccy})`].map((h, i) => (
                  <div key={h} style={{ fontFamily: inter, fontSize: '10px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#7A5C45', textAlign: i ? 'right' : 'left' }}>{h}</div>
                ))}
              </div>
              {rows.length ? rows.map((r, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 40px 96px', gap: '8px', padding: '10px 0', borderBottom: '0.5px solid #ede7de', alignItems: 'start' }}>
                  <div style={{ fontFamily: inter, fontSize: '13px', color: '#2a1f18', overflowWrap: 'anywhere' }}>
                    {i + 1}. {r.name || 'Item'}
                    {(r.color || r.from !== ccy) && (
                      <div style={{ fontSize: '11px', color: '#7A5C45', marginTop: '2px' }}>
                        {[r.color, r.from !== ccy ? `${money(r.orig)} ${r.from}` : ''].filter(Boolean).join(' · ')}
                      </div>
                    )}
                  </div>
                  <div style={{ fontFamily: inter, fontSize: '13px', textAlign: 'right' }}>{parseInt(r.qty) || 1}</div>
                  <div style={{ fontFamily: inter, fontSize: '13px', textAlign: 'right' }}>{r.total ? money(r.total) : '—'}</div>
                </div>
              )) : (
                <div style={{ padding: '24px 0', textAlign: 'center', fontFamily: 'var(--font-fraunces), serif', fontStyle: 'italic', fontSize: '14px', color: '#C8A98D' }}>Add items to see the quote</div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px', marginLeft: 'auto', maxWidth: '280px' }}>
                {[['Items subtotal', goods], ['Handling fee', rows.length ? fee : 0], ['International shipping', ship]].map(([l, v]) => (
                  <div key={l as string} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                    <span style={{ fontFamily: inter, fontSize: '12px', fontWeight: 300, color: '#7A5C45' }}>{l}</span>
                    <span style={{ fontFamily: inter, fontSize: '13px' }}>{v ? money(v as number) : '—'}</span>
                  </div>
                ))}
                <div style={{ borderTop: '1.5px solid #1F3A5F', paddingTop: '10px', marginTop: '2px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px' }}>
                  <span style={{ fontFamily: inter, fontSize: '11px', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#1F3A5F' }}>Estimated total</span>
                  <span style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: '22px', color: '#1F3A5F', whiteSpace: 'nowrap' }}>{rows.length ? `${money(grand)} ${ccy}` : '—'}</span>
                </div>
              </div>
              <div style={{ marginTop: '20px', background: '#f0ebe3', borderRadius: '4px', padding: '12px 16px', borderLeft: '3px solid #C8A98D', fontFamily: inter, fontSize: '12px', fontWeight: 300, color: '#4B372A', lineHeight: 1.6 }}>
                This is a quote, not an invoice. Final amounts are confirmed on your invoice.
                {mixed && <><br />{ccy === 'JPY' ? 'KRW' : 'JPY'} prices converted at 1 JPY = {rate} KRW.</>}
              </div>
              <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', fontSize: '11px', color: '#C8A98D' }}>
                <span style={{ fontFamily: 'var(--font-fraunces), serif', fontStyle: 'italic', fontSize: '13px' }}>Studio<em>2J</em> — Seoul &amp; Tokyo</span>
                <span style={{ fontFamily: inter, fontWeight: 300 }}>studio2j25@gmail.com</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
            <button type="button" onClick={copyText} disabled={!rows.length} style={{ ...pill(false), opacity: rows.length ? 1 : 0.4 }}>
              {copied ? 'Copied ✓' : 'Copy as text'}
            </button>
            <button type="button" onClick={createOrder} disabled={!rows.length} style={{ ...pill(true), background: 'var(--dark-blue)', border: 'none', opacity: rows.length ? 1 : 0.4 }}>
              Customer said yes → create order
            </button>
            <button type="button" onClick={clearAll} style={{ ...pill(false), border: 'none', color: 'var(--tan)' }}>
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* dangerouslySetInnerHTML so ">" isn't escaped on the server (hydration error) */}
      <style dangerouslySetInnerHTML={{ __html: `
        .q-layout { --q-cols: 2fr 1.2fr 76px 56px 1fr 1fr 1fr 18px; }
        @media (max-width: 1100px) {
          .q-layout { grid-template-columns: 1fr !important; }
          .q-layout > div:last-child { position: static !important; max-width: 560px; }
        }
        @media (max-width: 640px) {
          .q-head { display: none !important; }
          .q-item { grid-template-columns: 1fr 1fr 1fr !important; }
          .q-item .q-name { grid-column: 1 / -1; }
        }
      ` }} />
    </div>
  )
}
