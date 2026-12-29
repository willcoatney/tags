import type { Metadata } from 'next'
import Link from 'next/link'
import TrackingLink from '@/components/TrackingLink'

export const metadata: Metadata = {
  title: 'Scope of Work for Homeowners — TAGS | Home Repair Cost Estimates',
  description: 'Before you hire a contractor, TAG YOUR PROJECT. TAGS generates a professional Scope of Work and cost estimate for any home repair — in 60 seconds, from your phone.',
  alternates: {
    canonical: 'https://www.tagyourproject.com/homeowners',
  },
}

const faqItems = [
  {
    q: 'How does TAGS generate a Scope of Work?',
    a: 'You describe your repair problem in plain English and upload up to 5 photos of the issue. TAGS\'s AI analyzes your submission — the description, the photos, and the type of repair — and generates a professional, contractor-ready Scope of Work in under 60 seconds. No construction knowledge required on your end.',
  },
  {
    q: 'What\'s included in a TAGS SOW?',
    a: 'Every TAGS Scope of Work includes seven sections: (1) Project Overview — a plain-language summary of what\'s wrong and what needs to happen; (2) Scope of Work — a numbered task list in correct trade sequence; (3) Materials Required — itemized list with quantities and estimated costs; (4) Labor Requirements — trade skills, crew size, and time estimates; (5) Site Safety Requirements — job-specific safety protocols; (6) Cost Estimate — a ballpark total for sanity-checking contractor bids; (7) Cleanup & Warranty — site restoration expectations and standard warranty language.',
  },
  {
    q: 'Can I use my own contractor?',
    a: 'Absolutely. TAGS has no contractor network and no referral system. You generate the Scope of Work, then share it with whichever contractor you already trust — or with multiple contractors you\'re evaluating. The document belongs to you. Use it however you need.',
  },
  {
    q: 'Is $20 worth it?',
    a: 'Consider what\'s at stake. The average home repair costs hundreds to thousands of dollars. A $20 Scope of Work tells every contractor exactly what to price, so you can compare bids on the same defined job instead of three different interpretations. If it prevents one inflated estimate or one scope dispute, it pays for itself many times over.',
  },
  {
    q: 'What trades and repair types are covered?',
    a: 'TAGS covers a wide range of residential trades: roofing, plumbing, electrical, HVAC, drywall, flooring, windows, gutters, concrete, decks, painting, bathroom and kitchen repairs, and general interior/exterior repairs. If a licensed contractor can bid on it, TAGS can scope it.',
  },
  {
    q: 'What if I disagree with the cost estimate?',
    a: 'The cost estimate is a ballpark reference built from US national average trade rates and material pricing. It\'s not a binding quote — it\'s a tool for sanity-checking the bids you receive. If a contractor\'s number is significantly higher or lower than the estimate, that\'s a conversation starter, not a final answer. Final pricing is always set by the contractor you hire.',
  },
]

