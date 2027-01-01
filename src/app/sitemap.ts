import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://tagyourproject.com'
  const now = new Date()

  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/homeowners`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/property-managers`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/property-investors`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/maintenance-professionals`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/samples`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/samples/roof-leak-repair`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/samples/gutter-repair`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/samples/concrete-repair`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/samples/bathroom-remodel`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/samples/window-repair`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/samples/plumbing-leak`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/samples/drywall-repair`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/samples/hvac-service`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/samples/flooring-replacement`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/samples/electrical-outlet`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/resources`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/resources/how-to-compare-contractor-estimates`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/resources/how-to-write-a-scope-of-work`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/resources/standardizing-apartment-maintenance-bids`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/resources/repair-cost-library`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/resources/repair-cost-library/roof-leak-repair`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/resources/repair-cost-library/drywall-repair`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/resources/repair-cost-library/window-repair`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/resources/repair-cost-library/toilet-repair`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/resources/repair-cost-library/pipe-leak-repair`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/resources/repair-cost-library/water-heater-replacement`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/resources/repair-cost-library/door-repair-replacement`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/resources/repair-cost-library/gutter-repair`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/resources/repair-cost-library/flooring-replacement`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/resources/repair-cost-library/painting-make-ready`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
  ]
}
