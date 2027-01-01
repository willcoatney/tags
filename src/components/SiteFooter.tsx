import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="px-6 md:px-12 pt-12 pb-8 mt-16" style={{ borderTop: '1px solid oklch(0.20 0.022 252)', background: 'oklch(0.13 0.022 252)' }}>
      <div className="max-w-6xl mx-auto">

        {/* Top row: logo + tagline left, social right */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          {/* Logo + tagline */}
          <div className="flex flex-col gap-2">
            <Link href="/" className="inline-flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/tags-logo.jpg" alt="TAGS" className="h-8 max-w-[100px] object-contain rounded-md" />
            </Link>
            <p className="text-sm max-w-xs" style={{ color: 'oklch(0.50 0.02 252)' }}>
              Describe the problem. Upload a photo. Get a professional Scope of Work in 60 seconds.
            </p>
            <a
              href="mailto:hello@tagyourproject.com"
              className="text-sm hover:underline transition-colors"
              style={{ color: 'oklch(0.57 0.135 183)' }}
            >
              hello@tagyourproject.com
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-5">
            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@tagyourproject"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TAGS on TikTok"
              className="transition-opacity hover:opacity-70"
              style={{ color: 'oklch(0.55 0.02 252)' }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/company/tags-the-apartment-guys-system/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TAGS on LinkedIn"
              className="transition-opacity hover:opacity-70"
              style={{ color: 'oklch(0.55 0.02 252)' }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom row: nav links + copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6" style={{ borderTop: '1px solid oklch(0.18 0.022 252)' }}>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm" style={{ color: 'oklch(0.48 0.02 252)' }}>
            <Link href="/terms" className="hover:underline transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:underline transition-colors">Privacy</Link>
            <Link href="/samples" className="hover:underline transition-colors">Sample SOWs</Link>
            <Link href="/resources" className="hover:underline transition-colors">Resources</Link>
            <Link href="/resources/repair-cost-library" className="hover:underline transition-colors">Repair Cost Library</Link>
          </div>
          <p className="text-xs" style={{ color: 'oklch(0.38 0.015 252)' }}>
            © 2027 TAGS — The Apartment Guys System
          </p>
        </div>

      </div>
    </footer>
  )
}

export default SiteFooter
