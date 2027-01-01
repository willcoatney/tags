import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { REPAIR_COSTS, getRepairCostBySlug } from '@/lib/repair-cost-data'
import { SiteNav } from '@/components/SiteNav'
import { SiteFooter } from '@/components/SiteFooter'

export async function generateStaticParams() {
  return REPAIR_COSTS.map(r => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const entry = getRepairCostBySlug(params.slug)
  if (!entry) return {}
  return {
    title: entry.metaTitle,
    description: entry.metaDescription,
    alternates: {
      canonical: `https://tagyourproject.com/resources/repair-cost-library/${params.slug}`,
    },
  }
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

/** Parse a dollar string like "$1,430.00" → 1430. Returns 0 if not parseable. */
function parseDollar(s: string): number {
  const n = parseFloat(s.replace(/[$,]/g, ''))
  return isNaN(n) ? 0 : n
}

/** Return true if the string is a clean dollar amount we can sum */
function isCleanDollar(s: string): boolean {
  return /^\$[\d,]+(\.\d{2})?$/.test(s.trim())
}

/** Format a number as a dollar string with no decimals */
function formatDollar(n: number): string {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
}

export default function RepairCostEntryPage({ params }: { params: { slug: string } }) {
  const entry = getRepairCostBySlug(params.slug)
  if (!entry) notFound()

  const relatedRepairs = REPAIR_COSTS.filter(r => r.slug !== entry.slug).slice(0, 3)

  // Compute totals from line items when all values are clean dollar amounts
  const allMaterialsClean = entry.materials.every(m => isCleanDollar(m.total))
  const laborClean = isCleanDollar(entry.labor.subtotal)
  const disposalClean = !entry.disposal || isCleanDollar(entry.disposal)
  const canCompute = allMaterialsClean && laborClean && disposalClean

  const computedMaterialsTotal = canCompute
    ? entry.materials.reduce((sum, m) => sum + parseDollar(m.total), 0)
    : 0
  const computedDisposal = (canCompute && entry.disposal) ? parseDollar(entry.disposal) : 0
  const computedLabor = canCompute ? parseDollar(entry.labor.subtotal) : 0
  const computedTotal = canCompute ? computedMaterialsTotal + computedDisposal + computedLabor : 0

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: entry.title,
    description: entry.metaDescription,
    url: `https://tagyourproject.com/resources/repair-cost-library/${entry.slug}`,
    datePublished: entry.reviewedDate,
    dateModified: entry.reviewedDate,
    author: { '@type': 'Organization', name: 'TAGS Editorial Team' },
    publisher: {
      '@type': 'Organization',
      name: 'TAGS — The Apartment Guys System',
      url: 'https://tagyourproject.com',
    },
  }

  const audienceLabel = entry.audience === 'pm'
    ? 'Property Managers'
    : entry.audience === 'homeowner'
      ? 'Homeowners'
      : 'Homeowners & Property Managers'

  return (
    <div style={{ background: '#F8FAFC', color: '#334155' }} className="min-h-screen font-sans">

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <SiteNav />

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-8">

        {/* BREADCRUMB */}
        <nav className="flex items-center gap-2 text-sm mb-8" style={{ color: '#64748B' }}>
          <Link href="/resources" className="hover:underline transition-colors" style={{ color: '#0F766E' }}>Resources</Link>
          <span>/</span>
          <Link href="/resources/repair-cost-library" className="hover:underline transition-colors" style={{ color: '#0F766E' }}>Repair Cost Library</Link>
          <span>/</span>
          <span className="truncate max-w-[200px]" style={{ color: '#64748B' }}>{entry.category}</span>
        </nav>

        {/* HEADER */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
              {entry.category}
            </span>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ background: '#F1F5F9', color: '#64748B', border: '1px solid #E2E8F0' }}>
              {audienceLabel}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 leading-tight" style={{ color: '#0F172A' }}>{entry.title}</h1>
          <p className="text-sm mb-4" style={{ color: '#64748B' }}>
            Human-reviewed: {formatDate(entry.reviewedDate)}
          </p>
          <p className="text-base leading-relaxed italic" style={{ color: '#64748B', lineHeight: '1.7' }}>
            {entry.issueDescription}
          </p>
        </header>

        {/* ESTIMATE BANNER */}
        <div className="rounded-2xl p-7 mb-10" style={{ background: '#F0FDFA', border: '2px solid #0F766E' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#0F766E' }}>
            Estimated Cost Range
          </p>
          <p className="text-5xl font-black mb-3" style={{ color: '#0F172A' }}>
            {entry.rangeMin} – {entry.rangeMax}
          </p>
          <p className="text-sm" style={{ color: '#334155' }}>
            {entry.disclaimer}
          </p>
        </div>

        {/* SCOPE OF WORK */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-5" style={{ color: '#0F172A' }}>Scope of Work</h2>
          <ol className="space-y-3">
            {entry.scope.map((step, i) => (
              <li key={i} className="flex gap-4 rounded-xl p-4"
                style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                <span className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: '#F0FDFA', color: '#0F766E' }}>
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed pt-0.5" style={{ color: '#334155', lineHeight: '1.7' }}>{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ESTIMATED MATERIALS */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-5" style={{ color: '#0F172A' }}>Estimated Materials</h2>
          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #E2E8F0' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#F0FDFA', borderBottom: '1px solid #E2E8F0' }}>
                  <th className="px-4 py-3 text-left font-semibold" style={{ color: '#0F766E' }}>Item</th>
                  <th className="px-4 py-3 text-left font-semibold hidden sm:table-cell" style={{ color: '#0F766E' }}>Qty</th>
                  <th className="px-4 py-3 text-left font-semibold hidden sm:table-cell" style={{ color: '#0F766E' }}>Unit Cost</th>
                  <th className="px-4 py-3 text-right font-semibold" style={{ color: '#0F766E' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {entry.materials.map((mat, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#FFFFFF' : '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                    <td className="px-4 py-3" style={{ color: '#334155' }}>{mat.item}</td>
                    <td className="px-4 py-3 hidden sm:table-cell" style={{ color: '#64748B' }}>{mat.qty}</td>
                    <td className="px-4 py-3 hidden sm:table-cell" style={{ color: '#64748B' }}>{mat.unitCost}</td>
                    <td className="px-4 py-3 text-right" style={{ color: '#334155' }}>{mat.total}</td>
                  </tr>
                ))}
                <tr style={{ background: '#F0FDFA', borderTop: '2px solid #CCFBF1' }}>
                  <td className="px-4 py-3 font-bold" colSpan={3} style={{ color: '#0F172A' }}>Materials Subtotal</td>
                  <td className="px-4 py-3 text-right font-bold" style={{ color: '#0F172A' }}>
                    {canCompute ? formatDollar(computedMaterialsTotal) : entry.materialsSubtotal}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* LABOR */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-5" style={{ color: '#0F172A' }}>Labor</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Trade', value: entry.labor.trade },
              { label: 'Crew', value: entry.labor.crew },
              { label: 'Est. Hours', value: entry.labor.hours },
              { label: 'Labor Subtotal', value: entry.labor.subtotal },
            ].map(item => (
              <div key={item.label} className="rounded-xl p-4"
                style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#64748B' }}>
                  {item.label}
                </p>
                <p className="text-sm font-semibold" style={{ color: '#0F172A' }}>{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ESTIMATED PROJECT COST */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-5" style={{ color: '#0F172A' }}>Estimated Project Cost</h2>
          <div className="rounded-2xl overflow-hidden mb-3" style={{ border: '1px solid #E2E8F0' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: '#F0FDFA', borderBottom: '1px solid #E2E8F0' }}>
                  <th className="px-4 py-3 text-left font-semibold" style={{ color: '#0F766E' }}>Component</th>
                  <th className="px-4 py-3 text-right font-semibold" style={{ color: '#0F766E' }}>Estimate</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ background: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
                  <td className="px-4 py-3" style={{ color: '#334155' }}>Materials</td>
                  <td className="px-4 py-3 text-right" style={{ color: '#334155' }}>
                    {canCompute ? formatDollar(computedMaterialsTotal) : entry.materialsSubtotal}
                  </td>
                </tr>
                {entry.disposal && (
                  <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                    <td className="px-4 py-3" style={{ color: '#334155' }}>Disposal — haul-off of existing material</td>
                    <td className="px-4 py-3 text-right" style={{ color: '#334155' }}>{entry.disposal}</td>
                  </tr>
                )}
                <tr style={{ background: entry.disposal ? '#FFFFFF' : '#F8FAFC', borderBottom: '2px solid #E2E8F0' }}>
                  <td className="px-4 py-3" style={{ color: '#334155' }}>Labor</td>
                  <td className="px-4 py-3 text-right" style={{ color: '#334155' }}>
                    {canCompute ? formatDollar(computedLabor) : entry.labor.subtotal}
                  </td>
                </tr>
                <tr style={{ background: '#F0FDFA' }}>
                  <td className="px-4 py-3 font-bold text-base" style={{ color: '#0F172A' }}>TOTAL (this example)</td>
                  <td className="px-4 py-3 text-right font-bold text-base" style={{ color: '#0F172A' }}>
                    {canCompute ? formatDollar(computedTotal) : entry.estimatedTotal}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs italic" style={{ color: '#64748B' }}>
            {entry.disclaimer}
          </p>
        </section>

        {/* WHAT'S NOT INCLUDED */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-5" style={{ color: '#0F172A' }}>What&apos;s Not Included</h2>
          <ul className="space-y-2">
            {entry.exclusions.map((excl, i) => (
              <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#334155' }}>
                <span className="shrink-0 mt-0.5 text-base" style={{ color: '#EF4444' }}>✕</span>
                {excl}
              </li>
            ))}
          </ul>
        </section>

        {/* SAMPLE SOW LINK */}
        {entry.sampleSlug && (
          <section className="mb-10">
            <div className="rounded-2xl p-6" style={{ background: '#F0FDFA', border: '2px solid #0F766E' }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#0F766E' }}>
                Full Scope of Work Sample
              </p>
              <h3 className="text-lg font-bold mb-2" style={{ color: '#0F172A' }}>
                See the Full TAGS-Generated Scope of Work for {entry.title.split(' — ')[0]}
              </h3>
              <p className="text-sm mb-4" style={{ color: '#334155' }}>
                See the complete TAGS-generated SOW format including site safety, cleanup, and warranty sections.
              </p>
              <Link href={`/samples/${entry.sampleSlug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]"
                style={{ background: '#0F766E' }}>
                View Sample SOW →
              </Link>
            </div>
          </section>
        )}

        {/* CTA BLOCK */}
        <section className="mb-14 rounded-2xl p-8" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
          <h2 className="text-2xl font-bold mb-3" style={{ color: '#0F172A' }}>Get a Custom SOW for Your Actual Project</h2>
          {entry.audience === 'pm' ? (
            <p className="text-base mb-6" style={{ color: '#334155', lineHeight: '1.7' }}>
              Property managers: get a professional, AI-generated Scope of Work for your actual maintenance work order in under 60 seconds. First 3 SOWs free — no credit card required.
            </p>
          ) : (
            <p className="text-base mb-6" style={{ color: '#334155', lineHeight: '1.7' }}>
              Turn this planning estimate into a professional Scope of Work for your actual project. Upload photos, describe the issue in plain English, and get a contractor-ready document in under 60 seconds.
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
            <Link href="/register/pm"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]"
              style={{ background: '#0F766E' }}>
              Property Managers — First 3 Free →
            </Link>
            {entry.audience !== 'pm' && (
              <>
                <Link href="/register/homeowner"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]"
                  style={{ background: '#0F766E' }}>
                  Homeowners — $20 per SOW →
                </Link>
                <Link href="/register/investor"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.98]"
                  style={{ border: '2px solid #0F766E', color: '#0F766E', background: 'transparent' }}>
                  Investors — $50/month per property →
                </Link>
              </>
            )}
          </div>
        </section>

        {/* RELATED REPAIRS */}
        <section className="mb-6">
          <h3 className="text-lg font-semibold mb-4" style={{ color: '#0F172A' }}>More Repair Estimates</h3>
          <div className="grid md:grid-cols-3 gap-4 mb-5">
            {relatedRepairs.map(r => (
              <Link key={r.slug} href={`/resources/repair-cost-library/${r.slug}`}
                className="rounded-xl p-4 transition-all duration-150 hover:shadow-md"
                style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full mb-2 inline-block"
                  style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
                  {r.category}
                </span>
                <p className="font-semibold text-sm mt-1 mb-1 leading-snug" style={{ color: '#0F172A' }}>{r.title.split(' — ')[0]}</p>
                <p className="text-xs font-semibold" style={{ color: '#0F766E' }}>{r.rangeMin} – {r.rangeMax}</p>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link href="/resources/repair-cost-library" className="text-sm font-medium transition-colors hover:underline"
              style={{ color: '#0F766E' }}>
              View all repair estimates →
            </Link>
          </div>
        </section>

      </div>

      <SiteFooter />
    </div>
  )
}
