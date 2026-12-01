import { notFound } from 'next/navigation'
import { displayDate } from '@/content/ltn'
import { pageMetadata } from '@/content/metadata'
import { getPost, getPreview, getSite } from '@/content/repository'
import { ArticleBody, ContentImage, mediaUrl } from '@/components/portfolio/media'
import { ClosingCta, PageIntro, TextLink } from '@/components/portfolio/ui'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const [post, preview] = await Promise.all([getPost(slug), getPreview()])
  if (!post) notFound()
  return pageMetadata(post.title, post.summary, `/writing/${slug}`, preview, mediaUrl(post.image))
}

export default async function WritingDetailPage({ params }: Props) {
  const { slug } = await params
  const [post, { settings, cohort }] = await Promise.all([getPost(slug), getSite()])
  if (!post) notFound()

  return (
    <>
      <PageIntro title={post.title} description={post.summary} />
      <article className="section-shell py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <TextLink href="/writing">All writing</TextLink>
          <div className="my-7 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-teal">
            <span>{settings.name}</span>
            <time dateTime={post.publishedAt}>{displayDate(post.publishedAt)}</time>
            {post.tags?.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <ContentImage media={post.image} className="mb-8" sizes="(max-width: 767px) 90vw, 760px" />
          <ArticleBody blocks={post.body} />
        </div>
      </article>
      <ClosingCta cohort={cohort} />
    </>
  )
}
