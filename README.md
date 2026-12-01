# Gilbert Ayoku · LearnTechNow

A founder portfolio and programme overview built with Next.js, Tailwind CSS, and Sanity Studio. Implementation and launch status live in [the project checklist](plans/ayg3-portfolio-plan.md).

## Local development

Use Node.js 24. With no environment variables, the public site uses the verified programme overview, the existing founder portrait, and official links. The admin route shows its setup state. Inquiries use LTN’s published email address until the hosted form is enabled.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

## Connect the CMS

1. In Gilbert’s Sanity account, create a project and a public `production` dataset. Keep Gilbert as the sole member with edit access. A public dataset serves published content, and uploaded media URLs are public. Upload only assets cleared for publication.
2. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`. Create a read-only Viewer API token and set `SANITY_API_READ_TOKEN` to enable owner previews.
3. In Sanity’s API settings, allow credentials for the local, stable preview, and production origins you use with Studio. Open `/admin` and sign in with the owner account.
4. Start with Site settings and Pages. Publish the sections you edit. Add course examples with verified official links, and publish the single Current cohort document after confirming the intake details with LTN. For a later intake, update that same document.
5. In the Sanity project, add a webhook to `https://YOUR-SITE/api/revalidate` for Create, Update, and Delete. Leave drafts and versions excluded. Use the filter below, set a random webhook secret, and set the same secret in `SANITY_REVALIDATE_SECRET` on the site. Use `{"_type": _type}` as the projection. Verify that publish and unpublish events refresh public content. The public cache also has a five-minute time-based refresh.

```groq
coalesce(after()._type, before()._type) in ["siteSettings", "homePage", "modelPage", "storiesPage", "aboutPage", "writingPage", "partnerPage", "currentCohort", "courseExample", "proofMetric", "story", "post"]
```

### Publishing and recovery

Use the Studio’s Preview tab to check drafts before publishing. The Writing section offers three starting drafts. Review the first-person copy, add verified details, and confirm the final publication date before publishing. Keep story permission records outside Sanity. Publish metrics with the cohort, definition, and verification date. To remove a story, unpublish it and verify that its detail route, Home feature, and sitemap entry disappear. Keep its slug if you later republish it.

Use the document’s history to recover prior content. Review and publish the recovered version to update the site. Roll back application code through Netlify’s Deploys history and test the public routes afterward. CMS content is independent of the deployed code.

## Netlify preview and launch

1. Import the project into a Netlify site and use the checked-in build configuration. Copy the Sanity variables into the applicable Netlify contexts. Configure Studio CORS for the stable preview URL and keep `NEXT_PUBLIC_SITE_URL` reserved for the confirmed production origin.
2. Enable Forms detection, redeploy, and confirm Netlify detects `partnership-inquiry` from `public/__forms.html`. Set an email notification for the approved partner inbox. Set `NEXT_PUBLIC_PARTNER_FORM_ENABLED=true` and redeploy.
3. Submit a test inquiry on the hosted preview, then check both the Forms dashboard and the inbox. Failed submissions should retain the user’s message on the page and show the email fallback. Use Netlify Forms as the record of partner inquiries.
4. Verify production routes, redirects, story and post previews, publish and unpublish, and the shared cohort CTA. Set the confirmed domain and `NEXT_PUBLIC_SITE_URL`, then deploy production. Verify its canonical URLs, robots rules, sitemap, and social preview.
5. For optional enrollment handoff measurement, configure a site in Plausible, set `NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL` to its site-specific script URL, and create a custom event goal named `LTN Enrollment Handoff`. Treat this as an outbound click and use LTN data to attribute completed enrollments.
