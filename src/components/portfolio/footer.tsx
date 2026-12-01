import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ltnHome } from '@/content/ltn'
import { safeWebLink } from '@/content/links'
import type { SiteSettings } from '@/content/types'
import { navigation } from './navigation'

export function Footer({ settings }: { settings: SiteSettings }) {
  const email = settings.publicEmail || settings.partnerEmail

  return (
    <footer className="bg-navy text-blue-100/80">
      <div className="section-shell grid gap-9 py-12 md:grid-cols-[1.3fr_1.2fr_1fr] lg:py-15">
        <div>
          <Link href="/" className="font-display text-xl font-extrabold tracking-tight text-white">{settings.name}</Link>
          <p className="mt-2 text-sm">{settings.role}</p>
        </div>
        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          {navigation.map(({ path, label }) => <Link className="footer-link" href={path} key={path}>{label}</Link>)}
        </nav>
        <div className="grid justify-items-start gap-3 text-sm">
          <a className="footer-link break-all" href={`mailto:${email}`}>{email}</a>
          <a className="footer-link inline-flex items-center gap-1.5" href={ltnHome}>
            LearnTechNow website <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          {settings.socials?.map(({ label, url }) => {
            const href = safeWebLink(url)
            return href && <a className="footer-link inline-flex items-center gap-1.5" href={href} key={href}>
              {label} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          })}
        </div>
      </div>
      <div className="border-t border-white/12">
        <div className="section-shell py-5 text-xs text-blue-100/75">© {new Date().getFullYear()} {settings.name}</div>
      </div>
    </footer>
  )
}
