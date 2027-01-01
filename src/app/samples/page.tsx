import Link from 'next/link'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'

const SAMPLES = [
  { slug: 'roof-leak-repair', title: 'Roof Leak Repair', icon: '🏠', desc: 'Identify and repair active roof leaks, flashing, and underlayment.' },
  { slug: 'gutter-repair', title: 'Gutter Repair & Replacement', icon: '🌧', desc: '235 LF of 5" K-style seamless aluminum gutters, 6 downspouts, 4 elbows — full itemized scope and cost breakdown.' },
  { slug: 'concrete-repair', title: 'Concrete Repair & Replacement', icon: '🧱', desc: '10×10 ft driveway section with 10 ft lazy curb — includes saw-cut, subgrade prep, pour, and cost breakdown.' },
  { slug: 'bathroom-remodel', title: 'Bathroom Remodel', icon: '🚿', desc: 'Full bathroom renovation including tile, fixtures, and plumbing.' },
  { slug: 'window-repair', title: 'Window Repair & Replacement', icon: '🪟', desc: 'Failed seals, damaged frames, and full window replacement scopes.' },
  { slug: 'plumbing-leak', title: 'Plumbing Leak Repair', icon: '🔧', desc: 'Supply line, drain, and fixture leak diagnosis and repair.' },
  { slug: 'drywall-repair', title: 'Drywall Repair & Painting', icon: '🎨', desc: 'Patch, texture match, prime, and paint damaged drywall sections.' },
  { slug: 'hvac-service', title: 'HVAC Tune-Up & Repair', icon: '❄️', desc: 'Filter replacement, coil cleaning, refrigerant check, and repairs.' },
  { slug: 'flooring-replacement', title: 'Flooring Replacement', icon: '🏗', desc: 'Remove and replace LVP, tile, or carpet in residential spaces.' },
  { slug: 'electrical-outlet', title: 'Electrical Outlet & Panel Work', icon: '⚡', desc: 'Outlet replacement, GFCI install, and panel inspection scopes.' },
]

export const metadata = {
  title: 'Sample Scopes of Work — TAGS',
  description: 'Browse professional Scope of Work examples for common repairs and renovations. See exactly what a TAGS-generated SOW looks like before you start.',
  alternates: {
    canonical: 'https://tagyourproject.com/samples',
  },
}

export default function SamplesPage() {
  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', color: '#334155' }}>
      <SiteNav />

      <div className="max-w-5xl mx-auto px-6 md:px-12 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-5"
            style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
            Sample Scopes of Work
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: '#0F172A' }}>See what a TAGS SOW looks like</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#64748B' }}>
            Every project type. Professional format. Materials, labor, and cost estimate included — in under 60 seconds.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {SAMPLES.map(s => (
            <Link key={s.slug} href={`/samples/${s.slug}`}
              className="rounded-2xl p-6 flex items-start gap-4 transition-all duration-150 hover:shadow-md active:scale-[0.98]"
              style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
              <span className="text-3xl shrink-0">{s.icon}</span>
              <div>
                <h2 className="font-semibold mb-1" style={{ color: '#0F172A' }}>{s.title}</h2>
                <p className="text-sm" style={{ color: '#64748B' }}>{s.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 rounded-2xl p-8 text-center"
          style={{ background: '#F0FDFA', border: '1px solid #CCFBF1' }}>
          <h2 className="text-2xl font-bold mb-2" style={{ color: '#0F172A' }}>Ready for your actual project?</h2>
          <p className="mb-6" style={{ color: '#334155' }}>
            Property managers get 3 free SOWs. Homeowners pay $20 per scope.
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
              Homeowner? Get a SOW — $20 →
            </Link>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}
