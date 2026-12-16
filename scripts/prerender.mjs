// Writes real HTML for every public page, so content, titles, and links are
// there before any JavaScript runs. Runs after `vite build`.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const OUT = 'dist'
const SSR_OUT = 'node_modules/.cache/prerender'
const SITE = 'https://www.genr83d.com'

await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: SSR_OUT, emptyOutDir: true, manifest: false, copyPublicDir: false } })
const server = await import(`${pathToFileURL(path.resolve(SSR_OUT, 'entry-server.js')).href}?t=${Date.now()}`)

// The plain shell serves addresses that are not prerendered (filters, 404s).
// It is saved first, so running this script twice never nests pages.
if (!fs.existsSync(`${OUT}/app.html`)) fs.copyFileSync(`${OUT}/index.html`, `${OUT}/app.html`)
const template = fs.readFileSync(`${OUT}/app.html`, 'utf8')
if (template.includes('data-path=')) throw new Error('dist/app.html is not the plain shell; run the full build')
const manifest = JSON.parse(fs.readFileSync(`${OUT}/.vite/manifest.json`, 'utf8'))
const intro = fs.readFileSync('scripts/intro.html', 'utf8')
const introEnd = fs.readFileSync('scripts/intro-end.js', 'utf8')

const PAGES = {
  '': 'HomePage', services: 'ServicesPage', 'services/': 'ServiceDetailPage', products: 'GalleryPage', 'products/': 'ProductPage',
  'our-work': 'WorkPage', 'our-work/': 'ProjectPage', gallery: 'ImageGalleryPage', 'digital-solutions': 'DigitalSolutionsPage',
  about: 'AboutPage', 'factory-tour': 'FactoryTourPage', contact: 'ContactPage', search: 'SearchPage',
}
const pageFile = (route) => {
  const [, section = '', slug] = route.split('/')
  const name = PAGES[slug ? `${section}/` : section]
  return Object.keys(manifest).find((key) => manifest[key].name === name && manifest[key].isDynamicEntry)
}

function chunks(key, seen = new Set()) {
  if (seen.has(key) || !manifest[key]) return seen
  seen.add(key)
  for (const child of manifest[key].imports ?? []) chunks(child, seen)
  return seen
}
const entry = Object.keys(manifest).find((key) => manifest[key].isEntry)
const shared = chunks(entry)

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const routes = [
  '/', '/services', ...server.services.map((item) => `/services/${item.slug}`),
  '/products', ...server.products.map((item) => `/products/${item.id}`),
  '/our-work', ...server.projects.map((item) => `/our-work/${item.slug}`),
  '/gallery', '/digital-solutions', '/about', '/factory-tour', '/contact', '/search',
]

// Prerendered markup belongs to one address. Anywhere else (filters in the
// query string, an unknown path) the app starts from an empty root instead.
const guard = `<script>(function(){var r=document.getElementById('root'),p=location.pathname.replace(/\\/+$/,'')||'/',q=new URLSearchParams(location.search);Array.from(q.keys()).forEach(function(k){if(k==='intro'||k==='fbclid'||k==='gclid'||k.indexOf('utm_')===0)q.delete(k)});if(r.getAttribute('data-path')!==p||q.toString()){r.innerHTML='';r.removeAttribute('data-path')}})()</script>`

for (const route of routes) {
  const { html, status } = await server.render(route)
  if (status !== 200 || !html) throw new Error(`Prerendering ${route} returned ${status}`)
  const meta = server.metaFor(route)
  if (!meta.found) throw new Error(`No page metadata for ${route}`)
  const file = pageFile(route)
  if (!file) throw new Error(`No build chunk for ${route}`)
  const url = `${SITE}${route}`
  const image = `${SITE}${meta.image ?? '/services/laser-engraving/laser-cut-acrylic-sheet.webp'}`
  const preload = [...chunks(file)].filter((key) => !shared.has(key)).map((key) => `<link rel="modulepreload" crossorigin href="/${manifest[key].file}">`).join('')
  const doc = template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(meta.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + escape(meta.description))
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, start) => start + escape(meta.title))
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, start) => start + escape(meta.description))
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, start) => start + url)
    .replace(/(<meta property="og:image" content=")[^"]*/, (_, start) => start + image)
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, start) => start + url)
    .replace('</head>', () => `${preload}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${route}">${html}</div>${guard}${route === '/' ? `${intro}<script>${introEnd}</script>` : ''}`)
  const target = route === "/" ? `${OUT}/index.html` : `${OUT}${route}.html`
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, doc)
}

fs.writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((route) => `  <url><loc>${SITE}${route}</loc></url>`).join('\n')}\n</urlset>\n`)
fs.writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`Prerendered ${routes.length} pages, plus sitemap.xml and robots.txt`)
