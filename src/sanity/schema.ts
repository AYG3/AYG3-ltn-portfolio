import { defineArrayMember, defineField, defineType } from 'sanity'
import { defaultPages, defaultSettings, modelSteps } from '@/content/defaults'
import { officialLtnUrl } from '@/content/ltn'
import type { PageName } from '@/content/types'
import { apiVersion } from './env'

function shortText(name: string, title: string) {
  return defineField({ name, title, type: 'string', validation: (rule) => rule.required() })
}

function paragraph(name: string, title: string) {
  return defineField({ name, title, type: 'text', rows: 3, validation: (rule) => rule.required() })
}

function imageField(name: string, title: string) {
  return defineField({
    name, title, type: 'image',
    options: { hotspot: true },
    fields: [shortText('alt', 'Alternative text')],
  })
}

const textItem = defineType({
  name: 'textItem',
  title: 'Text item',
  type: 'object',
  fields: [shortText('title', 'Title'), paragraph('text', 'Text')],
})

function textItems(name: string, title: string, count?: number) {
  return defineField({
    name, title, type: 'array', of: [defineArrayMember({ type: 'textItem' })],
    validation: count ? (rule) => rule.required().length(count) : undefined,
  })
}

function pageSection(headingLabel: string, copyLabel: string) {
  return [shortText('sectionHeading', headingLabel), paragraph('sectionText', copyLabel)]
}

function secondarySection(headingLabel: string, copyLabel: string) {
  return [shortText('secondaryHeading', headingLabel), paragraph('secondaryText', copyLabel)]
}

const pageFields = {
  home: [
    ...pageSection('Problem heading', 'Problem copy'),
    ...secondarySection('Model heading', 'Model introduction'),
    defineField({
      name: 'featuredStory', title: 'Featured learner story', type: 'reference', weak: true,
      to: [{ type: 'story' }], options: { filter: 'approved == true' },
    }),
  ],
  model: [
    ...pageSection('Cohort heading', 'Cohort format'),
    textItems('items', 'Three model steps', 3),
    ...secondarySection('Platform heading', 'Platform explanation'),
    imageField('image', 'Approved platform diagram'),
  ],
  stories: [],
  about: [
    ...pageSection('Founding story heading', 'Founding story'),
    textItems('items', 'Product, Engineering, and People'),
    textItems('timeline', 'Career timeline'),
    ...secondarySection('Services heading', 'Services copy'),
  ],
  writing: [],
  partner: [
    ...pageSection('Funding and support heading', 'Funding and support priorities'),
    textItems('items', 'Ways to partner'),
    ...secondarySection('Contact heading', 'Contact introduction'),
  ],
}

const pageDefinitions = {
  home: { name: 'homePage', title: 'Home' },
  model: { name: 'modelPage', title: 'The LTN Model' },
  stories: { name: 'storiesPage', title: 'Stories' },
  about: { name: 'aboutPage', title: 'About' },
  writing: { name: 'writingPage', title: 'Writing' },
  partner: { name: 'partnerPage', title: 'Partner with us' },
} satisfies Record<PageName, { name: string; title: string }>

export const studioPages = Object.values(pageDefinitions)

function initialPage(key: PageName) {
  const copy = defaultPages[key]
  const list = (items?: typeof modelSteps) => items?.map((item, index) => ({
    ...item, _type: 'textItem', _key: `item-${index + 1}`,
  }))

  return { ...copy, items: list(key === 'model' ? modelSteps : copy.items), timeline: list(copy.timeline) }
}

const pages = (Object.keys(pageDefinitions) as PageName[]).map((key) => defineType({
  ...pageDefinitions[key],
  type: 'document',
  fields: [shortText('heading', 'Page heading'), paragraph('intro', 'Introduction'), ...pageFields[key]],
  initialValue: initialPage(key),
  preview: { prepare: () => ({ title: pageDefinitions[key].title }) },
}))

const validEmail = (value?: string) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Enter a valid email address.'

