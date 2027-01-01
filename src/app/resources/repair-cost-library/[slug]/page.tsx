import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { REPAIR_COSTS, getRepairCostBySlug } from '@/lib/repair-cost-data'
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
    author: {
      '@type': 'Organization',
      name: 'TAGS Editorial Team',
    },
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

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-8">

        {/* BREADCRUMB */}
        <nav className="flex items-center gap-2 text-sm mb-8" style={{ color: 'oklch(0.55 0.02 252)' }}>
          <Link href="/resources" className="hover:underline transition-colors" style={{ color: 'oklch(0.57 0.135 183)' }}>Resources</Link>
          <span>/</span>
          <Link href="/resources/repair-cost-library" className="hover:underline transition-colors" style={{ color: 'oklch(0.57 0.135 183)' }}>Repair Cost Library</Link>
          <span>/</span>
          <span className="truncate max-w-[200px]" style={{ color: 'oklch(0.75 0.015 252)' }}>{entry.category}</span>
        </nav>

        {/* HEADER */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ background: 'oklch(0.20 0.05 183)', color: 'oklch(0.72 0.12 183)', border: '1px solid oklch(0.30 0.08 183)' }}>
              {entry.category}
            </span>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ background: 'oklch(0.18 0.03 252)', color: 'oklch(0.65 0.02 252)', border: '1px solid oklch(0.28 0.02 252)' }}>
              {audienceLabel}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">{entry.title}</h1>
          <p className="text-sm mb-4" style={{ color: 'oklch(0.55 0.02 252)' }}>
            Human-reviewed: {formatDate(entry.reviewedDate)}
          </p>
          <p className="text-base leading-relaxed italic" style={{ color: 'oklch(0.62 0.025 252)' }}>
            {entry.issueDescription}
          </p>
        </header>

        {/* ESTIMATE BANNER */}
        <div className="rounded-2xl p-7 mb-10" style={{ background: 'oklch(0.18 0.06 183)', border: '2px solid oklch(0.40 0.12 183)' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'oklch(0.72 0.12 183)' }}>
            Estimated Cost Range
          </p>
          <p className="text-5xl font-black text-white mb-3">
            {entry.rangeMin} – {entry.rangeMax}
          </p>
          <p className="text-sm" style={{ color: 'oklch(0.70 0.08 183)' }}>
            {entry.disclaimer}
          </p>
        </div>

        {/* SCOPE OF WORK */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-5">Scope of Work</h2>
          <ol className="space-y-3">
            {entry.scope.map((step, i) => (
              <li key={i} className="flex gap-4 rounded-xl p-4"
                style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
                <span className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: 'oklch(0.20 0.05 183)', color: 'oklch(0.72 0.12 183)' }}>
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed pt-0.5" style={{ color: 'oklch(0.75 0.015 252)' }}>{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ESTIMATED MATERIALS */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-5">Estimated Materials</h2>
          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid oklch(0.22 0.022 252)' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: 'oklch(0.20 0.025 252)', borderBottom: '1px solid oklch(0.25 0.022 252)' }}>
                  <th className="px-4 py-3 text-left font-semibold" style={{ color: 'oklch(0.72 0.12 183)' }}>Item</th>
                  <th className="px-4 py-3 text-left font-semibold hidden sm:table-cell" style={{ color: 'oklch(0.72 0.12 183)' }}>Qty</th>
                  <th className="px-4 py-3 text-left font-semibold hidden sm:table-cell" style={{ color: 'oklch(0.72 0.12 183)' }}>Unit Cost</th>
                  <th className="px-4 py-3 text-right font-semibold" style={{ color: 'oklch(0.72 0.12 183)' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {entry.materials.map((mat, i) => (
                  <tr key={i}
                    className={i % 2 === 0 ? '' : ''}
                    style={{ background: i % 2 === 0 ? 'oklch(0.17 0.022 252)' : 'oklch(0.155 0.020 252)', borderBottom: '1px solid oklch(0.20 0.020 252)' }}>
                    <td className="px-4 py-3" style={{ color: 'oklch(0.78 0.015 252)' }}>{mat.item}</td>
                    <td className="px-4 py-3 hidden sm:table-cell" style={{ color: 'oklch(0.60 0.025 252)' }}>{mat.qty}</td>
                    <td className="px-4 py-3 hidden sm:table-cell" style={{ color: 'oklch(0.60 0.025 252)' }}>{mat.unitCost}</td>
                    <td className="px-4 py-3 text-right" style={{ color: 'oklch(0.78 0.015 252)' }}>{mat.total}</td>
                  </tr>
                ))}
                <tr style={{ background: 'oklch(0.20 0.025 252)', borderTop: '2px solid oklch(0.28 0.025 252)' }}>
                  <td className="px-4 py-3 font-bold text-white" colSpan={3}>Materials Subtotal</td>
                  <td className="px-4 py-3 text-right font-bold text-white">
                    {canCompute ? formatDollar(computedMaterialsTotal) : entry.materialsSubtotal}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* LABOR */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-5">Labor</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Trade', value: entry.labor.trade },
              { label: 'Crew', value: entry.labor.crew },
              { label: 'Est. Hours', value: entry.labor.hours },
              { label: 'Labor Subtotal', value: entry.labor.subtotal },
            ].map(item => (
              <div key={item.label} className="rounded-xl p-4"
                style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
                <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'oklch(0.55 0.02 252)' }}>
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ESTIMATED PROJECT COST */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-5">Estimated Project Cost</h2>
          <div className="rounded-2xl overflow-hidden mb-3" style={{ border: '1px solid oklch(0.22 0.022 252)' }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: 'oklch(0.20 0.025 252)', borderBottom: '1px solid oklch(0.25 0.022 252)' }}>
                  <th className="px-4 py-3 text-left font-semibold" style={{ color: 'oklch(0.72 0.12 183)' }}>Component</th>
                  <th className="px-4 py-3 text-right font-semibold" style={{ color: 'oklch(0.72 0.12 183)' }}>Estimate</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ background: 'oklch(0.17 0.022 252)', borderBottom: '1px solid oklch(0.20 0.020 252)' }}>
                  <td className="px-4 py-3" style={{ color: 'oklch(0.75 0.015 252)' }}>Materials</td>
                  <td className="px-4 py-3 text-right" style={{ color: 'oklch(0.75 0.015 252)' }}>
                    {canCompute ? formatDollar(computedMaterialsTotal) : entry.materialsSubtotal}
                  </td>
                </tr>
                {entry.disposal && (
                  <tr style={{ background: 'oklch(0.155 0.020 252)', borderBottom: '1px solid oklch(0.20 0.020 252)' }}>
                    <td className="px-4 py-3" style={{ color: 'oklch(0.75 0.015 252)' }}>Disposal — haul-off of existing material</td>
                    <td className="px-4 py-3 text-right" style={{ color: 'oklch(0.75 0.015 252)' }}>{entry.disposal}</td>
                  </tr>
                )}
                <tr style={{ background: entry.disposal ? 'oklch(0.17 0.022 252)' : 'oklch(0.155 0.020 252)', borderBottom: '2px solid oklch(0.28 0.025 252)' }}>
                  <td className="px-4 py-3" style={{ color: 'oklch(0.75 0.015 252)' }}>Labor</td>
                  <td className="px-4 py-3 text-right" style={{ color: 'oklch(0.75 0.015 252)' }}>
                    {canCompute ? formatDollar(computedLabor) : entry.labor.subtotal}
                  </td>
                </tr>
                <tr style={{ background: 'oklch(0.18 0.06 183)' }}>
                  <td className="px-4 py-3 font-bold text-white text-base">TOTAL (this example)</td>
                  <td className="px-4 py-3 text-right font-bold text-white text-base">
                    {canCompute ? formatDollar(computedTotal) : entry.estimatedTotal}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs italic" style={{ color: 'oklch(0.50 0.02 252)' }}>
            {entry.disclaimer}
          </p>
        </section>

        {/* WHAT'S NOT INCLUDED */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-5">What&apos;s Not Included</h2>
          <ul className="space-y-2">
            {entry.exclusions.map((excl, i) => (
              <li key={i} className="flex items-start gap-3 text-sm"
                style={{ color: 'oklch(0.65 0.025 252)' }}>
                <span className="shrink-0 mt-0.5 text-base" style={{ color: 'oklch(0.55 0.10 30)' }}>✕</span>
                {excl}
              </li>
            ))}
          </ul>
        </section>

        {/* SAMPLE SOW LINK */}
        {entry.sampleSlug && (
          <section className="mb-10">
            <div className="rounded-2xl p-6" style={{ background: 'oklch(0.17 0.022 252)', border: '2px solid oklch(0.40 0.12 183)' }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'oklch(0.57 0.135 183)' }}>
                Full Scope of Work Sample
              </p>
              <h3 className="text-lg font-bold text-white mb-2">
                See the Full TAGS-Generated Scope of Work for {entry.title.split(' — ')[0]}
              </h3>
              <p className="text-sm mb-4" style={{ color: 'oklch(0.60 0.025 252)' }}>
                See the complete TAGS-generated SOW format including site safety, cleanup, and warranty sections.
              </p>
              <Link href={`/samples/${entry.sampleSlug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]"
                style={{ background: 'oklch(0.57 0.135 183)' }}>
                View Sample SOW →
              </Link>
            </div>
          </section>
        )}

        {/* CTA BLOCK */}
        <section className="mb-14 rounded-2xl p-8" style={{ background: 'oklch(0.15 0.025 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
          <h2 className="text-2xl font-bold text-white mb-3">Get a Custom SOW for Your Actual Project</h2>
          {entry.audience === 'pm' ? (
            <p className="text-base mb-6" style={{ color: 'oklch(0.60 0.025 252)' }}>
              Property managers: get a professional, AI-generated Scope of Work for your actual maintenance work order in under 60 seconds. First 3 SOWs free — no credit card required.
            </p>
          ) : (
            <p className="text-base mb-6" style={{ color: 'oklch(0.60 0.025 252)' }}>
              Turn this planning estimate into a professional Scope of Work for your actual project. Upload photos, describe the issue in plain English, and get a contractor-ready document in under 60 seconds.
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/register/pm"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]"
              style={{ background: 'oklch(0.57 0.135 183)' }}>
              Property Managers — First 3 Free →
            </Link>
            {entry.audience !== 'pm' && (
              <>
                <Link href="/register/homeowner"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]"
                  style={{ background: 'oklch(0.45 0.18 250)' }}>
                  Homeowners — $20 per SOW →
                </Link>
                <Link href="/register/investor"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.98]"
                  style={{ border: '1px solid oklch(0.40 0.02 252)', color: 'oklch(0.75 0.015 252)' }}>
                  Investors — $50/month per property →
                </Link>
              </>
            )}
          </div>
        </section>

        {/* RELATED REPAIRS */}
        <section className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">More Repair Estimates</h3>
          <div className="grid md:grid-cols-3 gap-4 mb-5">
            {relatedRepairs.map(r => (
              <Link key={r.slug} href={`/resources/repair-cost-library/${r.slug}`}
                className="rounded-xl p-4 transition-all duration-150 hover:border-[oklch(0.35_0.08_183)]"
                style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full mb-2 inline-block"
                  style={{ background: 'oklch(0.20 0.05 183)', color: 'oklch(0.72 0.12 183)' }}>
                  {r.category}
                </span>
                <p className="font-semibold text-white text-sm mt-1 mb-1 leading-snug">{r.title.split(' — ')[0]}</p>
                <p className="text-xs" style={{ color: 'oklch(0.57 0.135 183)' }}>{r.rangeMin} – {r.rangeMax}</p>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link href="/resources/repair-cost-library" className="text-sm transition-colors hover:underline"
              style={{ color: 'oklch(0.57 0.135 183)' }}>
              View all repair estimates →
            </Link>
          </div>
        </section>

      </div>

      <SiteFooter />
    </div>
  )
}
