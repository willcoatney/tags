import Link from 'next/link'

export function SiteNav() {
  return (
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
        <img src="/tags-logo.jpg" alt="TAGS — The Apartment Guys System" className="h-11 max-w-[140px] object-contain rounded-md" />
      </Link>
      <div className="flex items-center gap-3">
        <Link href="/login" className="px-4 py-2 rounded-lg text-sm font-medium transition-colors" style={{ color: '#64748B' }}>
          Sign In
        </Link>
        <Link href="/register" className="px-5 py-2 rounded-lg text-sm font-semibold text-white transition-all active:scale-[0.98]" style={{ background: '#0F766E' }}>
          Sign Up
        </Link>
      </div>
    </nav>
  )
}
