// The public listing has createdAt and updatedAt. Only full posts have
// publishedAt, so requiring that detail field drops every item from the map.
type BlogEntry = {
  slug: string
  createdAt?: string
  updatedAt?: string
  published?: boolean
  deleted?: boolean
}

function validUpdate(entry: BlogEntry): string | undefined {
  for (const value of [entry.updatedAt, entry.createdAt]) {
    if (!value || !/^\d{4}-\d{2}-\d{2}(?:T|$)/.test(value)) continue
    const date = new Date(value)
    if (Number.isFinite(date.getTime()) && date.getTime() <= Date.now()) {
      return date.toISOString()
    }
  }
}

export function blogSitemap(blogUrl: string, posts: readonly BlogEntry[]): string {
  const entries = new Map<string, string | undefined>()
  for (const post of posts) {
    if (!post.slug || post.deleted || post.published === false) continue
    const slug = post.slug.trim()
    // A single path segment, consistent with the public /en/blog/[slug] route.
    if (!/^[\p{L}\p{N}][\p{L}\p{N}_-]*$/u.test(slug)) continue
    const lastmod = validUpdate(post)
    const previous = entries.get(slug)
    if (!previous || (lastmod && lastmod > previous)) entries.set(slug, lastmod)
  }

  // The listing has no independent edit timestamp. Never use request time.
  const urls = [`  <url><loc>${blogUrl}</loc></url>`]
  for (const [slug, lastmod] of entries) {
    const date = lastmod ? `<lastmod>${lastmod}</lastmod>` : ''
    urls.push(`  <url><loc>${blogUrl}/${encodeURIComponent(slug)}</loc>${date}</url>`)
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`
}

function plainTitle(text: string): string {
  return text
    .replace(/&(?:#39|#x27|apos);/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// Some posts already include their headline as the first line of HTML.
// Preserve the fragment on the page heading so old links still find it.
// Only remove an exact plain-text match at the start of the article.
export function articleBody(headline: string, html: string) {
  const first = /^\s*<h1\b([^>]*)>([^<]*)<\/h1\s*>/i.exec(html)
  if (!first || !headline || plainTitle(first[2]) !== plainTitle(headline)) {
    return { html, headingId: undefined }
  }
  const headingId = /(?:^|\s)id\s*=\s*["']([A-Za-z0-9_-]+)["']/i.exec(first[1])?.[1]
  if (/(?:^|\s)id\s*=/i.test(first[1]) && !headingId) {
    return { html, headingId: undefined }
  }
  return { html: html.slice(first[0].length), headingId }
}