export default function HomeownersPage() {
  return (
    <div style={{ background: 'oklch(0.13 0.022 252)', color: 'oklch(0.96 0.008 252)' }} className="min-h-screen font-sans">

      {/* JSON-LD FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqItems.map(item => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
              },
            })),
          }),
        }}
      />

      {/* NAV */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 h-16"
        style={{ background: 'oklch(0.13 0.022 252 / 0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid oklch(0.20 0.022 252)' }}>
        <Link href="/" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/tags-logo.jpg" alt="TAGS" className="h-9 max-w-[120px] object-contain rounded-md" />
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login" className="px-4 py-2 rounded-lg text-sm font-medium transition-colors" style={{ color: 'oklch(0.65 0.02 252)' }}>Sign In</Link>
          <Link href="/register" className="px-4 py-2 rounded-lg text-sm font-semibold text-white" style={{ background: 'oklch(0.57 0.135 183)' }}>Sign Up</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative px-6 md:px-12 pt-24 pb-20 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6"
          style={{ background: 'oklch(0.20 0.05 183)', color: 'oklch(0.72 0.12 183)', border: '1px solid oklch(0.30 0.08 183)' }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'oklch(0.57 0.135 183)' }} />
          For Homeowners
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
          Before You Hire a Contractor…<br />
          <span style={{ color: 'oklch(0.57 0.135 183)' }}>Tag Your Project.</span>
        </h1>

        <p className="text-xl leading-relaxed mb-8 max-w-3xl mx-auto" style={{ color: 'oklch(0.65 0.02 252)' }}>
          Describe the problem in plain English, upload a photo, and get a professional Scope of Work with a cost estimate — in 60 seconds. Share it with any contractor you choose. No contractor network. No subscription. No guessing.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
          <TrackingLink
            href="/register/homeowner"
            eventName="signup_click"
            eventParams={{ audience: 'homeowner' }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-150 active:scale-[0.98]"
            style={{ background: 'oklch(0.57 0.135 183)' }}
          >
            Get a SOW — $20 →
          </TrackingLink>
          <Link href="/samples"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all duration-150"
            style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.30 0.08 183)', color: 'oklch(0.72 0.12 183)' }}>
            See a Sample SOW →
          </Link>
        </div>
        <p className="text-sm" style={{ color: 'oklch(0.52 0.02 252)' }}>
          $20 per Scope of Work · No subscription · Forward to any contractor you choose
        </p>
      </section>

      {/* PAIN POINT */}
      <section className="px-6 md:px-12 py-16" style={{ background: 'oklch(0.11 0.025 252)', borderTop: '1px solid oklch(0.18 0.022 252)', borderBottom: '1px solid oklch(0.18 0.022 252)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg mb-5" style={{ color: 'oklch(0.62 0.02 252)' }}>
            You describe the same leaky roof to three contractors. The first recommends partial patch work. The second wants to tear off the whole thing. The third brings a subcontractor for work the others do in-house.
          </p>
          <p className="text-3xl md:text-4xl font-black text-white tracking-tight mb-3">
            Three contractors, three different scopes, three different prices.
          </p>
          <p className="text-3xl md:text-4xl font-black tracking-tight" style={{ color: 'oklch(0.78 0.18 55)' }}>
            That&apos;s not competitive bidding — that&apos;s guessing.
          </p>
          <p className="text-lg mt-6 max-w-2xl mx-auto" style={{ color: 'oklch(0.65 0.02 252)' }}>
            When every contractor defines the job differently, you can&apos;t compare quotes. You end up picking a number instead of evaluating actual work. TAGS fixes this by giving everyone the same starting document.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 md:px-12 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>How it works</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Three steps to a professional SOW</h2>
          <p className="text-lg" style={{ color: 'oklch(0.60 0.025 252)' }}>
            From your phone. In under 60 seconds.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              icon: '📸',
              title: 'Describe + upload a photo',
              body: 'Write a plain-English description of the problem — no contractor jargon needed. Upload a photo of the issue from your phone or camera. That\'s all TAGS needs to get started.',
            },
            {
              step: '02',
              icon: '📋',
              title: 'AI generates your SOW in 60 seconds',
              body: 'TAGS analyzes your description and photos, then generates a complete 7-section Scope of Work — project overview, tasks, materials, labor, safety requirements, cost estimate, cleanup, and warranty language.',
            },
            {
              step: '03',
              icon: '📤',
              title: 'Share with contractors & compare apples-to-apples',
              body: 'Send the same SOW to every contractor you contact. Each one bids on the identical, clearly defined project. Now you\'re comparing their prices on the same work — not their interpretations of your problem.',
            },
          ].map(card => (
            <div key={card.step} className="rounded-2xl p-6 relative overflow-hidden"
              style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
              <div className="absolute top-2 right-3 text-5xl font-black opacity-10 select-none" style={{ color: 'oklch(0.57 0.135 183)' }}>{card.step}</div>
              <div className="text-3xl mb-4">{card.icon}</div>
              <h3 className="text-lg font-bold text-white mb-3">{card.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.60 0.025 252)' }}>{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOW SECTIONS */}
      <section className="px-6 md:px-12 py-20" style={{ background: 'oklch(0.15 0.025 252)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>Every SOW includes</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Seven professional sections, every time</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'oklch(0.60 0.025 252)' }}>
              A contractor-ready document that covers every angle of your repair — from what needs to happen to what it should cost.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { icon: '📋', title: 'Project Overview', desc: 'Plain-language summary of the repair — what\'s wrong and what needs to happen.' },
              { icon: '🔨', title: 'Scope of Work', desc: 'Numbered task list in correct trade sequence. Specific, technical, and actionable.', highlight: true },
              { icon: '🛒', title: 'Materials Required', desc: 'Itemized list with quantities and estimated unit costs.' },
              { icon: '👷', title: 'Labor Requirements', desc: 'Trade skills required, estimated crew size, and time on site.' },
              { icon: '⚠️', title: 'Site Safety', desc: 'Job-specific safety requirements — PPE, hazard controls, ventilation.' },
              { icon: '💰', title: 'Cost Estimate', desc: 'Ballpark materials + labor total for sanity-checking every quote you receive.', highlight: true },
              { icon: '🧹', title: 'Cleanup & Disposal', desc: 'Site restoration expectations after work is complete.' },
              { icon: '🛡️', title: 'Warranty Language', desc: 'Standard warranty expectations — built in, every time, no negotiation.' },
            ].map(card => (
              <div key={card.title} className="rounded-xl p-5"
                style={{
                  background: card.highlight ? 'oklch(0.18 0.06 183)' : 'oklch(0.17 0.022 252)',
                  border: `1px solid ${card.highlight ? 'oklch(0.35 0.10 183)' : 'oklch(0.22 0.022 252)'}`,
                }}>
                <div className="text-2xl mb-3">{card.icon}</div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{card.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'oklch(0.60 0.025 252)' }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="px-6 md:px-12 py-24 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>Pricing</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">$20 per SOW. That&apos;s it.</h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'oklch(0.60 0.025 252)' }}>
            No subscription. No monthly fee. Pay only when you need a Scope of Work. One project, one payment, one document.
          </p>
        </div>
        <div className="rounded-2xl p-8 max-w-lg mx-auto"
          style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.30 0.08 183)' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xl font-bold text-white">Homeowner</p>
              <p className="text-sm mt-1" style={{ color: 'oklch(0.60 0.025 252)' }}>Pay as you go</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-black text-white">$20</div>
              <div className="text-xs" style={{ color: 'oklch(0.55 0.02 252)' }}>per SOW</div>
            </div>
          </div>
          <ul className="space-y-3 mb-8">
            {[
              'No subscription required',
              'Pay only when you need a SOW',
              'Full 7-section professional format',
              'Materials, labor, and cost estimate included',
              'Print or export instantly',
              'Forward to any contractor you choose',
              'No contractor network required',
            ].map(feat => (
              <li key={feat} className="flex items-center gap-3 text-sm" style={{ color: 'oklch(0.75 0.015 252)' }}>
                <span style={{ color: 'oklch(0.57 0.135 183)' }}>✓</span> {feat}
              </li>
            ))}
          </ul>
          <TrackingLink
            href="/register/homeowner"
            eventName="signup_click"
            eventParams={{ audience: 'homeowner' }}
            className="inline-flex items-center justify-center w-full py-3.5 rounded-xl text-base font-semibold text-white transition-all"
            style={{ background: 'oklch(0.57 0.135 183)' }}
          >
            Get Your SOW — $20 →
          </TrackingLink>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-20" style={{ background: 'oklch(0.15 0.025 252)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Questions homeowners ask</h2>
          </div>
          <div className="space-y-4">
            {faqItems.map(({ q, a }) => (
              <div key={q} className="rounded-2xl p-6" style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
                <h3 className="text-base font-semibold text-white mb-2">{q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.60 0.025 252)' }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 md:px-12 py-24 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
          Ready to tag your project?
        </h2>
        <p className="text-lg mb-4 max-w-2xl mx-auto" style={{ color: 'oklch(0.60 0.025 252)' }}>
          Get a professional Scope of Work for $20. Share it with any contractor you choose. Know what your repair should cost before anyone shows up.
        </p>
        <p className="text-sm mb-8" style={{ color: 'oklch(0.55 0.02 252)' }}>
          Want to see what a TAGS SOW looks like first?{' '}
          <Link href="/samples" className="underline" style={{ color: 'oklch(0.57 0.135 183)' }}>Browse sample SOWs →</Link>
        </p>
        <TrackingLink
          href="/register/homeowner"
          eventName="signup_click"
          eventParams={{ audience: 'homeowner' }}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-150 active:scale-[0.98]"
          style={{ background: 'oklch(0.57 0.135 183)' }}
        >
          Get a SOW — $20 →
        </TrackingLink>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-12 py-10 mt-16" style={{ borderTop: '1px solid oklch(0.20 0.022 252)' }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm" style={{ color: 'oklch(0.50 0.02 252)' }}>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/samples" className="hover:underline">Sample SOWs</Link>
            <Link href="/resources" className="hover:underline">Resources</Link>
          </div>
          <p className="text-xs" style={{ color: 'oklch(0.40 0.015 252)' }}>© 2026 TAGS — The Apartment Guys System</p>
        </div>
      </footer>

    </div>
  )
}