const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  initialValue: defaultSettings,
  fields: [
    shortText('name', 'Founder name'),
    shortText('role', 'Founder role'),
    paragraph('founderIntro', 'Founder introduction'),
    imageField('portrait', 'Founder portrait'),
    defineField({ name: 'publicEmail', title: 'Public email for Gilbert', type: 'string', validation: (rule) => rule.custom(validEmail) }),
    defineField({ name: 'partnerEmail', title: 'Public LTN partnership email', type: 'string', validation: (rule) => rule.required().custom(validEmail) }),
    defineField({
      name: 'socials', title: 'Social links', type: 'array',
      of: [defineArrayMember({
        name: 'socialLink',
        type: 'object',
        fields: [
          shortText('label', 'Label'),
          defineField({ name: 'url', title: 'URL', type: 'url', validation: (rule) => rule.required().uri({ scheme: ['https'] }) }),
        ],
      })],
    }),
  ],
})

function officialLink(name: string, title: string, required = false) {
  return defineField({
    name, title, type: 'url',
    validation: (rule) => (required ? rule.required() : rule)
      .custom((value) => !value || Boolean(officialLtnUrl(value)) || 'Use an HTTPS link on learn-tech-now.world.'),
  })
}

function date(name: string, title: string, required = false) {
  return defineField({ name, title, type: 'date', validation: required ? (rule) => rule.required() : undefined })
}

const currentCohort = defineType({
  name: 'currentCohort',
  title: 'Current cohort',
  type: 'document',
  initialValue: { status: 'unknown' },
  fields: [
    defineField({ name: 'title', title: 'Cohort title', type: 'string' }),
    defineField({
      name: 'status', title: 'Enrollment status', type: 'string',
      options: { list: [
        { title: 'Unconfirmed · show the official catalogue', value: 'unknown' },
        { title: 'Open', value: 'open' },
        { title: 'Waitlist', value: 'waitlist' },
      ] },
      validation: (rule) => rule.required(),
    }),
    officialLink('applyUrl', 'Official application link'),
    officialLink('waitlistUrl', 'Official waitlist link'),
    date('startsOn', 'Start date'),
    date('verifiedOn', 'Verified on'),
    date('validUntil', 'Display through'),
    defineField({
      name: 'tuition', title: 'Optional verified tuition', type: 'object',
      description: 'Show only a current price for a specific course or tier, in Nigerian naira.',
      fields: [
        defineField({ name: 'amount', title: 'Amount in NGN', type: 'number', validation: (rule) => rule.required().integer().min(0) }),
        shortText('scope', 'Course and tier'),
        date('verifiedOn', 'Price verified on', true),
        date('validUntil', 'Price display through', true),
      ],
      validation: (rule) => rule.custom((value) => {
        const price = value as { verifiedOn?: string; validUntil?: string } | undefined
        return !price?.verifiedOn || !price.validUntil || price.validUntil >= price.verifiedOn || 'Enter a date on or after the verification date.'
      }),
    }),
  ],
  validation: (rule) => rule.custom((cohort) => {
    if (!cohort || cohort.status === 'unknown') return true
    if (!cohort.verifiedOn || !cohort.validUntil) return 'Add both verification and display-through dates.'
    if (String(cohort.validUntil) < String(cohort.verifiedOn)) return 'The display-through date must be on or after verification.'
    if (cohort.status === 'open' && !cohort.applyUrl) return 'Add the official application link.'
    if (cohort.status === 'waitlist' && !cohort.waitlistUrl) return 'Add the official waitlist link.'
    return true
  }),
})

const courseExample = defineType({
  name: 'courseExample',
  title: 'Course example',
  type: 'document',
  fields: [
    shortText('title', 'Course title'),
    paragraph('description', 'Description'),
    officialLink('url', 'Official course or catalogue URL', true),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 0 }),
  ],
})

