import { Fragment } from 'react'
import { WISE_LINK, WISE_BANK, PAYPAL_LINK, wiseCompanion } from '@/lib/payment'

// Payment blocks shared by the customer invoice (/invoice/[number]) and the
// admin invoice (/admin/orders/[id]/invoice). The print route mirrors this in HTML.
export function PaySection({ payMethod, bankLabel, bankLines, reference }: {
  payMethod: string; bankLabel: string; bankLines: string[]; reference: string
}) {
  if (payMethod === 'paypal') {
    return <PayBlock label="PayPal" link={PAYPAL_LINK} linkText="Pay via PayPal →" reference={reference} highlight />
  }
  const companion = wiseCompanion(payMethod)
  const showLink = payMethod === 'wise' || companion === 'wise'
  const showBank = payMethod === 'wise_bank' || companion === 'wise_bank'
  // The Wise bank-details block needs full width, so it never shares a row
  const twoCol = companion === 'wise'
  return (
    <div className="inv-pay-grid" style={{ display: 'grid', gridTemplateColumns: twoCol ? '1fr 1fr' : '1fr', gap: '16px' }}>
      {showLink && <PayBlock label="Wise (international)" link={WISE_LINK} reference={reference} highlight={payMethod === 'wise'} />}
      {showBank && <PayBlock label={WISE_BANK.label} intro={WISE_BANK.intro} rows={WISE_BANK.rows} reference={reference} highlight={payMethod === 'wise_bank'} />}
      {companion && <PayBlock label={bankLabel} lines={bankLines} reference={reference} highlight />}
    </div>
  )
}

const inter = 'var(--font-inter), sans-serif'

function PayBlock({ label, lines = [], link, linkText = 'Pay via Wise →', intro, rows, reference, highlight }: {
  label: string; lines?: string[]; link?: string; linkText?: string; intro?: string; rows?: [string, string][]; reference: string; highlight?: boolean
}) {
  return (
    <div style={{ background: highlight ? 'white' : 'rgba(255,255,255,0.6)', borderRadius: '4px', padding: '16px 20px', border: highlight ? '1px solid #C8A98D' : '1px solid rgba(200,169,141,0.3)' }}>
      <div style={{ fontFamily: inter, fontSize: '11px', fontWeight: 500, color: '#4B372A', marginBottom: '10px', letterSpacing: '0.04em' }}>{label}</div>
      {link ? (
        <a href={link} target="_blank" rel="noreferrer" style={{ fontFamily: inter, fontSize: '13px', color: '#1F3A5F', fontWeight: 500, marginBottom: '8px', display: 'inline-block', textDecoration: 'none', background: '#E8F0F8', padding: '6px 14px', borderRadius: '6px' }}>{linkText}</a>
      ) : rows ? (
        <>
          {intro && <div style={{ fontFamily: inter, fontSize: '12px', fontWeight: 300, color: '#7A5C45', lineHeight: 1.6, marginBottom: '10px' }}>{intro}</div>}
          {/* Phones: label above value so long values (email, account no.) don't break mid-word */}
          <style>{`@media (max-width: 520px) { .pay-rows { grid-template-columns: 1fr !important; row-gap: 0 !important; } .pay-rows .pay-k { margin-top: 8px; } }`}</style>
          <div className="pay-rows" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: '16px', rowGap: '5px', alignItems: 'baseline' }}>
            {rows.map(([k, v]) => (
              <Fragment key={k}>
                <div className="pay-k" style={{ fontFamily: inter, fontSize: '12px', fontWeight: 300, color: '#7A5C45', whiteSpace: 'nowrap' }}>{k}</div>
                <div style={{ fontFamily: inter, fontSize: '13px', fontWeight: 400, color: '#2a1f18', overflowWrap: 'anywhere', wordBreak: 'keep-all' }}>{v}</div>
              </Fragment>
            ))}
          </div>
        </>
      ) : (
        lines.map((l, i) => <div key={i} style={{ fontFamily: inter, fontSize: '13px', fontWeight: i === 0 ? 400 : 300, color: i === 0 ? '#4B372A' : '#7A5C45', marginBottom: '3px' }}>{l}</div>)
      )}
      <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '0.5px solid rgba(122,92,69,0.15)', fontFamily: inter, fontSize: '11px', fontWeight: 300, color: '#7A5C45' }}>
        Reference: <strong style={{ fontWeight: 500, color: '#4B372A' }}>{reference}</strong>
      </div>
    </div>
  )
}
