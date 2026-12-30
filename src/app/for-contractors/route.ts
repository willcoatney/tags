import { NextResponse } from 'next/server'

/**
 * /for-contractors — retired marketplace page (removed 2026-11-09 pivot).
 * Returns 410 Gone so Google stops crawling and drops it from the index.
 * Do not redirect to an unrelated page.
 */
export function GET() {
  return new NextResponse(
    'This page is no longer available. The contractor marketplace feature has been discontinued.',
    {
      status: 410,
      headers: { 'Content-Type': 'text/plain' },
    }
  )
}
