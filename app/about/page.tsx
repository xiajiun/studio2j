export const runtime = 'edge'

import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata = { title: 'About Us — Studio2J' }

export default function AboutPage() {
  return (
    <>
    <Nav />
    <main style={{ minHeight: '100vh', background: 'var(--cream)', paddingTop: '60px' }}>

      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '80px 48px 100px' }}>

        {/* Header */}
        <div style={{ fontFamily: 'var(--font-fraunces), serif', fontStyle: 'italic', fontWeight: 300, fontSize: '18px', color: 'var(--brown)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span style={{ width: '40px', height: '0.5px', background: 'var(--tan)', display: 'inline-block' }} />
          About us
        </div>
        <h1 style={{ fontFamily: 'var(--font-fraunces), serif', fontWeight: 300, fontSize: 'clamp(40px, 5vw, 64px)', color: 'var(--dark-brown)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: '28px' }}>
          Two friends,<br />one <em style={{ fontStyle: 'italic', color: 'var(--dark-blue)' }}>studio</em>.
        </h1>
        <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '16px', fontWeight: 300, lineHeight: 1.8, color: 'rgba(45,55,72,0.75)', marginBottom: '16px', maxWidth: '620px' }}>
          Studio2J started with late-night voice notes between Seoul and Tokyo. We kept sending each other photos of stationery we&apos;d found — things the other couldn&apos;t get to — and eventually realised we weren&apos;t the only ones who wanted this.
        </p>
        <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '16px', fontWeight: 300, lineHeight: 1.8, color: 'rgba(45,55,72,0.75)', marginBottom: '64px', maxWidth: '620px' }}>
          We see stationery as a vehicle for memory keeping. Writing with something beautiful, in a notebook that opens flat — it&apos;s a small act of care in a world that moves too fast.
        </p>

        {/* Founders */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '64px' }} className="about-grid">

          {/* Jin */}
          <div style={{ background: 'var(--beige)', borderRadius: '20px', padding: '40px', border: '0.5px solid rgba(107,163,200,0.15)' }}>
            <div style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '10px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--tan)', marginBottom: '10px' }}>
              Co-founder · Seoul 🇰🇷
            </div>
            <div style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: '32px', fontWeight: 400, color: 'var(--dark-brown)', letterSpacing: '-0.02em', marginBottom: '6px' }}>Jin</div>
            <div style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '11px', fontWeight: 300, color: 'var(--tan)', letterSpacing: '0.04em', marginBottom: '24px' }}>ISTP · Korea curator</div>
            <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '14px', fontWeight: 300, lineHeight: 1.8, color: 'rgba(45,55,72,0.75)', marginBottom: '20px' }}>
              Jin sources from Seoul — from the big platforms like Twenty and 10×10, to the side-street shops in Hongdae and Yeonnam that no foreign site lists. Specialises in Korean character illustration markets and indie brands.
            </p>
            <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '14px', fontWeight: 300, lineHeight: 1.8, color: 'rgba(45,55,72,0.75)', marginBottom: '24px' }}>
              Views stationery as personal luxury — each piece chosen to recharge, not just to organise.
            </p>
            <div style={{ borderTop: '0.5px solid rgba(107,163,200,0.2)', paddingTop: '20px', fontFamily: 'var(--font-fraunces), serif', fontStyle: 'italic', fontSize: '16px', fontWeight: 300, color: 'var(--dark-blue)' }}>
              &ldquo;Stationery is my luxury.&rdquo;
            </div>
          </div>

          {/* Jo */}
          <div style={{ background: 'var(--dark-blue)', borderRadius: '20px', padding: '40px' }}>
            <div style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '10px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(168,203,224,0.6)', marginBottom: '10px' }}>
              Co-founder · Tokyo 🇯🇵
            </div>
            <div style={{ fontFamily: 'var(--font-fraunces), serif', fontSize: '32px', fontWeight: 400, color: 'white', letterSpacing: '-0.02em', marginBottom: '6px' }}>Jo</div>
            <div style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '11px', fontWeight: 300, color: 'rgba(168,203,224,0.5)', letterSpacing: '0.04em', marginBottom: '24px' }}>INFJ · Japan curator</div>
            <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '14px', fontWeight: 300, lineHeight: 1.8, color: 'rgba(248,248,246,0.65)', marginBottom: '20px' }}>
              Jo curates from Tokyo — Hobonichi&apos;s Shibuya store, Loft, Sekaido for art supplies, and the smaller stationery shops that live and die by word of mouth. Obsessed with paper texture, notebook structure, and the quiet ritual of Japanese zakka culture.
            </p>
            <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '14px', fontWeight: 300, lineHeight: 1.8, color: 'rgba(248,248,246,0.65)', marginBottom: '24px' }}>
              Believes daily journaling is not a productivity hack — it&apos;s a way of paying attention.
            </p>
            <div style={{ borderTop: '0.5px solid rgba(168,203,224,0.15)', paddingTop: '20px', fontFamily: 'var(--font-fraunces), serif', fontStyle: 'italic', fontSize: '16px', fontWeight: 300, color: 'var(--tan)' }}>
              &ldquo;Journaling is my daily ritual.&rdquo;
            </div>
          </div>
        </div>

        {/* Letter from us */}
        <div style={{ marginBottom: '64px' }}>
          <div style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '10px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--tan)', marginBottom: '24px' }}>Letter from us</div>
          <div style={{ background: 'var(--beige)', borderRadius: '20px', padding: 'clamp(28px, 5vw, 56px)', border: '0.5px solid rgba(107,163,200,0.15)' }}>
            <p style={{ fontFamily: 'var(--font-fraunces), serif', fontStyle: 'italic', fontWeight: 300, fontSize: '22px', color: 'var(--dark-brown)', lineHeight: 1.4, marginBottom: '24px' }}>
              Hi, it&apos;s Jin!
            </p>
            {[
              <>I&apos;m writing this for both of us: me in Seoul, and my friend Jo in Japan.</>,
              <>We&apos;ve loved stationery for as long as we can remember. I&apos;ve been obsessed with stationery since I was about 7. I&apos;d save up my pocket money for one pretty notebook and then feel too precious about it to actually write in it (some things never change). Now I can&apos;t walk past a premium diary or a cute Japanese sticker shelf. Jo is all about stickers, notebooks and the Korea-only Daiso finds she can&apos;t get at home.</>,
              <>It all started with little packages. Jo would send me things I couldn&apos;t find in Korea, and I&apos;d go to every fair and shop in Seoul, picking up things for myself and for Jo that never make it to Japan. Every time we opened one of those boxes, we&apos;d think the same thing: this must happen to stationery lovers everywhere. We see it in the comments all the time, &ldquo;I wish I could get this where I live.&rdquo; It happens to us too, and it always stings a little. So we decided we wanted to be your stationery shopping mates 💌</>,
              <>Okay, honest confession: we spend around ₩1,000,000 (about $750) on stationery every month. New sticker drops from Korea, fair-only goodies, Japanese notebooks and washi&hellip; our desks can&apos;t keep up anymore. So instead of letting it all pile up in a drawer, we want to share it with you. That&apos;s our snail mail club. Every month we&apos;ll pack up samples of what we&apos;ve been buying and mail them to your door, with a little card saying which shop each piece came from, in case you fall in love with something.</>,
              <>We&apos;re also working on our very first Studio2J stickers right now, and we honestly can&apos;t wait to show you. And our biggest dream is to one day open a real stationery shop of our own, a little place where people can find Korean and Japanese treasures without hunting all over the internet for them.</>,
              <>If anything we&apos;ve shared made your day a little brighter, or you just like what we&apos;re doing, we&apos;d be so grateful if you bought us a coffee ☕ Every cup goes into more stickers, more happy mail, and one small step closer to that shop.</>,
              <>pps. if you&apos;re hunting for something from Korea or Japan, that&apos;s our main thing! Send us any link (Twenty, Hobonichi, Mercari, even fair-only drops). We&apos;ll check the price, send you one invoice and ship it to your door with tracking. Everything&apos;s on our website <Link href="/" style={{ color: 'var(--dark-blue)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>here</Link>.</>,
              <>Thank you so much for reading this, and for obsessing over stationery with two friends who probably own too many stickers. We really can&apos;t thank you enough 🥹</>,
            ].map((para, i) => (
              <p key={i} style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '15px', fontWeight: 300, lineHeight: 1.85, color: 'rgba(45,55,72,0.8)', marginBottom: '18px', maxWidth: '640px' }}>{para}</p>
            ))}
            <div style={{ borderTop: '0.5px solid rgba(107,163,200,0.2)', marginTop: '32px', paddingTop: '24px', fontFamily: 'var(--font-fraunces), serif', fontStyle: 'italic', fontWeight: 300, color: 'var(--dark-blue)' }}>
              <div style={{ fontSize: '15px', marginBottom: '4px' }}>Lots of love,</div>
              <div style={{ fontSize: '24px', color: 'var(--dark-brown)' }}>Jin &amp; Jo</div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div style={{ marginBottom: '64px' }}>
          <div style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '10px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--tan)', marginBottom: '24px' }}>What we believe</div>
          {[
            { num: '01', text: 'Writing with beautiful tools is a radical act of self-care in a digital world.' },
            { num: '02', text: 'A well-made notebook opens flat, feels right in the hand, and changes how you think on the page.' },
            { num: '03', text: 'Korean and Japanese makers produce some of the finest paper goods in the world. More people should have access to them.' },
            { num: '04', text: 'Every order is handled personally. Every parcel leaves with a handwritten note. Care, not corporate.' },
          ].map(({ num, text }) => (
            <div key={num} style={{ display: 'flex', gap: '24px', padding: '20px 0', borderBottom: '0.5px solid rgba(107,163,200,0.15)', alignItems: 'flex-start' }}>
              <div style={{ fontFamily: 'var(--font-fraunces), serif', fontStyle: 'italic', fontWeight: 300, fontSize: '18px', color: 'var(--tan)', flexShrink: 0, width: '28px' }}>{num}</div>
              <p style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: '15px', fontWeight: 300, lineHeight: 1.75, color: 'rgba(45,55,72,0.75)' }}>{text}</p>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link href="/order/new" style={{ background: 'var(--dark-blue)', color: 'var(--cream)', fontFamily: 'var(--font-inter), sans-serif', fontSize: '13px', fontWeight: 500, padding: '14px 28px', borderRadius: '99px', textDecoration: 'none', letterSpacing: '0.02em' }}>
            Place an order →
          </Link>
          <Link href="/brands" style={{ border: '0.5px solid rgba(107,163,200,0.3)', color: 'var(--brown)', fontFamily: 'var(--font-inter), sans-serif', fontSize: '13px', fontWeight: 400, padding: '14px 28px', borderRadius: '99px', textDecoration: 'none' }}>
            Browse brands
          </Link>
        </div>

      </div>
    </main>
    <Footer />
    </>
  )
}
