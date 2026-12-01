import { ArrowUpRight } from 'lucide-react'
import { pageMetadata } from '@/content/metadata'
import { getPage, getPreview, getSite } from '@/content/repository'
import { Portrait } from '@/components/portfolio/media'
import { Action, SectionHeader } from '@/components/portfolio/ui'

export async function generateMetadata() {
  const [copy, preview] = await Promise.all([getPage('about'), getPreview()])
  return pageMetadata('About', copy.intro, '/about', preview)
}

export default async function AboutPage() {
  const [copy, { settings }] = await Promise.all([getPage('about'), getSite()])
  const contactHref = settings.publicEmail ? `mailto:${settings.publicEmail}` : '/partner#contact'

  return (
    <>
      <section className="page-intro">
        <div className="section-shell relative grid items-center gap-8 py-14 sm:py-19 md:grid-cols-[1fr_0.66fr] lg:gap-16">
          <div>
            <p className="eyebrow eyebrow-light">{settings.role}</p>
            <h1 className="page-title">{copy.heading}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/80 sm:text-lg">{copy.intro}</p>
          </div>
          <div className="relative aspect-[6/5] w-full max-w-[25rem] overflow-hidden rounded-2xl bg-navy ring-1 ring-white/20 md:justify-self-end">
            <Portrait settings={settings} priority sizes="(max-width: 767px) 90vw, 400px" />
          </div>
        </div>
      </section>

      <section className="section-shell py-13 sm:py-17">
        <SectionHeader title={copy.sectionHeading!} text={copy.sectionText} />
      </section>

      {copy.items?.length ? <section className="border-y border-line bg-mist">
        <div className="section-shell py-13 sm:py-17">
          <SectionHeader title="What I own at LTN" />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {copy.items.map((item, index) => <article className="editorial-card" key={index}>
              <h3 className="card-title">{item.title}</h3>
              <p className="mt-3 text-slate">{item.text}</p>
            </article>)}
          </div>
        </div>
      </section> : null}

      {copy.timeline?.length ? <section className="section-shell grid gap-7 py-13 sm:py-17 md:grid-cols-[0.9fr_1.1fr]">
        <SectionHeader title="How I got here" />
        <ol className="timeline">
          {copy.timeline.map((item, index) => <li key={index}>
            <h3 className="card-title">{item.title}</h3>
            <p className="mt-2 text-slate">{item.text}</p>
          </li>)}
        </ol>
      </section> : null}

      <section id="work-with-me" className="border-t border-line bg-mist">
        <div className="section-shell py-13 sm:py-17">
          <SectionHeader title={copy.secondaryHeading!} text={copy.secondaryText} />
          <div className="mt-5 flex flex-wrap gap-4">
            <Action href={contactHref} external={Boolean(settings.publicEmail)} variant="secondary">Get in touch</Action>
            {settings.socials?.filter(({ url }) => /^https:\/\//i.test(url)).map(({ label, url }) => <a
              href={url} key={url} className="text-link self-center"
            >{label} <ArrowUpRight aria-hidden="true" /></a>)}
          </div>
        </div>
      </section>
    </>
  )
}
