import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import TrackingLink from '@/components/TrackingLink'

export const metadata: Metadata = {
  title: 'Renovation Budgets for Property Investors — TAGS | Capital Improvement Scopes',
  description: 'TAGS helps property investors build preliminary renovation budgets and professional Scopes of Work for any acquisition target — before you make an offer. $50/month, no free trial.',
  alternates: {
    canonical: 'https://tagyourproject.com/property-investors',
  },
}

const faqItems = [
  {
    q: 'Why is there no free trial for investors?',
    a: 'The free trial is designed for property managers who need to test whether TAGS fits into their maintenance workflow. Property investors are typically using TAGS to evaluate acquisitions and build renovation budgets at scale — an ongoing use case that fits the $50/month per property subscription model directly. The first 3 free SOWs are reserved for property managers and maintenance professionals only.',
  },
  {
    q: 'How is TAGS priced for a portfolio?',
    a: 'TAGS is priced at $50/month per property. Each property in your portfolio is a separate subscription. There is no bundled portfolio rate. For investors evaluating acquisitions, you add each property as needed — $50/month per property gives you unlimited SOW generation for that property.',
  },
  {
    q: 'What types of repairs and renovations are covered?',
    a: 'TAGS covers a wide range of residential and multifamily trades: roofing, plumbing, electrical, HVAC, windows, flooring, drywall, concrete, decks, gutters, full bathroom and kitchen renovations, unit turns, and general interior/exterior repairs. If a licensed contractor can bid on it, TAGS can scope it and produce a cost estimate.',
  },
  {
    q: 'Can I use this for pre-offer due diligence?',
    a: 'Yes — this is one of the primary use cases. Walk a property with your phone, photograph the issues, describe what you see, and get a preliminary renovation budget before you finalize your offer price. It won\'t replace a full professional inspection, but it gives you a defensible cost baseline for negotiation.',
  },
  {
    q: 'How accurate are the cost estimates?',
    a: 'The cost estimates are built from current US national average trade rates and contractor-grade material pricing, adjusted for project type and scope. They are designed as preliminary budgeting tools — not binding quotes. For pre-offer diligence, they give you a reasonable baseline to work from. Final costs depend on your specific market, labor availability, and site conditions.',
  },
  {
    q: 'How does this compare to hiring a consultant?',
    a: 'A construction consultant or project manager might charge $500–$2,000+ for a property walkthrough and preliminary renovation budget. TAGS produces a professional SOW and cost estimate in under 60 seconds for a fraction of that cost. For portfolio investors evaluating multiple properties in a cycle, the efficiency difference is significant. TAGS doesn\'t replace a licensed inspector or general contractor — it gives you a head start on the numbers before you decide whether to invest in deeper due diligence.',
  },
]

