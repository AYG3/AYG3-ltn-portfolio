import type { Metadata } from 'next'

export const productionOrigin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')
export const siteOrigin = productionOrigin || process.env.DEPLOY_PRIME_URL || 'http://localhost:3000'
export const canIndex = Boolean(productionOrigin && (!process.env.CONTEXT || process.env.CONTEXT === 'production'))

export function pageMetadata(title: string, description: string, path: string, preview = false, image?: string): Metadata {
  return {
    title,
    description,
    alternates: productionOrigin && !preview ? { canonical: path } : undefined,
    robots: !canIndex || preview ? { index: false, follow: false } : undefined,
    openGraph: {
      title: `${title} | Gilbert Ayoku`,
      description,
      url: path,
      siteName: 'Gilbert Ayoku',
      images: [image ?? '/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Gilbert Ayoku`,
      description,
      images: [image ?? '/opengraph-image'],
    },
  }
}
