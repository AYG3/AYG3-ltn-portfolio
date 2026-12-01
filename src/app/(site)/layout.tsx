import type { ReactNode } from 'react'
import { Analytics } from '@/components/portfolio/analytics'
import { canIndex } from '@/content/metadata'
import { Footer } from '@/components/portfolio/footer'
import { Header } from '@/components/portfolio/header'
import { getEnrollment } from '@/content/ltn'
import { getSite } from '@/content/repository'

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const { settings, cohort, preview } = await getSite()
  const { label, url } = getEnrollment(cohort)

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      {preview && <div className="bg-teal px-4 py-2 text-center text-sm text-white">
        Draft preview · <a href="/api/draft-mode/disable" className="underline">Exit preview</a>
      </div>}
      <Header name={settings.name} enrollment={{ label, url }} />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer settings={settings} />
      {canIndex && !preview && <Analytics />}
    </>
  )
}
