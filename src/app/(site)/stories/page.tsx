import { getPage, getPreview, getSite, getStories } from '@/content/repository'
import { pageMetadata } from '@/content/metadata'
import { EmptyEditorial, StoryCard } from '@/components/portfolio/editorial'
import { ClosingCta, PageIntro } from '@/components/portfolio/ui'

export async function generateMetadata() {
  const [copy, preview] = await Promise.all([getPage('stories'), getPreview()])
  return pageMetadata('Learner stories', copy.intro, '/stories', preview)
}

export default async function StoriesPage() {
  const [copy, stories, { cohort }] = await Promise.all([getPage('stories'), getStories(), getSite()])

  return (
    <>
      <PageIntro title={copy.heading} description={copy.intro} />
      <section className="section-shell py-13 sm:py-17">
        {stories.length ? <>
          <h2 className="sr-only">Published learner stories</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => <StoryCard key={story._id} story={story} />)}
          </div>
        </> : <EmptyEditorial type="stories" />}
      </section>
      <ClosingCta cohort={cohort} />
    </>
  )
}
