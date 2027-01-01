import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import { getSampleBySlug, SAMPLE_SCOPES } from '@/lib/sample-scopes'
import SOWViewer from '@/components/SOWViewer'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return SAMPLE_SCOPES.map(s => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const sample = getSampleBySlug(params.slug)
  if (!sample) return {}
  return {
    title: `${sample.title} — Sample Scope of Work | TAGS`,
    description: sample.metaDescription,
    alternates: {
      canonical: `https://tagyourproject.com/samples/${params.slug}`,
    },
  }
}

export default function SampleScopePage({ params }: { params: { slug: string } }) {
  const sample = getSampleBySlug(params.slug)
  if (!sample) notFound()

  const otherSamples = SAMPLE_SCOPES.filter(s => s.slug !== params.slug).slice(0, 3)

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', color: '#334155' }}>
      <SiteNav />

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-6" style={{ color: '#64748B' }}>
          <Link href="/samples" className="hover:underline" style={{ color: '#0F766E' }}>← All Samples</Link>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs px-2 py-1 rounded-full font-medium"
              style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
              Sample Scope of Work
            </span>
            <span className="text-xs" style={{ color: '#64748B' }}>{sample.projectType}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: '#0F172A' }}>{sample.title}</h1>
          <div className="rounded-xl p-4" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
            <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: '#64748B' }}>Example project description</p>
            <p className="text-sm italic leading-relaxed" style={{ color: '#334155', lineHeight: '1.7' }}>&ldquo;{sample.exampleDescription}&rdquo;</p>
          </div>
        </div>

        {/* SOW */}
        <div className="rounded-2xl overflow-hidden mb-10" style={{ border: '1px solid #E2E8F0' }}>
          <div className="px-5 py-3 flex items-center gap-2"
            style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: '#0F766E' }} />
            <span className="text-sm font-semibold" style={{ color: '#0F172A' }}>Generated Scope of Work</span>
            <span className="ml-auto text-xs px-2 py-0.5 rounded-full"
              style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
              Sample Only
            </span>
          </div>
          <div className="p-5 md:p-8" style={{ background: '#FFFFFF' }}>
            <SOWViewer text={sample.sow} />
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-2xl p-8 text-center mb-10"
          style={{ background: '#F0FDFA', border: '1px solid #CCFBF1' }}>
          <h2 className="text-2xl font-bold mb-2" style={{ color: '#0F172A' }}>Get a custom scope for your actual project</h2>
          <p className="mb-2" style={{ color: '#334155' }}>
            Upload photos and describe your repair. TAGS generates a professional SOW tailored to your specific project — in under 60 seconds.
          </p>
          <p className="text-sm mb-6" style={{ color: '#64748B' }}>
            Property managers: 3 free SOWs to start. Homeowners: $20 per scope.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/register/pm"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white"
              style={{ background: '#0F766E' }}>
              Start Free — Property Manager →
            </Link>
            <Link href="/register/homeowner"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold transition-all"
              style={{ border: '2px solid #0F766E', color: '#0F766E', background: 'transparent' }}>
              Homeowner SOW — $20 →
            </Link>
          </div>
        </div>

        {/* Other samples */}
        {otherSamples.length > 0 && (
          <div>
            <h3 className="text-base font-semibold mb-3" style={{ color: '#0F172A' }}>More sample scopes</h3>
            <div className="grid md:grid-cols-3 gap-3">
              {otherSamples.map(s => (
                <Link key={s.slug} href={`/samples/${s.slug}`}
                  className="rounded-xl p-4 transition-all duration-150 hover:shadow-sm"
                  style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                  <p className="font-medium text-sm mb-1" style={{ color: '#0F172A' }}>{s.title}</p>
                  <p className="text-xs" style={{ color: '#64748B' }}>{s.projectType}</p>
                </Link>
              ))}
            </div>
            <div className="mt-3 text-center">
              <Link href="/samples" className="text-sm hover:underline" style={{ color: '#0F766E' }}>
                View all sample scopes →
              </Link>
            </div>
          </div>
        )}
      </div>
      <SiteFooter />
    </div>
  )
}
