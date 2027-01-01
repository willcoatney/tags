import type { Metadata } from 'next'
import Link from 'next/link'
import { REPAIR_COSTS } from '@/lib/repair-cost-data'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'

export const metadata: Metadata = {
  title: 'Repair Cost Library — Home & Apartment Repair Estimates | TAGS',
  description: 'Browse verified planning estimates for 10 common home repairs — roof leaks, toilets, drywall, water heaters, flooring, and more. Itemized materials and labor.',
  alternates: {
    canonical: 'https://tagyourproject.com/resources/repair-cost-library',
  },
}

export default function RepairCostLibraryPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Repair Cost Library — Home & Apartment Repair Estimates | TAGS',
    description: 'Verified planning estimates for 10 common home and apartment repairs — itemized materials, labor, and real scope.',
    url: 'https://tagyourproject.com/resources/repair-cost-library',
    publisher: {
      '@type': 'Organization',
      name: 'TAGS — The Apartment Guys System',
      url: 'https://tagyourproject.com',
    },
  }

  return (
    <div style={{ background: '#F8FAFC', color: '#334155' }} className="min-h-screen font-sans">

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteNav />

      {/* BREADCRUMB */}
      <div className="px-6 md:px-12 pt-5 max-w-5xl mx-auto">
        <nav className="flex items-center gap-2 text-sm" style={{ color: '#64748B' }}>
          <Link href="/resources" className="hover:underline transition-colors" style={{ color: '#0F766E' }}>Resources</Link>
          <span>/</span>
          <span style={{ color: '#334155' }}>Repair Cost Library</span>
        </nav>
      </div>

      {/* HEADER */}
      <section className="px-6 md:px-12 pt-10 pb-10 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-5"
          style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
          Repair Cost Library
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight" style={{ color: '#0F172A' }}>
          What Does It Actually Cost to Fix?
        </h1>
        <p className="text-xl max-w-2xl" style={{ color: '#64748B' }}>
          Verified planning estimates for common home and apartment repairs — itemized materials, labor, and real scope. Updated January 2027.
        </p>
      </section>

      {/* DISCLAIMER CARD */}
      <section className="px-6 md:px-12 pb-10 max-w-5xl mx-auto">
        <div className="rounded-xl p-5" style={{ background: '#FFF7ED', border: '1px solid #FED7AA' }}>
          <p className="text-sm leading-relaxed" style={{ color: '#92400E' }}>
            <strong>⚠️ Planning estimates only.</strong> All estimates on this page are illustrative planning figures, not contractor quotes. Actual costs vary by location, materials, regional labor rates, and site conditions. Always get multiple contractor quotes before committing to a project.
          </p>
        </div>
      </section>

      {/* REPAIR CARD GRID */}
      <section className="px-6 md:px-12 pb-20 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-5">
          {REPAIR_COSTS.map(entry => (
            <Link
              key={entry.slug}
              href={`/resources/repair-cost-library/${entry.slug}`}
              className="rounded-2xl p-6 flex flex-col transition-all duration-150 hover:shadow-md"
              style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}
            >
              {/* Category badge */}
              <div className="mb-4">
                <span className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
                  {entry.category}
                </span>
              </div>
              {/* Title */}
              <h2 className="text-base font-bold mb-2 leading-snug" style={{ color: '#0F172A' }}>{entry.title}</h2>
              {/* Cost range */}
              <p className="text-2xl font-black mb-2" style={{ color: '#0F766E' }}>
                {entry.rangeMin} – {entry.rangeMax}
              </p>
              {/* Issue description — first sentence */}
              <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: '#64748B', lineHeight: '1.6' }}>
                {entry.issueDescription.split('.')[0]}.
              </p>
              {/* CTA */}
              <span className="text-sm font-semibold" style={{ color: '#0F766E' }}>
                See full estimate →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 md:px-12 py-16" style={{ borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0', background: '#F0FDFA' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ color: '#0F172A' }}>These estimates were generated using the TAGS AI engine</h2>
          <p className="text-lg mb-8" style={{ color: '#334155' }}>
            The same tool that generates professional Scopes of Work for property managers and homeowners. Want one for your actual project?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/register/pm"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]"
              style={{ background: '#0F766E' }}>
              Property Managers — First 3 SOWs Free →
            </Link>
            <Link href="/register/homeowner"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-150"
              style={{ border: '2px solid #0F766E', color: '#0F766E', background: 'transparent' }}>
              Homeowners — $20 per SOW →
            </Link>
            <Link href="/register/investor"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-150"
              style={{ border: '2px solid #0F766E', color: '#0F766E', background: 'transparent' }}>
              Investors — $50/month per property →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
