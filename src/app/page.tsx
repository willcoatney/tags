import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import { FAQSection } from '@/components/FAQSection'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://tagyourproject.com',
  },
}

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    const admin = createAdminClient()
    const { data: profile } = await admin.from('user_profiles')
      .select('role')
      .eq('id', user.id)
      .single()
    if (profile) {
      redirect(`/dashboard/${profile.role}`)
    }
  }

  return <LandingPage />
}

function LandingPage() {
  return (
    <div style={{ background: '#F8FAFC', color: '#334155' }} className="min-h-screen font-sans">

      <SiteNav />

      {/* HERO */}
      <section className="px-6 md:px-12 pt-20 pb-16 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-6"
          style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
          AI-Generated Scopes of Work
        </div>
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-5" style={{ color: '#0F172A' }}>
          Before You Hire a Contractor…<br className="hidden md:block" /> TAG Your Project.
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8" style={{ color: '#334155', lineHeight: '1.7' }}>
          Upload photos. Get a professional scope and estimated costs. Compare contractor bids apples to apples.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/register"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-base font-semibold text-white transition-all active:scale-[0.98]"
            style={{ background: '#0F766E' }}>
            Get Started
          </Link>
          <Link href="/samples"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-base font-semibold transition-all active:scale-[0.98]"
            style={{ border: '2px solid #0F766E', color: '#0F766E', background: 'transparent' }}>
            See a Sample Scope
          </Link>
        </div>
      </section>

      {/* AUDIENCE CARDS */}
      <section className="px-6 md:px-12 py-12 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 text-center" style={{ color: '#0F172A' }}>Who Is TAGS For?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { href: '/homeowners', icon: '🏠', label: 'Homeowners', desc: 'Get a professional repair scope before your first contractor call. Know what you need before anyone can upsell you.', cta: '$20 per scope →' },
            { href: '/property-managers', icon: '🏢', label: 'Property Managers', desc: 'Standardize every work order with an AI-generated SOW. First 3 scopes free, then $50/month per property.', cta: 'First 3 free →' },
            { href: '/property-investors', icon: '📊', label: 'Property Investors', desc: 'Evaluate repair costs before acquisition. Get consistent scopes across your portfolio. $50/month per property.', cta: '$50/month per property →' },
            { href: '/maintenance-professionals', icon: '🔧', label: 'Maintenance Pros', desc: 'Use TAGS to scope your own work orders and communicate professionally with property owners.', cta: 'Learn more →' },
          ].map((card) => (
            <Link key={card.href} href={card.href}
              className="flex flex-col p-6 rounded-2xl transition-all duration-150 hover:shadow-md group"
              style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{ background: '#F0FDFA' }}>
                {card.icon}
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ color: '#0F172A' }}>{card.label}</h3>
              <p className="text-sm mb-4 flex-1" style={{ color: '#64748B', lineHeight: '1.6' }}>{card.desc}</p>
              <p className="text-sm font-semibold" style={{ color: '#0F766E' }}>{card.cta}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16" style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="px-6 md:px-12 max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: '#0F172A' }}>How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { n: '1', title: 'Describe & Upload', body: 'Describe the problem in plain language and upload one or more photos of the damage or repair area.' },
              { n: '2', title: 'Generate & Review', body: 'TAGS AI produces a professional 7-section Scope of Work with materials, labor, and estimated costs in about 60 seconds.' },
              { n: '3', title: 'Share & Compare Bids', body: 'Send the scope to your contractors. Every bid is based on the same document — making comparison straightforward.' },
            ].map((step) => (
              <div key={step.n} className="text-center px-4">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4"
                  style={{ background: '#F0FDFA', color: '#0F766E' }}>
                  {step.n}
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: '#0F172A' }}>{step.title}</h3>
                <p className="text-base" style={{ color: '#334155', lineHeight: '1.7' }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLE SCOPE PREVIEW */}
      <section className="px-6 md:px-12 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-3" style={{ color: '#0F172A' }}>See What TAGS Produces</h2>
        <p className="text-center text-base mb-10" style={{ color: '#64748B' }}>A real AI-generated scope from a photo and a plain-English description.</p>
        <div className="rounded-2xl overflow-hidden shadow-sm" style={{ border: '1px solid #E2E8F0', background: '#FFFFFF' }}>
          <div className="px-6 py-4" style={{ background: '#F0FDFA', borderBottom: '1px solid #E2E8F0' }}>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full inline-block mb-2"
              style={{ background: '#CCFBF1', color: '#134E4A' }}>Sample SOW</span>
            <h3 className="font-bold text-lg" style={{ color: '#0F172A' }}>Roof Leak Repair — Active Leak, Flashing & Shingle Replacement</h3>
            <p className="text-sm" style={{ color: '#64748B' }}>Residential / Multifamily · Generated in 47 seconds</p>
          </div>
          <div className="px-6 py-5 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#0F766E' }}>1. Project Overview</p>
              <p className="text-sm leading-relaxed" style={{ color: '#334155', lineHeight: '1.7' }}>
                Active water intrusion through roof at southwest bedroom corner, originating from failed flashing at roof-to-wall transition and approximately 25 SF of damaged asphalt shingles.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#0F766E' }}>2. Scope of Work (first 3 steps)</p>
              <ol className="list-decimal list-inside space-y-1 text-sm" style={{ color: '#334155' }}>
                <li>Inspect roof surface above reported leak; identify all water entry points</li>
                <li>Remove and replace damaged shingles (~25 SF) and failed step flashing</li>
                <li>Install ice-and-water shield underlayment at all repaired areas</li>
              </ol>
              <p className="text-sm mt-2 italic" style={{ color: '#94A3B8' }}>+ 5 more steps, materials list, site safety, cleanup &amp; warranty sections</p>
            </div>
          </div>
          <div className="px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            style={{ borderTop: '1px solid #E2E8F0' }}>
            <p className="text-sm font-semibold" style={{ color: '#334155' }}>Estimated Range: $500 – $1,200</p>
            <Link href="/samples/roof-leak-repair"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold text-white"
              style={{ background: '#0F766E' }}>
              View Full Sample →
            </Link>
          </div>
        </div>
        <div className="text-center mt-6">
          <Link href="/samples" className="text-sm font-medium hover:underline" style={{ color: '#0F766E' }}>
            Browse all sample scopes →
          </Link>
        </div>
      </section>

      {/* CREDIBILITY */}
      <section className="py-12" style={{ background: '#FFFFFF', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="px-6 md:px-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold mb-2" style={{ color: '#0F766E' }}>60s</p>
            <p className="text-base" style={{ color: '#334155' }}>Average time to generate a professional scope</p>
          </div>
          <div>
            <p className="text-4xl font-bold mb-2" style={{ color: '#0F766E' }}>7</p>
            <p className="text-base" style={{ color: '#334155' }}>Sections in every TAGS-generated Scope of Work</p>
          </div>
          <div>
            <p className="text-4xl font-bold mb-2" style={{ color: '#0F766E' }}>$0</p>
            <p className="text-base" style={{ color: '#334155' }}>Cost for property managers to generate their first 3 scopes</p>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="px-6 md:px-12 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-3" style={{ color: '#0F172A' }}>Simple, Transparent Pricing</h2>
        <p className="text-center text-base mb-10" style={{ color: '#64748B' }}>No hidden fees. Pay for what you use.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* PM */}
          <div className="rounded-2xl p-7 flex flex-col" style={{ background: '#FFFFFF', border: '2px solid #0F766E' }}>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full self-start mb-4"
              style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>Most Popular</span>
            <h3 className="font-bold text-lg mb-1" style={{ color: '#0F172A' }}>Property Managers</h3>
            <p className="text-sm mb-4" style={{ color: '#64748B' }}>Per property, monthly</p>
            <p className="text-3xl font-bold mb-1" style={{ color: '#0F172A' }}>$50<span className="text-base font-normal" style={{ color: '#64748B' }}>/month</span></p>
            <p className="text-sm mb-2" style={{ color: '#64748B' }}>per property</p>
            <p className="text-sm font-semibold mb-5" style={{ color: '#0F766E' }}>First 3 scopes free — no credit card required</p>
            <ul className="text-sm space-y-2 mb-6 flex-1" style={{ color: '#334155' }}>
              {['Unlimited scope generation', 'AI photo analysis', 'Cost estimates included', 'Shareable SOW links'].map(f => (
                <li key={f} className="flex items-center gap-2"><span style={{ color: '#0F766E' }}>✓</span>{f}</li>
              ))}
            </ul>
            <Link href="/register/pm"
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold text-white"
              style={{ background: '#0F766E' }}>
              Get Started Free
            </Link>
          </div>
          {/* Homeowner */}
          <div className="rounded-2xl p-7 flex flex-col" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
            <div className="mb-4 h-7" />
            <h3 className="font-bold text-lg mb-1" style={{ color: '#0F172A' }}>Homeowners</h3>
            <p className="text-sm mb-4" style={{ color: '#64748B' }}>Pay per scope</p>
            <p className="text-3xl font-bold mb-1" style={{ color: '#0F172A' }}>$20<span className="text-base font-normal" style={{ color: '#64748B' }}>/scope</span></p>
            <p className="text-sm mb-7" style={{ color: '#64748B' }}>No subscription needed</p>
            <ul className="text-sm space-y-2 mb-6 flex-1" style={{ color: '#334155' }}>
              {['Full 7-section SOW', 'Materials + labor estimates', 'Download and share', 'No account required to preview'].map(f => (
                <li key={f} className="flex items-center gap-2"><span style={{ color: '#0F766E' }}>✓</span>{f}</li>
              ))}
            </ul>
            <Link href="/register/homeowner"
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold transition-all"
              style={{ border: '2px solid #0F766E', color: '#0F766E', background: 'transparent' }}>
              Generate My Scope
            </Link>
          </div>
          {/* Investor */}
          <div className="rounded-2xl p-7 flex flex-col" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
            <div className="mb-4 h-7" />
            <h3 className="font-bold text-lg mb-1" style={{ color: '#0F172A' }}>Property Investors</h3>
            <p className="text-sm mb-4" style={{ color: '#64748B' }}>Per property, monthly</p>
            <p className="text-3xl font-bold mb-1" style={{ color: '#0F172A' }}>$50<span className="text-base font-normal" style={{ color: '#64748B' }}>/month</span></p>
            <p className="text-sm mb-7" style={{ color: '#64748B' }}>per property · no free trial</p>
            <ul className="text-sm space-y-2 mb-6 flex-1" style={{ color: '#334155' }}>
              {['Unlimited scope generation', 'Pre-acquisition cost analysis', 'Portfolio-level reporting', 'Same AI as property managers'].map(f => (
                <li key={f} className="flex items-center gap-2"><span style={{ color: '#0F766E' }}>✓</span>{f}</li>
              ))}
            </ul>
            <Link href="/register/investor"
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold transition-all"
              style={{ border: '2px solid #0F766E', color: '#0F766E', background: 'transparent' }}>
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* REPAIR COST LIBRARY */}
      <section className="px-6 md:px-12 py-12 max-w-5xl mx-auto">
        <div className="rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ background: '#F0FDFA', border: '1px solid #CCFBF1' }}>
          <div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full inline-block mb-3"
              style={{ background: '#CCFBF1', color: '#134E4A' }}>Repair Cost Library</span>
            <h2 className="font-bold text-2xl mb-2" style={{ color: '#0F172A' }}>What Does It Actually Cost to Fix?</h2>
            <p className="text-base" style={{ color: '#334155' }}>Browse itemized planning estimates for 10 common repairs — roof leaks, toilets, flooring, water heaters, and more.</p>
          </div>
          <Link href="/resources/repair-cost-library"
            className="shrink-0 inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white"
            style={{ background: '#0F766E' }}>
            Browse Estimates →
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* FINAL CTA */}
      <section className="px-6 md:px-12 py-16 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-4" style={{ color: '#0F172A' }}>Stop guessing. Start scoping.</h2>
        <p className="text-lg mb-8" style={{ color: '#334155', lineHeight: '1.7' }}>
          Know exactly what your project needs before any contractor gets involved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/register"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-base font-semibold text-white transition-all active:scale-[0.98]"
            style={{ background: '#0F766E' }}>
            Get Started →
          </Link>
          <Link href="/resources"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-base font-semibold transition-all"
            style={{ border: '2px solid #0F766E', color: '#0F766E', background: 'transparent' }}>
            Browse Resources
          </Link>
        </div>
      </section>

      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'TAGS — The Apartment Guys System',
            url: 'https://tagyourproject.com',
            logo: 'https://tagyourproject.com/tags-logo.jpg',
            description: 'TAGS generates professional Scopes of Work and cost estimates for home repairs and property maintenance — before you hire a contractor.',
            contactPoint: {
              '@type': 'ContactPoint',
              email: 'hello@tagyourproject.com',
              contactType: 'customer support',
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'TAGS',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            description: 'AI-powered Scope of Work generator for home repairs and property maintenance.',
            url: 'https://tagyourproject.com',
            offers: [
              {
                '@type': 'Offer',
                name: 'Property Manager Plan',
                price: '50',
                priceCurrency: 'USD',
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  price: '50',
                  priceCurrency: 'USD',
                  unitText: 'month',
                },
              },
              {
                '@type': 'Offer',
                name: 'Homeowner Pay-Per-SOW',
                price: '20',
                priceCurrency: 'USD',
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  price: '20',
                  priceCurrency: 'USD',
                  unitText: 'SOW',
                },
              },
            ],
          }),
        }}
      />

      <SiteFooter />

    </div>
  )
}
