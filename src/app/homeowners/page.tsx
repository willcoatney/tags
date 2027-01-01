import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import TrackingLink from '@/components/TrackingLink'

export const metadata: Metadata = {
  title: 'Scope of Work for Homeowners — TAGS | Home Repair Cost Estimates',
  description: 'Before you hire a contractor, TAG YOUR PROJECT. TAGS generates a professional Scope of Work and cost estimate for any home repair — in 60 seconds, from your phone.',
  alternates: {
    canonical: 'https://tagyourproject.com/homeowners',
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
    <div style={{ background: '#F8FAFC', color: '#334155' }} className="min-h-screen font-sans">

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

      <SiteNav />

      {/* HERO */}
      <section className="px-6 md:px-12 pt-20 pb-16 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-6"
          style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
          For Homeowners
        </div>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" style={{ color: '#0F172A' }}>
          Before You Hire a Contractor…<br />
          Tag Your Project.
        </h1>

        <p className="text-xl leading-relaxed mb-8 max-w-3xl mx-auto" style={{ color: '#334155', lineHeight: '1.7' }}>
          Describe the problem in plain English, upload a photo, and get a professional Scope of Work with a cost estimate — in 60 seconds. Share it with any contractor you choose. No contractor network. No subscription. No guessing.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
          <TrackingLink
            href="/register/homeowner"
            eventName="signup_click"
            eventParams={{ audience: 'homeowner' }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-150 active:scale-[0.98]"
            style={{ background: '#0F766E' }}
          >
            Get a SOW — $20 →
          </TrackingLink>
          <Link href="/samples"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all duration-150"
            style={{ border: '2px solid #0F766E', color: '#0F766E', background: 'transparent' }}>
            See a Sample SOW →
          </Link>
        </div>
        <p className="text-sm" style={{ color: '#64748B' }}>
          $20 per Scope of Work · No subscription · Forward to any contractor you choose
        </p>
      </section>

      {/* PAIN POINT */}
      <section className="px-6 md:px-12 py-16" style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg mb-5" style={{ color: '#334155', lineHeight: '1.7' }}>
            You describe the same leaky roof to three contractors. The first recommends partial patch work. The second wants to tear off the whole thing. The third brings a subcontractor for work the others do in-house.
          </p>
          <p className="text-3xl md:text-4xl font-black leading-tight mb-3" style={{ color: '#0F172A' }}>
            Three contractors, three different scopes, three different prices.
          </p>
          <p className="text-3xl md:text-4xl font-black leading-tight" style={{ color: '#0F766E' }}>
            That&apos;s not competitive bidding — that&apos;s guessing.
          </p>
          <p className="text-lg mt-6 max-w-2xl mx-auto" style={{ color: '#334155', lineHeight: '1.7' }}>
            When every contractor defines the job differently, you can&apos;t compare quotes. You end up picking a number instead of evaluating actual work. TAGS fixes this by giving everyone the same starting document.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 md:px-12 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#0F766E' }}>How it works</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>Three steps to a professional SOW</h2>
          <p className="text-lg" style={{ color: '#64748B' }}>From your phone. In under 60 seconds.</p>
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
            <div key={card.step} className="rounded-2xl p-6" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
              <div className="text-3xl mb-4">{card.icon}</div>
              <h3 className="text-lg font-bold mb-3" style={{ color: '#0F172A' }}>{card.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#334155', lineHeight: '1.7' }}>{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOW SECTIONS */}
      <section className="px-6 md:px-12 py-16" style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#0F766E' }}>Every SOW includes</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>Seven professional sections, every time</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: '#64748B' }}>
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
                  background: card.highlight ? '#F0FDFA' : '#FFFFFF',
                  border: card.highlight ? '1px solid #CCFBF1' : '1px solid #E2E8F0',
                }}>
                <div className="text-2xl mb-3">{card.icon}</div>
                <h3 className="text-sm font-semibold mb-1.5" style={{ color: '#0F172A' }}>{card.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: '#64748B' }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="px-6 md:px-12 py-20 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#0F766E' }}>Pricing</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>$20 per SOW. That&apos;s it.</h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#64748B' }}>
            No subscription. No monthly fee. Pay only when you need a Scope of Work. One project, one payment, one document.
          </p>
        </div>
        <div className="rounded-2xl p-8 max-w-lg mx-auto"
          style={{ background: '#FFFFFF', border: '2px solid #0F766E' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xl font-bold" style={{ color: '#0F172A' }}>Homeowner</p>
              <p className="text-sm mt-1" style={{ color: '#64748B' }}>Pay as you go</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-black" style={{ color: '#0F172A' }}>$20</div>
              <div className="text-xs" style={{ color: '#64748B' }}>per SOW</div>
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
              <li key={feat} className="flex items-center gap-3 text-sm" style={{ color: '#334155' }}>
                <span style={{ color: '#0F766E' }}>✓</span> {feat}
              </li>
            ))}
          </ul>
          <TrackingLink
            href="/register/homeowner"
            eventName="signup_click"
            eventParams={{ audience: 'homeowner' }}
            className="inline-flex items-center justify-center w-full py-3.5 rounded-xl text-base font-semibold text-white transition-all"
            style={{ background: '#0F766E' }}
          >
            Get Your SOW — $20 →
          </TrackingLink>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-16" style={{ background: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#0F766E' }}>FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ color: '#0F172A' }}>Questions homeowners ask</h2>
          </div>
          <div className="space-y-4">
            {faqItems.map(({ q, a }) => (
              <div key={q} className="rounded-2xl p-6" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                <h3 className="text-base font-semibold mb-2" style={{ color: '#0F172A' }}>{q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#334155', lineHeight: '1.7' }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 md:px-12 py-20 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight" style={{ color: '#0F172A' }}>
          Ready to tag your project?
        </h2>
        <p className="text-lg mb-4 max-w-2xl mx-auto" style={{ color: '#334155', lineHeight: '1.7' }}>
          Get a professional Scope of Work for $20. Share it with any contractor you choose. Know what your repair should cost before anyone shows up.
        </p>
        <p className="text-sm mb-8" style={{ color: '#64748B' }}>
          Want to see what a TAGS SOW looks like first?{' '}
          <Link href="/samples" className="underline" style={{ color: '#0F766E' }}>Browse sample SOWs →</Link>
        </p>
        <TrackingLink
          href="/register/homeowner"
          eventName="signup_click"
          eventParams={{ audience: 'homeowner' }}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-150 active:scale-[0.98]"
          style={{ background: '#0F766E' }}
        >
          Get a SOW — $20 →
        </TrackingLink>
      </section>

      <SiteFooter />

    </div>
  )
}
