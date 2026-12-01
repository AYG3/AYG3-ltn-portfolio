import { ArrowDown } from 'lucide-react'
import { defaultPages, modelSteps } from '@/content/defaults'
import { pageMetadata } from '@/content/metadata'
import { getFeaturedStory, getPage, getPosts, getPreview, getSite } from '@/content/repository'
import { PostRow, StoryCard } from '@/components/portfolio/editorial'
import { Portrait } from '@/components/portfolio/media'
import { Action, ClosingCta, MetricList, ModelSteps, SectionHeader, TextLink } from '@/components/portfolio/ui'

export async function generateMetadata() {
  const [copy, preview] = await Promise.all([getPage('home'), getPreview()])
  return { ...pageMetadata('LearnTechNow founder portfolio', copy.intro, '/', preview), title: { absolute: 'Gilbert Ayoku · Co-founder & CTO of LearnTechNow' } }
}

export default async function HomePage() {
  const [copy, model, site, posts] = await Promise.all([
    getPage('home'), getPage('model'), getSite(), getPosts(),
  ])
  const { cohort, metrics, settings } = site
  const featuredStory = copy.featuredStoryId ? await getFeaturedStory(copy.featuredStoryId) : undefined

  return (
    <>
      <section className="home-hero">
        <div className="section-shell hero-layout">
          <div className="relative">
            <p className="hero-name"><span aria-hidden="true" /> {settings.name}</p>
            <h1 className="hero-title">
              {copy.heading === defaultPages.home.heading
                ? <>I build systems<br className="hidden lg:block" /> that turn learning <span>into results.</span></>
                : copy.heading}
            </h1>
            <p className="hero-intro">{copy.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Action href="/ltn-model" variant="light">See how LTN works</Action>
              <Action href="/partner" variant="outline-light">Partner with us</Action>
            </div>
          </div>
          <figure className="hero-figure">
            <div className="hero-portrait">
              <Portrait settings={settings} priority sizes="(max-width: 767px) 88vw, 390px" />
              <div className="hero-photo-shade" aria-hidden="true" />
            </div>
            <figcaption className="hero-caption">{settings.role}</figcaption>
          </figure>
        </div>
      </section>

      {metrics.length > 0 && <section className="section-shell pt-9" aria-label="Verified LearnTechNow outcomes">
        <MetricList metrics={metrics} />
      </section>}

      <section className="section-shell grid gap-5 py-12 sm:py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10">
        <div className="flex items-start gap-4">
          <span className="icon-tile mt-1 hidden shrink-0 sm:inline-flex"><ArrowDown size={21} aria-hidden="true" /></span>
          <h2 className="section-title max-w-[19ch]">{copy.sectionHeading}</h2>
        </div>
        <p className="section-copy max-w-lg">{copy.sectionText}</p>
      </section>

      <section className="border-y border-line bg-mist">
        <div className="section-shell py-13 sm:py-17">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <SectionHeader label="The LTN Model" title={copy.secondaryHeading!} text={copy.secondaryText} />
            <TextLink href="/ltn-model">Explore the model</TextLink>
          </div>
          <ModelSteps steps={model.items ?? modelSteps} />
        </div>
      </section>

      {featuredStory && <section className="section-shell py-13 sm:py-17">
        <div className="mb-6"><SectionHeader title="A learner’s story" /></div>
        <StoryCard story={featuredStory} featured />
      </section>}

      <section className="section-shell py-13 sm:py-17">
        <div className="founder-panel">
          <div className="relative min-h-55 overflow-hidden rounded-xl bg-line sm:min-h-64">
            <Portrait settings={settings} sizes="(max-width: 639px) 80vw, 250px" />
          </div>
          <div className="self-center py-2 sm:px-2">
            <p className="eyebrow">Behind LearnTechNow</p>
            <h2 className="section-title">Meet {settings.name}.</h2>
            <p className="section-copy mt-4 max-w-xl">{settings.founderIntro}</p>
            <div className="mt-5"><TextLink href="/about">More about {settings.name.split(' ')[0]}</TextLink></div>
          </div>
        </div>
      </section>

      {posts.length > 0 && <section className="section-shell pb-13 sm:pb-17">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <SectionHeader title="Latest writing" />
          <TextLink href="/writing">All writing</TextLink>
        </div>
        <ul className="border-t border-line">{posts.slice(0, 3).map((post) => <PostRow key={post._id} post={post} />)}</ul>
      </section>}

      <ClosingCta cohort={cohort} partner />
    </>
  )
}
