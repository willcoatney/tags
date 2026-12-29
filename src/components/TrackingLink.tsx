'use client'
import Link from 'next/link'
import { ComponentProps } from 'react'

type Props = ComponentProps<typeof Link> & {
  eventName: string
  eventParams?: Record<string, string>
}

export default function TrackingLink({ eventName, eventParams, onClick, ...props }: Props) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== 'undefined') {
      const w = window as typeof window & { gtag?: (...args: unknown[]) => void }
      if (w.gtag) {
        w.gtag('event', eventName, {
          event_category: 'conversion',
          ...eventParams,
        })
      }
    }
    onClick?.(e)
  }
  return <Link onClick={handleClick} {...props} />
}
