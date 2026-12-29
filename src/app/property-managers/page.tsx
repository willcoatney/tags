import type { Metadata } from 'next'
import Link from 'next/link'
import TrackingLink from '@/components/TrackingLink'

export const metadata: Metadata = {
  title: 'Property Management Maintenance Scopes — TAGS | Multifamily SOW Tool',
  description: 'TAGS helps property managers generate professional Scopes of Work for maintenance and repairs across all units — in seconds. First 3 SOWs free. No contractor network required.',
  alternates: {
    canonical: 'https://www.tagyourproject.com/property-managers',
  },
}

const faqItems = [
  {
    q: 'How does the free trial work?',
    a: 'Property managers get 3 Scope of Work generations completely free per property — no credit card required, no time limit. Generate your first three scopes, share them with contractors, and see how the process changes before committing to anything. After your 3rd SOW, the account moves to $50/month per property for unlimited SOW access on that property.',
  },
  {
    q: 'How many SOWs can I generate?',
    a: 'During the free trial, you get 3 SOWs per property at no charge. After that, a $50/month per property subscription gives you unlimited SOW generation for that property — as many repairs as you manage each month.',
  },
  {
    q: 'Can I use TAGS with my existing contractors?',
    a: 'Yes, and that\'s the point. TAGS has no contractor network and no referral system. You generate the Scope of Work, then share it with the vendors you already work with. The document gives your contractors a clearly defined project to price — which means less back-and-forth and cleaner bids.',
  },
  {
    q: 'Does this work for large multifamily portfolios?',
    a: 'Yes. TAGS is priced at $50/month per property. Each property gets its own account with 3 free SOWs to start. For large portfolios, you add each property individually. The consistent documentation format applies across every property in your portfolio, regardless of how many you manage.',
  },
  {
    q: 'Can my maintenance staff generate SOWs?',
    a: 'Yes. If your maintenance team is handling vendor coordination or repair documentation, they can use TAGS to generate SOWs on-site — even from a phone. The $50/month per property subscription covers all usage on that property by your team.',
  },
  {
    q: 'How is billing handled?',
    a: 'The first 3 SOWs per property are completely free — no credit card required. When you\'re ready to continue, billing is $50/month per property. You can cancel any property at any time. There are no contracts, no annual commitments, and no per-SOW fees after the trial.',
  },
]

