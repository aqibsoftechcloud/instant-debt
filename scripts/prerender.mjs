/**
 * Build-time prerender (runs after `vite build` and `vite build --ssr`). Output is plain static files in dist/:
 *   /                -> index.html            /credit-card-settlement -> credit-card-settlement.html   (no trailing slash,
 *   /blogs/<slug>    -> blogs/<slug>.html      matching the canonical URLs; Cloudflare Pages serves these "pretty URLs")
 *   404.html         -> served by Pages with a real 404 status for unknown URLs
 *   sitemap.xml, robots.txt
 * No Node.js runtime is needed after deployment.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = process.cwd()
const dist = path.join(root, 'dist')
const env = loadEnv('production', root, 'VITE_')
const siteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || '').replace(/\/$/, '')
if (!siteUrl) throw new Error('VITE_SITE_URL is not set. It is required for canonical URLs, sitemap.xml and robots.txt.')

const { render, staticPaths, blogPaths } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

/** React hoists <title>/<meta>/<link> to the very start of the rendered string; split them off into the document head. */
function splitHead(markup) {
  const head = []
  let rest = markup
  const hoisted = /^(?:<title>[\s\S]*?<\/title>|<(?:meta|link)\b[^>]*>)/
  for (let m = rest.match(hoisted); m; m = rest.match(hoisted)) {
    head.push(m[0])
    rest = rest.slice(m[0].length)
  }
  return { head: head.join(''), body: rest }
}

function buildDocument(markup) {
  const { head, body } = splitHead(markup)
  if (!/<title>/.test(head)) throw new Error('Rendered page has no <title>')
  const html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '') // generic fallback title from index.html; the page supplies its own
    .replace('</head>', `${head}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  if (!html.includes(body.slice(0, 40))) throw new Error('Could not inject rendered body into the template')
  return { html, head }
}

const fileFor = (urlPath) => (urlPath === '/' ? 'index.html' : `${urlPath.slice(1)}.html`)
const write = (rel, content) => {
  const file = path.join(dist, rel)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content)
}
const escapeXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const paths = [...staticPaths, ...blogPaths()]
const indexable = []
for (const p of paths) {
  const { html, head } = buildDocument(await render(p))
  write(fileFor(p), html)
  // Only URLs that are indexable and declare themselves canonical belong in the sitemap.
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(head)
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  if (!noindex && canonical === `${siteUrl}${p === '/' ? '/' : p}`) indexable.push(canonical)
  console.log(`prerendered ${p.padEnd(32)} ${noindex ? 'noindex' : 'indexable'}`)
}

// 404.html: rendered from a URL no route claims, so the catch-all NotFound page is used.
write('404.html', buildDocument(await render('/__not-found__')).html)

write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
    .map((u) => `  <url><loc>${escapeXml(u)}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
)
// Nothing is disallowed: noindex pages must stay crawlable so search engines can read their noindex directive.
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
console.log(`sitemap.xml: ${indexable.length} URL(s); robots.txt written; 404.html written`)
