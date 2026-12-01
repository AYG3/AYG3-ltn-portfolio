import { ArrowUpRight, Mail } from 'lucide-react'
import { pageMetadata } from '@/content/metadata'
import { getPage, getPreview, getSite } from '@/content/repository'
import { PartnerForm } from '@/components/portfolio/partner-form'
import { Action, MetricList, PageIntro, SectionHeader } from '@/components/portfolio/ui'

export async function generateMetadata() {
  const [copy, preview] = await Promise.all([getPage('partner'), getPreview()])
  return pageMetadata('Partner with us', copy.intro, '/partner', preview)
}

export default async function PartnerPage() {
  const [copy, { settings, metrics }] = await Promise.all([getPage('partner'), getSite()])
  const formEnabled = process.env.NEXT_PUBLIC_PARTNER_FORM_ENABLED === 'true'

  return (
    <>
      <PageIntro label="Partnerships" title={copy.heading} description={copy.intro}>
        <Action href="#contact" variant="light">Start a conversation</Action>
      </PageIntro>

      {metrics.length > 0 && <section className="section-shell py-13 sm:py-17">
        <SectionHeader title="LearnTechNow in numbers" />
        <div className="mt-6"><MetricList metrics={metrics} /></div>
      </section>}

      <section className="section-shell py-13 sm:py-17">
        <SectionHeader title={copy.sectionHeading!} text={copy.sectionText} />
        {copy.items?.length ? <div className="mt-7 grid gap-4 md:grid-cols-2">
          {copy.items.map(({ title, text }, index) => <article className="editorial-card flex items-start gap-4" key={index}>
            <span className="icon-tile shrink-0"><ArrowUpRight size={21} aria-hidden="true" /></span>
            <div><h3 className="card-title">{title}</h3><p className="mt-2 text-slate">{text}</p></div>
          </article>)}
        </div> : null}
      </section>

      <section id="contact" className="border-t border-line bg-mist">
        <div className={`section-shell grid gap-7 py-13 sm:py-17 ${formEnabled ? 'lg:grid-cols-[0.9fr_1.1fr] lg:gap-10' : ''}`}>
          <div>
            <SectionHeader title={copy.secondaryHeading!} text={copy.secondaryText} />
            <a className="text-link mt-5 inline-flex break-all" href={`mailto:${settings.partnerEmail}`}>
              <Mail size={18} aria-hidden="true" /> {settings.partnerEmail}
            </a>
          </div>
          {formEnabled && <PartnerForm email={settings.partnerEmail} />}
        </div>
      </section>
    </>
  )
}
