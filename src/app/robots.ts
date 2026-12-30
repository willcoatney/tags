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
          '/for-contractors',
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
          '/for-contractors',
        ],
      },
    ],
    sitemap: 'https://tagyourproject.com/sitemap.xml',
  }
}
