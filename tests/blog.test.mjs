// Node 22.20+ · node --experimental-strip-types --test tests/blog.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { articleBody, blogSitemap } from '../lib/blog.ts'

const root = 'https://www.collisionhelp.org/en/blog'
const createdAt = '2025-01-04T00:00:00.000Z'
const updatedAt = '2025-05-01T00:00:00.000Z'

test('lists a full CMS index without requiring the detail-only publication date', () => {
  const rows = Array.from({ length: 137 }, (_, i) => ({ slug: 'article-' + i, createdAt, updatedAt }))
  const xml = blogSitemap(root, rows)
  assert.equal(xml.match(/<loc>/g).length, 138)
  assert.equal(xml.match(/<lastmod>/g).length, 137)
  assert.ok(xml.includes(`<loc>${root}</loc></url>`))
  for (const { slug } of rows) {
    assert.ok(xml.includes(`<loc>${root}/${slug}</loc><lastmod>${updatedAt}</lastmod>`))
  }
})

test('collapses duplicates using the latest real edit and omits invalid dates', () => {
  const xml = blogSitemap(root, [
    { slug: 'example', createdAt }, { slug: 'example', updatedAt }, { slug: 'example', createdAt },
    { slug: 'no-date', updatedAt: 'invalid' }, { slug: 'older', updatedAt: '2100-01-01', createdAt },
    { slug: 'in-progress', published: false }, { slug: 'withdrawn', deleted: true },
    { slug: '../guide' }, { slug: 'not-an-article?draft=yes' }, { slug: 'bad&path' }, { slug: '' },
  ])
  assert.equal(xml.match(/<loc>/g).length, 4)
  assert.ok(xml.includes(`/example</loc><lastmod>${updatedAt}</lastmod>`))
  assert.ok(xml.includes(`/older</loc><lastmod>${createdAt}</lastmod>`))
  assert.ok(xml.includes('/no-date</loc></url>'))
})

test('removes only the duplicate leading headline and retains its fragment', () => {
  const rest = '<p>A &amp; B</p><h2 id="claims">Claims</h2><a href="#claims">See claims</a>'
  const lead = '\n<h1 id="guide" tabindex="-1">Do&#39;s &amp; Don&#39;ts</h1>'
  assert.deepEqual(articleBody("Do's & Don'ts", lead + rest), { html: rest, headingId: 'guide' })
  for (const html of [rest, '<h1>Other</h1>' + rest, rest + lead, '<h1><em>Important</em></h1>', '']) {
    assert.equal(articleBody('Guide', html).html, html)
  }
})
