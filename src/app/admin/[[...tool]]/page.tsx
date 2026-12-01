import type { Metadata } from 'next'
import Link from 'next/link'
import { NextStudio } from 'next-sanity/studio'
import { studioConfig } from '@/sanity/studio.config'
import { projectId } from '@/sanity/env'

export const metadata: Metadata = {
  title: 'Site admin',
  robots: { index: false, follow: false },
}

export default function AdminPage() {
  if (projectId) return <NextStudio config={studioConfig!} />

  return (
    <main className="section-shell py-20">
      <h1 className="text-4xl font-bold">Site admin</h1>
      <p className="mt-4 max-w-xl">Connect the owner’s Sanity project to manage website content.</p>
      <Link className="text-link mt-6 inline-flex" href="/">Return to the portfolio</Link>
    </main>
  )
}