const proofMetric = defineType({
  name: 'proofMetric',
  title: 'Verified proof metric',
  type: 'document',
  fields: [
    shortText('label', 'Metric label'),
    shortText('value', 'Display value'),
    shortText('cohort', 'Cohort or time period'),
    paragraph('definition', 'Public methodology or context'),
    date('verifiedOn', 'Verified on', true),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 0 }),
  ],
  preview: { select: { title: 'label', subtitle: 'value' } },
})

function slugField(source: string) {
  return defineField({
    name: 'slug', title: 'URL slug', type: 'slug',
    description: 'Choose a clear URL before publication. Published URLs are kept stable.',
    options: { source },
    validation: (rule) => rule.required().custom(async (value, context) => {
      const slug = value?.current
      if (!slug) return 'Enter a URL slug.'
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return 'Use lowercase letters, numbers, and single hyphens.'
      const id = context.document?._id.replace(/^drafts\./, '')
      if (!id) return true
      const publishedSlug = await context.getClient({ apiVersion }).withConfig({ perspective: 'published' })
        .fetch<string | null>('*[_id == $id][0].slug.current', { id })
      return !publishedSlug || publishedSlug === slug || 'Keep the published URL slug to preserve existing links.'
    }),
  })
}

const articleImage = defineType({
  name: 'articleImage',
  title: 'Article image',
  type: 'image',
  options: { hotspot: true },
  fields: [shortText('alt', 'Alternative text'), defineField({ name: 'caption', title: 'Caption', type: 'string' })],
})

function articleBody(required = false) {
  return defineField({
    name: 'body', title: 'Article body', type: 'array',
    of: [
      defineArrayMember({ type: 'block', styles: [
        { title: 'Normal', value: 'normal' }, { title: 'Heading', value: 'h2' },
        { title: 'Subheading', value: 'h3' }, { title: 'Quote', value: 'blockquote' },
      ] }),
      defineArrayMember({ type: 'articleImage' }),
    ],
    validation: required ? (rule) => rule.required().min(1) : undefined,
  })
}

const story = defineType({
  name: 'story',
  title: 'Learner story',
  type: 'document',
  fields: [
    shortText('name', 'Learner name'),
    shortText('headline', 'Outcome headline'),
    slugField('headline'),
    defineField({
      name: 'pathway', title: 'Pathway', type: 'string',
      options: { list: [
        { title: 'Employment', value: 'employment' },
        { title: 'Entrepreneurship', value: 'entrepreneurship' },
      ] },
      validation: (rule) => rule.required(),
    }),
    paragraph('summary', 'Story summary'),
    paragraph('startingPoint', 'Starting point'),
    paragraph('cohortWork', 'What they did during the cohort'),
    paragraph('outcome', 'What happened afterward'),
    defineField({ name: 'quote', title: 'Approved quote', type: 'text', rows: 3 }),
    defineField({ name: 'businessName', title: 'Business name', type: 'string' }),
    imageField('image', 'Approved learner portrait'),
    articleBody(),
    defineField({
      name: 'approved', title: 'Permission confirmed for public reuse', type: 'boolean', initialValue: false,
      description: 'Confirm permission for the name, story, quote, and every image. Store approval records outside the CMS.',
      validation: (rule) => rule.custom((value) => value === true || 'Confirm permission before publishing.'),
    }),
  ],
  preview: { select: { title: 'headline', subtitle: 'name', media: 'image' } },
})

const post = defineType({
  name: 'post',
  title: 'Writing',
  type: 'document',
  fields: [
    shortText('title', 'Title'),
    slugField('title'),
    paragraph('summary', 'Summary'),
    defineField({ name: 'publishedAt', title: 'Publication date', type: 'datetime', validation: (rule) => rule.required() }),
    defineField({ name: 'tags', title: 'Topics', type: 'array', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    imageField('image', 'Cover image'),
    articleBody(true),
  ],
  initialValue: { publishedAt: new Date().toISOString() },
})

export const singletonTypes = ['siteSettings', 'currentCohort', ...studioPages.map(({ name }) => name)]
export const schemaTypes = [textItem, articleImage, siteSettings, ...pages, currentCohort, courseExample, proofMetric, story, post]
