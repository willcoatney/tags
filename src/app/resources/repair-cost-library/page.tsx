import type { Metadata } from 'next'
import Link from 'next/link'
import { REPAIR_COSTS } from '@/lib/repair-cost-data'
import { SiteFooter } from '@/components/SiteFooter'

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
    <div style={{ background: 'oklch(0.13 0.022 252)', color: 'oklch(0.96 0.008 252)' }} className="min-h-screen font-sans">

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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

      {/* BREADCRUMB */}
      <div className="px-6 md:px-12 pt-5 max-w-5xl mx-auto">
        <nav className="flex items-center gap-2 text-sm" style={{ color: 'oklch(0.55 0.02 252)' }}>
          <Link href="/resources" className="hover:underline transition-colors" style={{ color: 'oklch(0.57 0.135 183)' }}>Resources</Link>
          <span>/</span>
          <span style={{ color: 'oklch(0.75 0.015 252)' }}>Repair Cost Library</span>
        </nav>
      </div>

      {/* HEADER */}
      <section className="px-6 md:px-12 pt-10 pb-10 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-5"
          style={{ background: 'oklch(0.20 0.05 183)', color: 'oklch(0.72 0.12 183)', border: '1px solid oklch(0.30 0.08 183)' }}>
          Repair Cost Library
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
          What Does It Actually Cost to Fix?
        </h1>
        <p className="text-xl max-w-2xl" style={{ color: 'oklch(0.60 0.025 252)' }}>
          Verified planning estimates for common home and apartment repairs — itemized materials, labor, and real scope. Updated January 2027.
        </p>
      </section>

      {/* DISCLAIMER CARD */}
      <section className="px-6 md:px-12 pb-10 max-w-5xl mx-auto">
        <div className="rounded-xl p-5" style={{ background: 'oklch(0.18 0.06 183)', border: '1px solid oklch(0.35 0.10 183)' }}>
          <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.80 0.05 183)' }}>
            <strong className="text-white">⚠️ Planning estimates only.</strong> All estimates on this page are illustrative planning figures, not contractor quotes. Actual costs vary by location, materials, regional labor rates, and site conditions. Always get multiple contractor quotes before committing to a project.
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
              className="rounded-2xl p-6 flex flex-col transition-all duration-150 hover:border-[oklch(0.45_0.10_183)]"
              style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}
            >
              {/* Category badge */}
              <div className="mb-4">
                <span className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ background: 'oklch(0.20 0.05 183)', color: 'oklch(0.72 0.12 183)', border: '1px solid oklch(0.30 0.08 183)' }}>
                  {entry.category}
                </span>
              </div>
              {/* Title */}
              <h2 className="text-base font-bold text-white mb-2 leading-snug">{entry.title}</h2>
              {/* Cost range */}
              <p className="text-2xl font-black mb-2" style={{ color: 'oklch(0.72 0.12 183)' }}>
                {entry.rangeMin} – {entry.rangeMax}
              </p>
              {/* Issue description — first sentence */}
              <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: 'oklch(0.60 0.025 252)' }}>
                {entry.issueDescription.split('.')[0]}.
              </p>
              {/* CTA */}
              <span className="text-sm font-semibold" style={{ color: 'oklch(0.57 0.135 183)' }}>
                See full estimate →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 md:px-12 py-16" style={{ borderTop: '1px solid oklch(0.20 0.022 252)', borderBottom: '1px solid oklch(0.20 0.022 252)', background: 'oklch(0.15 0.025 252)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">These estimates were generated using the TAGS AI engine</h2>
          <p className="text-lg mb-8" style={{ color: 'oklch(0.60 0.025 252)' }}>
            The same tool that generates professional Scopes of Work for property managers and homeowners. Want one for your actual project?
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/register/pm"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]"
              style={{ background: 'oklch(0.57 0.135 183)' }}>
              Property Managers — First 3 SOWs Free →
            </Link>
            <Link href="/register/homeowner"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]"
              style={{ background: 'oklch(0.45 0.18 250)' }}>
              Homeowners — $20 per SOW →
            </Link>
            <Link href="/register/investor"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.98]"
              style={{ border: '1px solid oklch(0.40 0.02 252)', color: 'oklch(0.75 0.015 252)' }}>
              Investors — $50/month per property →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
