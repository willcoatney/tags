import { NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { logError, ErrorCategory, ErrorSeverity } from '@/lib/error-logger'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('ANTHROPIC_API_KEY is not set')
    return new Response(JSON.stringify({ error: 'ANTHROPIC_API_KEY not configured' }), { status: 500 })
  }

  const admin = createAdminClient()

  // Look up user role
  const { data: profile } = await admin
    .from('user_profiles')
    .select('role, organization_id')
    .eq('id', user.id)
    .single()

  const isHomeowner = profile?.role === 'homeowner'

  const { projectId, jobCategory, projectType, description, propertyAddress, unitNumber, photoUrls } = await req.json()

  // PM / investor subscription gate
  if (!isHomeowner && profile?.role === 'pm') {
    const { data: org } = await admin
      .from('organizations')
      .select('subscription_status, type')
      .eq('id', profile.organization_id)
      .single()

    if (org?.subscription_status !== 'active') {
      // Investors get no free trial — subscription required from the first SOW
      if (org?.type === 'investor') {
        return new Response(JSON.stringify({
          error: 'An active subscription is required to generate Scopes of Work. Property investors do not have a free trial.',
          code: 'SUBSCRIPTION_REQUIRED',
        }), { status: 402 })
      }

      // PM free trial gate — 3 free SOWs per organization
      const { count } = await admin
        .from('projects')
        .select('id', { count: 'exact', head: true })
        .eq('organization_id', profile.organization_id)
        .not('scope_generated_at', 'is', null)

      if ((count ?? 0) >= 3) {
        return new Response(JSON.stringify({
          error: 'Free trial exhausted. Subscribe to continue generating Scopes of Work.',
          code: 'TRIAL_EXHAUSTED',
        }), { status: 402 })
      }
    }
  }

  // Homeowner payment gate — SOW requires prior payment
  if (isHomeowner && projectId) {
    const { data: project } = await admin
      .from('projects')
      .select('sow_payment_intent_id')
      .eq('id', projectId)
      .single()

    if (!project?.sow_payment_intent_id) {
      return new Response(JSON.stringify({ error: 'Payment required to generate SOW' }), { status: 402 })
    }
  }

  const Anthropic = (await import('@anthropic-ai/sdk')).default
  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

  const photoBlocks = (photoUrls || []).map((url: string) => ({
    type: 'image' as const,
    source: { type: 'url' as const, url },
  }))

  const datePrepared = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const encoder = new TextEncoder()

  // Build the prompt based on role
  const pmPrompt = `You are a professional construction estimator writing a Scope of Work for a multifamily property repair job.

Job Category: ${jobCategory ? jobCategory.replace(/_/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase()) : 'Work Order'}
Trade Type: ${projectType}
Property: ${propertyAddress}${unitNumber ? `\nUnit: ${unitNumber}` : ''}
Issue Description (from property manager): ${description}
Date Prepared: ${datePrepared}

Context by Job Category:
- Work Order: reactive maintenance — focus on fast resolution, minimal disruption
- Capital Project: planned improvement — include phasing notes, spec-grade materials
- Make Ready: between tenants — light touch, efficiency, unit rent-ready checklist mindset
- Occupied Unit: resident in place — coordinate access, protect belongings, minimize noise/dust
- Vacant Turn: full turnover — comprehensive scope, no access restrictions
- Preventive Maintenance: proactive — include inspection checklist and future service interval
- Resident Damage: tenant-caused — document existing damage clearly, note what is beyond normal wear and tear

Generate a professional Scope of Work a licensed contractor can act on immediately. Use this exact structure:

**Date Prepared:** ${datePrepared}

## Project Overview
[2-3 sentences summarizing the job professionally]

## Scope of Work
[Numbered list of specific tasks in order]

## Materials Required
[Bullet list with estimated quantity and unit cost for each item, e.g. "- 12x 4'x8' drywall sheets — ~$15/sheet (~$180)"]

## Labor Requirements
[Trade skills needed, crew size, and estimated hours only — do NOT include cost figures here, those go in Estimated Project Cost]

---

## Estimated Project Cost
| | Ballpark Estimate |
|---|---|
| Materials | $X |
| Labor | $X |
| **TOTAL** | **$X** |

> ⚠️ These figures are ballpark estimates for scoping purposes only — not a quote. Actual costs will vary by market, contractor overhead, and site conditions. Final pricing is set by contractor bids.

## Site Safety Requirements
[Relevant OSHA or safety considerations]

## Cleanup & Disposal
[Debris removal, haul-away, site restoration]

## Warranty Expectations
[Standard warranty language for this type of work]

Rules:
- Write for a licensed contractor, not a homeowner
- Be specific and technical where photos allow
- If photos are unclear, note what contractor should inspect on-site
- Use contractor/trade pricing for materials (not retail), then add 12% to the materials subtotal for waste, overages, and price fluctuation. Round to nearest $5.
- Use these base labor rates by trade ($/hr, US national average, 2025):
  • Plumber: $95/hr | Electrician: $105/hr | HVAC Tech: $100/hr | Drywall/Painter: $65/hr | Flooring: $70/hr | Roofer: $80/hr | General Labor: $55/hr | Carpenter: $75/hr | Landscaper: $50/hr
  Estimate hours from the scope steps, then add 25% to the labor subtotal for mobilization, supervision, and scheduling overhead. Round to nearest $5.
- Present a single ballpark figure — never a range. These are estimates for scoping purposes, not binding quotes. Contractors set their own prices.
- In the Estimated Project Cost: the TOTAL is Materials + Labor. Do not include any profit margin line.
- The Estimated Project Cost table MUST always appear — never omit it`

  const homeownerPrompt = `You are a professional construction estimator writing a Scope of Work for a home repair job.

Trade Type: ${projectType}
Issue Description (from homeowner): ${description}
Date Prepared: ${datePrepared}

Generate a professional Scope of Work a licensed contractor can act on immediately. Use this exact structure:

**Date Prepared:** ${datePrepared}

## Project Overview
[2-3 sentences summarizing the job professionally]

## Scope of Work
[Numbered list of specific tasks in order]

## Materials Required
[Bullet list with estimated quantity and unit cost for each item, e.g. "- 12x 4'x8' drywall sheets — ~$15/sheet (~$180)"]

## Labor Requirements
[Trade skills needed, crew size, and estimated hours only — do NOT include cost figures here, those go in Estimated Project Cost]

---

## Estimated Project Cost
| | Ballpark Estimate |
|---|---|
| Materials | $X |
| Labor | $X |
| **TOTAL** | **$X** |

> ⚠️ These figures are ballpark estimates for scoping purposes only — not a quote. Actual costs will vary by market, contractor overhead, and site conditions. Final pricing is set by the contractor you hire.

## Site Safety Requirements
[Relevant safety considerations]

## Cleanup & Disposal
[Debris removal, haul-away, site restoration]

## Warranty Expectations
[Standard warranty language for this type of work]

Rules:
- Write for a licensed contractor, not a layperson
- Be specific and technical where photos allow
- If photos are unclear, note what contractor should inspect on-site
- Use contractor/trade pricing for materials (not retail), then add 12% to the materials subtotal for waste, overages, and price fluctuation. Round to nearest $5.
- Use these base labor rates by trade ($/hr, US national average, 2025):
  • Plumber: $95/hr | Electrician: $105/hr | HVAC Tech: $100/hr | Drywall/Painter: $65/hr | Flooring: $70/hr | Roofer: $80/hr | General Labor: $55/hr | Carpenter: $75/hr | Landscaper: $50/hr
  Estimate hours from the scope steps, then add 25% to the labor subtotal for mobilization, supervision, and scheduling overhead. Round to nearest $5.
- Present a single ballpark figure — never a range. These are estimates for scoping purposes, not binding quotes. Contractors set their own prices.
- In the Estimated Project Cost: the TOTAL is Materials + Labor. Do not include any profit margin line.
- The Estimated Project Cost table MUST always appear — never omit it`

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const messageStream = anthropic.messages.stream({
          model: 'claude-sonnet-4-6',
          max_tokens: 4000,
          temperature: 0,
          messages: [{
            role: 'user',
            content: [
              ...photoBlocks,
              {
                type: 'text',
                text: isHomeowner ? homeownerPrompt : pmPrompt,
              },
            ],
          }],
        })

        let fullText = ''

        for await (const event of messageStream) {
          if (
            event.type === 'content_block_delta' &&
            event.delta.type === 'text_delta'
          ) {
            fullText += event.delta.text
            controller.enqueue(encoder.encode(event.delta.text))
          }
        }

        // H-02: Save completed SOW to Supabase — check for error
        if (projectId && fullText) {
          const { error: saveErr } = await admin.from('projects').update({
            scope_of_work: fullText,
            scope_generated_at: new Date().toISOString(),
          }).eq('id', projectId)

          if (saveErr) {
            console.error('[SOW] Failed to save to DB:', saveErr)
            void logError(ErrorCategory.DB, 'Failed to save SOW to database', {
              saveErr: saveErr.message, projectId,
            }, { route: '/api/projects/generate-scope', severity: ErrorSeverity.HIGH })
            controller.enqueue(encoder.encode(`\n\n__SOW_SAVE_ERROR__: ${saveErr.message}`))
          }
        }

        controller.close()
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Unknown error'
        console.error('SOW generation error:', message)
        void logError(ErrorCategory.API, 'SOW generation failed', {
          err: message, projectId,
        }, { route: '/api/projects/generate-scope', severity: ErrorSeverity.HIGH })
        controller.enqueue(encoder.encode(`\n\n__SOW_ERROR__: ${message}`))
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
