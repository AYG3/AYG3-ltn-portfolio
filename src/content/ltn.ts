import type { Cohort } from './types'

export const ltnHome = 'https://learn-tech-now.world'
export const ltnCourses = `${ltnHome}/courses`

export function officialLtnUrl(value?: string) {
  if (!value) return undefined

  try {
    const url = new URL(value)
    const allowedHosts = ['learn-tech-now.world', 'www.learn-tech-now.world']
    if (url.protocol === 'https:' && allowedHosts.includes(url.hostname) && !url.username && !url.password) {
      return url.href
    }
  } catch {
    return undefined
  }
}

const lagosDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit' })
const readableDate = new Intl.DateTimeFormat('en-NG', {
  timeZone: 'UTC',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})
const naira = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
})

function localDate(now: Date) {
  const parts = Object.fromEntries(lagosDate.formatToParts(now).map(({ type, value }) => [type, value]))
  return `${parts.year}-${parts.month}-${parts.day}`
}

export function displayDate(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : readableDate.format(date)
}

export function getEnrollment(cohort?: Cohort, now = new Date()) {
  const today = localDate(now)
  const fallback = {
    label: 'Check cohort availability',
    url: ltnCourses,
    title: 'Find your next cohort',
    status: 'unknown',
  } as const

  if (
    !cohort?.verifiedOn ||
    cohort.verifiedOn > today ||
    !cohort.validUntil ||
    cohort.validUntil < today ||
    (cohort.startsOn && cohort.startsOn < today)
  ) {
    return fallback
  }

  const applyUrl = officialLtnUrl(cohort.applyUrl)
  const waitlistUrl = officialLtnUrl(cohort.waitlistUrl)
  const title = cohort.title || fallback.title
  const options = { startsOn: cohort.startsOn }

  if (cohort.status === 'waitlist' && waitlistUrl) {
    return { ...options, title, status: 'waitlist' as const, label: 'Join the waitlist', url: waitlistUrl }
  }

  if (cohort.status === 'open' && applyUrl) {
    const tuition = cohort.tuition
    const currentTuition = tuition && Number.isFinite(tuition.amount) && tuition.amount >= 0 &&
      tuition.scope && tuition.verifiedOn && tuition.verifiedOn <= today && tuition.validUntil >= today
      ? { ...tuition, formattedAmount: naira.format(tuition.amount) }
      : undefined
    return { ...options, title, status: 'open' as const, label: 'Join the next cohort', url: applyUrl, tuition: currentTuition }
  }

  return fallback
}
