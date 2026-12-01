import { getPage, getPosts, getPreview } from '@/content/repository'
import { pageMetadata } from '@/content/metadata'
import { EmptyEditorial, PostRow } from '@/components/portfolio/editorial'
import { PageIntro } from '@/components/portfolio/ui'

export async function generateMetadata() {
  const [copy, preview] = await Promise.all([getPage('writing'), getPreview()])
  return pageMetadata('Writing', copy.intro, '/writing', preview)
}

export default async function WritingPage() {
  const [copy, posts] = await Promise.all([getPage('writing'), getPosts()])

  return (
    <>
      <PageIntro title={copy.heading} description={copy.intro} />
      <section className="section-shell py-13 sm:py-17">
        {posts.length ? <>
          <h2 className="sr-only">Published articles</h2>
          <ul className="border-t border-line">{posts.map((post) => <PostRow key={post._id} post={post} />)}</ul>
        </> : <EmptyEditorial type="writing" />}
      </section>
    </>
  )
}