export default function PropertyInvestorsPage() {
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
          For Property Investors
        </div>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" style={{ color: '#0F172A' }}>
          Know What You&apos;re Buying<br />
          Before You Buy It.
        </h1>

        <p className="text-xl leading-relaxed mb-8 max-w-3xl mx-auto" style={{ color: '#334155', lineHeight: '1.7' }}>
          Get a professional renovation scope and cost estimate on any acquisition target — from your phone, before you&apos;ve made an offer. Walk the property, photograph the issues, and have a preliminary renovation budget in 60 seconds.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
          <TrackingLink
            href="/register/investor"
            eventName="signup_click"
            eventParams={{ audience: 'investor' }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-150 active:scale-[0.98]"
            style={{ background: '#0F766E' }}
          >
            Start Your Account — $50/month Per Property →
          </TrackingLink>
          <Link href="/samples"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all duration-150"
            style={{ border: '2px solid #0F766E', color: '#0F766E', background: 'transparent' }}>
            See Sample SOWs →
          </Link>
        </div>

        {/* No free trial — explicit callout */}
        <div className="inline-block px-5 py-3 rounded-xl text-sm mt-2"
          style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', color: '#334155' }}>
          <strong style={{ color: '#0F172A' }}>Investors do not receive free SOWs.</strong> $50/month per property — unlimited SOWs for that property.
        </div>
      </section>

      {/* PAIN POINTS */}
      <section className="px-6 md:px-12 py-16" style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>The problems every investor knows</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '🎲',
                title: 'Blind renovation budgets',
                body: 'You run the numbers on an acquisition without a real renovation estimate. Then you close, contractors walk the property, and the actual cost is 40% higher than your pro forma assumed. TAGS gives you a defensible preliminary number before you commit.',
              },
              {
                icon: '💸',
                title: 'Surprise capital costs',
                body: 'That unit turn you budgeted at $8,000 turns into $14,000 when the contractor gets on-site and finds deferred maintenance that wasn\'t in anyone\'s scope. Defined scopes before work begins reduce the frequency and magnitude of these surprises.',
              },
              {
                icon: '🔍',
                title: 'Contractor uncertainty on new acquisitions',
                body: 'You don\'t have established vendors for a new market or property. TAGS gives any contractor you bring in a professional scope document, reducing back-and-forth and helping you get more accurate quotes faster on unfamiliar properties.',
              },
            ].map(card => (
              <div key={card.title} className="rounded-2xl p-6"
                style={{ background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <div className="text-3xl mb-4">{card.icon}</div>
                <h3 className="text-lg font-bold mb-3" style={{ color: '#0F172A' }}>{card.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#334155', lineHeight: '1.7' }}>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="px-6 md:px-12 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#0F766E' }}>Use cases</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>How investors use TAGS</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '🏘️',
              title: 'Pre-acquisition due diligence',
              body: 'Walk a property before making an offer. Photograph issues. Get a preliminary renovation budget on the spot. Know what the CapEx looks like before you commit to a price.',
            },
            {
              icon: '📊',
              title: 'Capital improvement planning',
              body: 'Build a comprehensive CapEx plan across your portfolio. Generate SOWs for every major system in a building — roof, HVAC, plumbing — and understand your 5-year capital exposure in document form.',
            },
            {
              icon: '🔄',
              title: 'Unit-turn budgeting',
              body: 'Standardize your unit-turn process. Generate a consistent Scope of Work for each turn and use it to get apples-to-apples bids from your vendors. Build a real cost baseline across your portfolio.',
            },
          ].map(card => (
            <div key={card.title} className="rounded-2xl p-6"
              style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
              <div className="text-3xl mb-4">{card.icon}</div>
              <h3 className="text-lg font-bold mb-3" style={{ color: '#0F172A' }}>{card.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#334155', lineHeight: '1.7' }}>{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING — explicit no free trial */}
      <section className="px-6 md:px-12 py-16" style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#0F766E' }}>Pricing for Investors</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>$50/month per property. No free trial.</h2>
          </div>
          <div className="rounded-2xl p-8 max-w-lg mx-auto"
            style={{ background: '#FFFFFF', border: '2px solid #0F766E' }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xl font-bold" style={{ color: '#0F172A' }}>Property Investor</p>
                <p className="text-sm mt-1" style={{ color: '#64748B' }}>Unlimited SOWs per property</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black" style={{ color: '#0F172A' }}>$50</div>
                <div className="text-xs" style={{ color: '#64748B' }}>per month, per property</div>
              </div>
            </div>

            {/* Explicit no trial notice */}
            <div className="rounded-xl px-4 py-3 mb-6 text-sm"
              style={{ background: '#F0FDFA', border: '1px solid #CCFBF1', color: '#134E4A' }}>
              <strong style={{ color: '#0F172A' }}>No free trial for investors.</strong> Investors do not receive free SOWs. $50/month per property gives you unlimited SOWs for that property from day one.
            </div>

            <ul className="space-y-3 mb-8">
              {[
                'Unlimited SOW generation per property',
                '$50/month per property — no free trial',
                'Full 7-section professional format',
                'AI-generated in under 60 seconds',
                'Materials, labor, and cost estimate',
                'Print or export any SOW',
                'Add each property as needed',
              ].map(feat => (
                <li key={feat} className="flex items-center gap-3 text-sm" style={{ color: '#334155' }}>
                  <span style={{ color: '#0F766E' }}>✓</span> {feat}
                </li>
              ))}
            </ul>
            <TrackingLink
              href="/register/investor"
              eventName="signup_click"
              eventParams={{ audience: 'investor' }}
              className="inline-flex items-center justify-center w-full py-3.5 rounded-xl text-base font-semibold text-white transition-all"
              style={{ background: '#0F766E' }}
            >
              Start Your Account — $50/month Per Property →
            </TrackingLink>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-20 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#0F766E' }}>FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ color: '#0F172A' }}>Questions investors ask</h2>
        </div>
        <div className="space-y-4">
          {faqItems.map(({ q, a }) => (
            <div key={q} className="rounded-2xl p-6" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
              <h3 className="text-base font-semibold mb-2" style={{ color: '#0F172A' }}>{q}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#334155', lineHeight: '1.7' }}>{a}</p>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />

    </div>
  )
}
