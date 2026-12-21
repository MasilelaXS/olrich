import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { runnerImport } from 'vite'

const load = async (file) => (await runnerImport(resolve('src/' + file))).module
const { default: App } = await load('App.tsx')
const { pages, missing, photo } = await load('content/site.ts')
const { contact } = await load('content/contact.ts')
const template = await readFile('dist/index.html', 'utf8')
const target = '<div id="root"></div>'
if (!template.includes(target)) throw new Error('Missing root')
const escape = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
for (const page of [...pages, missing]) {
  const file = 'dist' + page.path + (page === missing ? '' : 'index.html')
  const title = escape(page.title + ' | Olrich Academy')
  const description = escape(page.description)
  const url = contact.website + page.path
  const meta =
    page === missing
      ? '<meta name="robots" content="noindex">'
      : `<link rel="canonical" href="${url}">
 <meta property="og:url" content="${url}">
 <meta property="og:type" content="website">
 <meta property="og:title" content="${title}">
 <meta property="og:description" content="${description}">
 <meta property="og:image" content="${contact.website + photo(page.image || 'classroom-1200')}">`
  const body = renderToString(createElement(App, { page }))
  await mkdir(dirname(file), { recursive: true })
  await writeFile(
    file,
    template
      .replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>' + meta)
      .replace(
        /<meta\s+name="description"[^>]*>/,
        () => '<meta name="description" content="' + description + '">',
      )
      .replace(target, () => '<div id="root">' + body + '</div>'),
  )
}
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages.map((page) => '<url><loc>' + contact.website + page.path + '</loc></url>').join('\n') +
    '</urlset>',
)
await writeFile(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\nSitemap: ' + contact.website + '/sitemap.xml\n',
)
