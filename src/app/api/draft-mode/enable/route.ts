import { defineEnableDraftMode } from 'next-sanity/draft-mode'
import { sanityClient } from '@/sanity/client'

const token = process.env.SANITY_API_READ_TOKEN

export const GET = sanityClient && token
  ? defineEnableDraftMode({ client: sanityClient.withConfig({ token }) }).GET
  : () => new Response('Preview is unavailable.', { status: 404 })
