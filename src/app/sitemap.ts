import type { MetadataRoute } from 'next'
import { canIndex, siteOrigin } from '@/content/metadata'
import { getIndex } from '@/content/repository'
import { pagePaths } from '@/content/types'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!canIndex) return []

  const index = await getIndex()
  return [
    ...Object.values(pagePaths).map((path) => ({ url: new URL(path, siteOrigin).href })),
    ...(index?.stories ?? []).map(({ slug, updatedAt }) => ({
      url: new URL(`/stories/${slug}`, siteOrigin).href, lastModified: updatedAt,
    })),
    ...(index?.posts ?? []).map(({ slug, updatedAt }) => ({
      url: new URL(`/writing/${slug}`, siteOrigin).href, lastModified: updatedAt,
    })),
  ]
}
