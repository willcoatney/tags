import { redirect } from 'next/navigation'
import Link from 'next/link'
import ShowcaseTabs from '@/components/ShowcaseTabs'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://tagyourproject.com',
  },
}

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    const admin = createAdminClient()
    const { data: profile } = await admin.from('user_profiles')
      .select('role')
      .eq('id', user.id)
      .single()
    if (profile) {
      redirect(`/dashboard/${profile.role}`)
    }
  }

  return <LandingPage />
}

function LandingPage() {
  return (
    <div style={{ background: 'oklch(0.13 0.022 252)', color: 'oklch(0.96 0.008 252)' }} className="min-h-screen font-sans">

      {/* NAV */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 h-16"
        style={{ background: 'oklch(0.13 0.022 252 / 0.85)', backdropFilter: 'blur(12px)', borderBottom: '1px solid oklch(0.20 0.022 252)' }}>
        <div className="flex items-center gap-2">
          <img src="/tags-logo.jpg" alt="TAGS" className="h-10 max-w-[130px] object-contain rounded-md shrink-0" />
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login"
            className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150"
            style={{ color: 'oklch(0.65 0.02 252)' }}>
            Sign In
          </Link>
          <Link href="/register"
            className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]"
            style={{ background: 'oklch(0.57 0.135 183)' }}>
            Sign Up
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative px-6 md:px-12 pt-24 pb-28 max-w-6xl mx-auto">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-10"
            style={{ background: 'radial-gradient(ellipse, oklch(0.57 0.135 183), transparent 70%)' }} />
        </div>

        <div className="relative text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6"
            style={{ background: 'oklch(0.20 0.05 183)', color: 'oklch(0.72 0.12 183)', border: '1px solid oklch(0.30 0.08 183)' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'oklch(0.57 0.135 183)' }} />
            Before You Hire a Contractor…
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white leading-[1.08] tracking-tight mb-5">
            Tag Your Project.
          </h1>

          <p className="text-2xl font-medium mb-5" style={{ color: 'oklch(0.57 0.135 183)' }}>
            Three contractors. Three different opinions. Three different prices.<br />How do you know what your project really needs?
          </p>

          <p className="text-lg leading-relaxed mb-3 max-w-2xl mx-auto" style={{ color: 'oklch(0.65 0.02 252)' }}>
            TAGS gives you a professional starting Scope of Work — materials, labor, and pricing estimates — before you talk to a single contractor.
          </p>

          <p className="text-base font-semibold mb-10" style={{ color: 'oklch(0.78 0.015 252)' }}>
            You define the work. Contractors price the work.
          </p>

          <div className="flex flex-col gap-3 items-center justify-center">
            <Link href="/register/pm"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-base font-semibold text-white transition-all duration-150 active:scale-[0.98]"
              style={{ background: 'oklch(0.57 0.135 183)' }}>
              Start Free — Property Manager →
            </Link>
            <p className="text-xs font-bold -mt-1" style={{ color: 'oklch(0.78 0.16 75)' }}>
              ✦ Try Your First 3 Scopes Free · No Credit Card Required
            </p>
            <div className="flex flex-col items-center gap-1.5 mt-2">
              <p className="text-xs font-medium uppercase tracking-widest" style={{ color: 'oklch(0.55 0.02 252)' }}>Homeowner?</p>
              <Link href="/register/homeowner"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98]"
                style={{ background: 'oklch(0.45 0.18 250)' }}>
                Get a SOW — $20 →
              </Link>
              <p className="text-xs" style={{ color: 'oklch(0.52 0.02 252)' }}>Forward to any contractor you choose</p>
              <Link href="/samples" className="text-xs mt-1 transition-colors hover:underline" style={{ color: 'oklch(0.48 0.12 250)' }}>
                See a sample SOW first →
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-5 text-xs">
              <Link href="/homeowners" className="hover:underline transition-colors" style={{ color: 'oklch(0.57 0.135 183)' }}>Homeowners →</Link>
              <Link href="/property-managers" className="hover:underline transition-colors" style={{ color: 'oklch(0.57 0.135 183)' }}>Property Managers →</Link>
              <Link href="/property-investors" className="hover:underline transition-colors" style={{ color: 'oklch(0.57 0.135 183)' }}>Investors →</Link>
              <Link href="/maintenance-professionals" className="hover:underline transition-colors" style={{ color: 'oklch(0.57 0.135 183)' }}>Maintenance Pros →</Link>
              <Link href="/resources" className="hover:underline transition-colors" style={{ color: 'oklch(0.57 0.135 183)' }}>Resources →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* COMPETITIVE GUESSING */}
      <section className="px-6 md:px-12 py-16" style={{ background: 'oklch(0.11 0.025 252)', borderTop: '1px solid oklch(0.18 0.022 252)', borderBottom: '1px solid oklch(0.18 0.022 252)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg md:text-xl leading-relaxed mb-5" style={{ color: 'oklch(0.62 0.02 252)' }}>
            You contact three contractors. Each one recommends something different. Each one prices something different.
          </p>
          <div className="mb-6">
            <p className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
              That&apos;s not competitive bidding.
            </p>
            <p className="text-3xl md:text-4xl font-black tracking-tight leading-tight" style={{ color: 'oklch(0.78 0.18 55)' }}>
              That&apos;s competitive guessing.
            </p>
          </div>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: 'oklch(0.65 0.02 252)' }}>
            We believe the person paying for the project should have a clear understanding of the work <strong className="text-white">before</strong> requesting contractor pricing. That&apos;s why we developed TAGS.
          </p>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="px-6 md:px-12 pb-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { stat: '60 sec', label: 'Average generation time' },
            { stat: '7 sections', label: 'Every professional SOW includes' },
            { stat: '5 photos', label: 'Upload per project' },
            { stat: 'Any contractor', label: 'No network required' },
          ].map(item => (
            <div key={item.stat} className="rounded-xl px-4 py-4 text-center"
              style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
              <div className="text-xl font-bold text-white mb-0.5" style={{ color: 'oklch(0.72 0.12 183)' }}>{item.stat}</div>
              <div className="text-xs" style={{ color: 'oklch(0.52 0.02 252)' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK START */}
      <section className="px-6 md:px-12 pb-16 max-w-6xl mx-auto">
        <div className="rounded-2xl p-6 md:p-8 max-w-2xl mx-auto text-center"
          style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.30 0.08 183)' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>
            Get started in seconds
          </p>
          <h3 className="text-xl font-bold text-white mb-2">Who are you getting a scope for?</h3>
          <p className="text-sm mb-6" style={{ color: 'oklch(0.60 0.025 252)' }}>
            Choose your role and we&apos;ll show you how TAGS works for you.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { label: 'Property Manager', href: '/register/pm', icon: '🏢', desc: 'Unlimited SOWs · $50/mo after 3 free' },
              { label: 'Homeowner', href: '/register/homeowner', icon: '🏠', desc: 'Pay per scope · $20/SOW' },
              { label: 'Maintenance Pro', href: '/register/pm', icon: '🔧', desc: 'Generate scopes for approval' },
              { label: 'Property Investor', href: '/register/investor', icon: '📊', desc: 'Build a renovation budget before you close' },
            ].map(card => (
              <Link
                key={card.label}
                href={card.href}
                className="rounded-xl p-4 text-left transition-all duration-150 hover:border-[oklch(0.45_0.10_183)] active:scale-[0.98]"
                style={{ background: 'oklch(0.14 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}
              >
                <div className="text-2xl mb-2">{card.icon}</div>
                <p className="text-sm font-semibold text-white">{card.label}</p>
                <p className="text-xs mt-0.5" style={{ color: 'oklch(0.55 0.02 252)' }}>{card.desc}</p>
              </Link>
            ))}
          </div>
          <p className="text-xs" style={{ color: 'oklch(0.42 0.015 252)' }}>
            No contractor network required. Use TAGS with any contractor you choose.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="px-6 md:px-12 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How it works</h2>
          <p className="text-lg" style={{ color: 'oklch(0.60 0.025 252)' }}>Five steps from photo to informed decision.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {[
            {
              step: '01',
              icon: '📸',
              title: 'Tag your project',
              body: 'Describe the problem in plain English. Upload photos. That\'s it — no contractor jargon required.',
              accent: 'oklch(0.62 0.14 230)',
              bg: 'oklch(0.20 0.05 230)',
            },
            {
              step: '02',
              icon: '📋',
              title: 'Receive your SOW',
              body: 'TAGS generates a professional Scope of Work in under 60 seconds — materials, labor, safety, and cost estimate included.',
              accent: 'oklch(0.57 0.135 183)',
              bg: 'oklch(0.18 0.06 183)',
            },
            {
              step: '03',
              icon: '🔍',
              title: 'Review before you share',
              body: 'Read the scope, estimated costs, and project details. Identify questions or adjustments before any contractor sees it.',
              accent: 'oklch(0.65 0.14 200)',
              bg: 'oklch(0.18 0.06 200)',
            },
            {
              step: '04',
              icon: '📤',
              title: 'Share with contractors',
              body: 'Send the same scope to every contractor you contact. Each one starts from an identical, clearly defined project.',
              accent: 'oklch(0.60 0.16 160)',
              bg: 'oklch(0.18 0.06 160)',
            },
            {
              step: '05',
              icon: '✅',
              title: 'Compare with confidence',
              body: 'Review proposals against the same scope. Identify differences. Make a more informed decision.',
              accent: 'oklch(0.72 0.18 140)',
              bg: 'oklch(0.18 0.07 140)',
            },
          ].map(card => (
            <div key={card.step} className="rounded-2xl p-5 relative overflow-hidden"
              style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
              <div className="absolute top-0 right-0 text-6xl font-black leading-none select-none opacity-[0.07] translate-x-1 -translate-y-1"
                style={{ color: card.accent }}>{card.step}</div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4"
                style={{ background: card.bg }}>
                {card.icon}
              </div>
              <h3 className="text-sm font-semibold text-white mb-1.5">{card.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'oklch(0.60 0.025 252)' }}>{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOW SHOWCASE */}
      <section className="px-6 md:px-12 py-20" style={{ background: 'oklch(0.15 0.025 252)' }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>
              The document that changes everything
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
              A contractor-ready Scope of Work from your phone.
            </h2>
            <p className="text-lg leading-relaxed mb-6" style={{ color: 'oklch(0.60 0.025 252)' }}>
              Most repairs go sideways because nobody defined the scope upfront. TAGS generates a professional Scope of Work from your photos and description — before a single contractor sees the job.
            </p>
            <ul className="space-y-3">
              {[
                'Every contractor quotes on the same defined scope — clearer bids, less back-and-forth',
                'Apples-to-apples comparison across every quote you receive',
                'Built-in cost estimate so you know if a bid is reasonable',
                'Reduce unexpected changes by defining the work upfront.',
                'Every repair documented from day one',
              ].map(item => (
                <li key={item} className="flex items-start gap-3 text-sm" style={{ color: 'oklch(0.75 0.015 252)' }}>
                  <span className="mt-0.5 shrink-0 text-base" style={{ color: 'oklch(0.57 0.135 183)' }}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* SOW preview — tabbed showcase */}
          <ShowcaseTabs />
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="px-6 md:px-12 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Everything in one document</h2>
          <p className="text-lg" style={{ color: 'oklch(0.60 0.025 252)' }}>
            Every TAGS SOW covers all seven sections a licensed contractor needs — project overview, scope, materials, labor, site safety, cleanup, and cost estimate.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: '📋',
              title: 'Project Overview',
              body: 'Professional summary of the repair — what\'s wrong, what needs to happen, and the scope in plain language.',
            },
            {
              icon: '🔨',
              title: 'Scope of Work',
              body: 'Numbered task list in the correct trade sequence. Specific, technical, and actionable from day one.',
              highlight: true,
            },
            {
              icon: '🛒',
              title: 'Materials Required',
              body: 'Itemized materials list with quantities and estimated unit costs. No more contractor guesswork on what to bring.',
            },
            {
              icon: '👷',
              title: 'Labor Requirements',
              body: 'Trade skills required, estimated crew size, and hours. So you know if the bid is reasonable before accepting.',
            },
            {
              icon: '⚠️',
              title: 'Site Safety Requirements',
              body: 'Trade-specific safety requirements for the job — PPE, hazard controls, ventilation, and access conditions. Protects you and the contractor.',
            },
            {
              icon: '💰',
              title: 'Cost Estimate',
              body: 'Ballpark materials + labor total so you can sanity-check every quote you receive. Know before you agree.',
              highlight: true,
            },
            {
              icon: '🧹',
              title: 'Cleanup & Warranty',
              body: 'Site restoration expectations and standard warranty language — built in, every time, no negotiation needed.',
            },
          ].map(feat => (
            <div key={feat.title}
              className="rounded-2xl p-6"
              style={{
                background: feat.highlight ? 'oklch(0.18 0.06 183)' : 'oklch(0.17 0.022 252)',
                border: `1px solid ${feat.highlight ? 'oklch(0.35 0.10 183)' : 'oklch(0.22 0.022 252)'}`,
              }}>
              <div className="text-2xl mb-4">{feat.icon}</div>
              <h3 className="text-base font-semibold text-white mb-2">{feat.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.60 0.025 252)' }}>{feat.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ORIGIN / CREDIBILITY */}
      <section className="px-6 md:px-12 py-20" style={{ background: 'oklch(0.15 0.025 252)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'oklch(0.57 0.135 183)' }}>
            Built from experience. Tested on real projects. Available nationwide.
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">
            Developed in the field.<br />Refined through real projects.
          </h2>
          <p className="text-sm mb-10" style={{ color: 'oklch(0.55 0.02 252)' }}>
            Over 25 years of professional experience in construction, property maintenance, and project management.
          </p>

          <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
            <div className="space-y-5" style={{ color: 'oklch(0.70 0.02 252)' }}>
              <p className="text-lg leading-relaxed">
                TAGS wasn&apos;t created in a boardroom. It was developed from firsthand experience in construction, property maintenance, and project management.
              </p>
              <p className="leading-relaxed">
                Since April 2026, we&apos;ve been using and refining the TAGS approach on real construction and maintenance projects — helping establish clear scopes of work, estimated project costs, and organized starting points <strong className="text-white">before work begins.</strong>
              </p>
              <p className="leading-relaxed">
                From roofing repairs and plumbing to concrete, window leaks, renovations, and general property maintenance, our experience has reinforced one principle:
              </p>
              <div className="rounded-xl p-5" style={{ background: 'oklch(0.18 0.06 183)', border: '1px solid oklch(0.30 0.08 183)' }}>
                <p className="text-lg font-bold text-white leading-snug">
                  A better project starts with a better Scope of Work.
                </p>
              </div>
              <p className="leading-relaxed">
                We&apos;re not asking you to change which contractors you trust. We&apos;re helping you give those contractors a clearer project to price.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-wide mb-4" style={{ color: 'oklch(0.55 0.02 252)' }}>Real project experience across all trade types</p>
              {[
                { icon: '🏠', label: 'Roofing repairs and replacements', note: 'Active leaks, flashing, and underlayment failures' },
                { icon: '🔧', label: 'Plumbing repairs and water intrusion', note: 'Supply lines, drains, and concealed moisture' },
                { icon: '🪟', label: 'Window leaks and exterior repairs', note: 'Failed seals, frame damage, and weather penetration' },
                { icon: '🧱', label: 'Concrete repairs and replacements', note: 'Driveways, walkways, flatwork, and aprons' },
                { icon: '🏗', label: 'Decks, stairs, and structural repairs', note: 'Structural integrity and safety documentation' },
                { icon: '🛋', label: 'Interior renovations and property improvements', note: 'Unit turns, remodels, and multi-trade projects' },
                { icon: '🌧', label: 'Gutters and drainage', note: 'Leaks, sagging, downspout routing, and fascia' },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
                  <span className="text-base shrink-0 mt-0.5">{item.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <p className="text-xs mt-0.5" style={{ color: 'oklch(0.55 0.02 252)' }}>{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="px-6 md:px-12 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>Who TAGS is for</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Built for anyone who manages repair work</h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'oklch(0.60 0.025 252)' }}>
            One tool. Four audiences. Every one of them goes into contractor conversations with a professional document instead of a vague description.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              icon: '🏢',
              role: 'Property Manager',
              price: '$50/month per property · 3 free SOWs to start',
              href: '/register/pm',
              body: 'Managing repairs across multiple units means constant scope disputes and surprise invoices. TAGS gives every job a professional document before the first contractor sets foot on-site — so quotes come back apples-to-apples and scope changes are easier to manage. We\'re not asking you to change the contractors you trust. We\'re helping you give them a clearer project to price.',
              cta: 'Start Free →',
              accent: 'oklch(0.57 0.135 183)',
              bg: 'oklch(0.18 0.06 183)',
              border: 'oklch(0.30 0.08 183)',
            },
            {
              icon: '🏠',
              role: 'Homeowner',
              price: '$20 per SOW · no subscription',
              href: '/register/homeowner',
              body: 'You shouldn\'t need to know contractor terminology to get a fair quote. Describe the problem in plain English, upload a photo, and get a document any contractor can bid on accurately — then share it with whichever contractor you choose.',
              cta: 'Get a SOW — $20 →',
              accent: 'oklch(0.45 0.18 250)',
              bg: 'oklch(0.18 0.06 250)',
              border: 'oklch(0.30 0.10 250)',
            },
            {
              icon: '🔧',
              role: 'Maintenance Professional',
              price: '$50/month per property · same PM account',
              href: '/register/pm',
              body: 'Generate Scopes of Work for internal approval before engaging contractors. Arrive at every vendor conversation with a defined, documented scope already in hand — no more back-and-forth on what the job actually covers.',
              cta: 'Get Started →',
              accent: 'oklch(0.57 0.135 183)',
              bg: 'oklch(0.18 0.06 183)',
              border: 'oklch(0.22 0.022 252)',
            },
            {
              icon: '📊',
              role: 'Property Investor',
              price: '$50/month per property',
              href: '/register/investor',
              body: 'Build a preliminary renovation budget before committing to a property. Get a professional scope and cost estimate on any acquisition target in minutes — from your phone, before you\'ve even made an offer. $50/month per property.',
              cta: 'Get Started →',
              accent: 'oklch(0.57 0.135 183)',
              bg: 'oklch(0.18 0.06 183)',
              border: 'oklch(0.22 0.022 252)',
            },
          ].map(card => (
            <div key={card.role} className="rounded-2xl p-7 flex flex-col"
              style={{ background: 'oklch(0.17 0.022 252)', border: `1px solid ${card.border}` }}>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                  style={{ background: card.bg }}>
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{card.role}</h3>
                  <p className="text-xs mt-0.5" style={{ color: card.accent }}>{card.price}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed flex-1 mb-5" style={{ color: 'oklch(0.62 0.025 252)' }}>{card.body}</p>
              <Link href={card.href}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white self-start transition-all duration-150 active:scale-[0.98]"
                style={{ background: card.accent }}>
                {card.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="px-6 md:px-12 py-20" style={{ background: 'oklch(0.15 0.025 252)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>Pricing</div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple. No surprises.</h2>
            <p className="text-lg" style={{ color: 'oklch(0.60 0.025 252)' }}>
              Property managers pay one flat rate. Homeowners pay per SOW.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* PM Card */}
            <div className="rounded-2xl p-8" style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.30 0.08 183)' }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xl font-bold text-white">Property Manager</p>
                  <p className="text-sm font-semibold mt-1" style={{ color: 'oklch(0.78 0.16 75)' }}>✦ Try Your First 3 Scopes Free</p>
                  <p className="text-xs mt-0.5" style={{ color: 'oklch(0.55 0.02 252)' }}>No credit card required · $50/month per property after trial</p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black text-white">$50</div>
                  <div className="text-xs" style={{ color: 'oklch(0.55 0.02 252)' }}>per month</div>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  '3 free SOWs to start — no credit card required',
                  'Then $50/month per property for unlimited SOWs',
                  'AI-generated in under 60 seconds',
                  'Full 7-section professional format',
                  'Materials, labor, and cost estimate included',
                  'Print or export any SOW',
                  'Full project history',
                ].map(feat => (
                  <li key={feat} className="flex items-center gap-3 text-sm" style={{ color: 'oklch(0.75 0.015 252)' }}>
                    <span style={{ color: 'oklch(0.57 0.135 183)' }}>✓</span> {feat}
                  </li>
                ))}
              </ul>
              <Link href="/register/pm"
                className="inline-flex items-center justify-center w-full py-3 rounded-xl text-sm font-semibold text-white transition-all"
                style={{ background: 'oklch(0.57 0.135 183)' }}>
                Start Free →
              </Link>
            </div>

            {/* Homeowner Card */}
            <div className="rounded-2xl p-8" style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xl font-bold text-white">Homeowner</p>
                  <p className="text-sm mt-1" style={{ color: 'oklch(0.60 0.025 252)' }}>Pay as you go</p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black text-white">$20</div>
                  <div className="text-xs" style={{ color: 'oklch(0.55 0.02 252)' }}>per SOW</div>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  'No subscription required',
                  'Pay only when you need a SOW',
                  'Same professional AI-generated format',
                  'Materials, labor, and cost estimate',
                  'Print or export instantly',
                  'Forward to any contractor you choose',
                ].map(feat => (
                  <li key={feat} className="flex items-center gap-3 text-sm" style={{ color: 'oklch(0.75 0.015 252)' }}>
                    <span style={{ color: 'oklch(0.57 0.135 183)' }}>✓</span> {feat}
                  </li>
                ))}
              </ul>
              <Link href="/register/homeowner"
                className="inline-flex items-center justify-center w-full py-3 rounded-xl text-sm font-semibold text-white transition-all"
                style={{ background: 'oklch(0.45 0.18 250)' }}>
                Get a SOW — $20 →
              </Link>
              <p className="text-xs text-center mt-2" style={{ color: 'oklch(0.52 0.02 252)' }}>Forward to any contractor you choose</p>
              <p className="text-xs text-center mt-1" style={{ color: 'oklch(0.45 0.015 252)' }}>No free trial — pay per scope.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-24 max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'oklch(0.57 0.135 183)' }}>FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Questions we hear most</h2>
        </div>
        <div className="space-y-4">
          {[
            {
              q: 'How does TAGS generate a Scope of Work?',
              a: 'You describe the problem in plain English and upload up to 5 photos. TAGS\'s AI analyzes your submission and returns a professional, contractor-ready Scope of Work in under 60 seconds — covering project overview, numbered tasks, materials, labor, safety, cleanup, and warranty expectations.',
            },
            {
              q: 'Can I forward the SOW to any contractor?',
              a: 'Yes. TAGS gives you the document — who you share it with is entirely your choice. Print it, email it, text it. Your contractors bid on a clearly defined scope, which means fewer surprises and cleaner quotes.',
            },
            {
              q: 'Is there a free trial for property managers?',
              a: 'Yes. Property managers get 3 free Scope of Work generations per property — no credit card required. After your 3rd SOW, the plan is $50/month per property for unlimited SOWs.',
            },
            {
              q: 'How accurate is the cost estimate?',
              a: 'The estimate is a ballpark built from current US national average trade rates and contractor-grade material pricing, adjusted for project type and scope. It\'s designed for sanity-checking quotes — not as a binding number. Actual costs vary by region, labor market, and site conditions. Final pricing is always set by the contractor you hire.',
            },
            {
              q: 'Is my project data secure?',
              a: 'Yes. All data is stored with row-level security — each user can only access their own data. Photos are stored in encrypted cloud storage. We never sell your data.',
            },
            {
              q: 'Can I use TAGS on my phone?',
              a: 'Yes — TAGS is fully mobile-responsive. Upload photos from your camera roll, describe the issue, and get a SOW — all from your phone browser. No app download required.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="rounded-2xl p-6" style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
              <h3 className="text-base font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'oklch(0.60 0.025 252)' }}>{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 md:px-12 py-24 max-w-4xl mx-auto text-center">
        <p className="text-sm font-medium uppercase tracking-widest mb-4" style={{ color: 'oklch(0.57 0.135 183)' }}>Before You Hire a Contractor…</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
          Tag Your Project.
        </h2>
        <p className="text-lg mb-8" style={{ color: 'oklch(0.60 0.025 252)' }}>
          TAGS isn&apos;t here to replace contractors. We&apos;re here to improve the process before contractors get involved.
        </p>

        {/* Our Promise */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10 max-w-3xl mx-auto">
          {[
            'Better scopes.',
            'Clearer expectations.',
            'More consistent estimates.',
            'More informed decisions.',
          ].map(promise => (
            <div key={promise} className="rounded-xl px-4 py-4 text-center" style={{ background: 'oklch(0.17 0.022 252)', border: '1px solid oklch(0.22 0.022 252)' }}>
              <p className="text-sm font-semibold text-white leading-snug">{promise}</p>
            </div>
          ))}
        </div>

        <p className="text-base font-semibold mb-8" style={{ color: 'oklch(0.78 0.015 252)' }}>
          You define the work. Contractors price the work.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/register/pm"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-150 active:scale-[0.98]"
            style={{ background: 'oklch(0.57 0.135 183)' }}>
            Start Free — Property Manager →
          </Link>
          <Link href="/register/homeowner"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-150 active:scale-[0.98]"
            style={{ background: 'oklch(0.45 0.18 250)' }}>
            Homeowner? Get a SOW — $20 →
          </Link>
        </div>
      </section>

      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'TAGS — The Apartment Guys System',
            url: 'https://tagyourproject.com',
            logo: 'https://tagyourproject.com/tags-logo.jpg',
            description: 'TAGS generates professional Scopes of Work and cost estimates for home repairs and property maintenance — before you hire a contractor.',
            contactPoint: {
              '@type': 'ContactPoint',
              email: 'hello@tagyourproject.com',
              contactType: 'customer support',
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'TAGS',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            description: 'AI-powered Scope of Work generator for home repairs and property maintenance.',
            url: 'https://tagyourproject.com',
            offers: [
              {
                '@type': 'Offer',
                name: 'Property Manager Plan',
                price: '50',
                priceCurrency: 'USD',
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  price: '50',
                  priceCurrency: 'USD',
                  unitText: 'month',
                },
              },
              {
                '@type': 'Offer',
                name: 'Homeowner Pay-Per-SOW',
                price: '20',
                priceCurrency: 'USD',
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  price: '20',
                  priceCurrency: 'USD',
                  unitText: 'SOW',
                },
              },
            ],
          }),
        }}
      />

      {/* FOOTER */}
      <footer className="px-6 md:px-12 py-8" style={{ borderTop: '1px solid oklch(0.20 0.022 252)' }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/tags-logo.jpg" alt="TAGS" className="h-7 max-w-[90px] object-contain rounded-sm" />
            <span className="text-sm" style={{ color: 'oklch(0.38 0.015 252)' }}>— Your Project. Professionally Defined.</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/login" className="text-sm transition-colors duration-150" style={{ color: 'oklch(0.45 0.015 252)' }}>Sign In</Link>
            <Link href="/homeowners" className="text-sm transition-colors duration-150" style={{ color: 'oklch(0.45 0.015 252)' }}>Homeowners</Link>
            <Link href="/property-managers" className="text-sm transition-colors duration-150" style={{ color: 'oklch(0.45 0.015 252)' }}>Property Managers</Link>
            <Link href="/property-investors" className="text-sm transition-colors duration-150" style={{ color: 'oklch(0.45 0.015 252)' }}>Investors</Link>
            <Link href="/maintenance-professionals" className="text-sm transition-colors duration-150" style={{ color: 'oklch(0.45 0.015 252)' }}>Maintenance Pros</Link>
            <Link href="/resources" className="text-sm transition-colors duration-150" style={{ color: 'oklch(0.45 0.015 252)' }}>Resources</Link>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-6 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: '1px solid oklch(0.17 0.022 252)' }}>
          <p className="text-xs" style={{ color: 'oklch(0.32 0.015 252)' }}>
            © {new Date().getFullYear()} TAGS — The Apartment Guys System. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="mailto:hello@tagyourproject.com" className="text-xs transition-colors" style={{ color: 'oklch(0.45 0.015 252)' }}>hello@tagyourproject.com</a>
            <Link href="/legal" className="text-xs transition-colors" style={{ color: 'oklch(0.45 0.015 252)' }}>Legal</Link>
            <Link href="/privacy" className="text-xs transition-colors" style={{ color: 'oklch(0.45 0.015 252)' }}>Privacy</Link>
            <Link href="/terms" className="text-xs transition-colors" style={{ color: 'oklch(0.45 0.015 252)' }}>Terms</Link>
            <Link href="/accessibility" className="text-xs transition-colors" style={{ color: 'oklch(0.45 0.015 252)' }}>Accessibility</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
