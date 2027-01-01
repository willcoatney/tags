'use client'
import { useState } from 'react'

const faqs = [
  { q: 'What is a Scope of Work?', a: 'A Scope of Work (SOW) is a professional document describing exactly what work needs to be done — materials, quantities, labor steps, site safety, and cleanup requirements. Contractors use SOWs to build accurate bids. TAGS generates yours from a photo and a plain-English description in about 60 seconds.' },
  { q: 'How accurate are the cost estimates?', a: 'Cost estimates are illustrative planning figures, not contractor quotes. They reflect typical mid-market rates and help you understand what a project should cost before you get bids — so you can spot outliers. Actual costs vary by location, materials, and site conditions. Always get multiple contractor quotes.' },
  { q: 'Do I need to hire a TAGS contractor?', a: 'No. TAGS does not manage a contractor network. You take your TAGS-generated Scope of Work and share it with any contractor you choose — your existing vendors, referrals, or bids from your area. The SOW is yours to use however you like.' },
  { q: 'How is this different from getting a contractor estimate?', a: 'When a contractor writes the scope, they control what gets included — and what gets left out. TAGS gives you an independent, AI-generated starting document before any contractor is involved. That means all your bids are evaluated against the same scope, making comparison straightforward.' },
  { q: 'What types of projects does TAGS support?', a: 'TAGS works for most common residential and multifamily repair and renovation projects: plumbing, roofing, drywall, flooring, painting, HVAC, appliances, windows, doors, and more. If your project type is not yet in our system, describe it in plain language and the AI will generate the best scope it can.' },
  { q: 'Is there a free trial?', a: 'Property Managers get their first 3 Scopes of Work free — no credit card required. Homeowners pay $20 per scope with no subscription. Investors pay $50/month per property with no free trial.' },
]

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="px-6 md:px-12 py-16" style={{ background: '#F8FAFC' }}>
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-center" style={{ color: '#0F172A' }}>Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl overflow-hidden" style={{ border: '1px solid #E2E8F0', background: '#FFFFFF' }}>
              <button
                className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 font-semibold text-base"
                style={{ color: '#0F172A', background: 'transparent', cursor: 'pointer' }}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{faq.q}</span>
                <span className="shrink-0 text-xl font-light" style={{ color: '#0F766E' }}>{open === i ? '−' : '+'}</span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-base leading-relaxed" style={{ color: '#334155', lineHeight: '1.7' }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
