# AYG3 portfolio implementation plan

An LTN-led founder portfolio for final-year students, fresh graduates, and prospective partners. The public site explains the programme and brings learners to official enrollment. Gilbert manages frequently updated content and media in Sanity Studio at `/admin`.

Tick items after implementation and verification.

## Phase 0 · Tracking and content

- [x] Save the phased implementation checklist.
- [ ] Confirm current catalogue, cohort dates, tuition and tiers, enrollment or waitlist URLs with LTN directly. Show the official catalogue when the current intake is unverified.
- [ ] Confirm the founder portrait, biography, timeline, public contact and social links, partnership inbox, funding priorities, and launch domain.
- [ ] Verify the cohort-one completion calculation and other proof metrics. Obtain reuse approval for Daniella, an employment story, and any other learner quotes, names, or media before publishing.

The [LTN programme overview](https://learn-tech-now.world/) is the source for the programme format, length, and pathways. The [LTN catalogue](https://learn-tech-now.world/courses) is the source of record for current offerings and tuition.

## Phase 1 · Public site

- [x] Migrate to Next.js App Router, TypeScript, and Tailwind CSS v4. Preserve the six navigation items, cohort button, and legacy redirects.
- [x] Build Home, The LTN Model, Stories, About, Writing, and Partner with us, plus story and post detail templates.
- [x] Apply the navy, teal, orange, and neutral tokens. Use responsive layouts, accessible interactions, and the existing founder portrait.
- [x] Render verified programme information and handle missing metrics, stories, writing, and assets without public placeholders.

## Phase 2 · CMS and enrollment

- [x] Embed Sanity Studio with settings, pages, cohorts, course examples, proof metrics, stories, writing, and reusable media fields.
- [x] Implement published-only reads, authenticated draft preview, signed publish/unpublish revalidation, and stable slugs.
- [ ] Configure Gilbert's Sanity project and owner access. Validate authenticated publishing, unpublishing, preview, and image replacement against the live dataset.
- [x] Make cohort CTAs consistent and route to official LTN enrollment, waitlist, or catalogue. Hide stale cohort details and require scope and verification for prices.
- [x] Add the three initial article templates to Sanity Studio.
- [ ] Review and publish the first three articles with Gilbert’s approval.

## Phase 3 · QA and launch

- [x] Integrate Netlify Forms, spam filtering, an email fallback, and accessible success and error feedback.
- [x] Test mobile and desktop learner and partner journeys, accessibility, legacy redirects, metadata, and the sitemap.
- [ ] Prepare the Netlify preview and confirm form intake and notifications reach the approved inbox.
- [ ] Confirm the launch domain and publish. Track partner inquiries and enrollment handoffs, then add enrollment attribution when LTN can provide it.
- [x] Document CMS setup, content recovery, and deployment rollback.

## Verification

- Production build, TypeScript, ESLint, and six enrollment tests passed locally.
- Chromium checks covered all six routes at desktop and mobile sizes, navigation and keyboard focus, redirects, social metadata, empty story and post routes, and form validation, retry, and success with simulated responses. Six automated accessibility scans passed.
- The Sanity schema compiled and fixture queries verified story approval filters, featured stories, article details, and sitemap visibility. The live Studio workflow and hosted form delivery are pending project setup.
- Production smoke tests covered the email fallback, indexing defaults, and valid and invalid webhook signatures. A separate build with a test origin verified canonical URLs and sitemap entries.
- npm reports one high-severity YAML advisory in Sanity’s CLI dependency tree. The affected parser is absent from the Next.js runtime file traces.
