'use client'

import { defineConfig } from 'sanity'
import { defineLocations, presentationTool } from 'sanity/presentation'
import { structureTool } from 'sanity/structure'
import { writingTemplates } from '@/content/editorial-drafts'
import { pagePaths, type PageName } from '@/content/types'
import { dataset, projectId } from './env'
import { schemaTypes, singletonTypes, studioPages } from './schema'

function articleLocation(section: 'stories' | 'writing', titleField: 'headline' | 'title') {
  return defineLocations({
    select: { title: titleField, slug: 'slug.current' },
    resolve: (doc) => ({
      locations: doc?.slug ? [{ title: doc.title || 'Preview', href: `/${section}/${doc.slug}` }] : [],
    }),
  })
}

export const studioConfig = projectId ? defineConfig({
  basePath: '/admin',
  projectId,
  dataset,
  name: 'portfolio',
  title: 'Gilbert Ayoku · Site admin',
  schema: {
    types: schemaTypes,
    templates: (templates) => [...templates.filter(({ schemaType }) => !singletonTypes.includes(schemaType)), ...writingTemplates],
  },
  document: {
    actions: (actions, { schemaType }) => singletonTypes.includes(schemaType)
      ? actions.filter(({ action }) => action !== 'delete' && action !== 'duplicate')
      : actions,
  },
  plugins: [
    structureTool({
      structure: (S) => {
        const singleton = (schemaType: string, title: string) => S.listItem().id(schemaType).title(title)
          .child(S.document().schemaType(schemaType).documentId(schemaType).title(title))

        return S.list().title('Website content').items([
          singleton('siteSettings', 'Site settings'),
          S.listItem().title('Pages').child(S.list().title('Pages').items(
            studioPages.map(({ name, title }) => singleton(name, title)),
          )),
          S.listItem().title('Cohort and courses').child(S.list().title('Cohort and courses').items([
            singleton('currentCohort', 'Current cohort'), S.documentTypeListItem('courseExample').title('Course examples'),
          ])),
          S.documentTypeListItem('proofMetric').title('Proof metrics'),
          S.documentTypeListItem('story').title('Stories'),
          S.documentTypeListItem('post').title('Writing'),
        ])
      },
    }),
    presentationTool({
      previewUrl: { previewMode: { enable: '/api/draft-mode/enable' } },
      resolve: {
        locations: {
          story: articleLocation('stories', 'headline'),
          post: articleLocation('writing', 'title'),
          ...Object.fromEntries((Object.entries(pagePaths) as [PageName, string][]).map(([page, href]) =>
            [`${page}Page`, { locations: [{ title: studioPages.find(({ name }) => name === `${page}Page`)?.title || 'Page', href }] }],
          )),
          currentCohort: { locations: [{ title: 'The LTN Model', href: '/ltn-model#join' }] },
        },
      },
    }),
  ],
}) : undefined
