'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import { navigation } from './navigation'

export function Header({ name, enrollment }: { name: string; enrollment: { label: string; url: string } }) {
  const pathname = usePathname() ?? '/'
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const menuButton = useRef<HTMLButtonElement>(null)
  const [firstName = '', ...lastNames] = name.split(' ')
  const initials = [firstName, ...lastNames.slice(-1)].map((part) => part[0]).join('')

  function navLinks() {
    return navigation.map(({ label, path }) => {
      const exact = pathname === path
      const active = exact || (path !== '/' && pathname.startsWith(`${path}/`))
      return (
        <Link
          key={path}
          className={`nav-link${active ? ' is-active' : ''}`}
          href={path}
          aria-current={exact ? 'page' : undefined}
          onClick={() => setOpenPath(null)}
        >
          {label}
        </Link>
      )
    })
  }

  function cohortLink() {
    return (
      <a className="action action-primary header-action plausible-event-name=LTN+Enrollment+Handoff" href={enrollment.url}>
        {enrollment.label}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    )
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpenPath(null)
          menuButton.current?.focus()
        }
      }}
    >
      <div className="section-shell flex min-h-[4.5rem] items-center justify-between gap-4 lg:gap-5">
        <Link href="/" className="brand" onClick={() => setOpenPath(null)}>
          <span className="brand-mark" aria-hidden="true">{initials}</span>
          <span>{name}</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex xl:gap-2">{navLinks()}</nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">{cohortLink()}</div>
          <button
            type="button"
            ref={menuButton}
            className="flex size-11 items-center justify-center rounded-lg border border-line text-navy lg:hidden"
            aria-controls="mobile-nav"
            aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!open}
        className="border-t border-line bg-white lg:hidden"
      >
        <div className="section-shell grid gap-1 py-4">
          {navLinks()}
          <div className="pt-2 sm:hidden">{cohortLink()}</div>
        </div>
      </nav>
    </header>
  )
}
