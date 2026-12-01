import { revalidateTag } from 'next/cache'
import type { NextRequest } from 'next/server'
import { parseBody } from 'next-sanity/webhook'
import { contentTag } from '@/content/repository'

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) return new Response(null, { status: 404 })

  try {
    const { isValidSignature } = await parseBody(request, secret)
    if (!isValidSignature) return new Response(null, { status: 401 })
    revalidateTag(contentTag, { expire: 0 })
    return Response.json({ revalidated: true })
  } catch {
    return new Response(null, { status: 400 })
  }
}
