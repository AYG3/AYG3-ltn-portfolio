import { Album, ArrowRight, CalendarDays, GraduationCap, Laptop, MessageSquareText } from 'lucide-react'
import { modelSteps, pathways } from '@/content/defaults'
import { displayDate, getEnrollment, ltnCourses } from '@/content/ltn'
import { pageMetadata } from '@/content/metadata'
import { getCourses, getPage, getPreview, getSite } from '@/content/repository'
import { ContentImage } from '@/components/portfolio/media'
import { Action, MetricList, ModelSteps, PageIntro, PathwayIcon, SectionHeader, TextLink } from '@/components/portfolio/ui'

export async function generateMetadata() {
  const [copy, preview] = await Promise.all([getPage('model'), getPreview()])
  return pageMetadata('The LTN Model', copy.intro, '/ltn-model', preview)
}

const platformSteps = [
  { label: 'Learner dashboard', icon: Laptop },
  { label: 'Classes and projects', icon: GraduationCap },
  { label: 'Tutor feedback', icon: MessageSquareText },
  { label: 'Portfolio', icon: Album },
]

export default async function ModelPage() {
  const [copy, courses, { cohort, metrics }] = await Promise.all([getPage('model'), getCourses(), getSite()])
  const enrollment = getEnrollment(cohort)

  return (
    <>
      <PageIntro label="Digital skills, branding, and pathways" title={copy.heading} description={copy.intro}>
        <Action href="#join" variant="light">See how to join</Action>
        <Action href={ltnCourses} variant="outline-light" external>Browse official courses</Action>
      </PageIntro>

      <section className="section-shell py-13 sm:py-17">
        <SectionHeader title={copy.sectionHeading!} text={copy.sectionText} />
        <div className="mt-7"><ModelSteps steps={copy.items ?? modelSteps} /></div>
      </section>

      {courses.length > 0 && <section className="border-y border-line bg-mist">
        <div className="section-shell py-13 sm:py-17">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <SectionHeader title="Explore the skills" text="Start with an area that fits the kind of work you want to do." />
            <TextLink href={ltnCourses} external>View all courses and prices</TextLink>
          </div>
          <ul className="grid gap-3 md:grid-cols-3">
            {courses.map(({ _id, title, description, url }) => <li className="editorial-card" key={_id}>
              <h3 className="card-title">{title}</h3>
              <p className="mt-3 text-slate">{description}</p>
              <TextLink href={url} external>See {title} on LTN</TextLink>
            </li>)}
          </ul>
        </div>
      </section>}

      <section className="section-shell py-13 sm:py-17">
        <SectionHeader title="Choose how to use your skills" />
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {pathways.map(({ title, text }) => <article className="editorial-card" key={title}>
            <PathwayIcon employment={title === 'Employment'} />
            <h3 className="card-title mt-4">{title}</h3>
            <p className="mt-2 text-slate">{text}</p>
          </article>)}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="section-shell py-13 sm:py-17">
          <SectionHeader title="How LTN fits alongside school" text="A degree gives you a broad academic foundation. LTN is a shorter programme focused on applied work and the transition into a career or business." />
          <div className="mt-6 overflow-hidden rounded-xl border border-line">
            <table className="comparison-table">
              <caption className="sr-only">Comparison of degree programmes and the LearnTechNow programme</caption>
              <thead><tr><th scope="col">Dimension</th><th scope="col">Degree programme</th><th scope="col">LearnTechNow</th></tr></thead>
              <tbody>
                <tr><th scope="row">Time</th><td>Multi-year, depending on the degree</td><td>12–16 weeks</td></tr>
                <tr><th scope="row">Focus</th><td>Academic study across a discipline</td><td>Live skills training, projects, and professional branding</td></tr>
                <tr><th scope="row">Outputs</th><td>Degree and course-specific assessments</td><td>Portfolio, certificate, and employment or business preparation</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {metrics.length > 0 && <section className="section-shell py-13 sm:py-17">
        <SectionHeader title="Programme outcomes" />
        <div className="mt-6"><MetricList metrics={metrics} /></div>
      </section>}

      <section id="join" className="section-shell py-13 sm:py-17">
        <div className="closing-cta rounded-2xl px-6 py-8 sm:px-10 sm:py-11">
          <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="eyebrow eyebrow-light">How to join</p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{enrollment.title}</h2>
              <p className="mt-3 max-w-xl text-blue-100/80">Choose your course and check current enrollment and tuition on the official LearnTechNow site.</p>
              {'startsOn' in enrollment && enrollment.startsOn && (
                <p className="mt-4 flex items-center gap-2 text-white"><CalendarDays size={18} aria-hidden="true" /> Starts <time dateTime={enrollment.startsOn}>{displayDate(enrollment.startsOn)}</time></p>
              )}
              {'tuition' in enrollment && enrollment.tuition && <p className="mt-3 text-white">
                {enrollment.tuition.formattedAmount} · {enrollment.tuition.scope}
                <span className="mt-1 block text-sm text-blue-100/80">Verified {displayDate(enrollment.tuition.verifiedOn)}</span>
              </p>}
            </div>
            <div><Action href={enrollment.url} external className="plausible-event-name=LTN+Enrollment+Handoff">{enrollment.label}</Action></div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-mist">
        <div className="section-shell py-13 sm:py-17">
          <SectionHeader title={copy.secondaryHeading!} text={copy.secondaryText} />
          {copy.image?.asset?._ref
            ? <ContentImage media={copy.image} className="mt-7 max-w-3xl" contained />
            : <ol className="platform-flow mt-7" aria-label="Learner platform flow">
              {platformSteps.map(({ label, icon: Icon }, index) => <li key={label}>
                <span><Icon size={21} aria-hidden="true" />{label}</span>
                {index < platformSteps.length - 1 && <ArrowRight className="flow-arrow" size={17} aria-hidden="true" />}
              </li>)}
            </ol>}
          <div className="mt-6"><TextLink href="/about">About the founder</TextLink></div>
        </div>
      </section>
    </>
  )
}
