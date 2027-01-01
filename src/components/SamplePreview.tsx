'use client'
import { useState } from 'react'
import Link from 'next/link'

const samples = [
  {
    slug: 'roof-leak-repair',
    label: 'Roof Leak',
    icon: '🏚️',
    title: 'Roof Leak Repair — Active Leak, Flashing & Shingle Replacement',
    context: 'Residential / Multifamily · Generated in 47 seconds',
    overview: 'Active water intrusion through roof at southwest bedroom corner, originating from failed flashing at roof-to-wall transition and approximately 25 SF of damaged asphalt shingles.',
    steps: [
      'Inspect roof surface above reported leak; identify all water entry points',
      'Remove and replace damaged shingles (~25 SF) and failed step flashing',
      'Install ice-and-water shield underlayment at all repaired areas',
    ],
    range: '$500 – $1,200',
  },
  {
    slug: 'drywall-repair',
    label: 'Drywall',
    icon: '🪣',
    title: 'Drywall Repair — Holes, Nail Pops & Texture Match',
    context: 'Apartment Turnover · Generated in 38 seconds',
    overview: 'Multiple holes (2–6 inches), nail pops, and surface damage across living room and hallway walls requiring patching, texture matching, and paint blending prior to tenant move-in.',
    steps: [
      'Cut damaged areas to clean edges; install backing and drywall patch as needed',
      'Apply two to three coats of all-purpose compound; feather edges to existing surface',
      'Sand smooth, match existing texture (knockdown), prime and paint to blend',
    ],
    range: '$250 – $650',
  },
  {
    slug: 'plumbing-leak',
    label: 'Pipe Leak',
    icon: '🚿',
    title: 'Pipe Leak Repair — Supply Lines, P-Trap & Drain Connections',
    context: 'Multifamily Unit · Generated in 41 seconds',
    overview: 'Active leak under kitchen sink originating from corroded supply line at angle stop and failed P-trap gasket. Cabinet floor shows moisture damage consistent with 2–4 week active leak.',
    steps: [
      'Shut off supply at angle stop; remove contents from cabinet; document all damage',
      'Replace both braided supply lines and angle stop shutoff valves',
      'Replace P-trap assembly; reseal drain basket; treat cabinet interior for moisture',
    ],
    range: '$200 – $650',
  },
  {
    slug: 'flooring-replacement',
    label: 'Flooring',
    icon: '🏠',
    title: 'Flooring Replacement — LVP, Carpet Removal & Subfloor Prep',
    context: '3-Bedroom Unit · Generated in 52 seconds',
    overview: 'Full removal of existing carpet and padding across 650 SF of living areas, subfloor inspection and leveling, and installation of luxury vinyl plank flooring with transitions and shoe molding.',
    steps: [
      'Remove carpet, padding, and tack strips; inspect subfloor for high/low spots and moisture',
      'Apply self-leveling compound as needed; install 2mm foam underlayment',
      'Install floating LVP, cut around doors and thresholds; install transitions and shoe molding',
    ],
    range: '$3,500 – $6,500',
  },
]

export function SamplePreview() {
  const [active, setActive] = useState(0)
  const s = samples[active]

  return (
    <section className="px-6 md:px-12 py-16 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-3" style={{ color: '#0F172A' }}>
        See What TAGS Produces
      </h2>
      <p className="text-center text-base mb-8" style={{ color: '#64748B' }}>
        Real AI-generated scopes from photos and plain-English descriptions. Click any repair type.
      </p>

      {/* Tab row */}
      <div className="flex flex-wrap gap-2 justify-center mb-6">
        {samples.map((s, i) => (
          <button
            key={s.slug}
            onClick={() => setActive(i)}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all"
            style={
              active === i
                ? { background: '#0F766E', color: '#FFFFFF', border: '2px solid #0F766E' }
                : { background: '#FFFFFF', color: '#334155', border: '2px solid #E2E8F0' }
            }
          >
            <span>{s.icon}</span>
            {s.label}
          </button>
        ))}
      </div>

      {/* Card */}
      <div className="rounded-2xl overflow-hidden shadow-sm" style={{ border: '1px solid #E2E8F0', background: '#FFFFFF' }}>
        {/* Header */}
        <div className="px-6 py-4" style={{ background: '#F0FDFA', borderBottom: '1px solid #E2E8F0' }}>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full inline-block mb-2"
            style={{ background: '#CCFBF1', color: '#134E4A' }}>
            Sample SOW
          </span>
          <h3 className="font-bold text-lg" style={{ color: '#0F172A' }}>{s.title}</h3>
          <p className="text-sm" style={{ color: '#64748B' }}>{s.context}</p>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#0F766E' }}>
              1. Project Overview
            </p>
            <p className="text-sm leading-relaxed" style={{ color: '#334155', lineHeight: '1.7' }}>
              {s.overview}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#0F766E' }}>
              2. Scope of Work (first 3 steps)
            </p>
            <ol className="list-decimal list-inside space-y-1 text-sm" style={{ color: '#334155' }}>
              {s.steps.map((step, i) => <li key={i}>{step}</li>)}
            </ol>
            <p className="text-sm mt-2 italic" style={{ color: '#94A3B8' }}>
              + more steps, materials list, site safety, cleanup &amp; warranty sections
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          style={{ borderTop: '1px solid #E2E8F0' }}>
          <p className="text-sm font-semibold" style={{ color: '#334155' }}>
            Estimated Range: {s.range}
          </p>
          <Link href={`/samples/${s.slug}`}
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
  )
}
