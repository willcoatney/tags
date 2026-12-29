import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/homeowners',
          '/property-managers',
          '/property-investors',
          '/maintenance-professionals',
          '/samples',
          '/samples/',
          '/resources',
          '/resources/',
        ],
        disallow: [
          '/dashboard/',
          '/api/',
          '/register/',
          '/login',
          '/forgot-password',
          '/reset-password',
          '/share/',
        ],
      },
      {
        userAgent: 'OAI-SearchBot',
        allow: [
          '/',
          '/homeowners',
          '/property-managers',
          '/property-investors',
          '/maintenance-professionals',
          '/samples',
          '/samples/',
          '/resources',
          '/resources/',
        ],
        disallow: [
          '/dashboard/',
          '/api/',
          '/share/',
        ],
      },
    ],
    sitemap: 'https://www.tagyourproject.com/sitemap.xml',
  }
}
