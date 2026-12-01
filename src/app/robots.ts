import type { MetadataRoute } from 'next'
import { canIndex, siteOrigin } from '@/content/metadata'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', disallow: canIndex ? ['/api/'] : '/' },
    sitemap: canIndex ? new URL('/sitemap.xml', siteOrigin).href : undefined,
  }
}
