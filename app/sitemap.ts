import type { MetadataRoute } from 'next'
import { SITE_URL, SITEMAP_PATHS } from '@/lib/seo'

// The public pages. Individual universe pages (/archive/<id>) are linked from the archive and found from there.
export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PATHS.map((path) => ({
    url: path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    changeFrequency: path === '/' ? 'daily' : 'weekly',
    priority: path === '/' ? 1 : 0.6,
  }))
}
