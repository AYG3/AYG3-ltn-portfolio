import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Blocks, BriefcaseBusiness, Route, ScanLine, Sprout } from 'lucide-react'
import { getEnrollment } from '@/content/ltn'
import type { Cohort, Metric, TextItem } from '@/content/types'

export function Action({
  href, children, variant = 'primary', external = false, className = '',
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'light' | 'outline-light'
  external?: boolean
  className?: string
}) {
  const classes = `action action-${variant} ${className}`
  const content = <>{children}{external ? <ArrowUpRight aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}</>
  return href.startsWith('/') && !external
    ? <Link className={classes} href={href}>{content}</Link>
    : <a className={classes} href={href}>{content}</a>
}

export function TextLink({
  href, children, external = false,
}: { href: string; children: ReactNode; external?: boolean }) {
  const content = <>{children}{external ? <ArrowUpRight aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}</>
  return href.startsWith('/') && !external
    ? <Link className="text-link" href={href}>{content}</Link>
    : <a className="text-link" href={href}>{content}</a>
}

export function SectionHeader({
  label, title, text,
}: { label?: string; title: string; text?: string }) {
  return (
    <header className="max-w-2xl">
      {label && <p className="eyebrow">{label}</p>}
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-copy mt-4">{text}</p>}
    </header>
  )
}

export function PageIntro({
  label, title, description, children,
}: { label?: string; title: string; description: string; children?: ReactNode }) {
  return (
    <section className="page-intro">
      <div className="section-shell relative py-16 sm:py-22 lg:py-26">
        {label && <p className="eyebrow eyebrow-light">{label}</p>}
        <h1 className="page-title max-w-4xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-blue-100/80 sm:text-lg">{description}</p>
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}

const stepIcons = [Blocks, ScanLine, Route]
const stepLabels = ['Skills', 'Professional brand', 'Pathway']

export function ModelSteps({ steps }: { steps: TextItem[] }) {
  return (
    <ol className="grid gap-3 md:grid-cols-3 md:gap-4">
      {steps.slice(0, 3).map((step, index) => {
        const Icon = stepIcons[index]
        return (
          <li key={index} className="step-card">
            <div className="flex items-center justify-between">
              <span className="icon-tile"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
              {index < steps.length - 1 && <ArrowDownRight className="text-teal" size={21} aria-hidden="true" />}
            </div>
            <p className="eyebrow mt-6">{stepLabels[index]}</p>
            <h3 className="card-title">{step.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate sm:text-base">{step.text}</p>
          </li>
        )
      })}
    </ol>
  )
}

export function PathwayIcon({ employment }: { employment: boolean }) {
  const Icon = employment ? BriefcaseBusiness : Sprout
  return <span className="icon-tile"><Icon aria-hidden="true" size={22} strokeWidth={1.8} /></span>
}

export function MetricList({ metrics }: { metrics: Metric[] }) {
  if (!metrics.length) return null

  return (
    <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(({ _id, label, value, cohort, definition }) => (
        <div key={_id} className="flex flex-col bg-white p-5 sm:p-6">
          <dt className="order-2 mt-1 font-semibold text-navy">{label}</dt>
          <dd className="font-display text-3xl font-extrabold tracking-tight text-navy">{value}</dd>
          <dd className="order-3 mt-2 text-sm text-slate">{cohort}{definition && <span className="mt-1 block">{definition}</span>}</dd>
        </div>
      ))}
    </dl>
  )
}

export function ClosingCta({ cohort, partner = false }: { cohort?: Cohort; partner?: boolean }) {
  const enrollment = getEnrollment(cohort)

  return (
    <section className="closing-cta">
      <div className="section-shell relative grid gap-6 py-12 sm:py-15 lg:grid-cols-[1.1fr_auto] lg:items-center">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            Take your next step with LTN.
          </h2>
          <p className="mt-3 text-blue-100/80">Explore the available courses and find a cohort for you.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Action href={enrollment.url} external className="plausible-event-name=LTN+Enrollment+Handoff">{enrollment.label}</Action>
          {partner && <Action href="/partner" variant="outline-light">Partner with us</Action>}
        </div>
      </div>
    </section>
  )
}
