import type { ReactNode } from 'react'
import Image from 'next/image'
import { createImageUrlBuilder } from '@sanity/image-url'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import type { PortableTextBlock } from 'sanity'
import { safeWebLink } from '@/content/links'
import type { Media, SiteSettings } from '@/content/types'
import { dataset, projectId } from '@/sanity/env'
import portrait from '@/assets/PHOTO-2025-09-15-19-27-31.jpg'

const imageBuilder = projectId ? createImageUrlBuilder({ dataset, projectId }) : undefined

export function mediaUrl(media?: Media, width = 1200, height?: number) {
  if (!media?.asset?._ref || !imageBuilder) return undefined
  const image = imageBuilder.image(media).width(width).auto('format')
  return (height ? image.height(height).fit('crop') : image.fit('max')).url()
}

export function Portrait({
  settings, className = '', priority = false, sizes = '(max-width: 767px) 90vw, 400px',
}: {
  settings: SiteSettings
  className?: string
  priority?: boolean
  sizes?: string
}) {
  const source = mediaUrl(settings.portrait, 900, 1040)
  return (
    <Image
      src={source || portrait}
      alt={settings.portrait?.alt || `Portrait of ${settings.name}`}
      fill
      sizes={sizes}
      loading={priority ? 'eager' : undefined}
      fetchPriority={priority ? 'high' : undefined}
      className={`object-cover ${source ? 'object-center' : 'object-[58%_40%]'} ${className}`}
    />
  )
}

export function ContentImage({
  media, className = '', sizes = '(max-width: 767px) 90vw, 600px', contained = false,
}: {
  media?: Media
  className?: string
  sizes?: string
  contained?: boolean
}) {
  const source = mediaUrl(media, 1400, contained ? undefined : 900)
  if (!source) return null

  return (
    <div className={`relative aspect-[14/9] overflow-hidden rounded-2xl bg-mist ${className}`}>
      <Image src={source} alt={media?.alt || ''} fill sizes={sizes} className={contained ? 'object-contain' : 'object-cover'} />
    </div>
  )
}

const richTextComponents: PortableTextComponents = {
  types: {
    articleImage: ({ value }) => (
      <figure>
        <ContentImage media={value} contained />
        {value.caption && <figcaption>{value.caption}</figcaption>}
      </figure>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const href = safeWebLink(value?.href)
      return href ? <a href={href}>{children}</a> : children
    },
  },
}

export function ArticleBody({ blocks, children }: { blocks?: PortableTextBlock[]; children?: ReactNode }) {
  return (
    <div className="article-prose">
      {children}
      {blocks?.length ? <PortableText value={blocks} components={richTextComponents} /> : null}
    </div>
  )
}
