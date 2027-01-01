import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import TrackingLink from '@/components/TrackingLink'

export const metadata: Metadata = {
  title: 'Repair Documentation for Maintenance Professionals — TAGS | SOW for Approval',
  description: 'TAGS helps maintenance professionals generate professional Scopes of Work for internal approval before engaging contractors. Document every repair, standardize every vendor conversation.',
  alternates: {
    canonical: 'https://tagyourproject.com/maintenance-professionals',
  },
}

const faqItems = [
  {
    q: 'What type of account do maintenance professionals use?',
    a: 'Maintenance professionals use a PM account — the same account type used by property managers. It\'s $50/month per property after a free trial of 3 SOWs per property. There\'s no separate account type for maintenance staff.',
  },
  {
    q: 'How do I generate a SOW for internal approval?',
    a: 'Photograph the repair issue, describe the problem in plain English, and select the repair type. TAGS generates a full 7-section professional Scope of Work in under 60 seconds. Download or export the document and submit it through your normal approval workflow — the same way you\'d submit a quote request or work order.',
  },
  {
    q: 'Can my manager see the SOWs I generate?',
    a: 'All SOWs you generate are stored in your account history for that property. You can share them directly via link, export them as a document, or print them. If your organization needs to control who generates SOWs, the account holder manages access — TAGS doesn\'t enforce team hierarchy internally.',
  },
  {
    q: 'Can I use TAGS for vendor RFPs?',
    a: 'Yes. A TAGS SOW makes an excellent foundation for a vendor RFP. It defines exactly what work needs to be done, what materials are required, what labor is expected, and what site conditions apply — which is precisely what vendors need to submit an accurate bid. Send the same SOW to every vendor to get apples-to-apples quotes.',
  },
  {
    q: 'How does TAGS help with repair documentation and audits?',
    a: 'Every TAGS SOW is timestamped and stored in your account history. This creates a written record of what was scoped before work began — which is valuable for maintenance audits, vendor performance reviews, and insurance documentation. If a repair is ever questioned, you have a professional written scope that predates the work.',
  },
  {
    q: 'How do I handle multi-trade repairs?',
    a: 'Describe the full repair scenario in your submission — including every trade involved. TAGS will generate a comprehensive scope that addresses all aspects of the project, including sequencing requirements between trades. For complex multi-trade projects, you can break the work into separate SOWs per trade if you\'re getting bids from specialized subcontractors.',
  },
]

export default function MaintenanceProfessionalsPage() {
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
          For Maintenance Professionals
        </div>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6" style={{ color: '#0F172A' }}>
          Document the Scope<br />
          Before You Call the Contractor.
        </h1>

        <p className="text-xl leading-relaxed mb-8 max-w-3xl mx-auto" style={{ color: '#334155', lineHeight: '1.7' }}>
          Generate professional Scopes of Work for internal approval before engaging contractors. Arrive at every vendor conversation with a defined, documented scope already in hand — no more back-and-forth on what the job actually covers.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
          <TrackingLink
            href="/register/pm"
            eventName="signup_click"
            eventParams={{ audience: 'maintenance' }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-150 active:scale-[0.98]"
            style={{ background: '#0F766E' }}
          >
            Start Free — First 3 SOWs Free →
          </TrackingLink>
          <Link href="/samples"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all duration-150"
            style={{ border: '2px solid #0F766E', color: '#0F766E', background: 'transparent' }}>
            See Sample SOWs →
          </Link>
        </div>
        <p className="text-sm font-semibold" style={{ color: '#0F766E' }}>
          PM Account · First 3 SOWs Free Per Property · Then $50/month Per Property
        </p>
      </section>

      {/* PAIN POINTS */}
      <section className="px-6 md:px-12 py-16" style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>The problems TAGS solves for maintenance teams</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '🗣️',
                title: 'Verbal repair descriptions',
                body: 'You describe a repair verbally to management, then verbally to a contractor, and each time something is lost. By the time the work is done, nobody remembers exactly what was originally agreed. Written scopes eliminate that chain of telephone.',
              },
              {
                icon: '📈',
                title: 'Scope creep with vendors',
                body: 'A vendor starts on a repair and adds items to the invoice you never discussed. When you call the original conversation verbal, you have no leg to stand on. TAGS gives you a written scope document before any vendor touches the job.',
              },
              {
                icon: '⏳',
                title: 'Management approval delays',
                body: 'You submit a vague repair request and wait days for approval because management wants more detail. Submit a professional TAGS Scope of Work and approvals move faster — because the documentation already answers the questions.',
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>How maintenance professionals use TAGS</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '✅',
              title: 'Internal approval workflows',
              body: 'Generate a professional SOW for a repair and submit it through your approval workflow. Management gets a document — not a text message. Decisions happen faster. Everyone knows what\'s been approved.',
            },
            {
              icon: '📋',
              title: 'Vendor RFPs',
              body: 'Send the same TAGS SOW to every vendor you\'re considering for a repair. Each one bids on the identical, clearly defined project. Compare quotes on the same scope, not on different interpretations of the job.',
            },
            {
              icon: '🗂️',
              title: 'Maintenance documentation & audit trail',
              body: 'Build a written record of every repair before work begins. TAGS SOWs are timestamped and stored in your account history — giving you documentation for audits, insurance claims, and vendor performance reviews.',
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

      {/* ACCOUNT INFO */}
      <section className="px-6 md:px-12 py-16" style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#0F766E' }}>Account & Pricing</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>Use a PM account. Same plan.</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: '#64748B' }}>
              Maintenance professionals use the same PM account as property managers. First 3 SOWs free per property, then $50/month per property for unlimited access.
            </p>
          </div>
          <div className="rounded-2xl p-8 max-w-lg mx-auto"
            style={{ background: '#FFFFFF', border: '2px solid #0F766E' }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xl font-bold" style={{ color: '#0F172A' }}>PM Account</p>
                <p className="text-sm font-semibold mt-1" style={{ color: '#0F766E' }}>First 3 SOWs Free Per Property · No Credit Card</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black" style={{ color: '#0F172A' }}>$50</div>
                <div className="text-xs" style={{ color: '#64748B' }}>per month, per property</div>
              </div>
            </div>
            <ul className="space-y-3 mb-8">
              {[
                '3 free SOWs per property — no credit card',
                'Unlimited SOW generation after trial',
                '$50/month per property after free trial',
                'AI-generated in under 60 seconds',
                'Materials, labor, and cost estimate included',
                'Print or export any SOW',
                'Full project history for documentation',
              ].map(feat => (
                <li key={feat} className="flex items-center gap-3 text-sm" style={{ color: '#334155' }}>
                  <span style={{ color: '#0F766E' }}>✓</span> {feat}
                </li>
              ))}
            </ul>
            <TrackingLink
              href="/register/pm"
              eventName="signup_click"
              eventParams={{ audience: 'maintenance' }}
              className="inline-flex items-center justify-center w-full py-3.5 rounded-xl text-base font-semibold text-white transition-all"
              style={{ background: '#0F766E' }}
            >
              Start Free →
            </TrackingLink>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-20 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#0F766E' }}>FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ color: '#0F172A' }}>Questions maintenance professionals ask</h2>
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
