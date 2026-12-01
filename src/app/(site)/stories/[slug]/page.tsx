import { notFound } from 'next/navigation'
import { pageMetadata } from '@/content/metadata'
import { getPreview, getSite, getStory } from '@/content/repository'
import { pathwayLabel } from '@/components/portfolio/editorial'
import { ArticleBody, ContentImage, mediaUrl } from '@/components/portfolio/media'
import { ClosingCta, PageIntro, TextLink } from '@/components/portfolio/ui'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const [story, preview] = await Promise.all([getStory(slug), getPreview()])
  if (!story) notFound()
  return pageMetadata(story.headline, story.summary, `/stories/${slug}`, preview, mediaUrl(story.image))
}

export default async function LearnerStoryPage({ params }: Props) {
  const { slug } = await params
  const [story, { cohort }] = await Promise.all([getStory(slug), getSite()])
  if (!story) notFound()

  return (
    <>
      <PageIntro label={`${pathwayLabel(story.pathway)} pathway`} title={story.headline} description={story.summary} />
      <article className="section-shell py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <TextLink href="/stories">All learner stories</TextLink>
          <div className="my-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="card-title">{story.name}</p>
            {story.businessName && <p className="text-teal">{story.businessName}</p>}
          </div>
          <ContentImage media={story.image} className="mb-8" sizes="(max-width: 767px) 90vw, 760px" />
          <ArticleBody blocks={story.body}>
            <h2>Starting point</h2><p>{story.startingPoint}</p>
            <h2>What they built during LTN</h2><p>{story.cohortWork}</p>
            <h2>What happened afterward</h2><p>{story.outcome}</p>
            {story.quote && <figure><blockquote>{story.quote}</blockquote><figcaption>{story.name}</figcaption></figure>}
          </ArticleBody>
        </div>
      </article>
      <ClosingCta cohort={cohort} />
    </>
  )
}
