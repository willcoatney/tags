import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'

export const metadata: Metadata = {
  title: 'How to Write a Scope of Work for Home Repairs — TAGS',
  description: "A scope of work defines what gets done, how it gets done, and what it costs — before a single contractor sees your project. Here's what to include.",
  alternates: {
    canonical: 'https://tagyourproject.com/resources/how-to-write-a-scope-of-work',
  },
}

export default function HowToWriteAScopeOfWorkPage() {
  const publishDate = '2026-06-01'

  return (
    <div style={{ background: '#F8FAFC', color: '#334155' }} className="min-h-screen font-sans">

      {/* JSON-LD Article */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'How to Write a Scope of Work for Home Repairs',
            description: "A scope of work defines what gets done, how it gets done, and what it costs — before a single contractor sees your project. Here's what to include.",
            author: {
              '@type': 'Organization',
              name: 'TAGS Editorial Team',
            },
            publisher: {
              '@type': 'Organization',
              name: 'TAGS — The Apartment Guys System',
              url: 'https://tagyourproject.com',
            },
            datePublished: publishDate,
            url: 'https://tagyourproject.com/resources/how-to-write-a-scope-of-work',
          }),
        }}
      />

      <SiteNav />

      {/* ARTICLE */}
      <article className="px-6 md:px-12 pt-16 pb-24 max-w-3xl mx-auto">

        {/* Breadcrumb */}
        <nav className="text-sm mb-8" style={{ color: '#64748B' }}>
          <Link href="/resources" className="hover:underline" style={{ color: '#0F766E' }}>Resources</Link>
          <span className="mx-2">›</span>
          <span>How to Write a Scope of Work for Home Repairs</span>
        </nav>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-6"
          style={{ background: '#F0FDFA', color: '#134E4A', border: '1px solid #CCFBF1' }}>
          All Audiences
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight" style={{ color: '#0F172A' }}>
          How to Write a Scope of Work for Home Repairs
        </h1>

        <p className="text-sm mb-10" style={{ color: '#64748B' }}>
          By TAGS Editorial Team · 7 min read
        </p>

        <div className="space-y-6 text-base leading-relaxed" style={{ color: '#334155', lineHeight: '1.7', fontSize: '17px' }}>

          <p>
            Most home repair projects go sideways before the first nail is driven. The problem usually isn&apos;t the contractor&apos;s skill. It&apos;s the absence of a written document defining exactly what work is being done. A Scope of Work is that document — and for any repair project above a few hundred dollars, it is not optional.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4" style={{ color: '#0F172A' }}>What Is a Scope of Work?</h2>

          <p>
            A Scope of Work (SOW) is a written specification that defines the work to be performed on a project. It answers the fundamental questions: What needs to be done? How should it be done? What materials are required? What does it cost? Who is responsible for what?
          </p>

          <p>
            In construction, a professional SOW is the document that separates a vague verbal agreement — &quot;fix the roof&quot; — from a contract with real legal and practical weight. It tells every contractor exactly what you expect, removes ambiguity, and creates a baseline you can reference if the work deviates from what was agreed.
          </p>

          <p>
            For <Link href="/homeowners" className="underline" style={{ color: '#0F766E' }}>homeowners</Link> and <Link href="/property-managers" className="underline" style={{ color: '#0F766E' }}>property managers</Link> alike, the SOW is the single most powerful document in the repair process. And yet most repairs happen without one.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4" style={{ color: '#0F172A' }}>The 7 Sections Every Professional SOW Needs</h2>

          <p>
            A well-constructed Scope of Work covers every dimension of the repair — from the initial problem statement to what the site should look like after the work is complete. Here are the seven sections that belong in every professional SOW:
          </p>

          <div className="space-y-5 my-8">
            {[
              {
                num: '1',
                title: 'Project Overview',
                body: 'A plain-language summary of the problem and what needs to be accomplished. This section orients anyone who reads the document — contractor, supervisor, or property owner — without requiring them to understand the technical details of the work. A good project overview answers: What is broken or failing? What does the finished job accomplish? What is the general scope?',
              },
              {
                num: '2',
                title: 'Scope of Work (Task List)',
                body: 'A numbered list of every specific task required to complete the repair, written in correct trade sequence. This is the heart of the document. Each item should be specific enough that a contractor can price it individually and perform it without ambiguity. Avoid vague language like "repair as needed" — instead, specify "remove and replace damaged 4×8 section of cement board backer, minimum 2-foot clearance from moisture source."',
              },
              {
                num: '3',
                title: 'Materials Required',
                body: 'An itemized list of materials, including product specifications, quantities, and estimated unit costs where possible. This section tells contractors exactly what you expect them to use — which prevents them from substituting lower-quality materials to protect their margin. It also gives you a basis for auditing material charges on the final invoice.',
              },
              {
                num: '4',
                title: 'Labor Requirements',
                body: 'The trade skills required, estimated crew size, and expected hours on-site. This section helps you evaluate whether a contractor\'s labor pricing is reasonable relative to the scope, and whether they have the right specialized certifications for the work (electrical, plumbing, HVAC, etc.).',
              },
              {
                num: '5',
                title: 'Site Safety Requirements',
                body: 'Job-specific safety protocols — required PPE, hazard controls, ventilation requirements, fall protection, and site access conditions. This section protects both you and the contractor by establishing safety expectations before work begins. It also demonstrates professional documentation standards.',
              },
              {
                num: '6',
                title: 'Cost Estimate',
                body: 'A ballpark total for materials and labor, based on current market rates for the trade and geography. This isn\'t a binding quote — it\'s a sanity check for evaluating contractor bids. If a bid is 70% below the estimate, you need to understand what\'s been left out. If it\'s 50% above, you need to understand what justifies the premium.',
              },
              {
                num: '7',
                title: 'Cleanup & Disposal / Warranty Expectations',
                body: 'Site restoration expectations after work is complete — debris removal, material disposal, final cleaning. Combined with standard warranty language that specifies the minimum warranty period for labor and materials. These are often omitted from verbal agreements, and their absence is where disputes most commonly arise after a job is finished.',
              },
            ].map(section => (
              <div key={section.num} className="rounded-xl p-5"
                style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0"
                    style={{ background: '#F0FDFA', color: '#0F766E' }}>{section.num}</span>
                  <h3 className="text-base font-semibold" style={{ color: '#0F172A' }}>{section.title}</h3>
                </div>
                <p className="text-sm leading-relaxed ml-10" style={{ color: '#334155', lineHeight: '1.7' }}>{section.body}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold mt-10 mb-4" style={{ color: '#0F172A' }}>Common Mistakes Homeowners Make When Scoping Work</h2>

          <p>
            Most homeowners either skip the SOW entirely or write something too vague to be useful. Here are the most common mistakes:
          </p>

          <ul className="space-y-3 ml-4 mt-4">
            {[
              'Using vague language. "Fix the leak" is not a scope. "Remove and replace failed wax ring seal on master bath toilet, test for proper seal, and inspect subfloor for moisture damage" is a scope.',
              'Omitting materials. If you don\'t specify materials, every contractor will choose their preferred (or cheapest) option. You end up comparing bids that assume different quality levels.',
              'Skipping the cost estimate. Without a ballpark, you have no reference point for evaluating bids. The first time a contractor names a number, it anchors your perception — whether that number is reasonable or not.',
              'Not including warranty terms. If you don\'t specify warranty expectations upfront, you have little recourse if work fails within 90 days.',
              'Writing a scope after the contractor has already visited. By the time a contractor has walked your property, they\'ve already formed a scope in their head. If you let them define the work, you\'ve lost control of the baseline.',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 shrink-0" style={{ color: '#EF4444' }}>✗</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-2xl font-bold mt-10 mb-4" style={{ color: '#0F172A' }}>Why Contractors Respond Better to Scoped Jobs</h2>

          <p>
            Professional contractors actually prefer working from a defined scope. When a job is clearly scoped, there&apos;s less risk of misunderstanding, fewer change order conversations, and a cleaner path to payment. Contractors who work with property managers and commercial clients deal with professional SOWs regularly — and they know how to price against one efficiently.
          </p>

          <p>
            When you send a contractor a vague description of a problem, they have to do the scoping work themselves — which takes time, creates inconsistency, and builds in a risk premium to cover the uncertainty. When you send them a defined SOW, they can go straight to pricing. That efficiency often shows up in the bid.
          </p>

          <h2 className="text-2xl font-bold mt-10 mb-4" style={{ color: '#0F172A' }}>How AI Changes the Equation</h2>

          <p>
            Writing a professional SOW used to require construction knowledge, time, and experience. Most homeowners and property managers don&apos;t have all three — which is why most repairs happen without one.
          </p>

          <p>
            TAGS changes that. Describe the problem in plain English, upload a photo, and get a complete 7-section professional Scope of Work in under 60 seconds. The AI understands trade sequencing, material specifications, safety requirements, and cost benchmarks — so you don&apos;t have to.
          </p>

          <p>
            The result is a contractor-ready document from your phone, before you&apos;ve contacted a single vendor. See what TAGS SOWs look like in practice:{' '}
            <Link href="/samples" className="underline" style={{ color: '#0F766E' }}>browse our sample SOWs →</Link>
          </p>

          <div className="rounded-2xl p-6 mt-10"
            style={{ background: '#F0FDFA', border: '1px solid #CCFBF1' }}>
            <p className="text-lg font-bold mb-2" style={{ color: '#0F172A' }}>The bottom line</p>
            <p style={{ color: '#134E4A' }}>
              A professional Scope of Work is the single document that separates an informed repair from a guessing game. Write it before you contact a contractor — or use TAGS to generate one in 60 seconds from your phone.
            </p>
          </div>

        </div>

        <div className="mt-14 pt-8" style={{ borderTop: '1px solid #E2E8F0' }}>
          <Link href="/resources" className="text-sm font-semibold hover:underline" style={{ color: '#0F766E' }}>
            ← Back to Resources
          </Link>
        </div>
      </article>

      <SiteFooter />

    </div>
  )
}
