import { defineQuery } from 'next-sanity'

export const siteQuery = defineQuery(`{
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    name, role, founderIntro, portrait, publicEmail, partnerEmail, socials
  },
  "cohort": *[_type == "currentCohort" && _id == "currentCohort"][0]{
    title, status, applyUrl, waitlistUrl, startsOn, verifiedOn, validUntil, tuition
  },
  "metrics": *[_type == "proofMetric"] | order(order asc, label asc) {
    _id, label, value, cohort, definition, verifiedOn
  }
}`)

export const pageQuery = defineQuery(`*[_type == $type && _id == $type][0]{
  heading, intro, sectionHeading, sectionText, secondaryHeading, secondaryText,
  items, timeline, image, "featuredStoryId": featuredStory._ref
}`)

export const coursesQuery = defineQuery(`*[_type == "courseExample"] | order(order asc, title asc) {
  _id, title, description, url
}`)

const storyFields = `
  _id, "slug": slug.current, name, pathway, headline, summary, startingPoint,
  cohortWork, outcome, quote, businessName, image, approved`

export const storiesQuery = defineQuery(`*[_type == "story" && defined(slug.current) && (approved == true || $preview)]
  | order(_updatedAt desc) {${storyFields}}`)

export const storyQuery = defineQuery(`*[_type == "story" && slug.current == $slug && (approved == true || $preview)]
  [0] {${storyFields}, body}`)

const postFields = `
  _id, "slug": slug.current, title, summary, publishedAt, tags, image`

export const postsQuery = defineQuery(`*[_type == "post" && defined(slug.current)]
  | order(publishedAt desc, _createdAt desc) {${postFields}}`)

export const postQuery = defineQuery(`*[_type == "post" && slug.current == $slug][0] {${postFields}, body}`)

export const indexQuery = defineQuery(`{
  "stories": *[_type == "story" && approved == true && defined(slug.current)] {
    "slug": slug.current, "updatedAt": _updatedAt
  },
  "posts": *[_type == "post" && defined(slug.current)] {
    "slug": slug.current, "updatedAt": _updatedAt
  }
}`)

export const featuredStoryQuery = defineQuery(`*[_type == "story" && _id == $id && defined(slug.current)
  && (approved == true || $preview)][0]{${storyFields}}`)
