import { BlogClient } from 'seobot'

function lastmod(value: unknown): string | null {
  if (!value) return null
  const date = new Date(String(value))
  if (Number.isNaN(date.getTime())) return null
  return date.toISOString()
}

export async function GET() {
  const apiKey = process.env.SEOBOT_API_KEY

  if (!apiKey) {
    return new Response('SEOBOT_API_KEY not configured', { status: 500 })
  }

  try {
    const client = new BlogClient(apiKey)

    // The list index uses createdAt and updatedAt, not publishedAt.
    // Requiring publishedAt dropped every live post from this sitemap.
    const allArticles: any[] = []
    let page = 0
    const limit = 100
    let hasMore = true

    while (hasMore) {
      const response = await client.getArticles(page, limit)
      const articles = response.articles || []
      allArticles.push(...articles)

      if (articles.length < limit) {
        hasMore = false
      } else {
        page++
      }

      if (page > 500) break
    }

    const baseUrl = 'https://www.collisionhelp.org'

    const articleUrls = allArticles
      .filter((article) => article.slug)
      .map((article) => {
        const modified = lastmod(article.updatedAt || article.createdAt || article.publishedAt)
        const lastmodTag = modified ? `\n      <lastmod>${modified}</lastmod>` : ''
        return `
    <url>
      <loc>${baseUrl}/en/blog/${article.slug}</loc>${lastmodTag}
      <changefreq>weekly</changefreq>
      <priority>0.7</priority>
    </url>`
      })
      .join('')

    const dated = allArticles
      .map((article) => lastmod(article.updatedAt || article.createdAt || article.publishedAt))
      .filter((value): value is string => Boolean(value))
      .sort()
    const newest = dated.length > 0 ? dated[dated.length - 1] : undefined
    const blogLastmod = newest ? `\n      <lastmod>${newest}</lastmod>` : ''

    const blogPageUrl = `
    <url>
      <loc>${baseUrl}/en/blog</loc>${blogLastmod}
      <changefreq>daily</changefreq>
      <priority>0.8</priority>
    </url>`

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${blogPageUrl}
  ${articleUrls}
</urlset>`

    return new Response(sitemap.trim(), {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600'
      }
    })
  } catch (error) {
    console.error('Error generating blog sitemap:', error)
    return new Response('Error generating sitemap', { status: 500 })
  }
}
