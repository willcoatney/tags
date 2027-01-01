import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'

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
    <div style={{ background: '#F8FAFC', color: '#334155' }} className="min-h-screen font-sans">

      <SiteNav />

      {/* HEADER */}
      <section className="px-6 md:px-12 pt-16 pb-12 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-6"
          style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
          Resources
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-5" style={{ color: '#0F172A' }}>Home Repair &amp; Contractor Guides</h1>
        <p className="text-xl max-w-2xl" style={{ color: '#64748B' }}>
          Practical guides on comparing contractor estimates, writing professional scopes of work, and standardizing maintenance documentation — plus our new Repair Cost Library with itemized planning estimates.
        </p>
      </section>

      {/* REPAIR COST LIBRARY FEATURED CARD */}
      <section className="px-6 md:px-12 pb-8 max-w-5xl mx-auto">
        <Link
          href="/resources/repair-cost-library"
          className="block rounded-2xl p-6 md:p-8 transition-all duration-150 hover:shadow-md"
          style={{ background: '#F0FDFA', border: '2px solid #0F766E' }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
                  style={{ background: '#0F766E' }}>
                  New
                </span>
                <span className="text-xs font-medium" style={{ color: '#0F766E' }}>Repair Cost Library</span>
              </div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: '#0F172A' }}>Repair Cost Library</h2>
              <p className="text-base" style={{ color: '#334155' }}>
                Planning estimates for 10 common repairs — roof leaks, toilets, flooring, water heaters, and more. Itemized materials, labor, and total cost with real scope.
              </p>
            </div>
            <div className="shrink-0">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: '#0F766E' }}>
                Browse cost estimates →
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* ARTICLE CARDS */}
      <section className="px-6 md:px-12 pb-20 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map(article => (
            <Link
              key={article.href}
              href={article.href}
              className="rounded-2xl p-6 flex flex-col transition-all duration-150 hover:shadow-md"
              style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
                  {article.category}
                </span>
                <span className="text-xs" style={{ color: '#64748B' }}>{article.readTime}</span>
              </div>
              <h2 className="text-lg font-bold mb-3 leading-snug flex-1" style={{ color: '#0F172A' }}>{article.title}</h2>
              <p className="text-sm leading-relaxed mb-5" style={{ color: '#64748B', lineHeight: '1.6' }}>{article.description}</p>
              <span className="text-sm font-semibold" style={{ color: '#0F766E' }}>Read article →</span>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />

    </div>
  )
}
