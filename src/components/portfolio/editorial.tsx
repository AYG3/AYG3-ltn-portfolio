import Link from 'next/link'
import { ArrowRight, BookOpenText, Users } from 'lucide-react'
import { displayDate } from '@/content/ltn'
import type { Post, Story } from '@/content/types'
import { ContentImage } from './media'
import { TextLink } from './ui'

export function pathwayLabel(pathway: Story['pathway']) {
  return pathway === 'employment' ? 'Employment' : 'Entrepreneurship'
}

export function StoryCard({ story, featured = false }: { story: Story; featured?: boolean }) {
  return (
    <article className="editorial-card">
      <ContentImage media={story.image} className="mb-5" />
      <p className="eyebrow">{pathwayLabel(story.pathway)} pathway</p>
      <h3 className="card-title">{story.headline}</h3>
      <p className="mt-2 font-semibold text-teal">{story.name}{story.businessName && ` · ${story.businessName}`}</p>
      <p className="mt-3 text-slate">{story.summary}</p>
      {featured ? story.quote && (
        <blockquote className="mt-4 border-l-[3px] border-teal pl-3 text-slate italic">“{story.quote}”</blockquote>
      ) : (
        <dl className="mt-4 grid gap-3 text-sm">
          <div><dt className="font-semibold text-navy">Starting point</dt><dd className="mt-0.5">{story.startingPoint}</dd></div>
          <div><dt className="font-semibold text-navy">Cohort work</dt><dd className="mt-0.5">{story.cohortWork}</dd></div>
          <div><dt className="font-semibold text-navy">Outcome</dt><dd className="mt-0.5">{story.outcome}</dd></div>
        </dl>
      )}
      <TextLink href={`/stories/${story.slug}`}>Read {story.name.split(' ')[0]}’s story</TextLink>
    </article>
  )
}

export function PostRow({ post }: { post: Post }) {
  return (
    <li className="post-row">
      <div className="min-w-0">
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold text-teal">
          <time dateTime={post.publishedAt}>{displayDate(post.publishedAt)}</time>
          {post.tags?.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <h3 className="card-title mt-2">
          <Link href={`/writing/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}<span className="sr-only">, read article</span>
          </Link>
        </h3>
        <p className="mt-2 text-slate">{post.summary}</p>
      </div>
      <ArrowRight className="shrink-0 text-teal" size={20} aria-hidden="true" />
    </li>
  )
}

export function EmptyEditorial({ type }: { type: 'stories' | 'writing' }) {
  const stories = type === 'stories'
  const Icon = stories ? Users : BookOpenText
  return (
    <div className="rounded-2xl border border-line bg-white p-6 sm:p-9">
      <span className="icon-tile"><Icon size={22} aria-hidden="true" /></span>
      <h2 className="card-title mt-5">{stories ? 'Learner stories are coming.' : 'The first articles are in progress.'}</h2>
      <p className="mt-2 max-w-xl text-slate">
        {stories
          ? 'In the meantime, see what learners build during the programme and the pathways they can choose.'
          : 'In the meantime, explore how the programme works and what learners build.'}
      </p>
      <div className="mt-4"><TextLink href="/ltn-model">Explore the LTN Model</TextLink></div>
    </div>
  )
}
