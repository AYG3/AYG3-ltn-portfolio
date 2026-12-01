import 'server-only'

import { cache } from 'react'
import { draftMode } from 'next/headers'
import { sanityClient } from '@/sanity/client'
import {
  coursesQuery, featuredStoryQuery, indexQuery, pageQuery, postQuery, postsQuery, siteQuery, storiesQuery, storyQuery,
} from '@/sanity/queries'
import { defaultCourses, defaultPages, defaultSettings } from './defaults'
import { officialLtnUrl } from './ltn'
import type { Course, PageCopy, PageName, Post, SiteContent, Story } from './types'

export const contentTag = 'portfolio-content'
const draftToken = process.env.SANITY_API_READ_TOKEN

export const getPreview = cache(async () => {
  return Boolean(sanityClient && draftToken && (await draftMode()).isEnabled)
})

async function query<T>(groq: string, params: Record<string, string | boolean> = {}, publishedOnly = false) {
  if (!sanityClient) return undefined

  const preview = !publishedOnly && await getPreview()
  const client = preview ? sanityClient.withConfig({ perspective: 'drafts', token: draftToken }) : sanityClient

  return client.fetch<T>(groq, params, preview ? { cache: 'no-store' } : {
    cache: 'force-cache',
    next: { revalidate: 300, tags: [contentTag] },
  })
}

const pageTypes: Record<PageName, string> = {
  home: 'homePage',
  model: 'modelPage',
  stories: 'storiesPage',
  about: 'aboutPage',
  writing: 'writingPage',
  partner: 'partnerPage',
}

export const getSite = cache(async (): Promise<SiteContent> => {
  const [site, preview] = await Promise.all([
    query<Partial<SiteContent>>(siteQuery),
    getPreview(),
  ])

  return {
    settings: { ...defaultSettings, ...site?.settings },
    cohort: site?.cohort,
    metrics: (site?.metrics ?? []).filter((metric) => (
      metric.label && metric.value && metric.cohort && metric.verifiedOn
    )),
    preview,
  }
})

export const getPage = cache(async (name: PageName): Promise<PageCopy> => {
  const copy = await query<Partial<PageCopy> | null>(pageQuery, { type: pageTypes[name] })
  const defined = Object.fromEntries(Object.entries(copy ?? {}).filter(([, value]) => value !== null))
  return { ...defaultPages[name], ...defined }
})

export async function getCourses() {
  const courses = await query<Course[]>(coursesQuery)
  return (courses ?? defaultCourses).filter((course) => officialLtnUrl(course.url))
}

export async function getStories() {
  const preview = await getPreview()
  return await query<Story[]>(storiesQuery, { preview }) ?? []
}

export const getStory = cache(async (slug: string) => {
  return query<Story | null>(storyQuery, { slug, preview: await getPreview() })
})

export async function getPosts() {
  return await query<Post[]>(postsQuery) ?? []
}

export const getPost = cache(async (slug: string) => query<Post | null>(postQuery, { slug }))

type IndexedItem = { slug: string; updatedAt: string }

export async function getIndex() {
  return await query<{ stories: IndexedItem[]; posts: IndexedItem[] }>(indexQuery, {}, true)
}

export async function getFeaturedStory(id: string) {
  return query<Story | null>(featuredStoryQuery, { id: id.replace(/^drafts\./, ''), preview: await getPreview() })
}
