import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import { canIndex, siteOrigin } from '@/content/metadata'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: 'Gilbert Ayoku · LearnTechNow', template: '%s | Gilbert Ayoku' },
  description: 'Gilbert Ayoku, Co-founder and CTO of LearnTechNow. Practical skills, a professional brand, and a pathway for final-year students and fresh graduates.',
  robots: canIndex ? undefined : { index: false, follow: false },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-NG">
      <body>{children}</body>
    </html>
  )
}
