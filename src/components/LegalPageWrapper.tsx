import Link from 'next/link'
import { SiteFooter } from '@/components/SiteFooter'

const legalLinks = [
  { href: '/terms', label: 'Terms of Service' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/legal/pm-agreement', label: 'Property Manager Agreement' },
  { href: '/legal/homeowner-agreement', label: 'Homeowner Agreement' },
  { href: '/legal/ip-notice', label: 'IP & Copyright' },
  { href: '/legal/disclaimer', label: 'Website Disclaimer' },
  { href: '/legal/cookies', label: 'Cookie Policy' },
  { href: '/legal/esign', label: 'E-Sign & Consent' },
]

interface LegalPageWrapperProps {
  title: string
  updated?: string
  children: React.ReactNode
}

export default function LegalPageWrapper({ title, updated = 'July 2026', children }: LegalPageWrapperProps) {
  return (
    <div style={{ background: '#F8FAFC', color: '#334155' }} className="min-h-screen font-sans">

      {/* NAV */}
      <nav
        className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 h-16"
        style={{
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid #E2E8F0',
        }}
      >
        <Link href="/" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/tags-logo.jpg" alt="TAGS" className="h-11 max-w-[140px] object-contain rounded-md" />
        </Link>
        <Link href="/legal" className="text-sm font-medium hover:underline" style={{ color: '#0F766E' }}>← Legal Center</Link>
      </nav>

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-20 flex flex-col lg:flex-row gap-12">

        {/* SIDEBAR */}
        <aside className="lg:w-56 shrink-0">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#64748B' }}>Legal Documents</p>
          <ul className="space-y-1">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block text-sm py-1.5 px-2 rounded transition-colors hover:underline"
                  style={{ color: '#64748B' }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* CONTENT */}
        <main className="flex-1 min-w-0">
          <h1 className="text-4xl font-bold mb-3" style={{ color: '#0F172A' }}>{title}</h1>
          <p className="text-sm mb-12" style={{ color: '#64748B' }}>Last updated: {updated}</p>
          <div className="space-y-10" style={{ color: '#334155' }}>
            {children}
          </div>
        </main>

      </div>

      <SiteFooter />

    </div>
  )
}
