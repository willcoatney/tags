import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/SiteFooter'

export const metadata: Metadata = {
  title: 'Resources — TAGS | Home Repair & Contractor Guides',
  description: 'Guides and articles on comparing contractor estimates, writing home repair scopes, and standardizing apartment maintenance bids.',
  alternates: {
    canonical: 'https://tagyourproject.com/resources',
  },
}

const articles = [
  {
    href: '/resources/how-to-compare-contractor-estimates',
    title: 'How to Compare Contractor Estimates',
    description: 'Most homeowners and property managers compare contractor estimates wrong. Here\'s how to get apples-to-apples bids and avoid the most common trap.',
    readTime: '6 min read',
    category: 'Homeowners & PMs',
  },
  {
    href: '/resources/how-to-write-a-scope-of-work',
    title: 'How to Write a Scope of Work for Home Repairs',
    description: 'A scope of work defines what gets done, how it gets done, and what it costs — before a single contractor sees your project. Here\'s what to include.',
    readTime: '7 min read',
    category: 'All Audiences',
  },
  {
    href: '/resources/standardizing-apartment-maintenance-bids',
    title: 'How to Standardize Apartment Maintenance Bids',
    description: 'Property managers who standardize their maintenance scopes reduce invoice disputes, speed up approvals, and get better contractor relationships.',
    readTime: '7 min read',
    category: 'Property Managers',
  },
]

export default function ResourcesPage() {
  return (
    <div style={{ background: 'oklch(0.13 0.022 252)', color: 'oklch(0.96 0.008 252)' }} className="min-h-screen font-sans">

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

      {/* HEADER */}
      <section className="px-6 md:px-12 pt-20 pb-14 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6"
          style={{ background: 'oklch(0.20 0.05 183)', color: 'oklch(0.72 0.12 183)', border: '1px solid oklch(0.30 0.08 183)' }}>
          Resources
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-5">Home Repair &amp; Contractor Guides</h1>
        <p className="text-xl max-w-2xl" style={{ color: 'oklch(0.60 0.025 252)' }}>
          Practical guides on comparing contractor estimates, writing professional scopes of work, and standardizing maintenance documentation — plus our new Repair Cost Library with itemized planning estimates.
        </p>
      </section>

      {/* REPAIR COST LIBRARY FEATURED CARD */}
      <section className="px-6 md:px-12 pb-8 max-w-5xl mx-auto">
        <Link
          href="/resources/repair-cost-library"
          className="block rounded-2xl p-6 md:p-8 transition-all duration-150 hover:border-[oklch(0.50_0.14_183)]"
          style={{ background: 'oklch(0.17 0.04 183)', border: '2px solid oklch(0.38 0.10 183)' }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ background: 'oklch(0.57 0.135 183)', color: 'white' }}>
                  New
                </span>
                <span className="text-xs font-medium" style={{ color: 'oklch(0.72 0.12 183)' }}>Repair Cost Library</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Repair Cost Library</h2>
              <p className="text-base" style={{ color: 'oklch(0.72 0.10 183)' }}>
                Planning estimates for 10 common repairs — roof leaks, toilets, flooring, water heaters, and more. Itemized materials, labor, and total cost with real scope.
              </p>
            </div>
            <div className="shrink-0">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: 'oklch(0.57 0.135 183)' }}>
                Browse cost estimates →
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* ARTICLE CARDS */}
      <section className="px-6 md:px-12 pb-24 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map(article => (
            <Link
              key={article.href}
              href={article.href}
              className="rounded-2xl p-6 flex flex-col transition-all duration-150 hover:border-[oklch(0.45_0.10_183)]"
              style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ background: 'oklch(0.20 0.05 183)', color: 'oklch(0.72 0.12 183)', border: '1px solid oklch(0.30 0.08 183)' }}>
                  {article.category}
                </span>
                <span className="text-xs" style={{ color: 'oklch(0.50 0.02 252)' }}>{article.readTime}</span>
              </div>
              <h2 className="text-lg font-bold text-white mb-3 leading-snug flex-1">{article.title}</h2>
              <p className="text-sm leading-relaxed mb-5" style={{ color: 'oklch(0.60 0.025 252)' }}>{article.description}</p>
              <span className="text-sm font-semibold" style={{ color: 'oklch(0.57 0.135 183)' }}>Read article →</span>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />

    </div>
  )
}
