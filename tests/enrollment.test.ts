import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getEnrollment, ltnCourses, officialLtnUrl } from '../src/content/ltn.ts'
import type { Cohort } from '../src/content/types.ts'

const now = new Date('2026-11-30T10:00:00Z')
const open: Cohort = {
  title: 'December cohort',
  status: 'open',
  applyUrl: 'https://learn-tech-now.world/enroll',
  startsOn: '2026-12-03',
  verifiedOn: '2026-11-29',
  validUntil: '2026-12-02',
  tuition: {
    amount: 75000,
    scope: 'Data Analysis · Gold',
    verifiedOn: '2026-11-29',
    validUntil: '2026-12-01',
  },
}

test('an unconfigured, stale, or unverified cohort leads to the official catalogue', () => {
  const candidates = [
    undefined,
    { ...open, verifiedOn: undefined },
    { ...open, verifiedOn: '2026-12-01' },
    { ...open, validUntil: '2026-11-29' },
    { ...open, startsOn: '2026-11-29' },
    { ...open, applyUrl: 'https://learn-tech-now.world.example.org/enroll' },
  ]
  for (const cohort of candidates) {
    const result = getEnrollment(cohort, now)
    assert.equal(result.label, 'Check cohort availability')
    assert.equal(result.url, ltnCourses)
    assert.equal('tuition' in result, false)
  }
})

test('a verified open cohort shows the official application and current scoped tuition', () => {
  const result = getEnrollment(open, now)
  assert.equal(result.status, 'open')
  assert.equal(result.label, 'Join the next cohort')
  assert.equal(result.url, open.applyUrl)
  assert.equal('startsOn' in result && result.startsOn, open.startsOn)
  assert.equal('tuition' in result && result.tuition?.scope, open.tuition?.scope)
  assert.match(('tuition' in result && result.tuition?.formattedAmount) || '', /75,000/)
})

test('applying remains available when the independently verified price has expired', () => {
  const result = getEnrollment(open, new Date('2026-12-02T12:00:00Z'))
  assert.equal(result.status, 'open')
  assert.equal('tuition' in result && result.tuition, undefined)
})

test('a confirmed waitlist uses its own link and shows no tuition', () => {
  const waitlistUrl = 'https://learn-tech-now.world/waitlist'
  const result = getEnrollment({ ...open, status: 'waitlist', waitlistUrl }, now)
  assert.equal(result.label, 'Join the waitlist')
  assert.equal(result.url, waitlistUrl)
  assert.equal('tuition' in result, false)
  assert.equal(getEnrollment({ ...open, status: 'waitlist' }, now).status, 'unknown')
})

test('cohort validity expires at midnight in Lagos', () => {
  const cohort = { ...open, validUntil: '2026-11-30' }
  assert.equal(getEnrollment(cohort, new Date('2026-11-30T22:59:59Z')).status, 'open')
  assert.equal(getEnrollment(cohort, new Date('2026-11-30T23:00:00Z')).status, 'unknown')
})

test('only official HTTPS URLs without embedded credentials are accepted', () => {
  assert.equal(officialLtnUrl('https://learn-tech-now.world/enroll?course=abc'), 'https://learn-tech-now.world/enroll?course=abc')
  for (const value of ['http://learn-tech-now.world', 'https://someone@learn-tech-now.world', 'javascript:alert(1)', 'not-a-url']) {
    assert.equal(officialLtnUrl(value), undefined)
  }
})
