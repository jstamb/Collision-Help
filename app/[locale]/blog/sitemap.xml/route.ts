import { BlogClient } from 'seobot'
import { blogSitemap } from '@/lib/blog'
import { SITE_URL } from '@/lib/seo'

export async function GET() {
  const apiKey = process.env.SEOBOT_API_KEY
  if (!apiKey) {
    return new Response('Blog index unavailable', { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }

  try {
    const client = new BlogClient(apiKey)
    // The installed SDK reads the full published index, then slices locally.
    // A single call avoids refetching the entire listing for every hundred rows.
    const { articles, total } = await client.getArticles(0, 49_999)
    if (articles.length !== total || !articles.length) {
      throw new Error('Incomplete blog index')
    }

    return new Response(blogSitemap(`${SITE_URL}/en/blog`, articles), {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600'
      }
    })
  } catch {
    // Never log axios request URLs. The provider puts a key in its URLs.
    console.error('Could not create the public blog sitemap')
    return new Response('Blog index unavailable', {
      status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '300' }
    })
  }
}
