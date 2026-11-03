import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

// Everything public is open; the admin area, the wallet page and the API are not for search results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/wallet', '/api/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
