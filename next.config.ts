import type { NextConfig } from 'next'

const config: NextConfig = {
  agentRules: false,
  devIndicators: false,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**' }],
  },
  async redirects() {
    return [
      { source: '/contact', destination: '/partner#contact', permanent: true },
      { source: '/projects', destination: '/about#work-with-me', permanent: true },
      { source: '/portfolio', destination: '/about#work-with-me', permanent: true },
    ]
  },
}

export default config