export default function PropertyManagersPage() {
  return (
    <div style={{ background: 'oklch(0.13 0.022 252)', color: 'oklch(0.96 0.008 252)' }} className="min-h-screen font-sans">

      {/* JSON-LD FAQPage + Organization */}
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'TAGS — The Apartment Guys System',
            url: 'https://www.tagyourproject.com',
            logo: 'https://www.tagyourproject.com/tags-logo.jpg',
            description: 'TAGS generates professional Scopes of Work for property maintenance and home repairs — in seconds, from any device.',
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
          For Property Managers
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight mb-6">
          Professional Maintenance Scopes<br />
          <span style={{ color: 'oklch(0.57 0.135 183)' }}>for Property Managers</span>
        </h1>

        <p className="text-xl leading-relaxed mb-8 max-w-3xl mx-auto" style={{ color: 'oklch(0.65 0.02 252)' }}>
          Manage repairs across multiple units without scope disputes and surprise invoices. TAGS generates a professional Scope of Work before the first contractor sets foot on-site — so every bid comes back on the same defined project.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
          <TrackingLink
            href="/register/pm"
            eventName="signup_click"
            eventParams={{ audience: 'pm' }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-150 active:scale-[0.98]"
            style={{ background: 'oklch(0.57 0.135 183)' }}
          >
            Start Free — First 3 SOWs Free →
          </TrackingLink>
          <Link href="/samples"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all duration-150"
            style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.30 0.08 183)', color: 'oklch(0.72 0.12 183)' }}>
            See Sample SOWs →
          </Link>
        </div>
        <p className="text-sm font-bold" style={{ color: 'oklch(0.78 0.16 75)' }}>
          ✦ First 3 Scopes Free Per Property · No Credit Card Required · Then $50/month Per Property
        </p>
      </section>

      {/* PAIN POINTS */}
      <section className="px-6 md:px-12 py-16" style={{ background: 'oklch(0.11 0.025 252)', borderTop: '1px solid oklch(0.18 0.022 252)', borderBottom: '1px solid oklch(0.18 0.022 252)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The problems TAGS was built to solve</h2>
            <p className="text-lg" style={{ color: 'oklch(0.60 0.025 252)' }}>Every property manager knows these scenarios.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '📈',
                title: 'Scope creep',
                body: 'A contractor starts on a plumbing repair and surfaces three additional items you weren\'t budgeting for. Without a defined scope in hand before work begins, you have no baseline to push back against.',
              },
              {
                icon: '🧾',
                title: 'Invoice disputes',
                body: 'The invoice arrives and it doesn\'t match the conversation you had. Without documented scope, it\'s your word against theirs. TAGS gives every job a written record before the first person shows up.',
              },
              {
                icon: '🍎',
                title: 'Apples vs. oranges bids',
                body: 'Three contractors bid on the same repair — but each one defines the job differently. You can\'t compare the numbers because they\'re not quoting the same work. TAGS ensures every bid starts from the same document.',
              },
            ].map(card => (
              <div key={card.title} className="rounded-2xl p-6"
                style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
                <div className="text-3xl mb-4">{card.icon}</div>
                <h3 className="text-lg font-bold text-white mb-3">{card.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.60 0.025 252)' }}>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 md:px-12 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>How it works</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">From photo to professional SOW in 60 seconds</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-5">
          {[
            {
              step: '01',
              icon: '📸',
              title: 'Photo + description',
              body: 'Photograph the problem. Write a plain-language description. Upload from any device — phone, tablet, or desktop.',
            },
            {
              step: '02',
              icon: '📋',
              title: 'AI generates the SOW',
              body: 'TAGS returns a full 7-section professional Scope of Work in under 60 seconds — ready to share.',
            },
            {
              step: '03',
              icon: '📤',
              title: 'Share with contractors',
              body: 'Send the same scope to every vendor you contact. Everyone quotes the same defined project.',
            },
            {
              step: '04',
              icon: '✅',
              title: 'Apples-to-apples bids',
              body: 'Compare proposals against one consistent baseline. Identify differences. Make decisions with confidence.',
            },
          ].map(card => (
            <div key={card.step} className="rounded-2xl p-5 relative overflow-hidden"
              style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
              <div className="absolute top-2 right-3 text-5xl font-black opacity-10 select-none" style={{ color: 'oklch(0.57 0.135 183)' }}>{card.step}</div>
              <div className="text-2xl mb-3">{card.icon}</div>
              <h3 className="text-sm font-semibold text-white mb-2">{card.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'oklch(0.60 0.025 252)' }}>{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-6 md:px-12 py-20" style={{ background: 'oklch(0.15 0.025 252)' }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>Benefits</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Consistent documentation across every property</h2>
            <ul className="space-y-4">
              {[
                {
                  title: 'Consistent documentation',
                  body: 'Every repair gets a professional written record before work starts. Same format, same sections, every time.',
                },
                {
                  title: 'Faster vendor onboarding',
                  body: 'Send a new contractor a TAGS SOW and they have everything they need to give you an accurate quote — without a site visit for every small repair.',
                },
                {
                  title: 'Defensible scope disputes',
                  body: 'When an invoice doesn\'t match expectations, the SOW is your record of what was agreed. It\'s not about confrontation — it\'s about having documentation that speaks for itself.',
                },
                {
                  title: 'Faster management approvals',
                  body: 'Submit a professional written scope when requesting repair approval instead of a verbal description. Decisions get made faster when the documentation is already professional.',
                },
              ].map(item => (
                <li key={item.title} className="flex items-start gap-4">
                  <span className="mt-1 text-lg shrink-0" style={{ color: 'oklch(0.57 0.135 183)' }}>✓</span>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-sm leading-relaxed mt-0.5" style={{ color: 'oklch(0.60 0.025 252)' }}>{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl p-8" style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.30 0.08 183)' }}>
            <div className="text-center mb-6">
              <div className="text-4xl font-black text-white">$50</div>
              <div className="text-sm" style={{ color: 'oklch(0.60 0.025 252)' }}>per month, per property · unlimited SOWs</div>
              <div className="mt-2 text-sm font-bold" style={{ color: 'oklch(0.78 0.16 75)' }}>✦ First 3 SOWs free per property — no credit card</div>
            </div>
            <ul className="space-y-3 mb-8">
              {[
                '3 free SOWs per property — no credit card',
                'Unlimited SOW generation after trial',
                '$50/month per property after free trial',
                'Full 7-section professional format',
                'AI-generated in under 60 seconds',
                'Print or export any SOW',
                'No contractor network required',
              ].map(feat => (
                <li key={feat} className="flex items-center gap-3 text-sm" style={{ color: 'oklch(0.75 0.015 252)' }}>
                  <span style={{ color: 'oklch(0.57 0.135 183)' }}>✓</span> {feat}
                </li>
              ))}
            </ul>
            <TrackingLink
              href="/register/pm"
              eventName="signup_click"
              eventParams={{ audience: 'pm' }}
              className="inline-flex items-center justify-center w-full py-3.5 rounded-xl text-base font-semibold text-white transition-all"
              style={{ background: 'oklch(0.57 0.135 183)' }}
            >
              Start Free →
            </TrackingLink>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-24 max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Questions property managers ask</h2>
        </div>
        <div className="space-y-4">
          {faqItems.map(({ q, a }) => (
            <div key={q} className="rounded-2xl p-6" style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
              <h3 className="text-base font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.60 0.025 252)' }}>{a}</p>
            </div>
          ))}
        </div>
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
