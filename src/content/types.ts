import type { PortableTextBlock } from 'sanity'

export type Media = {
  _type: 'image'
  alt?: string
  asset?: { _ref: string }
  crop?: { top: number; bottom: number; left: number; right: number }
  hotspot?: { x: number; y: number; height: number; width: number }
}

export type TextItem = { title: string; text: string }
export type SocialLink = { label: string; url: string }
export type Pathway = 'employment' | 'entrepreneurship'
export type PageName = 'home' | 'model' | 'stories' | 'about' | 'writing' | 'partner'

export type PageCopy = {
  heading: string
  intro: string
  sectionHeading?: string
  sectionText?: string
  secondaryHeading?: string
  secondaryText?: string
  items?: TextItem[]
  timeline?: TextItem[]
  image?: Media
  featuredStoryId?: string
}

export type SiteSettings = {
  name: string
  role: string
  founderIntro: string
  portrait?: Media
  publicEmail?: string
  partnerEmail: string
  socials?: SocialLink[]
}

export type Course = {
  _id: string
  title: string
  description: string
  url: string
}

export type Metric = {
  _id: string
  label: string
  value: string
  cohort: string
  definition?: string
  verifiedOn: string
}

export type Cohort = {
  title?: string
  status?: 'open' | 'waitlist' | 'unknown'
  applyUrl?: string
  waitlistUrl?: string
  startsOn?: string
  verifiedOn?: string
  validUntil?: string
  tuition?: { amount: number; scope: string; verifiedOn: string; validUntil: string }
}

export type Story = {
  _id: string
  slug: string
  name: string
  pathway: Pathway
  headline: string
  summary: string
  startingPoint: string
  cohortWork: string
  outcome: string
  quote?: string
  businessName?: string
  image?: Media
  body?: PortableTextBlock[]
  approved?: boolean
}

export type Post = {
  _id: string
  slug: string
  title: string
  summary: string
  publishedAt: string
  tags?: string[]
  image?: Media
  body?: PortableTextBlock[]
}

export type SiteContent = {
  settings: SiteSettings
  cohort?: Cohort
  metrics: Metric[]
  preview: boolean
}

export const pagePaths: Record<PageName, string> = {
  home: '/',
  model: '/ltn-model',
  stories: '/stories',
  about: '/about',
  writing: '/writing',
  partner: '/partner',
}
